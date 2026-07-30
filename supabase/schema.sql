-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- PROFILES TABLE
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone_number TEXT UNIQUE NOT NULL,
  county TEXT NOT NULL,
  role TEXT DEFAULT 'buyer' CHECK (role IN ('buyer', 'farmer', 'b2b_buyer', 'admin', 'sandbox')),
  verified_status BOOLEAN DEFAULT false,
  balance NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- FARMER PROFILES (Extended Metadata)
CREATE TABLE farmer_profiles (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE PRIMARY KEY,
  farm_name TEXT NOT NULL,
  bio TEXT,
  categories TEXT[],
  rating_avg NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- LISTINGS TABLE
CREATE TABLE listings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  farmer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL CHECK (price > 0),
  unit TEXT NOT NULL, -- e.g., 'piece', 'kg', 'litter'
  quantity INTEGER NOT NULL CHECK (quantity >= 0),
  listing_type TEXT NOT NULL CHECK (listing_type IN ('standard', 'project')),
  image_url TEXT,
  status TEXT DEFAULT 'pending_payment' CHECK (status IN ('pending_payment', 'active', 'sold', 'expired')),
  ready_date DATE,
  deposit_percentage NUMERIC CHECK (deposit_percentage >= 0 AND deposit_percentage <= 100),
  county TEXT,
  location_name TEXT,
  latitude NUMERIC,
  longitude NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- PROJECTS TABLE (Forward-selling batches - Retained for compatibility)
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  farmer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  total_units INTEGER NOT NULL CHECK (total_units > 0),
  available_units INTEGER NOT NULL CHECK (available_units >= 0),
  price_per_unit NUMERIC NOT NULL CHECK (price_per_unit > 0),
  deposit_percentage NUMERIC NOT NULL CHECK (deposit_percentage > 0 AND deposit_percentage <= 100),
  ready_date DATE NOT NULL,
  image_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'fully_booked', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RESERVATIONS TABLE (Refactored project_id to point to listings)
CREATE TABLE reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES listings(id) ON DELETE CASCADE NOT NULL,
  buyer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  units INTEGER NOT NULL CHECK (units > 0),
  amount_paid NUMERIC NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'fulfilled', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ORDERS TABLE
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  buyer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  listing_id UUID REFERENCES listings(id) ON DELETE CASCADE NOT NULL,
  units INTEGER NOT NULL CHECK (units > 0),
  total_amount NUMERIC NOT NULL,
  commission_split NUMERIC,
  fulfillment_state TEXT DEFAULT 'pending' CHECK (fulfillment_state IN ('pending', 'shipped', 'delivered', 'disputed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- PAYMENTS LEDGER
CREATE TABLE listing_payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  listing_id UUID REFERENCES listings(id) ON DELETE CASCADE NOT NULL,
  phone_number TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  mpesa_receipt TEXT UNIQUE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- B2B RFQS TABLE
CREATE TABLE rfqs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  buyer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  product TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit TEXT NOT NULL,
  frequency TEXT NOT NULL CHECK (frequency IN ('once', 'weekly', 'monthly')),
  max_price NUMERIC NOT NULL CHECK (max_price > 0),
  county TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed')) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- B2B RFQ OFFERS TABLE
CREATE TABLE rfq_offers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rfq_id UUID REFERENCES rfqs(id) ON DELETE CASCADE NOT NULL,
  farmer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  price_per_unit NUMERIC NOT NULL CHECK (price_per_unit > 0),
  delivery_lead_days INTEGER NOT NULL CHECK (delivery_lead_days >= 0),
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);


-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE farmer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE listing_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE rfqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE rfq_offers ENABLE ROW LEVEL SECURITY;

-- 1. Profiles Policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- 2. Listings & Projects Policies
CREATE POLICY "Anyone can view active listings" ON listings FOR SELECT USING (status = 'active');
CREATE POLICY "Farmers can insert their own listings" ON listings FOR INSERT WITH CHECK (auth.uid() = farmer_id);
CREATE POLICY "Farmers can update their own listings" ON listings FOR UPDATE USING (auth.uid() = farmer_id);

CREATE POLICY "Anyone can view active projects" ON projects FOR SELECT USING (status != 'cancelled');
CREATE POLICY "Farmers can insert their own projects" ON projects FOR INSERT WITH CHECK (auth.uid() = farmer_id);
CREATE POLICY "Farmers can update their own projects" ON projects FOR UPDATE USING (auth.uid() = farmer_id);

-- 3. Farmer Profiles Policies
CREATE POLICY "Farmer profiles are viewable by everyone" ON farmer_profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own farmer profile" ON farmer_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own farmer profile" ON farmer_profiles FOR UPDATE USING (auth.uid() = user_id);

-- 4. Reservations Policies
CREATE POLICY "Users can view their own reservations or reservations for their projects" ON reservations
    FOR SELECT USING (
      auth.uid() = buyer_id OR 
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = reservations.project_id 
          AND listings.farmer_id = auth.uid()
      )
    );

CREATE POLICY "Buyers can insert their own reservations" ON reservations
    FOR INSERT WITH CHECK (auth.uid() = buyer_id);

CREATE POLICY "Buyers or project owners can update reservations" ON reservations
    FOR UPDATE USING (
      auth.uid() = buyer_id OR 
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = reservations.project_id 
          AND listings.farmer_id = auth.uid()
      )
    );

