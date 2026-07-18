import { describe, it, expect, beforeEach } from 'vitest';
import { 
  sha256, 
  generateKeypair, 
  signTransaction, 
  verifySignature, 
  Blockchain, 
  Transaction, 
  Block 
} from '../../src/utils/blockchain';

describe('Blockchain & Cryptography Unit Tests', () => {
  describe('sha256', () => {
    it('should correctly hash an empty string', () => {
      const hash = sha256('');
      expect(hash).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    });

    it('should produce deterministic hashes for arbitrary strings', () => {
      const text = 'ShambaLink Escrow Ledger Verification';
      const hash1 = sha256(text);
      const hash2 = sha256(text);
      expect(hash1).toBe(hash2);
      expect(hash1).toHaveLength(64);
    });

    it('should handle different inputs resulting in distinct hashes', () => {
      const hash1 = sha256('input1');
      const hash2 = sha256('input2');
      expect(hash1).not.toBe(hash2);
    });
  });

  describe('generateKeypair', () => {
    it('should generate deterministic public/private keys based on a seed', () => {
      const seed = 'farmer-mama-beatrice';
      const kp1 = generateKeypair(seed);
      const kp2 = generateKeypair(seed);
      
      expect(kp1.privateKey).toBe(kp2.privateKey);
      expect(kp1.publicKey).toBe(kp2.publicKey);
      expect(kp1.publicKey.startsWith('04')).toBe(true);
    });

    it('should generate distinct keys for different seeds', () => {
      const kp1 = generateKeypair('farmer-mama-beatrice');
      const kp2 = generateKeypair('david-kiprono');
      
      expect(kp1.privateKey).not.toBe(kp2.privateKey);
      expect(kp1.publicKey).not.toBe(kp2.publicKey);
    });
  });

  describe('signTransaction & verifySignature', () => {
    let tx: Transaction;
    let privateKey: string;
    let publicKey: string;

    beforeEach(() => {
      const kp = generateKeypair('test-farmer');
      privateKey = kp.privateKey;
      publicKey = kp.publicKey;

      tx = {
        id: 'tx-test-123',
        sender: publicKey,
        recipient: 'recipient-pubkey',
        amount: 2500,
        unit: 'KES',
        timestamp: Date.now()
      };
    });

    it('should sign a transaction and verify the signature', () => {
      tx.signature = signTransaction(tx, privateKey);
      expect(tx.signature).toBeDefined();
      expect(tx.signature).toHaveLength(64);

      const isValid = verifySignature(tx, publicKey);
      expect(isValid).toBe(true);
    });

    it('should verify SYSTEM_ESCROW transactions without signature', () => {
      const systemTx: Transaction = {
        id: 'tx-sys-001',
        sender: 'SYSTEM_ESCROW',
        recipient: 'farmer-1',
        amount: 50,
        unit: 'SLT',
        timestamp: Date.now()
      };
      
      const isValid = verifySignature(systemTx, 'some-key');
      expect(isValid).toBe(true);
    });

    it('should reject transactions that have no signature', () => {
      const unsignedTx = { ...tx };
      delete unsignedTx.signature;
      expect(verifySignature(unsignedTx, publicKey)).toBe(false);
    });

    it('should reject transactions with a modified or incorrect signature', () => {
      tx.signature = signTransaction(tx, privateKey);
      
      // Modify/tamper with the signature
      const tamperedTx = { ...tx, signature: tx.signature.substring(0, tx.signature.length - 4) + 'abcd' };
      expect(verifySignature(tamperedTx, publicKey)).toBe(false);

      // Try with an entirely incorrect signature structure/value
      const incorrectTx = { ...tx, signature: 'incorrect-sig-value-that-is-not-valid' };
      expect(verifySignature(incorrectTx, publicKey)).toBe(false);
    });
  });

  describe('Blockchain Class', () => {
    let bc: Blockchain;

    beforeEach(() => {
      bc = new Blockchain();
    });

    it('should initialize with a genesis block', () => {
      expect(bc.chain).toHaveLength(1);
      const genesis = bc.chain[0];
      expect(genesis.index).toBe(0);
      expect(genesis.previousHash).toBe('0000000000000000000000000000000000000000000000000000000000000000');
      expect(genesis.transactions[0].sender).toBe('SYSTEM_ESCROW');
      expect(genesis.hash).toBe(bc.calculateHash(genesis));
    });

    it('should add a transaction to pendingTransactions', () => {
      const tx: Transaction = {
        id: 'tx-new-1',
        sender: 'sender-address',
        recipient: 'recipient-address',
        amount: 100,
        unit: 'SLT',
        timestamp: Date.now()
      };

      bc.addTransaction(tx);
      expect(bc.pendingTransactions).toHaveLength(1);
      expect(bc.pendingTransactions[0]).toEqual(tx);
    });

    it('should throw an error when adding a transaction without sender or recipient', () => {
      const invalidTx1 = { id: 'tx-1', sender: '', recipient: 'recip', amount: 10, unit: 'SLT', timestamp: Date.now() } as Transaction;
      const invalidTx2 = { id: 'tx-2', sender: 'send', recipient: '', amount: 10, unit: 'SLT', timestamp: Date.now() } as Transaction;

      expect(() => bc.addTransaction(invalidTx1)).toThrow('Transaction must include sender and recipient address.');
      expect(() => bc.addTransaction(invalidTx2)).toThrow('Transaction must include sender and recipient address.');
    });

    it('should mine pending transactions and append a block to the chain', () => {
      const tx: Transaction = {
        id: 'tx-mine-1',
        sender: 'sender-address',
        recipient: 'recipient-address',
        amount: 500,
        unit: 'KES',
        timestamp: Date.now()
      };

      bc.addTransaction(tx);
      const minerRewardAddress = 'miner-wallet-address';
      const minedBlock = bc.minePendingTransactions(minerRewardAddress);

      expect(bc.chain).toHaveLength(2);
      expect(bc.getLatestBlock()).toEqual(minedBlock);
      expect(minedBlock.index).toBe(1);
      expect(minedBlock.transactions).toContain(tx);
      
      // Verify miner reward transaction was added
      const rewardTx = minedBlock.transactions.find(t => t.sender === 'SYSTEM_ESCROW' && t.recipient === minerRewardAddress);
      expect(rewardTx).toBeDefined();
      expect(rewardTx?.amount).toBe(bc.miningReward);

      // Verify Proof of Work target difficulty matched
      const targetPrefix = '0'.repeat(bc.difficulty);
      expect(minedBlock.hash.substring(0, bc.difficulty)).toBe(targetPrefix);
      expect(bc.pendingTransactions).toHaveLength(0);
    });

    it('should validate a correct blockchain', () => {
      bc.addTransaction({
        id: 'tx-val-1',
        sender: 'sender-address',
        recipient: 'recipient-address',
        amount: 100,
        unit: 'KES',
        timestamp: Date.now()
      });
      bc.minePendingTransactions('miner-1');

      bc.addTransaction({
        id: 'tx-val-2',
        sender: 'sender-address-2',
        recipient: 'recipient-address-2',
        amount: 200,
        unit: 'KES',
        timestamp: Date.now()
      });
      bc.minePendingTransactions('miner-1');

      expect(bc.isValidChain()).toBe(true);
    });

    it('should detect an invalid chain if block data is tampered with', () => {
      bc.addTransaction({
        id: 'tx-tamper-1',
        sender: 'sender-address',
        recipient: 'recipient-address',
        amount: 100,
        unit: 'KES',
        timestamp: Date.now()
      });
      bc.minePendingTransactions('miner-1');

      expect(bc.isValidChain()).toBe(true);

      // Tamper with the transaction amount in the mined block
      bc.chain[1].transactions[0].amount = 9999;
      expect(bc.isValidChain()).toBe(false);
    });

    it('should detect an invalid chain if block linkage is tampered with', () => {
      bc.addTransaction({
        id: 'tx-link-1',
        sender: 'sender-address',
        recipient: 'recipient-address',
        amount: 100,
        unit: 'KES',
        timestamp: Date.now()
      });
      bc.minePendingTransactions('miner-1');
      
      bc.addTransaction({
        id: 'tx-link-2',
        sender: 'sender-address',
        recipient: 'recipient-address',
        amount: 200,
        unit: 'KES',
        timestamp: Date.now()
      });
      bc.minePendingTransactions('miner-1');

      expect(bc.isValidChain()).toBe(true);

      // Break linkage
      bc.chain[2].previousHash = 'broken-hash-link';
      expect(bc.isValidChain()).toBe(false);
    });
  });
});
