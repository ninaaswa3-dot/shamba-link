import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, ShoppingBag, Sprout, Lock, X, ChevronRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter';
import { UserDropdown } from './UserDropdown';
import RoleNavTabs from '../nav/RoleNavTabs';
import DevToolsPanel from '../nav/DevToolsPanel';
import { useAppStore } from '../../store/useAppStore';

interface TopHeaderProps {
  setMobileOpen: (open: boolean) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ setMobileOpen }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const listings = useAppStore((state) => state.listings);
  const profiles = useAppStore((state) => state.profiles);
  const escrows = useAppStore((state) => state.escrows);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const setCrossTabContext = useAppStore((state) => state.setCrossTabContext);

  const activeProfile = profiles.find((p) => p.id === currentUserId);
  const activeRole = activeProfile?.role || 'buyer';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();

  const matchedListings = trimmed
    ? listings
        .filter(
          (l) =>
            l.title.toLowerCase().includes(trimmed) ||
            l.description?.toLowerCase().includes(trimmed) ||
            l.county?.toLowerCase().includes(trimmed)
        )
        .slice(0, 3)
    : [];

  const matchedProfiles = trimmed
    ? profiles
        .filter(
          (p) =>
            p.full_name.toLowerCase().includes(trimmed) ||
            p.county?.toLowerCase().includes(trimmed)
        )
        .slice(0, 3)
    : [];

  const matchedEscrows = trimmed
    ? escrows
        .filter(
          (e) =>
            e.title.toLowerCase().includes(trimmed) ||
            e.id.toLowerCase().includes(trimmed)
        )
        .slice(0, 2)
    : [];

  const hasResults =
    matchedListings.length > 0 || matchedProfiles.length > 0 || matchedEscrows.length > 0;

  const handleSelectListing = (listing: any) => {
    setCrossTabContext({ listingId: listing.id });
    setQuery('');
    setIsOpen(false);
    navigate('/platform/catalog');
  };

  const handleSelectProfile = (profile: any) => {
    setCrossTabContext({ farmerId: profile.id });
    setQuery('');
    setIsOpen(false);
    navigate('/platform/farmer');
  };

  const handleSelectEscrow = (escrow: any) => {
    setCrossTabContext({ escrowId: escrow.id });
    setQuery('');
    setIsOpen(false);
    navigate('/platform/wallet');
  };

  const handleAskAIWithQuery = () => {
    setCrossTabContext({ aiPrompt: `Agronomist inquiry regarding: ${query}` });
    setQuery('');
    setIsOpen(false);
    navigate('/platform/ai');
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-[80px] px-4 sm:px-6 bg-white/95 backdrop-blur-2xl border-b border-emerald-200/80 shadow-sm transition-colors font-sans">
      
      {/* Left Section: Mobile Sidebar Toggle & Universal Search */}
      <div className="flex items-center gap-3.5 flex-1 max-w-xl">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Command Search Bar */}
        <div ref={searchRef} className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
            <Search className="w-4.5 h-4.5 text-emerald-600" />
          </div>

          <input
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            placeholder="Search crops, verified farmers, escrow contracts..."
            className="w-full pl-11 pr-10 py-2.5 fresh-input text-xs sm:text-sm font-medium"
          />

          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Search Dropdown Overlay */}
          {isOpen && trimmed.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 agri-glass-card shadow-2xl overflow-hidden z-50 p-4 space-y-3">
              <button
                onClick={handleAskAIWithQuery}
                className="w-full p-3 rounded-xl bg-emerald-50/90 border border-emerald-200 text-emerald-900 font-bold text-xs flex items-center justify-between hover:bg-emerald-100/90 transition-all cursor-pointer min-h-[44px]"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span>Ask AI Agronomist about "{query}"</span>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-600" />
              </button>

              {matchedListings.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider px-2 block">
                    Marketplace Produce
                  </span>
                  {matchedListings.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => handleSelectListing(l)}
                      className="w-full p-2.5 rounded-xl hover:bg-emerald-50/60 flex items-center justify-between text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                          <ShoppingBag className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-900 block group-hover:text-emerald-700">
                            {l.title}
                          </span>
                          <span className="text-[11px] text-slate-500 block font-mono">
                            {l.county} • KES {l.price}/{l.unit}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              )}

              {matchedProfiles.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider px-2 block">
                    Verified Farmers &amp; Hubs
                  </span>
                  {matchedProfiles.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectProfile(p)}
                      className="w-full p-2.5 rounded-xl hover:bg-teal-50/60 flex items-center justify-between text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-xs">
                          <Sprout className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-900 block group-hover:text-emerald-700">
                            {p.full_name}
                          </span>
                          <span className="text-[11px] text-slate-500 block">
                            {p.county} County • {p.role}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              )}

              {matchedEscrows.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider px-2 block">
                    Escrow Contracts
                  </span>
                  {matchedEscrows.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => handleSelectEscrow(e)}
                      className="w-full p-2.5 rounded-xl hover:bg-amber-50/60 flex items-center justify-between text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">
                          <Lock className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-900 block group-hover:text-emerald-700">
                            {e.title}
                          </span>
                          <span className="text-[11px] text-slate-500 block font-mono">
                            KES {e.depositAmount.toLocaleString()} Locked
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              )}

              {!hasResults && (
                <div className="py-4 text-center text-xs text-slate-500 font-medium">
                  No direct matches found. Click "Ask AI Agronomist" above to query.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Middle Section: Desktop Role Navigation Tabs */}
      <RoleNavTabs activeRole={activeRole} />

      {/* Right Section: Utilities, Safeguard Badge, Notifications & Profile */}
      <div className="flex items-center gap-3">
        <div className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-bold shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>M-PESA Safeguard</span>
        </div>

        {/* Dev Tools Drawer Toggle */}
        <div className="hidden lg:block">
          <DevToolsPanel />
        </div>

        <NotificationCenter />
        <div className="h-6 w-px bg-slate-200/80 hidden sm:block" />
        <UserDropdown />
      </div>

    </header>
  );
};
