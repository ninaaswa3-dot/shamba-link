import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Landmark, CheckCircle, DollarSign, ArrowUpRight, 
  FileText, Play, Receipt, X, Network, Database, ArrowUpDown, RefreshCw
} from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import { PageHeader, KpiRow, WorkspaceSection } from '../components/workspace';
import { LedgerDashboardGrid } from '../features/escrow-ledger/components/LedgerDashboardGrid';
import { FreshButton } from '../core/design-system/fresh/FreshButton';
import { FreshBadge } from '../core/design-system/fresh/FreshBadge';
import CurrencyTransfer from '../components/CurrencyTransfer';

export default function WalletPortal() {
  const currentUserId = useAppStore((state) => state.currentUserId);
  const profiles = useAppStore((state) => state.profiles);
  const escrows = useAppStore((state) => state.escrows);
  const releaseEscrow = useAppStore((state) => state.releaseEscrow);

  const activeProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  const isFarmer = activeProfile.role === 'farmer';

  const [selectedReceiptTx, setSelectedReceiptTx] = useState<any | null>(null);
  const [confirmReleaseId, setConfirmReleaseId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'advanced' | 'contracts' | 'transfer'>('advanced');
  
  const [calcVolume, setCalcVolume] = useState('10');
  const [calcPrice, setCalcPrice] = useState('600');

  // Custom transfer simulator presets
  const [activeTransferPreset, setActiveTransferPreset] = useState<'usd-kes' | 'eur-kes' | 'usd-eur'>('usd-kes');

  const totalLocked = escrows.filter(e => e.status === 'locked').reduce((acc, c) => acc + c.depositAmount, 0);
  const totalReleased = escrows.filter(e => e.status === 'released').reduce((acc, c) => acc + c.depositAmount, 0);

  const compVolume = parseInt(calcVolume) || 0;
  const compPrice = parseFloat(calcPrice) || 0;
  const compTotal = compVolume * compPrice;
  const compFarmerShare = Math.round(compTotal * 0.95);
  const compPlatformFee = Math.round(compTotal * 0.05);

  return (
    <div className="text-slate-900 select-none animate-in fade-in duration-500 max-w-[1600px] mx-auto pb-12 font-sans">
      <PageHeader
        title="M-PESA Protected Wallet & Escrow"
        subtitle="Direct M-PESA payment safeguards, instant Wakulima payouts, and cross-border currency settlement"
        icon={Network}
      />

      <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-emerald-200/80 pb-4">
        <button
          onClick={() => setActiveTab('advanced')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'advanced' 
              ? 'bg-emerald-600 text-white shadow-md' 
              : 'bg-white text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200'
          }`}
        >
          <Database className="w-4 h-4" /> M-PESA Settlement Hub
        </button>
        <button
          onClick={() => setActiveTab('contracts')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'contracts' 
              ? 'bg-emerald-600 text-white shadow-md' 
              : 'bg-white text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200'
          }`}
        >
          <Landmark className="w-4 h-4" /> Active Harvest Escrows
        </button>
        <button
          onClick={() => setActiveTab('transfer')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'transfer' 
              ? 'bg-emerald-600 text-white shadow-md' 
              : 'bg-white text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200'
          }`}
        >
          <ArrowUpDown className="w-4 h-4" /> Currency Transfer Hub
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'advanced' ? (
          <motion.div
            key="advanced"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <KpiRow
              stats={[
                { icon: Landmark, label: 'Protected in Escrow', value: `KES ${totalLocked.toLocaleString()}`, hint: 'M-PESA Deposit Locked', tone: 'warning' },
                { icon: CheckCircle, label: 'Settled Wakulima Payouts', value: `KES ${totalReleased.toLocaleString()}`, hint: 'Direct M-PESA Transfer Complete', tone: 'success' },
                { icon: DollarSign, label: 'Available Balance', value: `KES ${Math.max(0, Math.round(activeProfile.balance || 0)).toLocaleString()}`, hint: 'Ready for Instant M-PESA Cashout', tone: 'success' },
              ]}
            />
            <LedgerDashboardGrid />
          </motion.div>
        ) : activeTab === 'contracts' ? (
          <motion.div
            key="contracts"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left column: Escrow Contracts List */}
              <div className="lg:col-span-8">
                <WorkspaceSection title="Active Escrow Bookings">
                  <div className="space-y-6">
                    {escrows.map((esc) => {
                      const isLocked = esc.status === 'locked';

                      return (
                        <div
                          key={esc.id}
                          className={`agri-glass-card p-6 transition-all duration-300 ${
                            isLocked ? 'border-l-4 border-l-emerald-500 shadow-md' : 'opacity-85'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-6">
                            <div>
                              <h4 className="font-display font-bold text-xl text-slate-900 mb-2">{esc.title}</h4>
                              <p className="text-xs text-slate-600 font-medium">
                                Settlement Date: <strong className="text-emerald-800 font-mono">{esc.readyDate}</strong> | Total Batch Value: <strong className="text-slate-900 font-mono">KES {esc.totalAmount.toLocaleString()}</strong>
                              </p>
                            </div>
                            <FreshBadge variant={isLocked ? 'success' : 'neutral'}>
                              {esc.status}
                            </FreshBadge>
                          </div>

                          <div className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200 flex justify-between items-center">
                            <div>
                              <span className="text-[11px] text-emerald-800 uppercase tracking-widest block font-bold mb-1">Locked Deposit</span>
                              <strong className="text-emerald-800 font-mono text-2xl font-black">KES {esc.depositAmount.toLocaleString()}</strong>
                            </div>

                            <div className="flex space-x-3">
                              <FreshButton
                                variant="outline"
                                icon={<FileText className="w-4 h-4" />}
                                onClick={() => setSelectedReceiptTx(esc)}
                              >
                                View Contract Record
                              </FreshButton>

                              {isLocked && !isFarmer && (
                                <FreshButton
                                  variant="primary"
                                  icon={<Play className="w-4 h-4" />}
                                  onClick={() => setConfirmReleaseId(esc.id)}
                                >
                                  Release Payout
                                </FreshButton>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </WorkspaceSection>
              </div>

              {/* Right column: Calculator & Split Simulator */}
              <div className="lg:col-span-4 space-y-8">
                <WorkspaceSection title="Liquidity & Financing">
                  <div className="agri-glass-card p-6">
                    <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0">
                        <Landmark className="w-6 h-6 text-emerald-700" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">Pre-approved Credit Limit</h4>
                        <p className="text-xl text-emerald-800 font-black font-mono mt-1">KES 15,000</p>
                        <p className="text-[11px] text-slate-600 leading-relaxed mt-2 font-medium">Based on historical smart contract settlement.</p>
                      </div>
                    </div>
                    <button className="w-full glass-glow-button py-3 text-xs font-bold rounded-xl flex justify-center items-center gap-2 cursor-pointer shadow-md">
                      <ArrowUpRight className="w-4 h-4 text-white" /> Request Capital Advance
                    </button>
                  </div>
                </WorkspaceSection>

                <WorkspaceSection title="Split Simulator">
                  <div className="agri-glass-card p-6">
                    <div className="space-y-4 text-xs font-bold text-slate-700">
                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-wider text-slate-600">Metric Tons (Volume):</label>
                        <input
                          type="number"
                          value={calcVolume}
                          onChange={(e) => setCalcVolume(e.target.value)}
                          className="w-full fresh-input text-xs font-mono font-bold"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-wider text-slate-600">Spot Price (KES):</label>
                        <input
                          type="number"
                          value={calcPrice}
                          onChange={(e) => setCalcPrice(e.target.value)}
                          className="w-full fresh-input text-xs font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div className="border-t border-emerald-100 mt-6 pt-5 space-y-3 text-xs font-bold text-slate-700">
                      <div className="flex justify-between items-center">
                        <span>Gross Settlement:</span>
                        <span className="text-slate-900 font-mono text-sm font-black">KES {compTotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-emerald-100 pb-3">
                        <span>Producer Allocation (95%):</span>
                        <span className="text-emerald-700 font-mono text-sm font-black">KES {compFarmerShare.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-1">
                        <span>Network Fee (5%):</span>
                        <span className="text-amber-800 font-mono font-bold">KES {compPlatformFee.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </WorkspaceSection>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="transfer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-6 space-y-6">
              <WorkspaceSection title="Cross-Border FX & Mobile Transfer Engine">
                <div className="agri-glass-card p-6 space-y-6">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Convert international trade payments (USD, EUR, GBP) into instant mobile money (M-PESA KES) or corporate bank settlements with real-time animated status tracking.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setActiveTransferPreset('usd-kes')}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTransferPreset === 'usd-kes'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      USD Export ➔ M-PESA KES
                    </button>
                    <button
                      onClick={() => setActiveTransferPreset('eur-kes')}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTransferPreset === 'eur-kes'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      EUR Trade ➔ M-PESA KES
                    </button>
                    <button
                      onClick={() => setActiveTransferPreset('usd-eur')}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTransferPreset === 'usd-eur'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      USD ➔ EUR Corporate
                    </button>
                  </div>

                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-xs space-y-2">
                    <div className="flex justify-between text-slate-700 font-semibold">
                      <span>Supported Rails:</span>
                      <span className="text-emerald-800 font-bold">M-PESA / SEPA / SWIFT</span>
                    </div>
                    <div className="flex justify-between text-slate-700 font-semibold">
                      <span>Settlement Speed:</span>
                      <span className="text-emerald-800 font-bold">Instant (&lt; 2 seconds)</span>
                    </div>
                  </div>
                </div>
              </WorkspaceSection>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              {activeTransferPreset === 'usd-kes' && (
                <CurrencyTransfer
                  key="usd-kes"
                  initialFromAmount={500}
                  initialFromCurrency="USD"
                  initialFromSymbol="$"
                  initialFromAccount="Chase Bank ••••4589"
                  initialToAmount={65000}
                  initialToCurrency="KES"
                  initialToSymbol="KSh"
                  initialToAccount="M-PESA Wakulima ••••7823"
                  exchangeRateText="1 USD = 130.00 KES"
                  transactionId="TXN-MPESA9481"
                  autoStart={true}
                  interactive={true}
                />
              )}

              {activeTransferPreset === 'eur-kes' && (
                <CurrencyTransfer
                  key="eur-kes"
                  initialFromAmount={450}
                  initialFromCurrency="EUR"
                  initialFromSymbol="€"
                  initialFromAccount="Deutsche Bank ••••1102"
                  initialToAmount={63900}
                  initialToCurrency="KES"
                  initialToSymbol="KSh"
                  initialToAccount="M-PESA Wakulima ••••9912"
                  exchangeRateText="1 EUR = 142.00 KES"
                  transactionId="TXN-EUR2KES88"
                  autoStart={true}
                  interactive={true}
                />
              )}

              {activeTransferPreset === 'usd-eur' && (
                <CurrencyTransfer
                  key="usd-eur"
                  initialFromAmount={500}
                  initialFromCurrency="USD"
                  initialFromSymbol="$"
                  initialFromAccount="Chase Bank ••••4589"
                  initialToAmount={460}
                  initialToCurrency="EUR"
                  initialToSymbol="€"
                  initialToAccount="Deutsche Bank ••••7823"
                  exchangeRateText="1 USD = 0.92 EUR"
                  transactionId="TXN-DAB3UL494"
                  autoStart={true}
                  interactive={true}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedReceiptTx && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="agri-glass-card w-full max-w-md overflow-hidden p-8 space-y-6 text-slate-900 rounded-[2rem] shadow-2xl"
            >
              <div className="flex justify-between items-start border-b border-emerald-100 pb-4">
                <div className="flex items-center gap-3 text-emerald-700">
                  <div className="p-2 bg-emerald-100 rounded-xl">
                    <Receipt className="w-5 h-5 text-emerald-700" />
                  </div>
                  <span className="font-bold text-xs uppercase tracking-wider">Escrow Contract Record</span>
                </div>
                <button 
                  onClick={() => setSelectedReceiptTx(null)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 font-semibold text-xs text-slate-700">
                <div className="text-center py-4 border-b border-emerald-100 bg-emerald-50/50 rounded-2xl">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-1">Contract Identifier</span>
                  <div className="font-mono text-base font-bold text-emerald-800">0x{selectedReceiptTx.id.toUpperCase()}...A9B2</div>
                </div>

                <div className="space-y-3 pt-1 px-1">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Produce Asset:</span>
                    <span className="text-slate-900 font-bold">{selectedReceiptTx.title}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Status:</span>
                    <span className="text-emerald-800 font-bold capitalize">{selectedReceiptTx.status}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Locked Amount:</span>
                    <strong className="text-slate-900 font-mono text-sm bg-emerald-100/70 border border-emerald-200 px-2.5 py-1 rounded-lg">KES {selectedReceiptTx.depositAmount.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Maturity Date:</span>
                    <strong className="text-slate-900 font-mono">{selectedReceiptTx.readyDate}</strong>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mt-5 text-[11px] text-emerald-800 leading-relaxed font-mono">
                  &gt; Escrow contract verified.<br />
                  &gt; GPS location &amp; harvest batch validated.<br />
                  &gt; Ready for Mobile Money release.
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={confirmReleaseId !== null}
        title="Execute Smart Contract Payout?"
        message="Are you sure you want to authorize the release of these funds? This action interacts with the routing network to instantly distribute 95% of the capital to the producer via mobile money and 5% to the protocol treasury."
        onConfirm={() => {
          if (confirmReleaseId) {
            releaseEscrow(confirmReleaseId);
            setConfirmReleaseId(null);
          }
        }}
        onCancel={() => setConfirmReleaseId(null)}
      />
    </div>
  );
}
