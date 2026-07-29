import React, { useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';

export const NotificationCenter: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);
  const clearAllNotifications = useAppStore((state) => state.clearAllNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (notif: any) => {
    markNotificationRead(notif.id);
    setIsOpen(false);

    if (notif.type === 'b2b') {
      navigate('/platform/b2b');
    } else if (notif.type === 'escrow') {
      navigate('/platform/wallet');
    } else if (notif.type === 'sync') {
      navigate('/platform/sandbox');
    } else {
      navigate('/platform/dashboard');
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-full transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center border border-transparent hover:border-emerald-200"
        aria-label="View notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 agri-glass-card shadow-2xl z-50 overflow-hidden animate-slide-down">
            <div className="flex items-center justify-between px-4 py-3 border-b border-emerald-100 bg-emerald-50/50">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Notifications</h3>
              {notifications.length > 0 && (
                <button 
                  onClick={clearAllNotifications}
                  className="text-xs text-emerald-700 hover:text-emerald-800 font-bold cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-slate-500 flex flex-col items-center">
                  <CheckCircle2 className="w-8 h-8 mb-2 text-emerald-500" />
                  <p className="text-xs font-bold text-slate-700">You're all caught up!</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => handleNotificationClick(notif)}
                      className={`p-4 hover:bg-emerald-50/60 cursor-pointer transition-colors ${!notif.read ? 'bg-emerald-50/30' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <h4 className={`text-xs font-bold ${!notif.read ? 'text-slate-900' : 'text-slate-700'}`}>
                          {notif.title}
                        </h4>
                        {!notif.read && <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1" />}
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2 mb-2 leading-relaxed">
                        {notif.description}
                      </p>
                      <span className="text-[10px] font-mono text-slate-400">
                        {notif.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
