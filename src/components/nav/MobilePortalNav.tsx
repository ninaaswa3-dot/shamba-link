import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Role } from '../../types';
import { getPrimaryTabs, getSecondaryTabs, type PortalTab } from './navConfig';
import DevToolsPanel from './DevToolsPanel';

interface MobilePortalNavProps {
  activeRole: Role | null;
  currentPath: string;
  onNavigate: (tab: PortalTab) => void;
}

export default function MobilePortalNav({ activeRole, currentPath, onNavigate }: MobilePortalNavProps) {
  const [showMore, setShowMore] = useState(false);
  const primaryTabs = getPrimaryTabs(activeRole);
  const secondaryTabs = getSecondaryTabs(activeRole);

  return (
    <div className="lg:hidden bg-gray-950/90 backdrop-blur-md border-b border-white/5 p-3 flex flex-col gap-2 items-center justify-center text-xs">
      <div className="flex items-center gap-2 w-full">
        <div className="flex bg-[#111827] rounded-full p-0.5 border border-white/5 flex-1 justify-between overflow-x-auto">
          {primaryTabs.map((tab) => {
            const isActive = currentPath === tab.path;
            return (
              <button
                key={tab.id}
                onClick={() => onNavigate(tab)}
                className={`flex-1 text-center py-2 px-3 text-xs font-bold rounded-full transition-all shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-black'
                    : 'text-neutral-400'
                }`}
              >
                {tab.shortLabel}
              </button>
            );
          })}
        </div>
        <DevToolsPanel />
      </div>

      {secondaryTabs.length > 0 && (
        <div className="w-full">
          <button
            onClick={() => setShowMore((v) => !v)}
            className="w-full flex items-center justify-center gap-1 py-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-widest cursor-pointer"
          >
            Other Portals
            <ChevronDown className={`w-3 h-3 transition-transform ${showMore ? 'rotate-180' : ''}`} />
          </button>
          {showMore && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              {secondaryTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    onNavigate(tab);
                    setShowMore(false);
                  }}
                  className="py-2 px-3 rounded-xl border border-white/5 bg-white/[0.03] text-neutral-300 text-xs font-bold text-center"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
