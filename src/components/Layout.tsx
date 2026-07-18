import { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import ConflictDiffModal from './ConflictDiffModal';
import OfflineBanner from './OfflineBanner';
import { useAppStore } from '../store/useAppStore';
import { Wifi, WifiOff, RefreshCw, Cpu, User, LogOut, Key, Sparkles, Sprout, Bell, Wallet, Sun, Moon, MessageSquare, Send, X } from 'lucide-react';
import AuthModal from './AuthModal';
import { motion, AnimatePresence } from 'motion/react';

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
  const createChat = useAppStore((state) => state.createChat);
  const showChatHub = useAppStore((state) => state.showChatHub);
  const setShowChatHub = useAppStore((state) => state.setShowChatHub);
  const activeChatId = useAppStore((state) => state.activeChatId);
  const setActiveChatId = useAppStore((state) => state.setActiveChatId);
  const listings = useAppStore((state) => state.listings);
  const requestMpesaPayment = useAppStore((state) => state.requestMpesaPayment);
  const addEscrowContract = useAppStore((state) => state.addEscrowContract);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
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

  const activeProfile = profiles.find(p => p.id === currentUserId);
  const pendingConflicts = useAppStore((state) => state.pendingConflicts);
  const resolveConflicts = useAppStore((state) => state.resolveConflicts);

  const navigate = useNavigate();
  const location = useLocation();

  const roles = [
    { id: 'catalog', path: '/platform/catalog', label: 'Consumer Catalog', roleId: 'buyer' as const },
    { id: 'farmer', path: '/platform/farmer', label: 'Farmer Portal', roleId: 'farmer' as const },
    { id: 'dashboard', path: '/platform/dashboard', label: 'Seller Console', roleId: 'farmer' as const },
    { id: 'sell', path: '/platform/sell', label: 'Sell Produce', roleId: 'farmer' as const },
    { id: 'b2b', path: '/platform/b2b', label: 'B2B Hub', roleId: 'b2b_buyer' as const },
    { id: 'wallet', path: '/platform/wallet', label: 'Digital Wallet', roleId: 'buyer' as const },
    { id: 'sandbox', path: '/platform/sandbox', label: 'Developer Sandbox', roleId: 'sandbox' as const },
  ] as const;

  // Sync state userRole with active route path
  useEffect(() => {
    const activeRoute = roles.find(r => location.pathname === r.path);
    if (activeRoute && userRole !== activeRoute.roleId) {
      setUserRole(activeRoute.roleId);
    }
  }, [location.pathname]);

  const handleTabClick = (tab: typeof roles[number]) => {
    setUserRole(tab.roleId);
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
        <header className={`sticky top-0 z-50 transition-all duration-300 border-b border-white/5 ${
          lowPerformanceMode 
            ? 'bg-[#0b0f19] shadow-lg' 
            : 'bg-[#030712]/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
        }`}>
          {/* Top highlight line — premium glass edge */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 h-18 flex items-center justify-between gap-4">
            
            {/* Logo with Green Leaf Icon */}
            <Link to="/" className="flex items-center space-x-2 shrink-0 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 animate-float">
                <Sprout className="w-5.5 h-5.5 text-slate-950 font-bold" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-white select-none" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                Shamba<span className="text-emerald-450 text-glow-green">Link</span>
              </h1>
            </Link>
            
            {/* Unified Navigation Role Switcher (Sliding Pill Indicator) */}
            <div className="hidden lg:flex items-center bg-[#111827]/80 p-1 rounded-full border border-white/5 relative">
              {roles.map((tab) => {
                const isActive = location.pathname === tab.path;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab)}
                    className={`relative px-4 py-2 text-xs font-bold rounded-full transition-colors duration-300 z-10 cursor-pointer ${
                      isActive ? 'text-slate-950 font-black' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeRoleTab"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full -z-10 shadow-lg shadow-emerald-500/20"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
   
            {/* Quick Simulation controls & Status Actions */}
            <div className="flex items-center space-x-3 shrink-0">
              
              {/* Quick Network simulation & Toggles */}
              <div className="hidden lg:flex items-center space-x-2">
                {/* Online/Offline Simulator */}
                <button
                  onClick={() => setOfflineStatus(!isOffline)}
                  className={`p-2 rounded-xl transition-all border text-xs flex items-center space-x-1.5 font-bold cursor-pointer ${
                    isOffline 
                      ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}
                  title={isOffline ? 'Switch Online' : 'Switch Offline'}
                >
                  {isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
                  <span className="text-[10px]">{isOffline ? 'Offline' : 'Online'}</span>
                </button>
   
                {/* Performance Mode Switch */}
                <button
                  onClick={() => setLowPerformanceMode(!lowPerformanceMode)}
                  className={`p-2 rounded-xl transition-all border text-xs flex items-center space-x-1.5 font-bold cursor-pointer ${
                    lowPerformanceMode 
                      ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                      : 'bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600'
                  }`}
                  title={lowPerformanceMode ? 'Enable Full Graphics' : 'Enable Eco Mode'}
                >
                  <Cpu className="w-4 h-4" />
                  <span className="text-[10px]">{lowPerformanceMode ? 'Eco Mode' : 'High Graphics'}</span>
                </button>
              </div>
   
              {/* Sync Alert indicator */}
              {syncQueue.length > 0 && (
                <div className="flex items-center space-x-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full px-3 py-1.5 text-[10px] font-extrabold animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{syncQueue.length} Queued</span>
                </div>
              )}

              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all cursor-pointer"
                title={theme === 'dark' ? 'Switch to Outdoor Sunlight Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-emerald-500" />}
              </button>

              {/* Chat Hub Button */}
              <button
                onClick={() => {
                  setShowChatHub(!showChatHub);
                  setShowInbox(false);
                }}
                className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all relative cursor-pointer"
                title="Direct Messages"
              >
                <MessageSquare className="w-4 h-4" />
                {chats.some(c => c.messages.length > 0) && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-450 rounded-full border border-[#030712]" />
                )}
              </button>

              {/* Notifications Bell Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowInbox(!showInbox);
                    setShowChatHub(false);
                  }}
                  className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all relative cursor-pointer"
                  aria-label="Toggle notifications menu"
                >
                  <Bell className="w-4 h-4" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 font-black text-xs rounded-full flex items-center justify-center border border-[#030712]">
                      {notifications.filter(n => !n.read).length}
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
                              {!notif.read && (
                                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                              )}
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
   
              {/* User Session Profile widget */}
              {session ? (
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2 bg-gray-900/90 rounded-full px-4 py-2 border border-white/5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] font-black text-slate-950">
                      {activeProfile?.full_name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="text-xs font-bold text-white max-w-[120px] truncate">
                      {activeProfile?.full_name || 'User'}
                    </span>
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
                  className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2 px-5 rounded-full text-xs transition-all flex items-center space-x-1.5 shadow-lg shadow-emerald-500/10 hover:scale-[1.03] active:scale-95 cursor-pointer text-slate-950"
                >
                  <Key className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
   
          </div>
        </header>
        
        {/* Mobile Portal Navigation Bar */}
        <div className="lg:hidden bg-gray-950/90 backdrop-blur-md border-b border-white/5 p-3 flex flex-col gap-2 items-center justify-center text-xs">
          <div className="flex bg-[#111827] rounded-full p-0.5 border border-white/5 w-full justify-between overflow-x-auto">
            {roles.map((tab) => {
              const isActive = location.pathname === tab.path;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab)}
                  className={`flex-1 text-center py-2 px-3 text-xs font-bold rounded-full transition-all shrink-0 ${
                    isActive ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-black' : 'text-neutral-400'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2 w-full justify-center">
            <button 
              onClick={() => setOfflineStatus(!isOffline)} 
              className={`flex-1 py-2 rounded-lg font-bold text-xs border text-center ${isOffline ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}
            >
              {isOffline ? 'Offline' : 'Online'}
            </button>
            <button 
              onClick={() => setLowPerformanceMode(!lowPerformanceMode)} 
              className={`flex-1 py-2 rounded-lg font-bold text-xs border text-center ${lowPerformanceMode ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-gray-800 text-gray-300 border-gray-700'}`}
            >
              {lowPerformanceMode ? 'Eco Mode' : 'High Graphics'}
            </button>
          </div>
        </div>
   
        <main className="max-w-7xl mx-auto px-4 py-8">
          {!session && location.pathname !== '/platform/catalog' && location.pathname !== '/platform' ? (
            <div className="py-16 text-center glass-panel rounded-3xl space-y-6 flex flex-col items-center justify-center p-6 border border-white/10 max-w-md mx-auto z-10 relative">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Key className="w-6 h-6 text-emerald-400 animate-float" />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm text-white font-extrabold">Authentication Required</p>
                <p className="text-xs text-neutral-450 font-semibold leading-relaxed">
                  Please sign in to access the Farmer Portal, B2B Hub, Digital Wallet, or Sandbox tools.
                </p>
              </div>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="text-xs font-black bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 px-6 py-2.5 rounded-full transition-all cursor-pointer shadow-md shadow-emerald-500/10 text-slate-950"
              >
                Sign In / Sign Up
              </button>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
   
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
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowChatHub(false)}
                className="fixed inset-0 drawer-backdrop z-40"
              />

              {/* Drawer Container */}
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
                  {/* Header */}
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

                  {/* Body Content */}
                  <div className="flex-1 overflow-y-auto pr-1">
                    {!activeChatId ? (
                      /* Chat list */
                      chats.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 space-y-3 text-center">
                          <MessageSquare className="w-8 h-8 text-neutral-600 animate-float" />
                          <p className="text-xs text-neutral-500 font-bold">No active conversations yet.</p>
                          <p className="text-xs text-neutral-600 max-w-[200px]">Go to the produce marketplace to send direct messages to local farmers.</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {chats.map((chat) => {
                            const farmerProfile = profiles.find(p => p.id === chat.farmer_id);
                            const buyerProfile = profiles.find(p => p.id === chat.buyer_id);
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
                                    <p className="text-xs text-neutral-450 truncate max-w-[200px] mt-0.5">
                                      {lastMsg ? lastMsg.text : 'No messages yet'}
                                    </p>
                                  </div>
                                </div>
                                <span className="text-xs text-neutral-600 font-semibold">
                                  {chat.listing_id ? 'Store' : 'General'}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )
                    ) : (
                      /* Active chat conversation thread */
                      (() => {
                        const chat = chats.find(c => c.id === activeChatId);
                        if (!chat) return null;
                        const farmerProfile = profiles.find(p => p.id === chat.farmer_id);
                        const buyerProfile = profiles.find(p => p.id === chat.buyer_id);
                        const otherProfile = currentUserId === chat.buyer_id ? farmerProfile : buyerProfile;

                        return (
                           <div className="flex flex-col h-full justify-between overflow-hidden">
                            <div className="space-y-2 mb-3">
                              <div className="bg-[#030712]/50 border border-white/5 p-2.5 rounded-xl text-center text-xs text-neutral-400 font-semibold flex items-center justify-between">
                                <span>Chatting with <strong className="text-emerald-450 font-extrabold">{otherProfile?.full_name}</strong></span>
                                <span className="text-[10px] bg-gray-950 px-2 py-0.5 border border-white/5 text-neutral-400 rounded uppercase font-black">{otherProfile?.county}</span>
                              </div>
                              
                              {(() => {
                                const listing = listings.find(l => l.id === chat.listing_id);
                                if (!listing) return null;
                                return (
                                  <div className="p-3 bg-gray-950/70 border border-white/5 rounded-2xl flex items-center justify-between text-xs">
                                    <div className="flex items-center space-x-2.5">
                                      <img src={listing.image_url} alt="" className="w-8 h-8 rounded-lg object-cover border border-white/5" />
                                      <div>
                                        <h5 className="font-extrabold text-white text-[11px] truncate max-w-[150px]">{listing.title}</h5>
                                        <p className="text-[10px] text-emerald-455">KES {listing.price} / {listing.unit}</p>
                                      </div>
                                    </div>
                                    
                                    {/* Payment Request button for farmer */}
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
                                        isSelf
                                          ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-bold rounded-tr-none'
                                          : 'bg-gray-950 border border-white/5 text-white rounded-tl-none'
                                      }`}
                                    >
                                      {msg.text}
                                    </div>
                                    
                                    {/* Confirm Escrow Action Block */}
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
                                            const listing = listings.find(l => l.id === chat.listing_id);
                                            
                                            // 1. Create escrow contract
                                            addEscrowContract({
                                              title: `Booking: ${listing?.title || 'Produce Batch'}`,
                                              totalAmount: (listing?.price || 600) * (listing?.quantity || 150),
                                              depositAmount: depositAmt,
                                              farmerId: chat.farmer_id,
                                              buyerId: chat.buyer_id,
                                              readyDate: listing?.ready_date || 'Future',
                                              status: 'locked'
                                            });

                                            // 2. Post success system notification message in chat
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
 
                            {/* Message input */}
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
                              <button
                                type="submit"
                                className="p-2.5 bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 rounded-xl cursor-pointer hover:from-emerald-400 hover:to-green-500 transition-colors shrink-0"
                              >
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
