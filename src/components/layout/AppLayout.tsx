import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import OfflineBanner from '../OfflineBanner';
import MobileBottomBar from '../nav/MobileBottomBar';
import { useAppStore } from '../../store/useAppStore';
import { UniversalCheckoutModal } from '../UniversalCheckoutModal';

export const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const session = useAppStore((state) => state.session);

  const location = useLocation();

  // If unauthenticated and trying to access secure platform route (outside catalog)
  if (!session && location.pathname !== '/platform/catalog') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#EBF3EC] relative overflow-hidden font-sans">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.15),_transparent_50%)]" />
        
        <div className="agri-glass-card p-8 max-w-md w-full text-center space-y-6 z-10 shadow-2xl animate-scale-fade text-slate-900">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-emerald-200">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-display font-black text-slate-900 tracking-tight">Authentication Required</h2>
            <p className="text-slate-600 text-xs mt-2 font-medium leading-relaxed">
              Please authenticate to access farmer consoles, B2B wholesale tools, and digital wallet features on ShambaLink.
            </p>
          </div>
          <button
            onClick={() => (window.location.href = '/')}
            className="w-full glass-glow-button text-white font-bold text-sm py-3 rounded-xl transition-all cursor-pointer"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex font-sans bg-[#EBF3EC] text-slate-900 relative transition-colors duration-200">
      
      {/* Sidebar Navigation (Desktop with Automatic Hover Reveal) */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Shell Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header Bar */}
        <TopHeader setMobileOpen={setMobileOpen} />

        {/* Offline Banner */}
        <OfflineBanner />

        {/* Scrollable Page Outlet with Bottom Padding for Mobile Nav */}
        <main className={location.pathname.includes('/chat') || location.pathname.includes('/messages') ? "flex-1 overflow-hidden h-[calc(100vh-65px)] p-0" : "flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar pb-20 lg:pb-8"}>
          <div className={location.pathname.includes('/chat') || location.pathname.includes('/messages') ? "w-full h-full max-w-none" : "max-w-7xl mx-auto animate-fade-in"}>
            <Outlet />
          </div>
        </main>
        
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <MobileBottomBar />

      {/* Universal Cross-Tab Escrow Checkout Modal */}
      <UniversalCheckoutModal />

    </div>
  );
};

export default AppLayout;
