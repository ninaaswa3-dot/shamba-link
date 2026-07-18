/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Landing from './pages/Landing';
import Marketplace from './pages/Marketplace';
import FarmerPortal from './pages/FarmerPortal';
import B2BHub from './pages/B2BHub';
import DeveloperSandbox from './pages/DeveloperSandbox';
import WalletPortal from './pages/WalletPortal';
import Sell from './pages/Sell';
import Dashboard from './pages/Dashboard';
import { useAppStore } from './store/useAppStore';

export default function App() {
  const isHydrating = useAppStore((state) => state.isHydrating);
  const hydrateFromCache = useAppStore((state) => state.hydrateFromCache);

  useEffect(() => {
    hydrateFromCache();
  }, [hydrateFromCache]);

  if (isHydrating) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-[10px] text-neutral-400 font-black tracking-widest uppercase">Restoring cache...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/platform" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalog" element={<Marketplace />} />
          <Route path="farmer" element={<FarmerPortal />} />
          <Route path="b2b" element={<B2BHub />} />
          <Route path="sandbox" element={<DeveloperSandbox />} />
          <Route path="wallet" element={<WalletPortal />} />
          <Route path="sell" element={<Sell />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
