import React, { useState } from 'react';
import { useEscrowLedger } from './EscrowLedgerContext';
import { FreshCard } from '../../../core/design-system/fresh/FreshCard';
import { FreshBadge } from '../../../core/design-system/fresh/FreshBadge';
import { DollarSign, ArrowUpRight, ArrowDownRight, RefreshCw, BarChart2, X, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CurrencyTransfer from '../../../components/CurrencyTransfer';

export const MultiCurrencyPayoutChart: React.FC = () => {
  const { payouts } = useEscrowLedger();
  const [selectedTx, setSelectedTx] = useState<any | null>(null);
  const [showLiveTransferDemo, setShowLiveTransferDemo] = useState(false);

  return (
    <FreshCard className="h-full flex flex-col agri-glass-card p-6 border-emerald-100 relative" variant="glass">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-emerald-600" />
            Direct M-PESA & Multi-Currency Settlement
          </h3>
          <p className="text-xs text-slate-500">Real-time KES, USD and EUR payment routing for Wakulima & exporters</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowLiveTransferDemo(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-sm"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            Live Transfer Visualizer
          </button>
          <FreshBadge variant="primary" icon={<BarChart2 className="w-3 h-3" />}>Live M-PESA FX</FreshBadge>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Volume (KES)', val: '18,450,000', change: '+12.5%', up: true, color: 'text-emerald-600' },
          { label: 'Total Volume (USD)', val: '$127,241.37', change: '+12.5%', up: true, color: 'text-teal-600' },
          { label: 'Settled M-PESA', val: '99.8% Success', change: '+0.5%', up: true, color: 'text-emerald-700' },
        ].map((stat, i) => (
          <div key={i} className="bg-white/80 border border-emerald-100 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-2">{stat.label}</span>
            <span className={`text-xl font-black ${stat.color}`}>{stat.val}</span>
            <div className={`flex items-center gap-1 mt-2 text-xs font-bold ${stat.up ? 'text-emerald-600' : 'text-rose-500'}`}>
              {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {stat.change} vs last month
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-emerald-100 bg-white/60 relative">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="bg-emerald-50/80 border-b border-emerald-100 text-[10px] uppercase tracking-wider text-slate-600 font-bold sticky top-0 backdrop-blur-md z-10">
            <tr>
              <th className="p-3 font-semibold">Tx ID</th>
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Recipient</th>
              <th className="p-3 font-semibold text-right">KES Amount</th>
              <th className="p-3 font-semibold text-right">USD Equivalent</th>
              <th className="p-3 font-semibold text-right">M-PESA Ref</th>
              <th className="p-3 font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody className="text-xs font-medium text-slate-700 divide-y divide-emerald-50">
            {payouts.map((po) => (
              <tr 
                key={po.id} 
                onClick={() => setSelectedTx(po)}
                className="hover:bg-emerald-50/60 transition-colors group cursor-pointer"
              >
                <td className="p-3 font-mono text-slate-500 group-hover:text-emerald-700 transition-colors">{po.id}</td>
                <td className="p-3">{po.date}</td>
                <td className="p-3 text-emerald-800 font-bold">{po.recipient}</td>
                <td className="p-3 text-right font-mono font-bold">KSh {po.amountKsh.toLocaleString()}</td>
                <td className="p-3 text-right font-mono text-teal-700">${po.amountUsd.toLocaleString()}</td>
                <td className="p-3 text-right font-mono text-emerald-700">QFH{po.id.slice(-4).toUpperCase()}</td>
                <td className="p-3 text-center">
                  <FreshBadge variant={po.status === 'completed' ? 'success' : 'warning'}>{po.status}</FreshBadge>
                </td>
              </tr>
            ))}
            {Array.from({length: 15}).map((_, idx) => {
              const r = Math.random();
              const amountKsh = Math.floor(r * 100000) + 5000;
              const usd = (amountKsh / 145).toFixed(2);
              const isCompleted = r > 0.3;
              const mockTx = {
                id: `po-mock-${idx}`,
                date: `2026-07-${Math.floor(r*20)+1}`,
                recipient: `farmer-00${idx}`,
                amountKsh,
                amountUsd: parseFloat(usd),
                status: isCompleted ? 'completed' : 'processing'
              };

              return (
                <tr 
                  key={`mock-po-${idx}`} 
                  onClick={() => setSelectedTx(mockTx)}
                  className="hover:bg-emerald-50/30 transition-colors opacity-70 cursor-pointer"
                >
                  <td className="p-3 font-mono text-neutral-500">{mockTx.id}</td>
                  <td className="p-3 text-neutral-400">{mockTx.date}</td>
                  <td className="p-3 text-neutral-400">{mockTx.recipient}</td>
                  <td className="p-3 text-right font-mono text-neutral-400">KSh {amountKsh.toLocaleString()}</td>
                  <td className="p-3 text-right font-mono text-neutral-500">${usd}</td>
                  <td className="p-3 text-right font-mono text-neutral-500">QFH{idx}89X</td>
                  <td className="p-3 text-center">
                    <FreshBadge variant={isCompleted ? 'success' : 'warning'}>{isCompleted ? 'completed' : 'processing'}</FreshBadge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {(selectedTx || showLiveTransferDemo) && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative"
            >
              <button 
                onClick={() => {
                  setSelectedTx(null);
                  setShowLiveTransferDemo(false);
                }}
                className="absolute -top-3 -right-3 z-30 p-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-full shadow-xl hover:scale-105 transition-transform cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <CurrencyTransfer
                initialFromAmount={selectedTx ? selectedTx.amountUsd : 500}
                initialFromCurrency="USD"
                initialFromSymbol="$"
                initialFromAccount="Chase Corporate ••••4589"
                initialToAmount={selectedTx ? selectedTx.amountKsh : 65000}
                initialToCurrency="KES"
                initialToSymbol="KSh"
                initialToAccount={selectedTx ? `M-PESA (${selectedTx.recipient})` : "M-PESA Wakulima ••••4589"}
                transactionId={selectedTx ? `TXN-${selectedTx.id.toUpperCase()}` : "TXN-DAB3UL494"}
                exchangeRateText={selectedTx ? `1 USD = 130 KES` : "1 USD = 0.92 EUR"}
                autoStart={true}
                interactive={true}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </FreshCard>
  );
};
