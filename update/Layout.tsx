import { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import ConflictDiffModal from './ConflictDiffModal';
import OfflineBanner from './OfflineBanner';
import { useAppStore } from '../store/useAppStore';
import {
  Wifi, WifiOff, RefreshCw, Cpu, LogOut, Key, Sprout, Bell, Wallet, Sun, Moon,
  MessageSquare, Send, X, Settings, Compass, LayoutDashboard, PackagePlus,
  Building2, Store, Check,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AuthModal from './AuthModal';
import { motion, AnimatePresence } from 'motion/react';

interface NavTab {
  id: string;
  path: string;
  label: string;
  icon: LucideIcon;
}

interface RoleGroup {
  id: 'buyer' | 'farmer' | 'b2b_buyer';
  label: string;
  blurb: string;
  icon: LucideIcon;
  tabs: NavTab[];
}

// Everything a person does on ShambaLink falls under one of three "modes."
// Previously these were 7 flat, equally-weighted nav items (including a
// Developer Sandbox tab visible to every farmer and buyer). Grouping by
// role means a farmer sees one destination — "Farmer" — with their actual
// workflow underneath it, instead of three unrelated top-level tabs.
const roleGroups: RoleGroup[] = [
  {
    id: 'buyer',
    label: 'Buyer',
    blurb: 'Browse produce and manage your wallet',
    icon: Store,
    tabs: [
      { id: 'catalog', path: '/platform/catalog', label: 'Discover', icon: Compass },
      { id: 'wallet', path: '/platform/wallet', label: 'Wallet', icon: Wallet },
    ],
  },
  {
    id: 'farmer',
    label: 'Farmer',
    blurb: 'Manage your farm, listings, and sales',
    icon: Sprout,
    tabs: [
      { id: 'dashboard', path: '/platform/dashboard', label: 'Overview', icon: LayoutDashboard },
      { id: 'farmer', path: '/platform/farmer', label: 'My Farm', icon: Sprout },
      { id: 'sell', path: '/platform/sell', label: 'Sell', icon: PackagePlus },
    ],
  },
  {
    id: 'b2b_buyer',
    label: 'B2B',
    blurb: 'Bulk requests and supplier quotes',
    icon: Building2,
    tabs: [{ id: 'b2b', path: '/platform/b2b', label: 'B2B Hub', icon: Building2 }],
  },
];

export default function Layout() {
  const isOffline = useAppStore((state) => state.isOffline);
  const setOfflineStatus = useAppStore((state) => state.setOfflineStatus);
  const syncQueue = useAppStore((state) => state.syncQueue);
  const userRole = useAppStore((state) => state.userRole);
  const setUserRole = useAppStore((state) => state.setUserRole);
  const lowPerformanceMode = useAppStore((state) => state.lowPerformanceMode);
  const setLowPerformanceMode = useAppStore((state) => state.setLowPerformanceMode);

  // Theme and store bindings
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);
  const clearAllNotifications = useAppStore((state) => state.clearAllNotifications);
  const chats = useAppStore((state) => state.chats);
  const sendChatMessage = useAppStore((state) => state.sendChatMessage);
  const showChatHub = useAppStore((state) => state.showChatHub);
  const setShowChatHub = useAppStore((state) => state.setShowChatHub);
  const activeChatId = useAppStore((state) => state.activeChatId);
  const setActiveChatId = useAppStore((state) => state.setActiveChatId);
  const listings = useAppStore((state) => state.listings);
  const requestMpesaPayment = useAppStore((state) => state.requestMpesaPayment);
  const addEscrowContract = useAppStore((state) => state.addEscrowContract);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showRoleSwitch, setShowRoleSwitch] = useState(false);
  const [chatMessageText, setChatMessageText] = useState('');

  // Sync theme class
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  // Auth Store Connections
  const session = useAppStore((state) => state.session);
  const signOut = useAppStore((state) => state.signOut);
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);

  const activeProfile = profiles.find((p) => p.id === currentUserId);
  const pendingConflicts = useAppStore((state) => state.pendingConflicts);
  const resolveConflicts = useAppStore((state) => state.resolveConflicts);

  const navigate = useNavigate();
  const location = useLocation();

  // Developer Sandbox intentionally has no nav entry — it's reachable at
  // /platform/sandbox directly (App.tsx routing is unchanged), but only
  // surfaced in the UI for accounts explicitly in the 'sandbox' role, via
  // the Settings menu below. Regular farmers/buyers never see it.
  const isDeveloperAccount = activeProfile?.role === 'sandbox';

  const activeGroup =
    roleGroups.find((g) => g.tabs.some((t) => t.path === location.pathname)) ||
    roleGroups.find((g) => g.id === userRole) ||
    roleGroups[0];

  // Keep userRole in sync with whichever group's route is active.
  useEffect(() => {
    const matched = roleGroups.find((g) => g.tabs.some((t) => t.path === location.pathname));
    if (matched && userRole !== matched.id) {
      setUserRole(matched.id);
    }
  }, [location.pathname]);

  const handleGroupSelect = (group: RoleGroup) => {
    setUserRole(group.id);
    navigate(group.tabs[0].path);
    setShowRoleSwitch(false);
  };

  const handleTabSelect = (group: RoleGroup, tab: NavTab) => {
    setUserRole(group.id);
    navigate(tab.path);
  };

  return (
    <div className="min-h-screen text-[#f3f4f6] font-sans selection:bg-emerald-500/30 transition-all duration-300 relative overflow-hidden">
      {/* Dynamic Blueprint Mesh Grid Background Overlay */}
      <div className="blueprint-grid" />
      <div className="grain-overlay" />

      {/* Ambient Moving Glow Backdrops */}
      {!lowPerformanceMode && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-[10%] -left-[10%] w-[55%] h-[55%] rounded-full bg-emerald-500/[0.04] blur-[140px] animate-ambient-slow" />
          <div className="absolute top-[35%] -right-[15%] w-[50%] h-[50%] rounded-full bg-green-500/[0.03] blur-[120px] animate-ambient-slow" />
          <div className="absolute -bottom-[10%] left-[15%] w-[45%] h-[45%] rounded-full bg-emerald-500/[0.03] blur-[130px] animate-ambient-slow" />
        </div>
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        <OfflineBanner />

        {/* Frosted Glass Header */}
        <header
          className={`sticky top-0 z-50 transition-all duration-300 border-b border-white/5 ${
            lowPerformanceMode ? 'bg-[#0b0f19] shadow-lg' : 'bg-[#030712]/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 h-18 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 shrink-0 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 animate-float">
                <Sprout className="w-5.5 h-5.5 text-slate-950 font-bold" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-white select-none" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                Shamba<span className="text-emerald-450 text-glow-green">Link</span>
              </h1>
            </Link>

            {/* Role Mode Switcher — 3 items, not 7 */}
            <div className="hidden lg:flex items-center bg-[#111827]/80 p-1 rounded-full border border-white/5 relative">
              {roleGroups.map((group) => {
                const isActive = activeGroup.id === group.id;
                const Icon = group.icon;
                return (
                  <button
                    key={group.id}
                    onClick={() => handleGroupSelect(group)}
                    className={`relative px-4 py-2 text-xs font-bold rounded-full transition-colors duration-300 z-10 cursor-pointer flex items-center space-x-1.5 ${
                      isActive ? 'text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeRoleGroup"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full -z-10 shadow-lg shadow-emerald-500/20"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5" />
                    <span>{group.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Status & Actions */}
            <div className="flex items-center space-x-2.5 shrink-0">
              {/* Sync status — real, user-relevant state, kept visible rather than tucked away */}
              {syncQueue.length > 0 && (
                <div className="hidden sm:flex items-center space-x-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full px-3 py-1.5 text-[10px] font-extrabold animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{syncQueue.length} Queued</span>
                </div>
              )}

              {/* Theme Toggle — kept as a persistent top-level action since outdoor
                  sunlight legibility is a real, frequent need, not a niche setting */}
              <button
                onClick={toggleTheme}
                className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all cursor-pointer"
                title={theme === 'dark' ? 'Switch to Outdoor Sunlight Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-emerald-500" />}
              </button>

              {/* Chat Hub */}
              <button
                onClick={() => {
                  setShowChatHub(!showChatHub);
                  setShowInbox(false);
                  setShowSettings(false);
                }}
                className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all relative cursor-pointer"
                title="Direct Messages"
              >
                <MessageSquare className="w-4 h-4" />
                {chats.some((c) => c.messages.length > 0) && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-450 rounded-full border border-[#030712]" />
                )}
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowInbox(!showInbox);
                    setShowChatHub(false);
                    setShowSettings(false);
                  }}
                  className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all relative cursor-pointer"
                  aria-label="Toggle notifications menu"
                >
                  <Bell className="w-4 h-4" />
                  {notifications.filter((n) => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 font-black text-xs rounded-full flex items-center justify-center border border-[#030712]">
                      {notifications.filter((n) => !n.read).length}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {showInbox && (
                    <div className="absolute right-0 mt-3.5 w-80 glass-panel rounded-2xl p-4 border border-white/10 shadow-2xl z-50 text-white space-y-3">
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="text-xs font-black text-neutral-400 uppercase tracking-widest">Inbox Notifications</span>
                        {notifications.length > 0 && (
                          <button
                            onClick={clearAllNotifications}
                            className="text-xs text-neutral-450 hover:text-white cursor-pointer font-bold bg-transparent border-none"
                          >
                            Clear All
                          </button>
                        )}
                      </div>

                      {notifications.length === 0 ? (
                        <p className="text-xs text-neutral-500 text-center py-6 font-semibold animate-fade-in">Your inbox is empty.</p>
                      ) : (
                        <div className="space-y-3.5 max-h-60 overflow-y-auto pr-1">
                          {notifications.map((notif) => (
                            <div
                              key={notif.id}
                              onClick={() => markNotificationRead(notif.id)}
                              className={`p-2.5 rounded-xl border border-white/5 bg-[#030712]/40 hover:bg-[#030712]/80 transition-colors cursor-pointer space-y-1 relative ${
                                notif.read ? 'opacity-65' : ''
                              }`}
                            >
                              {!notif.read && <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />}
                              <h5 className="font-extrabold text-[11px] text-white pr-3">{notif.title}</h5>
                              <p className="text-[10px] text-neutral-400 leading-normal font-semibold">{notif.description}</p>
                              <span className="text-[8px] text-neutral-600 block pt-0.5">{notif.timestamp}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Settings — houses the offline/eco simulation toggles (dev & demo
                  tools) that used to sit permanently in the header, plus the
                  Developer Sandbox link for accounts that actually need it. */}
              <div className="relative hidden lg:block">
                <button
                  onClick={() => {
                    setShowSettings(!showSettings);
                    setShowInbox(false);
                    setShowChatHub(false);
                  }}
                  className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all cursor-pointer"
                  title="Settings & simulation tools"
                >
                  <Settings className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {showSettings && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="absolute right-0 mt-3.5 w-72 glass-panel rounded-2xl p-3 border border-white/10 shadow-2xl z-50 text-white space-y-2"
                    >
                      <span className="text-xs font-black text-neutral-400 uppercase tracking-widest px-1">Simulation & Settings</span>

                      <button
                        onClick={() => setOfflineStatus(!isOffline)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          isOffline ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-gray-900/60 text-gray-300 border-white/5'
                        }`}
                      >
                        <span className="flex items-center space-x-2">
                          {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
                          <span>Connection simulator</span>
                        </span>
                        <span>{isOffline ? 'Offline' : 'Online'}</span>
                      </button>

                      <button
                        onClick={() => setLowPerformanceMode(!lowPerformanceMode)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          lowPerformanceMode ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-gray-900/60 text-gray-300 border-white/5'
                        }`}
                      >
                        <span className="flex items-center space-x-2">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>Graphics mode</span>
                        </span>
                        <span>{lowPerformanceMode ? 'Eco' : 'High'}</span>
                      </button>

                      {isDeveloperAccount && (
                        <button
                          onClick={() => {
                            navigate('/platform/sandbox');
                            setShowSettings(false);
                          }}
                          className="w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl border border-white/5 bg-gray-900/60 text-gray-300 hover:text-white text-xs font-bold cursor-pointer"
                        >
                          <Cpu className="w-3.5 h-3.5" />
                          <span>Developer Sandbox</span>
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* User Session Profile widget */}
              {session ? (
                <div className="flex items-center space-x-2">
                  <div className="hidden sm:flex items-center space-x-2 bg-gray-900/90 rounded-full px-4 py-2 border border-white/5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] font-black text-slate-950">
                      {activeProfile?.full_name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="text-xs font-bold text-white max-w-[120px] truncate">{activeProfile?.full_name || 'User'}</span>
                  </div>
                  <button
                    onClick={signOut}
                    className="p-2.5 bg-gray-900/90 hover:bg-rose-950/40 text-neutral-450 hover:text-rose-400 rounded-full border border-white/5 transition-all cursor-pointer"
                    aria-label="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2 px-5 rounded-full text-xs transition-all flex items-center space-x-1.5 shadow-lg shadow-emerald-500/10 hover:scale-[1.03] active:scale-95 cursor-pointer"
                >
                  <Key className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>

          {/* Contextual sub-nav strip — only shown when the active mode has
              more than one destination, so B2B (a single hub) shows nothing
              extra while Farmer mode shows its 3 workspaces. */}
          {activeGroup.tabs.length > 1 && (
            <div className="hidden lg:flex justify-center border-t border-white/5 bg-[#05070c]/70 py-2">
              <div className="flex items-center bg-[#111827]/60 p-1 rounded-full border border-white/5 space-x-0.5">
                {activeGroup.tabs.map((tab) => {
                  const isActive = location.pathname === tab.path;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabSelect(activeGroup, tab)}
                      className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-[11px] font-bold rounded-full transition-all cursor-pointer ${
                        isActive ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25' : 'text-neutral-450 hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </header>

        {/* Mobile header row — condensed to the essentials */}
        <div className="lg:hidden bg-gray-950/90 backdrop-blur-md border-b border-white/5 px-3 py-2.5 flex items-center justify-between">
          <span className="text-xs font-black text-neutral-400 uppercase tracking-widest">{activeGroup.label} mode</span>
          <div className="flex items-center space-x-2">
            {syncQueue.length > 0 && (
              <span className="flex items-center space-x-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full px-2 py-1 text-[9px] font-extrabold">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>{syncQueue.length}</span>
              </span>
            )}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 bg-gray-900/90 text-neutral-400 rounded-full border border-white/5 cursor-pointer"
              aria-label="Settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
            <button onClick={toggleTheme} className="p-2 bg-gray-900/90 text-neutral-400 rounded-full border border-white/5 cursor-pointer" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-emerald-500" />}
            </button>
          </div>
        </div>

        {/* Mobile settings panel (shared state with desktop popover) */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gray-950/95 border-b border-white/5 px-3 py-3 space-y-2 overflow-hidden"
            >
              <button
                onClick={() => setOfflineStatus(!isOffline)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold ${
                  isOffline ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-gray-900/60 text-gray-300 border-white/5'
                }`}
              >
                <span className="flex items-center space-x-2">
                  {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
                  <span>Connection simulator</span>
                </span>
                <span>{isOffline ? 'Offline' : 'Online'}</span>
              </button>
              <button
                onClick={() => setLowPerformanceMode(!lowPerformanceMode)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold ${
                  lowPerformanceMode ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-gray-900/60 text-gray-300 border-white/5'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Graphics mode</span>
                </span>
                <span>{lowPerformanceMode ? 'Eco' : 'High'}</span>
              </button>
              {isDeveloperAccount && (
                <button
                  onClick={() => {
                    navigate('/platform/sandbox');
                    setShowSettings(false);
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl border border-white/5 bg-gray-900/60 text-gray-300 text-xs font-bold"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Developer Sandbox</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full pb-24 lg:pb-8">
          {!session && location.pathname !== '/platform/catalog' && location.pathname !== '/platform' ? (
            <div className="py-16 text-center glass-panel rounded-3xl space-y-6 flex flex-col items-center justify-center p-6 border border-white/10 max-w-md mx-auto z-10 relative">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Key className="w-6 h-6 text-emerald-400 animate-float" />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm text-white font-extrabold">Authentication Required</p>
                <p className="text-xs text-neutral-450 font-semibold leading-relaxed">
                  Please sign in to access the Farmer, B2B, Wallet, or Sandbox tools.
                </p>
              </div>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="text-xs font-black bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 px-6 py-2.5 rounded-full transition-all cursor-pointer shadow-md shadow-emerald-500/10"
              >
                Sign In / Sign Up
              </button>
            </div>
          ) : (
            <Outlet />
          )}
        </main>

        {/* Mobile bottom tab bar — icons, not scrolling text pills. Shows the
            active mode's own destinations plus a mode-switch button. */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#05070c]/95 backdrop-blur-xl border-t border-white/5 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] flex items-center justify-around">
          <button
            onClick={() => setShowRoleSwitch(!showRoleSwitch)}
            className="flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-xl text-neutral-400 cursor-pointer min-w-[56px]"
          >
            <activeGroup.icon className="w-5 h-5" />
            <span className="text-[9px] font-bold">{activeGroup.label}</span>
          </button>

          {activeGroup.tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabSelect(activeGroup, tab)}
                className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-xl cursor-pointer min-w-[56px] ${
                  isActive ? 'text-emerald-400' : 'text-neutral-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[9px] font-bold">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile role-switch panel, anchored above the bottom bar */}
        <AnimatePresence>
          {showRoleSwitch && (
            <>
              <div className="lg:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setShowRoleSwitch(false)} />
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                className="lg:hidden fixed bottom-[calc(4.25rem+env(safe-area-inset-bottom))] inset-x-3 z-50 glass-panel rounded-2xl p-2 space-y-1 border border-white/10 shadow-2xl"
              >
                {roleGroups.map((group) => {
                  const Icon = group.icon;
                  const isActive = activeGroup.id === group.id;
                  return (
                    <button
                      key={group.id}
                      onClick={() => handleGroupSelect(group)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl cursor-pointer ${
                        isActive ? 'bg-emerald-500/15 border border-emerald-500/25' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center space-x-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-neutral-400'}`} />
                        <span className="text-left">
                          <span className="block text-xs font-black text-white">{group.label}</span>
                          <span className="block text-[10px] text-neutral-450 font-semibold">{group.blurb}</span>
                        </span>
                      </span>
                      {isActive && <Check className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Auth Modal Popup */}
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

        {/* Sync Conflict Resolution Overlay */}
        <ConflictDiffModal
          isOpen={pendingConflicts.length > 0}
          conflicts={pendingConflicts}
          onResolve={(res) => resolveConflicts(res)}
          onClose={() => useAppStore.setState({ pendingConflicts: [] })}
        />

        {/* Simulated Chat Hub Drawer */}
        <AnimatePresence>
          {showChatHub && (
            <div className="fixed inset-0 z-50 flex justify-end">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowChatHub(false)}
                className="fixed inset-0 drawer-backdrop z-40"
              />

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full max-w-md bg-[#080a0f] border-l border-white/10 h-full relative z-50 shadow-2xl p-6 flex flex-col justify-between overflow-hidden text-white"
                role="dialog"
                aria-modal="true"
              >
                <div className="flex flex-col h-full justify-between">
                  <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
                    <div>
                      <span className="text-xs font-black text-emerald-450 uppercase tracking-widest text-glow-green">Messages Hub</span>
                      <h3 className="font-extrabold text-white text-base leading-snug mt-0.5">
                        {activeChatId ? 'Conversation Thread' : 'Recent Chats'}
                      </h3>
                    </div>
                    <button
                      onClick={() => {
                        if (activeChatId) {
                          setActiveChatId(null);
                        } else {
                          setShowChatHub(false);
                        }
                      }}
                      className="p-1.5 rounded-full bg-gray-900 border border-white/5 text-neutral-450 hover:text-white transition-all cursor-pointer"
                    >
                      {activeChatId ? 'Back' : <X className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto pr-1">
                    {!activeChatId ? (
                      chats.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 space-y-3 text-center">
                          <MessageSquare className="w-8 h-8 text-neutral-600 animate-float" />
                          <p className="text-xs text-neutral-500 font-bold">No active conversations yet.</p>
                          <p className="text-xs text-neutral-600 max-w-[200px]">Go to the produce marketplace to send direct messages to local farmers.</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {chats.map((chat) => {
                            const farmerProfile = profiles.find((p) => p.id === chat.farmer_id);
                            const buyerProfile = profiles.find((p) => p.id === chat.buyer_id);
                            const otherProfile = currentUserId === chat.buyer_id ? farmerProfile : buyerProfile;
                            const lastMsg = chat.messages[chat.messages.length - 1];

                            return (
                              <div
                                key={chat.id}
                                onClick={() => setActiveChatId(chat.id)}
                                className="p-3 bg-gray-950/60 hover:bg-[#030712] border border-white/5 rounded-2xl flex items-center justify-between cursor-pointer transition-all hover:translate-x-1"
                              >
                                <div className="flex items-center space-x-3">
                                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-xs font-black text-slate-950">
                                    {otherProfile?.full_name?.charAt(0).toUpperCase() || 'U'}
                                  </div>
                                  <div>
                                    <h4 className="text-xs font-black text-white">{otherProfile?.full_name || 'System User'}</h4>
                                    <p className="text-xs text-neutral-450 truncate max-w-[200px] mt-0.5">{lastMsg ? lastMsg.text : 'No messages yet'}</p>
                                  </div>
                                </div>
                                <span className="text-xs text-neutral-600 font-semibold">{chat.listing_id ? 'Store' : 'General'}</span>
                              </div>
                            );
                          })}
                        </div>
                      )
                    ) : (
                      (() => {
                        const chat = chats.find((c) => c.id === activeChatId);
                        if (!chat) return null;
                        const farmerProfile = profiles.find((p) => p.id === chat.farmer_id);
                        const buyerProfile = profiles.find((p) => p.id === chat.buyer_id);
                        const otherProfile = currentUserId === chat.buyer_id ? farmerProfile : buyerProfile;

                        return (
                          <div className="flex flex-col h-full justify-between overflow-hidden">
                            <div className="space-y-2 mb-3">
                              <div className="bg-[#030712]/50 border border-white/5 p-2.5 rounded-xl text-center text-xs text-neutral-400 font-semibold flex items-center justify-between">
                                <span>
                                  Chatting with <strong className="text-emerald-450 font-extrabold">{otherProfile?.full_name}</strong>
                                </span>
                                <span className="text-[10px] bg-gray-950 px-2 py-0.5 border border-white/5 text-neutral-400 rounded uppercase font-black">{otherProfile?.county}</span>
                              </div>

                              {(() => {
                                const listing = listings.find((l) => l.id === chat.listing_id);
                                if (!listing) return null;
                                return (
                                  <div className="p-3 bg-gray-950/70 border border-white/5 rounded-2xl flex items-center justify-between text-xs">
                                    <div className="flex items-center space-x-2.5">
                                      <img src={listing.image_url} alt="" className="w-8 h-8 rounded-lg object-cover border border-white/5" />
                                      <div>
                                        <h5 className="font-extrabold text-white text-[11px] truncate max-w-[150px]">{listing.title}</h5>
                                        <p className="text-[10px] text-emerald-455">
                                          KES {listing.price} / {listing.unit}
                                        </p>
                                      </div>
                                    </div>

                                    {activeProfile?.role === 'farmer' && listing.listing_type === 'project' && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const deposit = Math.round(listing.price * listing.quantity * 0.2);
                                          requestMpesaPayment(chat.id, deposit);
                                        }}
                                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-2.5 py-1.5 rounded-lg text-[10px] cursor-pointer"
                                      >
                                        Request Deposit
                                      </button>
                                    )}
                                  </div>
                                );
                              })()}
                            </div>

                            <div className="flex-1 space-y-3 overflow-y-auto pr-1 pb-4 flex flex-col min-h-[220px]">
                              {chat.messages.map((msg) => {
                                const isSelf = msg.sender_id === currentUserId;
                                const isSystem = msg.sender_id === 'system';
                                const isMpesaRequest = msg.text.includes('[M-PESA PAYMENT REQUEST]');

                                if (isSystem) {
                                  return (
                                    <div key={msg.id} className="text-xs text-neutral-500 italic text-center py-1">
                                      {msg.text}
                                    </div>
                                  );
                                }

                                return (
                                  <div key={msg.id} className={`flex flex-col space-y-1 ${isSelf ? 'self-end' : 'self-start'} max-w-[80%]`}>
                                    <div
                                      className={`p-3 rounded-2xl text-xs font-semibold leading-relaxed ${
                                        isSelf ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-bold rounded-tr-none' : 'bg-gray-950 border border-white/5 text-white rounded-tl-none'
                                      }`}
                                    >
                                      {msg.text}
                                    </div>

                                    {isMpesaRequest && !isSelf && (
                                      <div className="p-2.5 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-2 mt-1">
                                        <p className="text-[10px] text-neutral-300 font-semibold leading-relaxed">
                                          Unlock and secure this batch deposit immediately using simulated mobile Safaricom escrow:
                                        </p>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const match = msg.text.match(/KES\s+(\d+)/);
                                            const depositAmt = match ? parseInt(match[1]) : 3600;
                                            const listing = listings.find((l) => l.id === chat.listing_id);

                                            addEscrowContract({
                                              title: `Booking: ${listing?.title || 'Produce Batch'}`,
                                              totalAmount: (listing?.price || 600) * (listing?.quantity || 150),
                                              depositAmount: depositAmt,
                                              farmerId: chat.farmer_id,
                                              buyerId: chat.buyer_id,
                                              readyDate: listing?.ready_date || 'Future',
                                              status: 'locked',
                                            });

                                            sendChatMessage(chat.id, `[System]: M-Pesa Booking deposit of KES ${depositAmt} settled. Escrow contract secured!`, 'system');
                                          }}
                                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-1.5 rounded-lg text-[10px] cursor-pointer text-center"
                                        >
                                          Confirm & Lock Escrow
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                if (!chatMessageText.trim()) return;
                                sendChatMessage(chat.id, chatMessageText.trim(), currentUserId);
                                setChatMessageText('');
                              }}
                              className="flex items-center space-x-2 border-t border-white/5 pt-3 mt-2"
                            >
                              <input
                                type="text"
                                placeholder="Type your message..."
                                value={chatMessageText}
                                onChange={(e) => setChatMessageText(e.target.value)}
                                className="flex-1 premium-input rounded-xl px-4 py-2.5 text-xs font-semibold"
                              />
                              <button type="submit" className="p-2.5 bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 rounded-xl cursor-pointer hover:from-emerald-400 hover:to-green-500 transition-colors shrink-0">
                                <Send className="w-4 h-4" />
                              </button>
                            </form>
                          </div>
                        );
                      })()
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
