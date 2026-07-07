# 📖 PANDUAN LENGKAP DEPLOY TOKO HANA KE GITHUB PAGES

Halo! Saya sudah menyiapkan semuanya untuk Anda. Ikuti langkah-langkah berikut untuk membuat Toko Hana online di GitHub Pages + Supabase.

---

## 🎯 RINGKASAN ARSITEKTUR

```
┌─────────────────┐      ┌──────────────────┐
│  GitHub Pages   │      │    Supabase      │
│  (Frontend)     │◀────▶│   (Database)     │
│  index.html     │      │  - products      │
│  config.js      │      │  - customers     │
│                 │      │  - orders        │
│                 │      │  - categories    │
└─────────────────┘      └──────────────────┘
```

**Cara kerjanya:**
- 🌐 File statis (HTML, CSS, JS) di-hosting gratis di **GitHub Pages**
- 🗄️ Data (produk, customer, order) disimpan di **Supabase** (database PostgreSQL)
- 🔑 File `config.js` berisi URL & key Supabase (aman untuk di-push ke GitHub)

---

## 📋 LANGKAH 1: SETUP SUPABASE (5 menit)

### 1.1 Buat Akun Supabase
1. Buka: **https://supabase.com**
2. Klik **"Start your project"**
3. Login dengan GitHub (recommended)

### 1.2 Buat Project Baru
1. Klik **"New Project"**
2. Isi:
   - **Name**: `toko-hana` (atau nama bebas)
   - **Database Password**: Buat password kuat (catat & simpan!)
   - **Region**: Singapore (paling dekat dengan Indonesia)
3. Klik **"Create new project"**
4. Tunggu ~2 menit sampai project siap

### 1.3 Ambil URL & API Key
1. Buka **Settings** (⚙️ icon) → **API**
2. Catat:
   - **Project URL** → ini `SUPABASE_URL` Anda
   - **anon public key** → ini `SUPABASE_ANON_KEY` Anda
   - 🔒 JANGAN bagikan `service_role` key ke siapapun!

### 1.4 Setup Database
1. Buka **SQL Editor** di sidebar kiri
2. Klik **"New query"**
3. Copy-paste SELURUH isi file `supabase/schema.sql`
4. Klik **"Run"** (atau Ctrl+Enter)
5. Tunggu sampai berhasil (~10 detik)
6. **New query** lagi
7. Copy-paste SELURUH isi file `supabase/policies.sql`
8. Klik **"Run"** lagi

✅ Database siap! Ada 8 tabel baru: products, customers, orders, dll.

### 1.5 Verifikasi
1. Buka **Table Editor** di sidebar
2. Anda akan melihat tabel: `products`, `customers`, `orders`, `categories`, `banners`, `settings`, `referrals`, `audit_log`
3. Tabel `products` sudah ada 10 produk contoh 🎉

---

## 📋 LANGKAH 2: SETUP GITHUB (3 menit)

### 2.1 Buat Repository Baru
1. Login ke **GitHub.com**
2. Klik **"+"** (kanan atas) → **"New repository"**
3. Isi:
   - **Repository name**: `toko-hana` (atau nama bebas)
   - **Description**: "Toko Hana - Warungnya Rakyat"
   - **Public** ✅ (supaya GitHub Pages aktif)
   - JANGAN centang "Add README" / ".gitignore" (kita sudah punya)
4. Klik **"Create repository"**

### 2.2 Upload File ke GitHub

Ada 2 cara:

#### Cara A: Web Interface (Paling Mudah)
1. Di halaman repo baru, klik **"uploading an existing file"** link
2. Drag & drop SEMUA file & folder dari `toko-hana-app/`:
   - `index.html`
   - `config.js`
   - `assets/`
   - `supabase/`
   - `README.md`
   - `PANDUAN_DEPLOY.md`
   - `.nojekyll`
3. Klik **"Commit changes"**

#### Cara B: Git Command Line
```bash
cd toko-hana-app
git init
git add .
git commit -m "Initial commit: Toko Hana v1.0"
git branch -M main
git remote add origin https://github.com/USERNAME/toko-hana.git
git push -u origin main
```

---

## 📋 LANGKAH 3: KONFIGURASI (2 menit)

### 3.1 Edit `config.js` di GitHub
1. Buka file `config.js` di repository GitHub Anda
2. Klik ✏️ icon (Edit)
3. Ganti:
   ```javascript
   url: 'https://YOUR-PROJECT-ID.supabase.co',
   ```
   dengan URL Supabase Anda (dari Langkah 1.3)
   
4. Ganti:
   ```javascript
   anonKey: 'YOUR-ANON-PUBLIC-KEY-HERE',
   ```
   dengan anon key Supabase Anda (dari Langkah 1.3)

5. Klik **"Commit changes"**

### 3.2 Aktifkan GitHub Pages
1. Buka **Settings** tab di repository
2. Scroll ke **"Pages"** di sidebar kiri
3. Di bagian **"Source"**:
   - Pilih branch: `main`
   - Folder: `/ (root)`
4. Klik **"Save"**
5. Tunggu ~1 menit
6. Refresh halaman, Anda akan melihat URL seperti:
   ```
   https://USERNAME.github.io/toko-hana/
   ```

---

## 📋 LANGKAH 4: TESTING (5 menit)

### 4.1 Buka Aplikasi
Buka URL GitHub Pages Anda di browser HP/laptop.