-- 5. Orders Policies
CREATE POLICY "Users can view their own orders or orders for their listings" ON orders
    FOR SELECT USING (
      auth.uid() = buyer_id OR 
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = orders.listing_id 
          AND listings.farmer_id = auth.uid()
      )
    );

CREATE POLICY "Buyers can insert their own orders" ON orders
    FOR INSERT WITH CHECK (auth.uid() = buyer_id);

CREATE POLICY "Buyers or listing owners can update orders" ON orders
    FOR UPDATE USING (
      auth.uid() = buyer_id OR 
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = listing_id 
          AND listings.farmer_id = auth.uid()
      )
    );

-- 6. Listing Payments Policies
CREATE POLICY "Farmers can view payments for their own listings" ON listing_payments
    FOR SELECT USING (
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = listing_payments.listing_id 
          AND listings.farmer_id = auth.uid()
      )
    );

CREATE POLICY "Farmers can insert payments for their own listings" ON listing_payments
    FOR INSERT WITH CHECK (
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = listing_id 
          AND listings.farmer_id = auth.uid()
      )
    );

CREATE POLICY "Farmers can update payments for their own listings" ON listing_payments
    FOR UPDATE USING (
      EXISTS (
        SELECT 1 FROM listings 
        WHERE listings.id = listing_id 
          AND listings.farmer_id = auth.uid()
      )
    );

-- 7. RFQs Policies
CREATE POLICY "RFQs are viewable by everyone" ON rfqs FOR SELECT USING (true);
CREATE POLICY "Buyers can insert their own rfqs" ON rfqs FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "Buyers can update their own rfqs" ON rfqs FOR UPDATE USING (auth.uid() = buyer_id);

-- 8. RFQ Offers Policies
CREATE POLICY "Farmers and RFQ buyers can view offers" ON rfq_offers
    FOR SELECT USING (
      auth.uid() = farmer_id OR 
      EXISTS (
        SELECT 1 FROM rfqs 
        WHERE rfqs.id = rfq_offers.rfq_id 
          AND rfqs.buyer_id = auth.uid()
      )
    );

CREATE POLICY "Farmers can insert their own offers" ON rfq_offers
    FOR INSERT WITH CHECK (auth.uid() = farmer_id);

CREATE POLICY "Farmers and RFQ buyers can update offers" ON rfq_offers
    FOR UPDATE USING (
      auth.uid() = farmer_id OR 
      EXISTS (
        SELECT 1 FROM rfqs 
        WHERE rfqs.id = rfq_offers.rfq_id 
          AND rfqs.buyer_id = auth.uid()
      )
    );


-- AUTOMATIONS & FUNCTIONS

-- Payment Activations Automations
CREATE OR REPLACE FUNCTION activate_listing_on_payment()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'success' THEN
    UPDATE listings SET status = 'active' WHERE id = NEW.listing_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_successful_payment
AFTER UPDATE ON listing_payments
FOR EACH ROW
WHEN (NEW.status = 'success' AND OLD.status != 'success')
EXECUTE FUNCTION activate_listing_on_payment();


-- Atomic Reservation Procedures (Overloaded)

-- Overload A: Basic fields spec
CREATE OR REPLACE FUNCTION reserve_project_units_atomic(
  _project_id UUID,
  _buyer_id UUID,
  _units INT,
  _amount_paid NUMERIC
)
RETURNS VOID AS $$
DECLARE
  current_quantity INT;
  current_status TEXT;
  farmer_id_var UUID;
  commission_fee NUMERIC;
