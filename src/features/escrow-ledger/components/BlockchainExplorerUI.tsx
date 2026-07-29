import React from 'react';
import { Card } from '../../../core/design-system/atoms/Card';
import { Typography } from '../../../core/design-system/atoms/Typography';
import { Badge } from '../../../core/design-system/atoms/Badge';
import { Database, Lock, Key, CheckCircle, Clock, Link as LinkIcon, Box } from 'lucide-react';
import { motion } from 'motion/react';

export interface BlockTransaction {
  txHash: string;
  type: 'escrow_deposit' | 'escrow_release' | 'dispute_raised' | 'refund';
  amountKES: number;
  from: string;
  to: string;
  timestamp: string;
  confirmations: number;
  status: 'confirmed' | 'pending';
}

export interface BlockchainExplorerUIProps {
  contractId: string;
  totalValueLocked: number;
  status: 'locked' | 'released' | 'disputed';
  transactions: BlockTransaction[];
}

export const BlockchainExplorerUI: React.FC<BlockchainExplorerUIProps> = ({
  contractId,
  totalValueLocked,
  status,
  transactions,
}) => {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-end justify-between">
        <div>
          <Typography variant="h2" className="flex items-center gap-3">
            <Database className="w-8 h-8 text-cyan-400" />
            Ledger Explorer
          </Typography>
          <Typography variant="lead" className="mt-2">Immutable Escrow Smart Contract Details</Typography>
        </div>
        <div className="text-right">
          <Typography variant="small" className="text-slate-400 mb-1">Contract ID</Typography>
          <Typography variant="code" as="div" className="px-3 py-1.5 bg-slate-800 rounded-lg text-emerald-400 font-mono text-sm border border-emerald-500/20">
            {contractId}
          </Typography>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card padding="lg" hoverEffect="glow" className="bg-slate-900 border-cyan-500/20" glass>
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4 border border-cyan-500/20">
            <Lock className="w-6 h-6 text-cyan-400" />
          </div>
          <Typography variant="muted" className="uppercase tracking-widest text-xs font-bold mb-1">Total Value Locked</Typography>
          <Typography variant="h2" className="text-cyan-400">KES {totalValueLocked.toLocaleString()}</Typography>
        </Card>

        <Card padding="lg" hoverEffect="glow" className="bg-slate-900 border-emerald-500/20" glass>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 border border-emerald-500/20">
            <Key className="w-6 h-6 text-emerald-400" />
          </div>
          <Typography variant="muted" className="uppercase tracking-widest text-xs font-bold mb-1">Contract Status</Typography>
          <div className="mt-1">
            <Badge variant={status === 'locked' ? 'warning' : status === 'released' ? 'success' : 'danger'} size="lg" dot pulse={status === 'locked'}>
              {status.toUpperCase()}
            </Badge>
          </div>
        </Card>

        <Card padding="lg" hoverEffect="glow" className="bg-slate-900 border-purple-500/20" glass>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 border border-purple-500/20">
            <Box className="w-6 h-6 text-purple-400" />
          </div>
          <Typography variant="muted" className="uppercase tracking-widest text-xs font-bold mb-1">Network Confirmations</Typography>
          <Typography variant="h2" className="text-purple-400">128+</Typography>
        </Card>
      </div>

      <Card padding="lg" className="border-white/5 bg-slate-900/80">
        <Typography variant="h4" className="mb-6 flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-slate-400" />
          Transaction Chain
        </Typography>

        <div className="relative border-l-2 border-slate-800 ml-4 space-y-8 pb-4">
          {transactions.map((tx, idx) => (
            <motion.div
              key={tx.txHash}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8"
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-900 ${
                tx.status === 'confirmed' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-amber-500 animate-pulse'
              }`} />
              
              <div className="bg-slate-800/50 rounded-xl p-5 border border-white/5 hover:bg-slate-800 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                  <div className="flex items-center gap-3">
                    <Badge variant={tx.type === 'escrow_deposit' ? 'info' : tx.type === 'escrow_release' ? 'success' : 'warning'}>
                      {tx.type.replace('_', ' ').toUpperCase()}
                    </Badge>
                    <Typography variant="muted" className="flex items-center gap-1 text-xs">
                      <Clock className="w-3 h-3" /> {tx.timestamp}
                    </Typography>
                  </div>
                  <div className="text-right">
                    <Typography variant="large" className={tx.type === 'escrow_release' ? 'text-emerald-400' : 'text-slate-200'}>
                      {tx.type === 'escrow_deposit' ? '+' : '-'} KES {tx.amountKES.toLocaleString()}
                    </Typography>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-black/20 p-4 rounded-lg font-mono">
                  <div>
                    <span className="text-slate-500 block mb-1">From Address</span>
                    <span className="text-slate-300 break-all">{tx.from}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">To Address (Contract)</span>
                    <span className="text-slate-300 break-all">{tx.to}</span>
                  </div>
                  <div className="md:col-span-2 pt-2 border-t border-white/5 mt-2">
                    <span className="text-slate-500 block mb-1">Transaction Hash</span>
                    <span className="text-cyan-400 break-all">{tx.txHash}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  {tx.status === 'confirmed' ? (
                    <Badge variant="glass" size="sm" className="text-emerald-400 border-emerald-500/30">
                      <CheckCircle className="w-3 h-3 mr-1" /> {tx.confirmations} Confirmations
                    </Badge>
                  ) : (
                    <Badge variant="glass" size="sm" className="text-amber-400 border-amber-500/30">
                      Pending Network Validation...
                    </Badge>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
};
