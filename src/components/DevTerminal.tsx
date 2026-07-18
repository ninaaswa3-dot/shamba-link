import React, { useState, useRef, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Terminal, Cpu, HardDrive, Wifi, ShieldAlert } from 'lucide-react';
import { generatePoultryGrowthCurve } from '../utils/analytics';

export default function DevTerminal() {
  const blockchain = useAppStore((state) => state.blockchain);
  const mineBlock = useAppStore((state) => state.mineBlock);
  const isOffline = useAppStore((state) => state.isOffline);
  const setOfflineStatus = useAppStore((state) => state.setOfflineStatus);

  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([
    'ShambaLink Decent-OS Console [Version 1.0.4]',
    'Initializing offline sync buffers...',
    'Keypair loaded. Type "help" to list available platform diagnostic commands.',
    ''
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (cmdStr: string) => {
    const rawArgs = cmdStr.trim().split(/\s+/);
    const cmd = rawArgs[0].toLowerCase();
    
    let response: string[] = [];

    switch (cmd) {
      case '':
        response = [''];
        break;

      case 'help':
        response = [
          'Available diagnostic commands:',
          '  help                         Display command index',
          '  clear                        Clear console outputs',
          '  ledger --mine                Mine queued transactions (PoW)',
          '  ledger --verify              Verify blockchain validity & hashes',
          '  crdt --status                Show vector clocks & CRDT status',
          '  crdt --trigger-conflict      Force a sync conflict simulation',
          '  sim --network-partition      Toggle offline network connection',
          '  fcr --day <number>           Calculate Cobb 500 FCR weight prediction'
        ];
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'ledger':
        if (rawArgs[1] === '--mine') {
          if (blockchain.pendingTransactions.length === 0) {
            response = ['[Error] Transaction queue is empty. Cannot mine block.'];
          } else {
            response = [
              '[PoW] Starting hash calculation...',
              '[PoW] Success! Mined block rewards allocated.',
              `[PoW] Chain length: ${blockchain.chain.length + 1}`
            ];
            mineBlock();
          }
        } else if (rawArgs[1] === '--verify') {
          const valid = blockchain.isValidChain();
          response = [
            `[Ledger] Chain Consensus Health: ${valid ? 'SECURE' : 'COMPROMISED'}`,
            `[Ledger] Current Block Hash: ${blockchain.getLatestBlock().hash}`,
            `[Ledger] Prev Block Hash: ${blockchain.getLatestBlock().previousHash}`
          ];
        } else {
          response = ['[Error] Usage: ledger --mine  OR  ledger --verify'];
        }
        break;

      case 'crdt':
        if (rawArgs[1] === '--status') {
          response = [
            `[CRDT] Active Connection: ${isOffline ? 'OFFLINE_SYNC_BUFFER' : 'ONLINE_SYNCHRONIZED'}`,
            '[CRDT] Vector Clock Log: client_browser_id_001: v4',
            '[CRDT] Merge Protocol: Last-Write-Wins (LWW-Element-Register)'
          ];
        } else if (rawArgs[1] === '--trigger-conflict') {
          response = [
            '[CRDT] Simulating local price: KES 650',
            '[CRDT] Simulating remote price: KES 590',
            '[CRDT] Conflicting modifications flagged. Resolve using diff panels.'
          ];
          // Force a state conflict in the store
          useAppStore.getState().simulateConflictState();
        } else {
          response = ['[Error] Usage: crdt --status  OR  crdt --trigger-conflict'];
        }
        break;

      case 'sim':
        if (rawArgs[1] === '--network-partition') {
          const nextState = !isOffline;
          setOfflineStatus(nextState);
          response = [
            `[Sim] Network partition state toggled.`,
            `[Sim] Mode: ${nextState ? 'OFFLINE_ISOLATION' : 'ONLINE_LAN_SYNC'}`
          ];
        } else {
          response = ['[Error] Usage: sim --network-partition'];
        }
        break;

      case 'fcr':
        if (rawArgs[1] === '--day' && rawArgs[2]) {
          const day = parseInt(rawArgs[2]);
          if (isNaN(day) || day < 0 || day > 42) {
            response = ['[Error] Day must be a number between 0 and 42.'];
          } else {
            const curve = generatePoultryGrowthCurve();
            const point = curve.find((c) => c.day === day || c.day === day - 1);
            if (point) {
              response = [
                `[FCR Cobb-500] Projections for Day ${day}:`,
                `  - Target Weight: ${point.expectedWeight}g`,
                `  - Cum. Feed consumed: ${point.expectedFeedConsumed}kg`,
                `  - Instant FCR Index: ${point.fcr}`
              ];
            } else {
              response = [`[FCR Cobb-500] Calculations failed. Day ${day} out of step.`];
            }
          }
        } else {
          response = ['[Error] Usage: fcr --day <number_0_to_42>'];
        }
        break;

      default:
        response = [`[Error] Command not found: "${cmd}". Type "help" for syntax list.`];
    }

    setHistory((prev) => [...prev, `shambalink@sandbox:~$ ${cmdStr}`, ...response, '']);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
      setInputVal('');
    }
  };

  return (
    <div className="premium-card p-5 relative overflow-hidden flex flex-col h-[320px] bg-[#030508] border-green-500/10">
      
      {/* CRT Scanline Visual effects overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#0f172a]/5 to-transparent z-30 opacity-40" />

      {/* Terminal Title Bar */}
      <div className="flex justify-between items-center border-b border-green-500/20 pb-2 mb-3 shrink-0">
        <div className="flex items-center space-x-1.5 text-emerald-450">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="text-[10px] font-black uppercase tracking-wider font-mono">Sandbox DevConsole v1.0</span>
        </div>
        <div className="flex space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500/20 border border-red-500/40" />
          <span className="w-2 h-2 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
          <span className="w-2 h-2 rounded-full bg-green-500/20 border border-green-500/40" />
        </div>
      </div>

      {/* Scrollable CLI History Output */}
      <div className="flex-1 overflow-y-auto font-mono text-[10px] text-emerald-405 space-y-1 pr-1.5 select-text">
        {history.map((line, idx) => (
          <div key={idx} className="break-all whitespace-pre-wrap leading-relaxed">
            {line}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* CLI Input Prompter */}
      <div className="flex items-center space-x-1 border-t border-green-500/15 pt-2.5 mt-2 shrink-0 font-mono text-[10px] text-emerald-400">
        <span>shambalink@sandbox:~$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-none outline-none text-emerald-400 font-mono caret-emerald-450 w-full"
          placeholder="type command..."
          autoFocus
        />
      </div>

    </div>
  );
}
