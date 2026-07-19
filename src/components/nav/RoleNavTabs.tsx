import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Compass } from 'lucide-react';
import type { Role } from '../../types';
import { getPrimaryTabs, getSecondaryTabs, type PortalTab } from './navConfig';

interface RoleNavTabsProps {
  activeRole: Role | null;
  currentPath: string;
  onNavigate: (tab: PortalTab) => void;
  /** Compact mode is used for narrower desktop widths (lg breakpoint) */
  className?: string;
}

export default function RoleNavTabs({
  activeRole,
  currentPath,
  onNavigate,
  className = '',
}: RoleNavTabsProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const primaryTabs = getPrimaryTabs(activeRole);
  const secondaryTabs = getSecondaryTabs(activeRole);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Primary pills — max 2-3 per role, always visible */}
      <div className="flex items-center bg-[#111827]/80 p-1 rounded-full border border-white/5 relative">
        {primaryTabs.map((tab) => {
          const isActive = currentPath === tab.path;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab)}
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
              {tab.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Switch Portal — everything else, one click away instead of cluttering the bar */}
      {secondaryTabs.length > 0 && (
        <div className="relative">
          <button
            onClick={() => setSwitcherOpen((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
              switcherOpen
                ? 'bg-gray-800 border-white/10 text-white'
                : 'bg-gray-900/90 border-white/5 text-neutral-400 hover:text-white hover:border-white/10'
            }`}
            aria-expanded={switcherOpen}
            aria-label="Switch portal"
            title="Switch to another portal"
          >
            <Compass className="w-3.5 h-3.5" />
            <ChevronDown className={`w-3 h-3 transition-transform ${switcherOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {switcherOpen && (
              <>
                {/* Click-outside backdrop */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setSwitcherOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-72 rounded-2xl border border-white/10 bg-[#0b0f19] shadow-2xl z-50 p-2"
                >
                  <div className="px-2.5 py-2 text-[10px] font-black text-neutral-500 uppercase tracking-widest">
                    Other Portals
                  </div>
                  <div className="space-y-1">
                    {secondaryTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          onNavigate(tab);
                          setSwitcherOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
                      >
                        <div className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {tab.label}
                        </div>
                        <div className="text-[10px] text-neutral-500 leading-snug mt-0.5">
                          {tab.description}
                        </div>
                      </button>
                    ))}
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
