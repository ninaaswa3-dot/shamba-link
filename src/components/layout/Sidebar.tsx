import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  MessageCircle, 
  Sprout, 
  Store, 
  Map, 
  BrainCircuit, 
  Menu,
  Building2,
  PlusCircle,
  Sparkles
} from 'lucide-react';
import { SidebarItem } from './SidebarItem';
import { useAppStore } from '../../store/useAppStore';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const notifications = useAppStore((state) => state.notifications);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const profiles = useAppStore((state) => state.profiles);
  const currentUserId = useAppStore((state) => state.currentUserId);
  const activeProfile = profiles.find((p) => p.id === currentUserId);
  const activeRole = activeProfile?.role || 'buyer';

  const [isHovered, setIsHovered] = useState(false);

  const coreLinks = [
    { label: 'Marketplace Catalog', path: '/platform/catalog', icon: ShoppingBag },
    { label: 'Farmer Portal', path: '/platform/farmer', icon: Sprout },
    { label: 'Seller Console', path: '/platform/dashboard', icon: LayoutDashboard },
    { label: 'Sell Produce', path: '/platform/sell', icon: PlusCircle },
    { label: 'Messages', path: '/platform/chat', icon: MessageCircle, badge: unreadCount },
    { label: 'Digital Wallet', path: '/platform/wallet', icon: Store },
  ];

  const enterpriseLinks = [
    { label: 'B2B Wholesale Hub', path: '/platform/b2b', icon: Building2 },
    { label: 'Fleet Logistics', path: '/platform/logistics/fleet', icon: Map },
    { label: 'AI Agronomist', path: '/platform/ai', icon: BrainCircuit },
  ];

  // Automatic Hover-Reveal Logic: if hovered or explicitly uncollapsed on mobile, show full width
  const isExpanded = !collapsed || isHovered || mobileOpen;
  const sidebarWidth = isExpanded ? 'w-64' : 'w-20';

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-all duration-300"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container with Automatic Hover-Reveal */}
      <aside
        onMouseEnter={() => {
          setIsHovered(true);
          setCollapsed(false);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setCollapsed(true);
        }}
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white/92 backdrop-blur-3xl border-r border-emerald-200/80 z-50 transition-all duration-300 ease-out flex flex-col shadow-xl font-sans ${
          mobileOpen ? 'translate-x-0 w-64' : `-translate-x-full lg:translate-x-0 ${sidebarWidth}`
        }`}
      >
        {/* Brand Header */}
        <div className="h-[80px] flex items-center px-4.5 border-b border-emerald-200/80">
          <div className="flex items-center gap-3 w-full">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-600/20">
              <Sprout className="w-5 h-5" />
            </div>
            {isExpanded && (
              <div className="animate-fade-in flex-1">
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 block leading-none">
                  ShambaLink
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-700 tracking-wider uppercase block mt-1">
                  Role: {activeRole}
                </span>
              </div>
            )}
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto py-6 px-3.5 space-y-7 custom-scrollbar">
          
          {/* Core Destinations */}
          <div className="space-y-1">
            {isExpanded && (
              <h4 className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                Core Destinations
              </h4>
            )}
            {coreLinks.map((link) => (
              <SidebarItem key={link.path} {...link} collapsed={!isExpanded} />
            ))}
          </div>

          {/* Enterprise & AI Tools */}
          <div className="space-y-1">
            {isExpanded && (
              <h4 className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                Enterprise &amp; AI
              </h4>
            )}
            {enterpriseLinks.map((link) => (
              <SidebarItem key={link.path} {...link} collapsed={!isExpanded} />
            ))}
          </div>

        </div>

        {/* Auto Hover Reveal Indicator Footer */}
        <div className="hidden lg:flex items-center justify-center p-3.5 border-t border-emerald-200/80 bg-emerald-50/50 text-[10px] font-mono text-emerald-800 font-bold">
          {isExpanded ? (
            <span className="flex items-center gap-1.5 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Auto-Reveal Active
            </span>
          ) : (
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" title="Hover to expand navigation" />
          )}
        </div>
      </aside>
    </>
  );
};
