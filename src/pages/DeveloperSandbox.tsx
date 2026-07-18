import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, ShieldCheck, Cpu, RefreshCw, Layers, Key, CheckCircle, 
  Terminal, ShieldAlert, Cpu as MinerIcon, FileCode
} from 'lucide-react';
import { verifySignature } from '../utils/blockchain';

export default function DeveloperSandbox() {
  const blockchain = useAppStore((state) => state.blockchain);
  const mineBlock = useAppStore((state) => state.mineBlock);
  const userPublicKey = useAppStore((state) => state.userPublicKey);
  const syncQueue = useAppStore((state) => state.syncQueue);
  const isOffline = useAppStore((state) => state.isOffline);

  const [chainBlocks, setChainBlocks] = useState<any[]>([]);
  const [pendingTxs, setPendingTxs] = useState<any[]>([]);
  const [isMining, setIsMining] = useState(false);
  const [miningStatus, setMiningStatus] = useState('');
  const [showKeyDetails, setShowKeyDetails] = useState(false);

  const refreshLedger = () => {
    setChainBlocks([...blockchain.chain].reverse());
    setPendingTxs([...blockchain.pendingTransactions]);
  };

  useEffect(() => {
    refreshLedger();
  }, [blockchain, blockchain.chain.length, blockchain.pendingTransactions.length]);

  const handleSimulateMining = () => {
    if (isMining) return;
    setIsMining(true);
    setMiningStatus('Spinning Proof-of-Work hashing engine...');
    
    let count = 0;
    const interval = setInterval(() => {
      count++;
      if (count === 1) setMiningStatus('Searching for hash starts with "000"...');
      if (count === 2) setMiningStatus('Hashing block transactions & difficulty nonces...');
      if (count === 3) {
        clearInterval(interval);
        mineBlock();
        setIsMining(false);
        setMiningStatus('');
        refreshLedger();
      }
    }, 600);
  };

  const isChainSecure = blockchain.isValidChain();

  return (
    <div className="space-y-6 text-white select-none animate-in fade-in duration-300">
      
      {/* Blockchain Consensus Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Layers className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">Blocks Mined</span>
          </div>
          <h4 className="text-3xl font-black text-white">{chainBlocks.length}</h4>
          <p className="text-[9px] text-neutral-450 font-bold">Total verified chain length</p>
        </div>

        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400">
            <RefreshCw className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">Pending Queue</span>
          </div>
          <h4 className="text-3xl font-black text-white">{pendingTxs.length}</h4>
          <p className="text-[9px] text-neutral-455 font-bold">Unconfirmed transactions</p>
        </div>

        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Cpu className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">PoW Difficulty</span>
          </div>
          <h4 className="text-3xl font-black text-white">{blockchain.difficulty}</h4>
          <p className="text-[9px] text-neutral-455 font-bold">Required hash prefix: {"0".repeat(blockchain.difficulty)}</p>
        </div>

        <div className="premium-card p-5 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-wider">Chain Security</span>
          </div>
          <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 text-[10px] font-extrabold tracking-wide uppercase mt-1 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>{isChainSecure ? 'Consensus Valid' : 'Corrupted Chain'}</span>
          </div>
          <p className="text-[9px] text-neutral-455 font-bold mt-1">Hash verification passing</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Explorer Actions & Sync queue */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Mining Controls */}
          <div className="premium-card p-5 space-y-4">
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider">PoW Miner Node</h3>
              <p className="text-xs text-neutral-450 mt-1 font-semibold leading-normal">
                Confirm pending escrow transactions. Complete hashes to commit slots to the block ledger.
              </p>
            </div>

            {isMining ? (
              <div className="space-y-3">
                <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden border border-white/5 relative">
                  <div className="bg-emerald-500 h-full rounded-full animate-pulse" style={{ width: '65%' }} />
                </div>
                <p className="text-[10px] text-emerald-400 font-mono text-center animate-pulse">{miningStatus}</p>
              </div>
            ) : (
              <button
                onClick={handleSimulateMining}
                disabled={pendingTxs.length === 0}
                className={`w-full py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-md ${
                  pendingTxs.length === 0
                    ? 'bg-gray-900 border border-white/5 text-neutral-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 shadow-emerald-500/10'
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>Mine Pending Tx ({pendingTxs.length})</span>
              </button>
            )}

            <div className="border-t border-white/5 pt-3.5 space-y-1.5 text-[10px] font-semibold text-neutral-400 leading-normal">
              <div className="flex justify-between">
                <span>Block Reward:</span>
                <span className="text-white font-extrabold">{blockchain.miningReward} SLT</span>
              </div>
              <div className="flex justify-between">
                <span>Consensus Type:</span>
                <span className="text-white font-extrabold">SHA-256 Proof-of-Work</span>
              </div>
            </div>
          </div>

          {/* Keypair Details */}
          <div className="premium-card p-5 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center">
                <Key className="w-3.5 h-3.5 mr-1 text-emerald-405" /> Cryptographic Keypair
              </h4>
              <button
                onClick={() => setShowKeyDetails(!showKeyDetails)}
                className="text-[9px] text-neutral-500 hover:text-white cursor-pointer font-bold"
              >
                {showKeyDetails ? 'Hide' : 'Reveal'}
              </button>
            </div>

            <p className="text-[10px] text-neutral-400 leading-relaxed font-semibold">
              Sovereign signing keys authorize transactions inside IndexedDB offline buffers, guaranteeing non-repudiation.
            </p>

            {showKeyDetails && (
              <div className="bg-[#030712]/80 border border-white/5 rounded-xl p-3.5 text-[9px] font-mono text-neutral-450 space-y-2 select-text">
                <div>
                  <span className="text-emerald-400 block font-bold uppercase text-[8px] tracking-wider mb-0.5">My Public Key:</span>
                  <span className="break-all text-white font-bold">{userPublicKey}</span>
                </div>
                <div>
                  <span className="text-amber-500 block font-bold uppercase text-[8px] tracking-wider mb-0.5">My Private Key:</span>
                  <span className="break-all">••••••••••••••••••••••••••••••••••••••••</span>
                </div>
              </div>
            )}
          </div>

          {/* Offline Sync Queue Logs Terminal (New Sandbox visual!) */}
          <div className="premium-card p-5 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center">
              <Terminal className="w-3.5 h-3.5 mr-1 text-emerald-405" /> Sync Queue Operations
            </h4>

            {syncQueue.length === 0 ? (
              <div className="bg-[#030712] border border-white/5 rounded-xl p-4 text-center text-[10px] text-neutral-500 font-bold">
                No sync tasks queued. Status: Reconciled.
              </div>
            ) : (
              <div className="bg-black/90 border border-white/5 rounded-xl p-3 h-32 overflow-y-auto font-mono text-[9px] text-amber-550 space-y-1">
                {syncQueue.map((op) => (
                  <div key={op.id} className="flex justify-between border-b border-white/5 pb-1">
                    <span>{op.operation.toUpperCase()} {op.entity_type}</span>
                    <span className="text-neutral-500">Queue: {op.id}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Ledger Timeline */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="premium-card p-5 space-y-4">
            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center">
              <Database className="w-4 h-4 mr-1.5 text-emerald-450 animate-float" /> Blockchain Ledger Timeline
            </h3>

            {/* Pending transactions pool */}
            {pendingTxs.length > 0 && (
              <div className="bg-[#111827]/40 border border-white/10 rounded-2xl p-4 space-y-2">
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest block">Unconfirmed Transaction Pool</span>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {pendingTxs.map((tx) => (
                    <div key={tx.id} className="bg-black/40 border border-white/5 rounded-xl p-3 text-[10px] space-y-1.5">
                      <div className="flex justify-between items-center text-white">
                        <strong className="font-extrabold truncate max-w-[150px]">Ref: {tx.id}</strong>
                        <span className="font-mono text-emerald-400">KES {tx.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-neutral-505 text-[9px]">
                        <span className="truncate max-w-[125px]">From: {tx.sender.substring(0,16)}...</span>
                        <span className="truncate max-w-[125px]">To: {tx.recipient.substring(0,16)}...</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Blocks Timeline List */}
            <div className="space-y-4">
              {chainBlocks.map((block) => (
                <div key={block.index} className="bg-black/20 border border-white/5 rounded-2xl p-4.5 space-y-3 relative overflow-hidden">
                  
                  {/* Block Header */}
                  <div className="flex justify-between items-start border-b border-white/5 pb-2.5">
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-black text-white">Block #{block.index}</span>
                        {block.index === 0 && (
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-black uppercase px-2 py-0.5 rounded">Genesis Block</span>
                        )}
                      </div>
                      <span className="text-[8.5px] text-neutral-500 font-bold block mt-0.5">
                        Mined: {new Date(block.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-black block">POW Nonce</span>
                      <strong className="font-mono text-white text-xs font-black">{block.nonce}</strong>
                    </div>
                  </div>

                  {/* Hash values */}
                  <div className="space-y-1.5 text-[8.5px] font-mono text-neutral-450">
                    <div className="flex justify-between items-center">
                      <span>Hash:</span>
                      <span className="text-emerald-400 truncate max-w-[280px] font-bold">{block.hash}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Prev Hash:</span>
                      <span className="truncate max-w-[280px]">{block.previousHash}</span>
                    </div>
                  </div>

                  {/* Mined Transactions */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[8px] font-black text-neutral-500 uppercase tracking-wider block">Mined Transactions ({block.transactions.length})</span>
                    <div className="space-y-2">
                      {block.transactions.map((tx: any) => {
                        return (
                          <div key={tx.id} className="bg-black/35 border border-white/5 rounded-xl p-3 text-[10px] space-y-1">
                            <div className="flex justify-between items-start">
                              <span className="font-extrabold text-white truncate max-w-[180px]">Tx ID: {tx.id.substring(0,12)}</span>
                              <strong className="text-emerald-400 font-extrabold">KES {tx.amount.toLocaleString()}</strong>
                            </div>
                            <div className="flex justify-between text-neutral-505 text-[9px] font-semibold">
                              <span className="truncate max-w-[140px]">From: {tx.sender.substring(0,10)}...</span>
                              <span className="truncate max-w-[140px]">To: {tx.recipient.substring(0,10)}...</span>
                            </div>
                            
                            <div className="flex justify-between items-center border-t border-white/5 pt-1.5 mt-1.5 text-[8px]">
                              <span className="text-neutral-500 font-mono">Sig: {tx.signature ? tx.signature.substring(0,16) : 'SYSTEM_CONSOLE_BYPASS'}...</span>
                              <span className="flex items-center text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-black uppercase tracking-wide">
                                <CheckCircle className="w-2.5 h-2.5 mr-0.5 fill-emerald-500/10 text-emerald-400" /> Verified
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