BEGIN
  SELECT quantity, status, farmer_id
  INTO current_quantity, current_status, farmer_id_var
  FROM listings
  WHERE id = _project_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Listing (project) not found for ID %', _project_id;
  END IF;

  IF current_status != 'active' THEN
    RAISE EXCEPTION 'Listing is not active (current status: %)', current_status;
  END IF;

  IF current_quantity < _units THEN
    RAISE EXCEPTION 'Not enough units available: requested %, available %', _units, current_quantity;
  END IF;

  UPDATE listings
  SET quantity = quantity - _units,
      status = CASE WHEN (quantity - _units) = 0 THEN 'sold' ELSE status END
  WHERE id = _project_id;

  INSERT INTO reservations (project_id, buyer_id, units, amount_paid, status)
  VALUES (_project_id, _buyer_id, _units, _amount_paid, 'confirmed');

  commission_fee := ROUND(_amount_paid * 0.05);
  
  UPDATE profiles
  SET balance = COALESCE(balance, 0) - commission_fee
  WHERE id = farmer_id_var;
END;
$$ LANGUAGE plpgsql;


-- Overload B: Frontend-compatible spec
CREATE OR REPLACE FUNCTION reserve_project_units_atomic(
  p_listing_id UUID,
  p_units INT,
  p_buyer_id UUID,
  p_commission_rate NUMERIC DEFAULT 0.05
)
RETURNS VOID AS $$
DECLARE
  listing_price NUMERIC;
  listing_deposit NUMERIC;
  calculated_amount_paid NUMERIC;
  calculated_commission NUMERIC;
  farmer_id_var UUID;
  current_quantity INT;
  current_status TEXT;
BEGIN
  SELECT quantity, status, price, deposit_percentage, farmer_id
  INTO current_quantity, current_status, listing_price, listing_deposit, farmer_id_var
  FROM listings
  WHERE id = p_listing_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Listing not found for ID %', p_listing_id;
  END IF;

  IF current_status != 'active' THEN
    RAISE EXCEPTION 'Listing is not active (current status: %)', current_status;
  END IF;

  IF current_quantity < p_units THEN
    RAISE EXCEPTION 'Not enough units available: requested %, available %', p_units, current_quantity;
  END IF;

  calculated_amount_paid := ROUND(listing_price * p_units * (COALESCE(listing_deposit, 20.0) / 100.0));

  UPDATE listings
  SET quantity = quantity - p_units,
      status = CASE WHEN (quantity - p_units) = 0 THEN 'sold' ELSE status END
  WHERE id = p_listing_id;

  INSERT INTO reservations (project_id, buyer_id, units, amount_paid, status)
  VALUES (p_listing_id, p_buyer_id, p_units, calculated_amount_paid, 'confirmed');

  calculated_commission := ROUND(calculated_amount_paid * p_commission_rate);

  UPDATE profiles
  SET balance = COALESCE(balance, 0) - calculated_commission
  WHERE id = farmer_id_var;
END;
$$ LANGUAGE plpgsql;

-- MIGRATION UPGRADE FOR LOCATION FIELDS
ALTER TABLE listings ADD COLUMN IF NOT EXISTS county TEXT;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS location_name TEXT;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS latitude NUMERIC;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS longitude NUMERIC;

-- ==========================================
-- COMMUNICATIONS SYSTEM
-- ==========================================

