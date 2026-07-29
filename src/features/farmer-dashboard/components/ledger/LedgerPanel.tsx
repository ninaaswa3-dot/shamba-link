import React from 'react';
import { DollarSign, CreditCard, RefreshCw, Check } from 'lucide-react';
import { FreshCard } from '../ui/FreshCard';
import { FreshButton } from '../ui/FreshButton';

export interface LedgerPanelProps {
  balanceOwed: number;
  isOffline: boolean;
  syncQueueCount: number;
  onPayCommission: (amount: number) => void;
}

export const LedgerPanel: React.FC<LedgerPanelProps> = ({
  balanceOwed,
  isOffline,
  syncQueueCount,
  onPayCommission
}) => {
  const isBalanceCritical = balanceOwed <= -400;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FreshCard title="Owed Commission Balance" headerRight={<DollarSign className="w-5 h-5 text-gray-500" />}>
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="mb-4">
              <span className={`text-4xl font-black ${balanceOwed < 0 ? 'text-red-500' : 'text-gray-800'}`}>
                KES {balanceOwed.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500 ml-2 font-bold">owed</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-6 font-medium">
              Platform records 5% commission on deposit contracts. Settling balance unlocks posting capabilities when locked.
            </p>
          </div>

          {balanceOwed < 0 && (
            <FreshButton
              onClick={() => onPayCommission(Math.abs(balanceOwed))}
              disabled={isOffline}
              variant={isBalanceCritical ? 'danger' : 'primary'}
              className="w-full"
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Settle Ledger Balance
            </FreshButton>
          )}
        </div>
      </FreshCard>

      <FreshCard title="Offline Sync Queue" headerRight={<RefreshCw className={`w-5 h-5 ${isOffline ? 'text-amber-500 animate-spin' : 'text-gray-500'}`} />}>
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="mb-4">
              <span className="text-4xl font-black text-gray-800">
                {syncQueueCount}
              </span>
              <span className="text-sm text-gray-500 ml-2 font-bold">updates queued</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-6 font-medium">
              Edits or listings posted offline are saved inside IndexedDB and replay automatically when connection is established.
            </p>
          </div>

          <div className="p-3 border rounded-xl flex items-center justify-center text-sm font-semibold text-gray-600 bg-gray-50">
            {isOffline ? (
              <span className="flex items-center text-amber-600"><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Connection Offline</span>
            ) : (
              <span className="flex items-center text-green-600"><Check className="w-4 h-4 mr-2" /> Database Reconciled</span>
            )}
          </div>
        </div>
      </FreshCard>
    </div>
  );
};
