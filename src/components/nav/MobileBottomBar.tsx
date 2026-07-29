import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { getPrimaryTabs, getSecondaryTabs } from './navConfig';
import DevToolsPanel from './DevToolsPanel';

export function MobileBottomBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);

  const notifications = useAppStore((state) => state.notifications);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const activeProfile = profiles.find((p) => p.id === currentUserId);
  const activeRole = activeProfile?.role || 'buyer';

  const primaryTabs = getPrimaryTabs(activeRole);
  const secondaryTabs = getSecondaryTabs(activeRole);

  const handleNavigate = (path: string) => {
    navigate(path);
    setMoreOpen(false);
  };

  return (
    <>
      {/* Secondary Portals Drawer Overlay (Mobile) */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-45 lg:hidden"
              onClick={() => setMoreOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-16 inset-x-0 z-50 bg-white/95 backdrop-blur-2xl border-t border-emerald-200/80 rounded-t-3xl p-5 shadow-2xl lg:hidden space-y-4 max-h-[75vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                    All Portals &amp; Tools
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <DevToolsPanel />
                  <button
                    onClick={() => setMoreOpen(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Secondary Tabs Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {secondaryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = location.pathname === tab.path;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleNavigate(tab.path)}
                      className={`p-3.5 rounded-2xl border text-left flex flex-col gap-1.5 transition-all cursor-pointer min-h-[44px] ${
                        isActive
                          ? 'bg-emerald-100/80 border-emerald-500 text-emerald-900 font-bold shadow-sm'
                          : 'bg-white/80 border-slate-200 text-slate-800 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-xs font-bold truncate">{tab.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 line-clamp-1 leading-tight font-medium">
                        {tab.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Fixed Bottom Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl border-t border-emerald-200/80 px-2 py-1.5 shadow-lg">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = location.pathname === tab.path;
            return (
              <button
                key={tab.id}
                onClick={() => handleNavigate(tab.path)}
                className={`relative min-h-[48px] min-w-[56px] flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'text-emerald-700 font-black'
                    : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {tab.id === 'catalog' && unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full" />
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-tight">
                  {tab.shortLabel}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="mobileActiveIndicator"
                    className="absolute bottom-0 w-8 h-1 bg-emerald-600 rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}

          {/* More / Portals Switcher Button */}
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className={`relative min-h-[48px] min-w-[56px] flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl transition-all cursor-pointer ${
              moreOpen
                ? 'text-emerald-700 font-black'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
            aria-label="More navigation options"
          >
            <Compass className="w-5 h-5" />
            <span className="text-[10px] font-bold tracking-tight">Portals</span>
          </button>
        </div>
      </nav>
    </>
  );
}

export default MobileBottomBar;