-- Chat Channels Table
CREATE TABLE public.chat_channels (
    id TEXT PRIMARY KEY DEFAULT ('chan_' || gen_random_uuid()),
    name TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL CHECK (type IN ('announcement', 'chat', 'dm', 'video_room')),
    is_private BOOLEAN DEFAULT false,
    participants JSONB DEFAULT '[]'::jsonb, -- Array of user UUID strings for DM or private channels
    last_read_by JSONB DEFAULT '{}'::jsonb, -- Map of { [userId]: ISO_Timestamp_String }
    listing_id UUID REFERENCES public.listings(id) ON DELETE SET NULL,
    rfq_id UUID REFERENCES public.rfqs(id) ON DELETE SET NULL,
    order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chat Messages Table
CREATE TABLE public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    channel_id TEXT NOT NULL REFERENCES public.chat_channels(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id),
    sender_name TEXT NOT NULL,
    sender_role TEXT DEFAULT 'viewer',
    content TEXT NOT NULL,
    reply_to_id UUID REFERENCES public.chat_messages(id) ON DELETE SET NULL,
    is_pinned BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    reactions JSONB DEFAULT '{}'::jsonb, -- Map of { [emoji]: string[] (user_ids) }
    attachments JSONB DEFAULT '[]'::jsonb, -- Array of ChatAttachment objects
    edited_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for Speed
CREATE INDEX idx_chat_messages_channel_created ON public.chat_messages (channel_id, created_at ASC);
CREATE INDEX idx_chat_channels_type ON public.chat_channels (type);

-- Row Level Security (RLS)
ALTER TABLE public.chat_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Channels viewable by authenticated users" ON public.chat_channels FOR SELECT USING (true);
CREATE POLICY "Channels insertable by authenticated users" ON public.chat_channels FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Channels deletable by admins" ON public.chat_channels FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Messages viewable by authenticated users" ON public.chat_messages FOR SELECT USING (true);
CREATE POLICY "Messages insertable by authenticated users" ON public.chat_messages FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Messages updatable by message owner or admin" ON public.chat_messages FOR UPDATE USING (
    auth.uid() = sender_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Seed Default Channels
INSERT INTO public.chat_channels (id, name, description, type, is_private)
VALUES 
  ('chan_general', '🌱 General Farmers Forum', 'Community chat for all registered farmers & buyers across Kenya', 'chat', false),
  ('chan_b2b', '🏢 B2B Wholesale Trade', 'Bulk procurement, container quotes, and RFQ negotiations', 'chat', false),
  ('chan_agronomy', '🔬 AI Agronomy Q&A', 'Discuss soil health, pest management, and crop disease diagnosis', 'chat', false),
  ('chan_alerts', '📢 Market Price & Harvest Alerts', 'Real-time county market prices and fresh harvest notifications', 'announcement', false)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- SOFTWARE ENGINEERING SKILL EVOLUTIONS: INDEXES, VIEWS, & AUDIT TRAIL LOGS
-- ============================================================================

-- 1. Performance & Spatial Composite Indexes
CREATE INDEX IF NOT EXISTS idx_listings_county_status ON listings (county, status);
CREATE INDEX IF NOT EXISTS idx_listings_geo ON listings (latitude, longitude) WHERE latitude IS NOT NULL AND longitude IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_listings_farmer ON listings (farmer_id, status);
CREATE INDEX IF NOT EXISTS idx_orders_buyer_status ON orders (buyer_id, fulfillment_state);
CREATE INDEX IF NOT EXISTS idx_rfqs_county_status ON rfqs (county, status);

-- 2. Security & Abstraction Layer: Expanded Active Listings View
CREATE OR REPLACE VIEW v_active_listings_expanded AS
SELECT 
    l.id AS listing_id,
    l.title,
    l.description,
    l.price,
    l.unit,
    l.quantity,
    l.listing_type,
    l.image_url,
    l.status,
    l.ready_date,
    l.deposit_percentage,
    l.county,
    l.location_name,
    l.latitude,
    l.longitude,
    l.created_at AS listing_created_at,
    -- Farmer Profile Abstraction (Eliminates orphan profile fallback bugs)
    p.id AS farmer_id,
    p.full_name AS farmer_name,
    p.phone_number AS farmer_phone,
    p.verified_status AS farmer_verified,
    fp.farm_name,
    fp.bio AS farm_bio,
    fp.categories AS farm_categories,
    COALESCE(fp.rating_avg, 0) AS farmer_rating
FROM listings l
JOIN profiles p ON l.farmer_id = p.id
LEFT JOIN farmer_profiles fp ON p.id = fp.user_id
WHERE l.status = 'active';

-- 3. OLAP Data Pipelines: County Commodity Market Analytics View
CREATE OR REPLACE VIEW v_county_commodity_analytics AS
SELECT 
    l.county,
    l.unit,
    COUNT(l.id) AS total_active_listings,
    SUM(l.quantity) AS total_volume_available,
    ROUND(AVG(l.price), 2) AS avg_unit_price,
    MIN(l.price) AS min_unit_price,
    MAX(l.price) AS max_unit_price,
    MAX(l.created_at) AS latest_listing_added
FROM listings l
WHERE l.status = 'active' AND l.county IS NOT NULL
GROUP BY l.county, l.unit;

-- 4. Audit Trail Automation: Listing Change Audit Logs
CREATE TABLE IF NOT EXISTS listing_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID REFERENCES listings(id) ON DELETE CASCADE NOT NULL,
    old_price NUMERIC,
    new_price NUMERIC,
    old_quantity INTEGER,
    new_quantity INTEGER,
    old_status TEXT,
    new_status TEXT,
    changed_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    changed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE OR REPLACE FUNCTION audit_listing_changes()
RETURNS TRIGGER AS $$
BEGIN
    IF (OLD.price IS DISTINCT FROM NEW.price) OR 
       (OLD.quantity IS DISTINCT FROM NEW.quantity) OR 
       (OLD.status IS DISTINCT FROM NEW.status) THEN
        INSERT INTO listing_audit_logs (
            listing_id,
            old_price,
            new_price,
            old_quantity,
            new_quantity,
            old_status,
            new_status,
            changed_at
        ) VALUES (
            NEW.id,
            OLD.price,
            NEW.price,
            OLD.quantity,
            NEW.quantity,
            OLD.status,
            NEW.status,
            NOW()
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_listing_changes ON listings;
CREATE TRIGGER trg_audit_listing_changes
AFTER UPDATE ON listings
FOR EACH ROW
EXECUTE FUNCTION audit_listing_changes();


