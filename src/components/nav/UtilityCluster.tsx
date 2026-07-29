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
        className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-full border border-slate-200 transition-all cursor-pointer shadow-sm"
        title={theme === 'dark' ? 'Switch to Outdoor Sunlight Mode' : 'Switch to Dark Mode'}
      >
        {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-emerald-600" />}
      </button>

      {/* Chat */}
      <button
        onClick={() => {
          onToggleChatHub();
          setShowInbox(false);
        }}
        className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-full border border-slate-200 transition-all relative cursor-pointer shadow-sm"
        title="Direct Messages"
      >
        <MessageSquare className="w-4 h-4" />
        {hasChats && (
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" />
        )}
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setShowInbox((v) => !v)}
          className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-full border border-slate-200 transition-all relative cursor-pointer shadow-sm"
          aria-label="Toggle notifications menu"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-600 text-white font-black text-[10px] rounded-full flex items-center justify-center border border-white">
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
                className="absolute right-0 mt-3.5 w-80 bg-white/95 backdrop-blur-xl rounded-2xl p-4 border border-slate-200 shadow-2xl z-50 text-slate-900 space-y-3"
              >
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                    Inbox Notifications
                  </span>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearAllNotifications}
                      className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer font-bold bg-transparent border-none"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6 font-semibold">Your inbox is empty.</p>
                ) : (
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50/50 transition-colors cursor-pointer space-y-1 relative ${
                          notif.read ? 'opacity-60' : ''
                        }`}
                      >
                        {!notif.read && (
                          <span className="absolute top-3 right-3 w-2 h-2 bg-emerald-500 rounded-full" />
                        )}
                        <h5 className="font-bold text-xs text-slate-900 pr-4">{notif.title}</h5>
                        <p className="text-xs text-slate-500 leading-normal font-medium">
                          {notif.description}
                        </p>
                        <span className="text-[9px] text-slate-400 block pt-1 font-mono">{notif.timestamp}</span>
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
          <div className="flex items-center gap-2 bg-slate-100 rounded-full px-3.5 py-1.5 border border-slate-200 shadow-sm">
            <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-black text-white">
              {activeProfile?.full_name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="text-xs font-bold text-slate-800 max-w-[120px] truncate">
              {activeProfile?.full_name || 'User'}
            </span>
          </div>
          <button
            onClick={signOut}
            className="p-2.5 bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-full border border-slate-200 transition-all cursor-pointer shadow-sm"
            aria-label="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={onOpenAuth}
          className="relative overflow-hidden bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 px-5 rounded-full text-xs transition-all flex items-center gap-1.5 shadow-md shadow-emerald-600/20 hover:scale-[1.02] active:scale-95 cursor-pointer"
        >
          <Key className="w-3.5 h-3.5" />
          <span>Sign In</span>
        </button>
      )}
    </div>
  );
}
