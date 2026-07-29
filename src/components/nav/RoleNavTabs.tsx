import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Compass } from 'lucide-react';
import type { Role } from '../../types';
import { getPrimaryTabs, getSecondaryTabs, type PortalTab } from './navConfig';

interface RoleNavTabsProps {
  activeRole: Role | null;
  className?: string;
}

export default function RoleNavTabs({
  activeRole,
  className = '',
}: RoleNavTabsProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const primaryTabs = getPrimaryTabs(activeRole);
  const secondaryTabs = getSecondaryTabs(activeRole);

  const handleNavigate = (tab: PortalTab) => {
    navigate(tab.path);
    setSwitcherOpen(false);
  };

  return (
    <div className={`hidden lg:flex items-center gap-2 ${className}`}>
      {/* Primary role navigation pills */}
      <div className="flex items-center bg-slate-100/90 dark:bg-slate-800/80 p-1 rounded-full border border-slate-200/80 dark:border-slate-700/60 relative">
        {primaryTabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => handleNavigate(tab)}
              className={`relative flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors duration-200 z-10 cursor-pointer ${
                isActive 
                  ? 'text-white font-black' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeRoleTab"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-emerald-600 dark:bg-emerald-500 rounded-full -z-10 shadow-md shadow-emerald-600/20"
                />
              )}
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Switch Portal dropdown */}
      {secondaryTabs.length > 0 && (
        <div className="relative">
          <button
            onClick={() => setSwitcherOpen((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
              switcherOpen
                ? 'bg-slate-200 dark:bg-slate-700 border-slate-300 text-slate-900 dark:text-white'
                : 'bg-slate-100/80 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-expanded={switcherOpen}
            aria-label="Switch portal"
            title="Switch to another portal"
          >
            <Compass className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Portals</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${switcherOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {switcherOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setSwitcherOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl shadow-2xl z-50 p-3 text-slate-900 dark:text-slate-100 space-y-1"
                >
                  <div className="px-2.5 py-1 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Other Role Portals
                  </div>
                  <div className="space-y-1">
                    {secondaryTabs.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleNavigate(tab)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors cursor-pointer group flex items-start gap-2.5"
                        >
                          <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                              {tab.label}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug font-medium mt-0.5">
                              {tab.description}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
