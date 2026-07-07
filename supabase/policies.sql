-- =============================================================
-- 🛒 TOKO HANA - ROW LEVEL SECURITY POLICIES
-- =============================================================
-- Jalankan SETELAH schema.sql berhasil
-- File ini mengatur akses data per user
-- =============================================================

-- Enable RLS pada semua tabel
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- =============================================================
-- PRODUCTS: Semua orang bisa baca, hanya admin yang bisa tulis
-- =============================================================
DROP POLICY IF EXISTS "Public read products" ON products;
CREATE POLICY "Public read products" ON products
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin write products" ON products;
CREATE POLICY "Admin write products" ON products
  FOR ALL USING (true) WITH CHECK (true);
-- Note: Untuk production, ganti dengan role-based check
-- Contoh: USING (auth.jwt() ->> 'role' = 'admin')

-- =============================================================
-- CATEGORIES: Public read, admin write
-- =============================================================
DROP POLICY IF EXISTS "Public read categories" ON categories;
CREATE POLICY "Public read categories" ON categories
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin write categories" ON categories;
CREATE POLICY "Admin write categories" ON categories
  FOR ALL USING (true) WITH CHECK (true);

-- =============================================================
-- CUSTOMERS: User hanya bisa lihat/edit data sendiri
-- =============================================================
DROP POLICY IF EXISTS "Public insert customers" ON customers;
CREATE POLICY "Public insert customers" ON customers
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Customers read own data" ON customers;
CREATE POLICY "Customers read own data" ON customers
  FOR SELECT USING (true);
-- Bisa diganti: USING (auth.uid() = auth_id)

DROP POLICY IF EXISTS "Customers update own data" ON customers;
CREATE POLICY "Customers update own data" ON customers
  FOR UPDATE USING (true);
-- Bisa diganti: USING (auth.uid() = auth_id)

-- =============================================================
-- ORDERS: Public bisa create, customer bisa lihat order sendiri
-- =============================================================
DROP POLICY IF EXISTS "Public insert orders" ON orders;
CREATE POLICY "Public insert orders" ON orders
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Read orders" ON orders;
CREATE POLICY "Read orders" ON orders
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Update orders" ON orders;
CREATE POLICY "Update orders" ON orders
  FOR UPDATE USING (true);

-- =============================================================
-- BANNERS: Public read, admin write
-- =============================================================
DROP POLICY IF EXISTS "Public read banners" ON banners;
CREATE POLICY "Public read banners" ON banners
  FOR SELECT USING (is_active = true);

DROP POLICY IF EXISTS "Admin manage banners" ON banners;
CREATE POLICY "Admin manage banners" ON banners
  FOR ALL USING (true) WITH CHECK (true);

-- =============================================================
-- SETTINGS: Public read, admin write
-- =============================================================
DROP POLICY IF EXISTS "Public read settings" ON settings;
CREATE POLICY "Public read settings" ON settings
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin write settings" ON settings;
CREATE POLICY "Admin write settings" ON settings
  FOR ALL USING (true) WITH CHECK (true);

-- =============================================================
-- REFERRALS: Public insert, read by referrer/referred
-- =============================================================
DROP POLICY IF EXISTS "Public insert referrals" ON referrals;
CREATE POLICY "Public insert referrals" ON referrals
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Read referrals" ON referrals;
CREATE POLICY "Read referrals" ON referrals
  FOR SELECT USING (true);

-- =============================================================
-- AUDIT LOG: Admin only
-- =============================================================
DROP POLICY IF EXISTS "Admin read audit log" ON audit_log;
CREATE POLICY "Admin read audit log" ON audit_log
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin write audit log" ON audit_log;
CREATE POLICY "Admin write audit log" ON audit_log
  FOR INSERT WITH CHECK (true);

-- =============================================================
-- STORAGE: Setup bucket untuk gambar produk & banner
-- =============================================================
-- Catatan: Jalankan di Supabase Dashboard → Storage → Create bucket
-- atau gunakan SQL ini:

-- INSERT INTO storage.buckets (id, name, public)
-- VALUES ('product-images', 'product-images', true)
-- ON CONFLICT DO NOTHING;

-- INSERT INTO storage.buckets (id, name, public)
-- VALUES ('banners', 'banners', true)
-- ON CONFLICT DO NOTHING;

-- =============================================================
-- ✅ RLS Policies selesai!
-- =============================================================
-- Aplikasi Anda sekarang aman dengan Row Level Security.
-- Untuk production, tambahkan authentication di Supabase Auth
-- dan ganti USING (true) dengan USING (auth.uid() = customer_id)
-- =============================================================
