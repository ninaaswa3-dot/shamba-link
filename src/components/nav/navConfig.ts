/**
 * Navigation configuration for ShambaLink platform shell.
 *
 * Role-grouped navigation system separating primary destinations per role
 * from secondary destinations accessible via portal switcher and mobile bar.
 */
import { 
  ShoppingBag, 
  Sprout, 
  LayoutDashboard, 
  PlusCircle, 
  Store, 
  Building2, 
  BrainCircuit,
  Map,
  MessageCircle
} from 'lucide-react';
import type { Role } from '../../types';

export interface PortalTab {
  id: string;
  path: string;
  label: string;
  shortLabel: string;
  description: string;
  roleId: Role;
  icon: any;
}

/**
 * Business-facing portal destinations.
 * Excludes Developer Sandbox which is demoted to DevToolsPanel.
 */
export const PORTAL_TABS: PortalTab[] = [
  {
    id: 'catalog',
    path: '/platform/catalog',
    label: 'Consumer Catalog',
    shortLabel: 'Catalog',
    description: 'Browse and buy fresh produce directly from verified farmers',
    roleId: 'buyer',
    icon: ShoppingBag,
  },
  {
    id: 'chat',
    path: '/platform/chat',
    label: 'Messages & Trade Chat',
    shortLabel: 'Messages',
    description: 'Direct trade negotiation, buyer-farmer DMs, and community chat',
    roleId: 'buyer',
    icon: MessageCircle,
  },
  {
    id: 'farmer',
    path: '/platform/farmer',
    label: 'Farmer Portal',
    shortLabel: 'My Farm',
    description: 'Manage farm profile, crops, harvests, and trust credentials',
    roleId: 'farmer',
    icon: Sprout,
  },
  {
    id: 'dashboard',
    path: '/platform/dashboard',
    label: 'Seller Console',
    shortLabel: 'Console',
    description: 'Track inventory, incoming orders, and revenue analytics',
    roleId: 'farmer',
    icon: LayoutDashboard,
  },
  {
    id: 'sell',
    path: '/platform/sell',
    label: 'Sell Produce',
    shortLabel: 'Sell',
    description: 'List new harvest produce or pre-order crops for sale',
    roleId: 'farmer',
    icon: PlusCircle,
  },
  {
    id: 'b2b',
    path: '/platform/b2b',
    label: 'B2B Hub',
    shortLabel: 'B2B Trade',
    description: 'Bulk wholesale orders, RFQs, and escrow contracts',
    roleId: 'b2b_buyer',
    icon: Building2,
  },
  {
    id: 'wallet',
    path: '/platform/wallet',
    label: 'Digital Wallet',
    shortLabel: 'Wallet',
    description: 'M-Pesa balance, escrow locks, and transaction history',
    roleId: 'buyer',
    icon: Store,
  },
  {
    id: 'ai',
    path: '/platform/ai',
    label: 'AI Agronomist',
    shortLabel: 'Agronomist',
    description: 'AI crop disease diagnosis and soil health advice',
    roleId: 'farmer',
    icon: BrainCircuit,
  },
  {
    id: 'logistics',
    path: '/platform/logistics/fleet',
    label: 'Fleet Logistics',
    shortLabel: 'Logistics',
    description: 'Track produce transit vehicles and cold-chain status',
    roleId: 'b2b_buyer',
    icon: Map,
  },
];

/**
 * Primary navigation billing by role. (Max 2-3 items visible directly)
 */
export const PRIMARY_TABS_BY_ROLE: Record<Role, string[]> = {
  farmer: ['farmer', 'dashboard', 'chat'],
  buyer: ['catalog', 'chat', 'wallet'],
  b2b_buyer: ['b2b', 'chat', 'wallet'],
  admin: ['catalog', 'chat', 'b2b', 'dashboard'],
  sandbox: ['catalog', 'chat'],
};

const DEFAULT_PRIMARY_IDS = ['catalog', 'chat', 'wallet'];

export function getPrimaryTabs(role: Role | null): PortalTab[] {
  const ids = role ? PRIMARY_TABS_BY_ROLE[role] ?? DEFAULT_PRIMARY_IDS : DEFAULT_PRIMARY_IDS;
  return PORTAL_TABS.filter((t) => ids.includes(t.id));
}

export function getSecondaryTabs(role: Role | null): PortalTab[] {
  const ids = role ? PRIMARY_TABS_BY_ROLE[role] ?? DEFAULT_PRIMARY_IDS : DEFAULT_PRIMARY_IDS;
  return PORTAL_TABS.filter((t) => !ids.includes(t.id));
}

export const MOBILE_BOTTOM_NAV_ITEMS = [
  { id: 'catalog', path: '/platform/catalog', label: 'Catalog', icon: ShoppingBag },
  { id: 'chat', path: '/platform/chat', label: 'Messages', icon: MessageCircle },
  { id: 'farmer', path: '/platform/farmer', label: 'Farmer', icon: Sprout },
  { id: 'b2b', path: '/platform/b2b', label: 'B2B Trade', icon: Building2 },
  { id: 'wallet', path: '/platform/wallet', label: 'Wallet', icon: Store },
];

