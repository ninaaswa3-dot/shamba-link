/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import Landing from './pages/Landing';
import { useAppStore } from './store/useAppStore';
import { Loader } from './core/design-system/atoms/Loader';
import { syncManager } from './core/sync/SyncManager';

// Lazy loading feature modules for massive codebase optimization
const Marketplace = lazy(() => import('./pages/Marketplace'));
const FarmerPortal = lazy(() => import('./pages/FarmerPortal'));
const B2BHub = lazy(() => import('./pages/B2BHub'));
const DeveloperSandbox = lazy(() => import('./pages/DeveloperSandbox'));
const WalletPortal = lazy(() => import('./pages/WalletPortal'));
const Sell = lazy(() => import('./pages/Sell'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ChatPortal = lazy(() => import('./pages/ChatPortal'));

// New Enterprise Feature Slices
const AI_Agronomist = lazy(() => import('./features/ai-agronomist/components/AIMultiModalChat').then(m => ({ default: m.AIMultiModalChat })));
const RFQBuilder = lazy(() => import('./features/b2b-procurement/components/RFQBuilder').then(m => ({ default: m.RFQBuilder })));
const FleetTracker = lazy(() => import('./features/logistics/components/FleetTracker').then(m => ({ default: m.FleetTracker })));
const LedgerExplorer = lazy(() => import('./features/escrow-ledger/components/BlockchainExplorerUI').then(m => ({ default: () => <m.BlockchainExplorerUI contractId="MAVUNO-0x982" totalValueLocked={450000} status="locked" transactions={[]} /> })));

const FallbackLoader = () => (
  <div className="flex-1 flex items-center justify-center min-h-[500px]">
    <Loader size="lg" variant="orbit" color="primary" text="Loading ShambaLink module..." />
  </div>
);

export default function App() {
  const isHydrating = useAppStore((state) => state.isHydrating);
  const hydrateFromCache = useAppStore((state) => state.hydrateFromCache);

  useEffect(() => {
    hydrateFromCache();
    // Initialize Offline Sync Engine
    syncManager; 
  }, [hydrateFromCache]);

  if (isHydrating) {
    return (
      <div className="min-h-screen bg-[#EBF3EC] text-slate-900 flex flex-col items-center justify-center">
        <Loader size="xl" variant="shimmer" text="Restoring ShambaLink local cache..." />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<FallbackLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/platform" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="catalog" element={<Marketplace />} />
            <Route path="farmer" element={<FarmerPortal />} />
            <Route path="b2b" element={<B2BHub />} />
            <Route path="sandbox" element={<DeveloperSandbox />} />
            <Route path="wallet" element={<WalletPortal />} />
            <Route path="sell" element={<Sell />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="chat" element={<ChatPortal />} />
            <Route path="messages" element={<ChatPortal />} />
            
            {/* Enterprise Feature Routes */}
            <Route path="ai" element={<AI_Agronomist />} />
            <Route path="procurement/rfq" element={<RFQBuilder />} />
            <Route path="logistics/fleet" element={<FleetTracker vehicles={[]} center={[-1.2921, 36.8219]} />} />
            <Route path="escrow" element={<LedgerExplorer />} />
            
            <Route path="*" element={<Navigate to="/platform" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
