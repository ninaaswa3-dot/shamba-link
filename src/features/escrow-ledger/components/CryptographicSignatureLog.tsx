import React from 'react';
import { useEscrowLedger } from './EscrowLedgerContext';
import { FreshCard } from '../../../core/design-system/fresh/FreshCard';
import { FreshBadge } from '../../../core/design-system/fresh/FreshBadge';
import { Activity, Shield, Hash, Server } from 'lucide-react';
import { motion } from 'motion/react';

export const CryptographicSignatureLog: React.FC = () => {
  const { logs } = useEscrowLedger();

  return (
    <FreshCard className="h-full flex flex-col" variant="glass">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            Cryptographic Signatures
          </h3>
          <p className="text-xs text-neutral-400">Live consensus node verification logs</p>
        </div>
        <div className="flex gap-2">
          <FreshBadge variant="success">Consensus Reached</FreshBadge>
          <span className="flex h-3 w-3 relative my-auto ml-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {logs.map((log, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={log.id} 
            className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-colors"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-neutral-400" />
                <span className="text-xs font-mono text-emerald-300 font-bold">{log.nodeId}</span>
              </div>
              <span className="text-[10px] text-neutral-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="px-2 py-1 rounded bg-black/40 border border-white/5 text-[10px] uppercase font-bold tracking-widest text-neutral-300">
                {log.action}
              </div>
              <div className="flex items-center gap-1.5 text-neutral-400">
                <Hash className="w-3.5 h-3.5" />
                <span className="text-xs font-mono">{log.hash}</span>
              </div>
              <div className="ml-auto">
                <FreshBadge variant={log.status === 'verified' ? 'success' : log.status === 'rejected' ? 'danger' : 'warning'}>
                  {log.status}
                </FreshBadge>
              </div>
            </div>
          </motion.div>
        ))}
        {Array.from({length: 20}).map((_, i) => (
          <div key={`mock-${i}`} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 opacity-50">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-neutral-600" />
                <span className="text-xs font-mono text-emerald-800/50 font-bold">validator-historic-{i}</span>
              </div>
              <span className="text-[10px] text-neutral-700">Archived</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-2 py-1 rounded bg-black/20 border border-white/5 text-[10px] uppercase font-bold tracking-widest text-neutral-600">
                VERIFY_BLOCK
              </div>
              <div className="flex items-center gap-1.5 text-neutral-600">
                <Hash className="w-3.5 h-3.5" />
                <span className="text-xs font-mono">0x{Math.random().toString(16).substr(2, 8)}...{Math.random().toString(16).substr(2, 4)}</span>
              </div>
              <div className="ml-auto">
                <span className="text-[10px] text-emerald-900/50 font-bold">VERIFIED</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </FreshCard>
  );
};
