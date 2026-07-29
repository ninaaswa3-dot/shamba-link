import React, { useState } from 'react';
import { User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const UserDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const signOut = useAppStore((state) => state.signOut);
  
  const activeProfile = profiles.find((p) => p.id === currentUserId);
  const initial = activeProfile?.full_name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full hover:bg-emerald-50/80 transition-all border border-slate-200/80 hover:border-emerald-300 min-h-[44px] cursor-pointer"
      >
        <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
          {initial}
        </div>
        <div className="hidden md:flex flex-col items-start text-left">
          <span className="text-xs font-bold text-slate-900 leading-none">
            {activeProfile?.full_name || 'Guest User'}
          </span>
          <span className="text-[10px] text-slate-500 capitalize mt-1 font-medium">
            {activeProfile?.role || 'Viewer'}
          </span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 agri-glass-card shadow-xl z-50 overflow-hidden animate-slide-down">
            <div className="p-4 border-b border-emerald-100 bg-emerald-50/40">
              <p className="text-xs font-bold text-slate-900">{activeProfile?.full_name || 'Guest User'}</p>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">{activeProfile?.phone_number || 'No phone linked'}</p>
            </div>
            <div className="p-2 space-y-1">
              <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors cursor-pointer">
                <User className="w-4 h-4 text-emerald-600" /> My Profile
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors cursor-pointer">
                <Settings className="w-4 h-4 text-emerald-600" /> Account Settings
              </button>
            </div>
            <div className="p-2 border-t border-slate-100">
              <button 
                onClick={signOut}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-rose-600" /> Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
