-- =============================================================
-- 🛒 TOKO HANA - SUPABASE DATABASE SCHEMA
-- =============================================================
-- Jalankan SQL ini di: Supabase Dashboard → SQL Editor → New Query
-- Lalu klik "Run" untuk membuat semua tabel & trigger.
-- =============================================================

-- 1. TABEL PRODUK
CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price BIGINT NOT NULL DEFAULT 0,
  original_price BIGINT,
  stock INTEGER NOT NULL DEFAULT 0,
  sold INTEGER NOT NULL DEFAULT 0,
  category TEXT NOT NULL,
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk performa
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

-- 2. TABEL KATEGORI
CREATE TABLE IF NOT EXISTS categories (
  id BIGSERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  icon TEXT DEFAULT 'Package',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. TABEL PELANGGAN (Customers / Users)
CREATE TABLE IF NOT EXISTS customers (
  id BIGSERIAL PRIMARY KEY,
  auth_id UUID UNIQUE, -- Link ke Supabase Auth
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  password_hash TEXT, -- Untuk legacy login (opsional, gunakan Supabase Auth)
  referral_code TEXT UNIQUE NOT NULL,
  referred_by TEXT, -- Kode referral siapa yang mengajak
  points INTEGER DEFAULT 0,
  avatar_gender TEXT DEFAULT 'pria',
  total_spending BIGINT DEFAULT 0,
  join_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk performa
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);
CREATE INDEX IF NOT EXISTS idx_customers_referral ON customers(referral_code);
CREATE INDEX IF NOT EXISTS idx_customers_auth_id ON customers(auth_id);

-- 4. TABEL ORDERS
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY, -- Format: TH-2025001
  customer_id BIGINT REFERENCES customers(id),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  items JSONB NOT NULL DEFAULT '[]',
  subtotal BIGINT NOT NULL DEFAULT 0,
  delivery_fee BIGINT DEFAULT 0,
  redeem_discount BIGINT DEFAULT 0,
  total BIGINT NOT NULL DEFAULT 0,
  payment_method TEXT NOT NULL,
  status TEXT DEFAULT 'Baru', -- Baru, Diproses, Selesai, Dibatalkan
  channel TEXT DEFAULT 'Online', -- Online, Offline
  kurir TEXT, -- JNE, J&T, dll
  resi TEXT,
  notes TEXT,
  points_earned INTEGER DEFAULT 0,
  date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk performa
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(date DESC);

-- 5. TABEL BANNERS (Promosi)
CREATE TABLE IF NOT EXISTS banners (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  image TEXT NOT NULL,
  product_id BIGINT REFERENCES products(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. TABEL REFERRALS (Tracking Referral)
CREATE TABLE IF NOT EXISTS referrals (
  id BIGSERIAL PRIMARY KEY,
  referrer_id BIGINT REFERENCES customers(id),
  referred_id BIGINT REFERENCES customers(id),
  bonus_referrer INTEGER DEFAULT 0,
  bonus_newbie INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. TABEL SETTINGS (Konfigurasi Toko)
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO settings (key, value) VALUES
  ('merchant_wa', '628122792099'),
  ('qris_image_url', ''),
  ('pi_wallet_address', 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'),
  ('pi_wallet_qr_url', ''),
  ('pi_exchange_rate', '2000000'),
  ('header_pattern_url', ''),
  ('nav_pattern_url', ''),
  ('warung_address', 'Jl. Raya Pajajaran No. 10, Bogor'),
  ('low_stock_threshold', '5'),
  ('agent_wa_number', ''),
  ('low_stock_products', '[]'),
  ('active_promos', '[]')
ON CONFLICT (key) DO NOTHING;

-- 8. TABEL AUDIT LOG
CREATE TABLE IF NOT EXISTS audit_log (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT,
  action TEXT NOT NULL,
  table_name TEXT,
  record_id TEXT,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- TRIGGERS: Auto-update updated_at
-- =============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_products_updated_at ON products;
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_orders_updated_at ON orders;
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================
-- TRIGGER: Auto-generate referral code untuk customer baru
-- =============================================================
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TRIGGER AS $$
DECLARE
  new_code TEXT;
  code_exists BOOLEAN;
BEGIN
  IF NEW.referral_code IS NULL OR NEW.referral_code = '' THEN
    LOOP
      new_code := 'HANA-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6));
      SELECT EXISTS(SELECT 1 FROM customers WHERE referral_code = new_code) INTO code_exists;
      EXIT WHEN NOT code_exists;
    END LOOP;
    NEW.referral_code := new_code;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_generate_referral_code ON customers;
CREATE TRIGGER trigger_generate_referral_code
  BEFORE INSERT ON customers
  FOR EACH ROW EXECUTE FUNCTION generate_referral_code();

-- =============================================================
-- FUNCTION: Get customer points safely
-- =============================================================
CREATE OR REPLACE FUNCTION get_customer_points(p_customer_id BIGINT)
RETURNS INTEGER AS $$
BEGIN
  RETURN COALESCE(
    (SELECT points FROM customers WHERE id = p_customer_id),
    0
  );
END;
$$ LANGUAGE plpgsql;

-- =============================================================
-- VIEW: v_orders_with_customer (untuk dashboard admin)
-- =============================================================
CREATE OR REPLACE VIEW v_orders_with_customer AS
SELECT
  o.*,
  c.name AS customer_full_name,
  c.referral_code AS customer_referral,
  c.points AS customer_current_points
FROM orders o
LEFT JOIN customers c ON o.customer_id = c.id;

-- =============================================================
-- VIEW: v_low_stock_products (untuk alert stok menipis)
-- =============================================================
CREATE OR REPLACE VIEW v_low_stock_products AS
SELECT *
FROM products
WHERE stock <= COALESCE(
  (SELECT value::INTEGER FROM settings WHERE key = 'low_stock_threshold'),
  5
);

-- =============================================================
-- DUMMY DATA: Beberapa produk contoh (opsional)
-- =============================================================
INSERT INTO categories (name, icon, sort_order) VALUES
  ('Semua', 'LayoutGrid', 0),
  ('Sembako', 'ShoppingBag', 1),
  ('Minuman', 'GlassWater', 2),
  ('Snack', 'Cookie', 3),
  ('Bumbu Dapur', 'ChefHat', 4),
  ('Rumah Tangga', 'Home', 5)
ON CONFLICT (name) DO NOTHING;

INSERT INTO products (name, description, price, original_price, stock, sold, category, image) VALUES
  ('Beras Premium 5kg', 'Beras pulen kualitas terbaik', 65000, 75000, 50, 120, 'Sembako', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400'),
  ('Minyak Goreng 2L', 'Minyak goreng sawit murni', 32000, 38000, 30, 89, 'Sembako', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400'),
  ('Gula Pasir 1kg', 'Gula pasir putih bersih', 18000, 22000, 100, 200, 'Sembako', 'https://images.unsplash.com/photo-1610137544932-7f282d44f1cd?w=400'),
  ('Telur Ayam 1kg', 'Telur ayam negeri segar', 28000, 32000, 60, 150, 'Sembako', 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400'),
  ('Indomie Goreng', 'Mi instan rasa goreng', 3500, 4500, 200, 500, 'Sembako', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400'),
  ('Aqua 600ml', 'Air mineral botol 600ml', 4000, 5000, 150, 300, 'Minuman', 'https://images.unsplash.com/photo-1564419320461-6870880221ad?w=400'),
  ('Teh Botol Sosro', 'Teh manis dalam botol', 5000, 6000, 80, 180, 'Minuman', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400'),
  ('Chitato 68g', 'Keripik kentang rasa original', 12000, 15000, 70, 220, 'Snack', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400'),
  ('Tango Wafer', 'Wafer coklat renyah', 8000, 10000, 100, 180, 'Snack', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400'),
  ('Kecap Manis ABC', 'Kecap manis kedelai premium', 15000, 18000, 50, 90, 'Bumbu Dapur', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400')
ON CONFLICT DO NOTHING;

-- =============================================================
-- ✅ SELESAI! Schema database Toko Hana siap digunakan.
-- =============================================================
-- Lanjut jalankan file: policies.sql untuk setup RLS
-- =============================================================
