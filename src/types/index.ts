export type Role = 'buyer' | 'farmer' | 'b2b_buyer' | 'admin' | 'sandbox';

export interface Profile {
  id: string;
  full_name: string;
  phone_number: string;
  county: string;
  role: Role;
  verified_status: boolean;
  balance?: number; // Outstanding platform commission balance (negative = owed)
  email?: string;
  rating?: number;
  successful_deals?: number;
  created_at: string;
}

export interface FarmerProfile {
  user_id: string;
  farm_name: string;
  bio: string;
  categories: string[];
  rating_avg: number;
  created_at: string;
}

export interface Listing {
  id: string;
  farmer_id: string;
  title: string;
  description: string;
  price: number;
  unit: string;
  quantity: number;
  listing_type: 'standard' | 'project';
  image_url?: string;
  ready_date?: string; // For project/forward listings
  deposit_percentage?: number; // For project listings (e.g. 20%)
  status: 'pending_payment' | 'active' | 'sold' | 'expired';
  version?: number;
  tags?: string[];
  updated_at?: string;
  created_at: string;
  county?: string;
  location_name?: string;
  latitude?: number;
  longitude?: number;
}

export interface Project extends Listing {
  // Keeping this for backward compatibility or direct references
  total_units: number;
  available_units: number;
  price_per_unit: number;
  deposit_percentage: number;
}

export interface B2BRFQ {
  id: string;
  buyer_id: string;
  product: string; // e.g. 'Broilers', 'Rabbits'
  quantity: number;
  unit: string; // e.g., 'pcs', 'kg'
  frequency: string; // e.g. 'once', 'weekly', 'monthly'
  max_price: number;
  county: string;
  description?: string;
  status: 'open' | 'closed';
  created_at: string;
}

export interface RFQOffer {
  id: string;
  rfq_id: string;
  farmer_id: string;
  price_per_unit: number;
  delivery_lead_days: number;
  notes?: string;
  status: 'pending' | 'accepted' | 'declined';
  created_at: string;
}

export interface SyncOperation {
  id: string;
  entity_id: string;
  operation: 'create' | 'update' | 'delete';
  entity_type: 'listings' | 'rfqs' | 'offers';
  payload: any;
  timestamp: string;
  retryCount: number;
}

export interface AppNotification {
  id: string;
  type: 'b2b' | 'escrow' | 'sync' | 'system';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  text: string;
  created_at: string;
}

export interface Chat {
  id: string;
  buyer_id: string;
  farmer_id: string;
  listing_id?: string;
  messages: ChatMessage[];
  updated_at: string;
}

export interface EscrowContract {
  id: string;
  title: string;
  totalAmount: number;
  depositAmount: number;
  farmerId: string;
  buyerId: string;
  readyDate: string;
  status: 'locked' | 'released' | 'disputed';
  timestamp: number;
}

export interface ListingAuditLog {
  id: string;
  listing_id: string;
  old_price?: number;
  new_price?: number;
  old_quantity?: number;
  new_quantity?: number;
  old_status?: string;
  new_status?: string;
  changed_by?: string;
  changed_at: string;
}

export interface CountyCommodityAnalytics {
  county: string;
  unit: string;
  total_active_listings: number;
  total_volume_available: number;
  avg_unit_price: number;
  min_unit_price: number;
  max_unit_price: number;
  latest_listing_added: string;
}

export interface ExpandedActiveListing extends Listing {
  farmer_name: string;
  farmer_phone: string;
  farmer_verified: boolean;
  farm_name?: string;
  farm_bio?: string;
  farm_categories?: string[];
  farmer_rating: number;
}




