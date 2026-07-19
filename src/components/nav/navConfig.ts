/**
 * Navigation configuration for the platform shell.
 *
 * WHY THIS FILE EXISTS
 * ---------------------
 * Previously, Layout.tsx rendered all 7 top-level destinations (including
 * the Developer Sandbox) with equal visual weight, for every user,
 * regardless of role. That meant a farmer saw "B2B Hub" and "Digital
 * Wallet" competing for attention with "Farmer Portal" on every visit.
 *
 * This file splits navigation into two tiers per role:
 *  - PRIMARY tabs: shown directly in the nav bar (kept to 2-3 max)
 *  - SECONDARY tabs: still one click away, via the "Switch Portal" menu
 *
 * Nothing is removed or hidden permanently — this is purely about what
 * gets top-level visual real estate vs. what's tucked one level deeper.
 */
import type { Role } from '../../types';

export interface PortalTab {
  id: string;
  path: string;
  /** Full label, used in the "Switch Portal" menu and mobile nav */
  label: string;
  /** Compact label for the primary nav pill (desktop) */
  shortLabel: string;
  /** One-line description shown in the Switch Portal menu */
  description: string;
  roleId: Role;
}

/**
 * All real business-facing portals. Deliberately excludes the Developer
 * Sandbox — that's a debug tool, not a portal, and now lives in
 * <DevToolsPanel /> instead of competing with real destinations.
 */
export const PORTAL_TABS: PortalTab[] = [
  {
    id: 'catalog',
    path: '/platform/catalog',
    label: 'Consumer Catalog',
    shortLabel: 'Catalog',
    description: 'Browse and buy produce from verified farmers',
    roleId: 'buyer',
  },
  {
    id: 'farmer',
    path: '/platform/farmer',
    label: 'Farmer Portal',
    shortLabel: 'Farmer',
    description: 'Manage your farm profile, produce, and verification',
    roleId: 'farmer',
  },
  {
    id: 'dashboard',
    path: '/platform/dashboard',
    label: 'Seller Console',
    shortLabel: 'Console',
    description: 'Track inventory, orders, and sales performance',
    roleId: 'farmer',
  },
  {
    id: 'sell',
    path: '/platform/sell',
    label: 'Sell Produce',
    shortLabel: 'Sell',
    description: 'List a new batch of produce for sale',
    roleId: 'farmer',
  },
  {
    id: 'b2b',
    path: '/platform/b2b',
    label: 'B2B Hub',
    shortLabel: 'B2B',
    description: 'Bulk trade, RFQs, and escrow-protected deals',
    roleId: 'b2b_buyer',
  },
  {
    id: 'wallet',
    path: '/platform/wallet',
    label: 'Digital Wallet',
    shortLabel: 'Wallet',
    description: 'M-Pesa balance, payments, and transaction history',
    roleId: 'buyer',
  },
];

/**
 * Which tabs get primary billing for each active role. Keep this to 2-3
 * entries per role — that's the whole point. Everything else in
 * PORTAL_TABS is reachable via getSecondaryTabs().
 */
export const PRIMARY_TABS_BY_ROLE: Record<Role, string[]> = {
  farmer: ['farmer', 'dashboard', 'sell'],
  buyer: ['catalog', 'wallet'],
  b2b_buyer: ['b2b', 'wallet'],
  admin: PORTAL_TABS.map((t) => t.id), // admins reasonably need full visibility
  sandbox: ['catalog'],
};

const DEFAULT_PRIMARY_IDS = ['catalog'];

export function getPrimaryTabs(role: Role | null): PortalTab[] {
  const ids = role ? PRIMARY_TABS_BY_ROLE[role] ?? DEFAULT_PRIMARY_IDS : DEFAULT_PRIMARY_IDS;
  return PORTAL_TABS.filter((t) => ids.includes(t.id));
}

export function getSecondaryTabs(role: Role | null): PortalTab[] {
  const ids = role ? PRIMARY_TABS_BY_ROLE[role] ?? DEFAULT_PRIMARY_IDS : DEFAULT_PRIMARY_IDS;
  return PORTAL_TABS.filter((t) => !ids.includes(t.id));
}