### 4.2 Cek Console Browser
1. Tekan **F12** (di laptop) atau inspect element (di HP)
2. Buka tab **Console**
3. Anda akan melihat:
   ```
   ✅ Supabase client initialized
   ✅ Supabase connected. Products table accessible.
   ```

### 4.3 Test Fitur
1. ✅ Lihat produk di beranda (10 produk contoh)
2. ✅ Klik produk → detail muncul
3. ✅ Tambah ke keranjang
4. ✅ Buka tab **Profil** → register akun baru
5. ✅ Logout, login lagi
6. ✅ Test mode Admin: URL `.../#/admin`
   - Password default: tidak ada, langsung masuk
   - Atau buat password nanti di update settings

---

## 🔐 KEAMANAN (Penting!)

✅ **AMAN** untuk di-push ke GitHub:
- `anon key` Supabase → aman (dilindungi Row Level Security)
- File `config.js` dengan URL/anon key → aman

❌ **JANGAN PERNAH** push:
- `service_role` key Supabase → bisa bypass RLS
- Password admin asli
- API key pihak ketiga yang bersifat private

Row Level Security (RLS) di Supabase memastikan user hanya bisa akses data yang diizinkan.

---

## 🎨 KUSTOMISASI (Opsional)

### Ganti Logo
Upload logo baru ke `assets/` dengan nama yang sama (`logo_hana_512.png`).

### Ganti Tema Warna
Edit di `index.html`, cari `#703d92` (purple) dan ganti dengan warna brand Anda.

### Tambah Produk
- Buka Supabase → **Table Editor** → tabel **products**
- Klik **"Insert row"**
- Isi: name, price, stock, category, image (URL)
- **Save** → otomatis muncul di aplikasi!

### Ganti Nomor WhatsApp
- Buka Supabase → **Table Editor** → tabel **settings**
- Cari row dengan key `merchant_wa`
- Edit value dengan nomor WA baru (format: 628xxx)

---

## 🆘 TROUBLESHOOTING

### ❌ "Failed to connect to Supabase"
- ✅ Pastikan `config.js` sudah diisi dengan benar
- ✅ Pastikan tidak ada spasi di awal/akhir URL & key
- ✅ Cek Console browser (F12) untuk error detail
- ✅ Test di Supabase Dashboard → Settings → API → copy ulang

### ❌ "Row violates row-level security policy"
- ✅ Anda belum menjalankan `supabase/policies.sql`
- ✅ Buka Supabase → SQL Editor → jalankan ulang

### ❌ GitHub Pages tidak aktif
- ✅ Tunggu 5-10 menit setelah enable
- ✅ Pastikan repo **Public**
- ✅ Cek Settings → Pages → Source = `main` branch
- ✅ Buka **Actions** tab untuk lihat build log

### ❌ Blank screen / putih
- ✅ Buka Console (F12) → lihat error
- ✅ Pastikan semua file terupload (cek repo GitHub)
- ✅ Coba hard refresh (Ctrl+Shift+R)

### ❌ Produk tidak muncul
- ✅ Cek tabel `products` di Supabase
- ✅ Pastikan RLS policy "Public read products" aktif
- ✅ Cek Console untuk error 401/403

---

## 📊 TESTING CHECKLIST

Setelah setup, test semua fitur ini:

- [ ] 🏠 Halaman utama muncul dengan produk
- [ ] 🔍 Filter kategori berfungsi
- [ ] 🛒 Tambah produk ke keranjang
- [ ] 💰 Checkout muncul struk WhatsApp
- [ ] 👤 Register akun baru berhasil
- [ ] 🔑 Login dengan akun terdaftar
- [ ] ⭐ Sistem poin berfungsi (HanaPoin)
- [ ] 🎁 Kode referral bisa dipakai
- [ ] 🏪 Mode Tamu (belanja offline) berfungsi
- [ ] 📊 Backoffice: `/admin` bisa diakses
- [ ] 💳 QRIS modal muncul
- [ ] 🪙 Koin Pi modal muncul
- [ ] 🌐 Ganti bahasa ID/EN
- [ ] 🌙 Dark mode toggle

---

## 🚀 LANJUTAN (Advanced)

### Custom Domain
1. Beli domain (misal: `tokohana.id`)
2. Di GitHub Pages settings, masukkan **Custom domain**
3. Setup DNS di provider domain

### Auto-Deploy Updates
Setiap push ke `main` branch → otomatis update di GitHub Pages.

### Tambah Storage untuk Gambar
1. Supabase → **Storage** → **Create bucket** → `product-images`
2. Upload gambar produk
3. Gunakan URL Supabase di kolom `image` tabel `products`

### Backup Database
1. Supabase → **Settings** → **Database**
2. **"Backup"** → Schedule automatic daily backups

---

## 📞 BANTUAN

### Butuh Bantuan?
- 📚 Supabase Docs: https://supabase.com/docs
- 📚 GitHub Pages Docs: https://pages.github.com
- 🐛 Report bug di repo GitHub Anda (Issues tab)

### Kontak Pengembang
Buat Issue di repo atau hubungi saya langsung.

---

## 🎉 SELESAI!

Aplikasi Toko Hana Anda sekarang sudah online! 🎊

**URL Aplikasi**: `https://USERNAME.github.io/toko-hana/`

Tinggal share URL ke pelanggan Anda, dan mereka bisa langsung belanja! 🛒

---

💡 **Tips Pro**: 
- Pin URL di HP Anda untuk akses cepat
- Share ke WhatsApp Business untuk jualan
- Backup database setiap minggu
- Monitor transaksi via Supabase Dashboard

Selamat berbisnis! 🚀🇮🇩
