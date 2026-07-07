# 📝 Changelog

## v1.0.0 - 2025 (Initial Release)

### ✨ Fitur Utama
- 🛍️ Katalog produk dengan kategori
- 🛒 Sistem keranjang belanja
- 💬 Checkout via WhatsApp
- 👤 Login/Register pelanggan
- 💎 Sistem loyalty HanaPoin (4 tier: Bronze, Silver, Gold, Pi Pioneer)
- 🎁 Sistem referral dengan bonus poin
- 🪙 Integrasi edukasi Koin Pi Network
- 🏪 Mode Tamu untuk belanja offline
- 💳 Multi-payment: Cash, QRIS, COD, Koin Pi
- 📦 Manajemen pengiriman & resi
- 📊 Dashboard admin/backoffice lengkap
- 🌐 Multi-bahasa (ID/EN)
- 🌙 Dark mode
- 🎨 Customizable branding (logo, pattern, warna)

### 🛠️ Tech Stack
- React 18 (UMD)
- TailwindCSS
- Lucide Icons
- Supabase JS v2
- Vanilla JavaScript (no build step)

### 📦 Struktur Project
```
toko-hana-app/
├── index.html              # Halaman utama (1.9MB, includes all React)
├── config.js               # Konfigurasi Supabase
├── assets/
│   ├── logo_hana_512.png
│   └── favicon.png
├── supabase/
│   ├── schema.sql          # Database schema
│   └── policies.sql        # RLS policies
├── .nojekyll               # GitHub Pages config
├── .gitignore
├── README.md
├── QUICKSTART.md           # 5-min quick start
├── PANDUAN_DEPLOY.md       # Panduan detail
└── CHANGELOG.md            # File ini
```

### 🔐 Security
- Row Level Security (RLS) di Supabase
- Anon key aman untuk di-push ke GitHub
- Service role key TIDAK boleh di-push

### 📜 License
© 2025 Toko Hana. All rights reserved.
