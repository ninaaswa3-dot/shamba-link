import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, MessageSquare, Bell, Key, LogOut } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface UtilityClusterProps {
  onOpenAuth: () => void;
  onToggleChatHub: () => void;
}

/**
 * Theme, chat, notifications, and session — the things a signed-in user
 * actually reaches for regularly, grouped as one visual unit instead of
 * scattered icons with inconsistent spacing.
 */
export default function UtilityCluster({ onOpenAuth, onToggleChatHub }: UtilityClusterProps) {
  const [showInbox, setShowInbox] = useState(false);

  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);
  const clearAllNotifications = useAppStore((state) => state.clearAllNotifications);
  const chats = useAppStore((state) => state.chats);
  const session = useAppStore((state) => state.session);
  const signOut = useAppStore((state) => state.signOut);
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);

  const activeProfile = profiles.find((p) => p.id === currentUserId);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const hasChats = chats.some((c) => c.messages.length > 0);

  return (
    <div className="flex items-center gap-2">
      {/* Theme */}
      <button
        onClick={toggleTheme}
        className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all cursor-pointer"
        title={theme === 'dark' ? 'Switch to Outdoor Sunlight Mode' : 'Switch to Dark Mode'}
      >
        {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-emerald-500" />}
      </button>

      {/* Chat */}
      <button
        onClick={() => {
          onToggleChatHub();
          setShowInbox(false);
        }}
        className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all relative cursor-pointer"
        title="Direct Messages"
      >
        <MessageSquare className="w-4 h-4" />
        {hasChats && (
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-450 rounded-full border border-[#030712]" />
        )}
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setShowInbox((v) => !v)}
          className="p-2.5 bg-gray-900/90 hover:bg-gray-800 text-neutral-400 hover:text-white rounded-full border border-white/5 transition-all relative cursor-pointer"
          aria-label="Toggle notifications menu"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 font-black text-xs rounded-full flex items-center justify-center border border-[#030712]">
              {unreadCount}
            </span>
          )}
        </button>

        <AnimatePresence>
          {showInbox && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowInbox(false)} />
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3.5 w-80 glass-panel rounded-2xl p-4 border border-white/10 shadow-2xl z-50 text-white space-y-3"
              >
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-xs font-black text-neutral-400 uppercase tracking-widest">
                    Inbox Notifications
                  </span>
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
                  <p className="text-xs text-neutral-500 text-center py-6 font-semibold">Your inbox is empty.</p>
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
                          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        )}
                        <h5 className="font-extrabold text-[11px] text-white pr-3">{notif.title}</h5>
                        <p className="text-[10px] text-neutral-400 leading-normal font-semibold">
                          {notif.description}
                        </p>
                        <span className="text-[8px] text-neutral-600 block pt-0.5">{notif.timestamp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Session */}
      {session ? (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-gray-900/90 rounded-full px-4 py-2 border border-white/5">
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
          onClick={onOpenAuth}
          className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-black py-2 px-5 rounded-full text-xs transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/10 hover:scale-[1.03] active:scale-95 cursor-pointer"
        >
          <Key className="w-3.5 h-3.5" />
          <span>Sign In</span>
        </button>
      )}
    </div>
  );
}
