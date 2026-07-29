import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  path: string;
  badge?: number;
  collapsed?: boolean;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, path, badge, collapsed }) => {
  const location = useLocation();
  const isActive = (location.pathname.startsWith(path) && path !== '/platform') || (path === '/platform/dashboard' && location.pathname === '/platform/dashboard');

  return (
    <Link 
      to={path}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all group ${
        isActive 
          ? 'bg-emerald-100/70 text-emerald-900 border border-emerald-300/80 shadow-sm' 
          : 'text-slate-700 hover:bg-emerald-50/60 hover:text-emerald-800'
      }`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-emerald-700' : 'text-slate-400 group-hover:text-emerald-600'}`} />
      
      {!collapsed && (
        <span className="flex-1 whitespace-nowrap text-xs font-bold tracking-tight animate-fade-in">{label}</span>
      )}

      {!collapsed && badge !== undefined && badge > 0 && (
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          isActive ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
        }`}>
          {badge}
        </span>
      )}
    </Link>
  );
};
