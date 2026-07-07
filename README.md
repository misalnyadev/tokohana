# 🛒 Toko Hana v1.0 — Warungnya Rakyat 🇮🇩

Aplikasi toko online / e-commerce modern untuk **Toko Hana** — toko kelontong / warung digital dengan fitur lengkap seperti:

- 🛍️ Katalog produk dengan kategori (ikon custom nuansa warung!)
- 🛒 Keranjang belanja & checkout via WhatsApp
- 👤 Login/Register pelanggan (autentikasi via Supabase)
- 💎 Sistem loyalty point (HanaPoin)
- 🎁 Sistem referral
- 🪙 Integrasi Koin Pi Network (edukasi)
- 📊 Dashboard admin / backoffice
- 🏪 Mode Tamu untuk belanja offline
- 💳 Multi-payment: Cash, QRIS, COD, Koin Pi
- 🚚 Manajemen pengiriman & resi
- 🌐 Multi-bahasa (Indonesia / English)
- 🌙 Dark mode

---

## 🎨 IKON KATEGORI CUSTOM (Nuansa Warung!)

Aplikasi ini dilengkapi **11 ikon kategori original** dengan desain khas warung tradisional Indonesia, menggantikan ikon Lucide default:

| Kategori | Ikon | Deskripsi |
|----------|------|-----------|
| **Semua** | 🛒 | Keranjang belanja kayu |
| **Sembako** | 🛒 | Karung belanja kuning dengan label "SMB" |
| **Minuman** | 🥤 | Gelas biru dengan sedotan merah & gelembung |
| **Snack** | 🍪 | Kerupuk/snack orange dengan taburan emas |
| **Bumbu Dapur** | 🪵 | Cobek kayu dengan ulekan & bumbu |
| **Rumah Tangga** | 🪣 | Ember biru dengan sabun pink |
| **Makanan Instan** | 🍜 | Mangkok mie merah dengan uap |
| **Kosmetik** | 💄 | Bedak kompak pink dengan pita emas |
| **Rokok 18+** | 🚬 | Bungkus rokok putih-merah dengan label 18+ |
| **Digital** | 📱 | Handphone dengan layar "4G" |
| **Lainnya** | 📦 | Kardus paket coklat |

**Cara kerja:**
- File `js/category-icons.js` otomatis men-override ikon Lucide bawaan
- Ikon lama diganti dengan versi custom warung tanpa edit kode aplikasi
- Hanya mempengaruhi 11 kategori, ikon lain (cart, user, dll) tetap Lucide

**Preview:** Buka `preview-icons.html` di browser untuk melihat semua ikon.

---

## 📂 Struktur Project

```
toko-hana-app/
├── index.html              # Halaman utama aplikasi
├── config.js               # 🔑 Konfigurasi Supabase (EDIT FILE INI!)
├── js/
│   └── category-icons.js   # 🎨 11 ikon kategori custom (nuansa warung)
├── preview-icons.html      # 👀 Preview ikon kategori di browser
├── assets/
│   ├── logo_hana_512.png   # Logo Toko Hana
│   └── favicon.png         # Favicon
├── supabase/
│   ├── schema.sql          # SQL untuk setup database Supabase
│   └── policies.sql        # Row Level Security policies
├── .nojekyll               # Untuk GitHub Pages
├── README.md               # File ini
├── QUICKSTART.md           # 5 menit quick start
└── PANDUAN_DEPLOY.md       # Panduan upload ke GitHub
```

---

## 🚀 Cara Deploy ke GitHub Pages

### 1. Setup Repository GitHub
1. Buat repository baru di GitHub (misalnya `toko-hana`)
2. Upload semua file dari folder ini ke repository
3. Settings → Pages → Branch: `main` / folder: `/ (root)` → Save

### 2. Konfigurasi Supabase
1. Buka file `config.js`
2. Isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` Anda
3. Jalankan SQL schema di Supabase SQL Editor (file `supabase/schema.sql`)

### 3. Akses Aplikasi
Setelah GitHub Pages aktif, aplikasi akan tersedia di:
`https://<username>.github.io/toko-hana/`

---

## 🔑 Konfigurasi Supabase

Edit file `config.js` dan isi:

```javascript
window.SUPABASE_CONFIG = {
  url: 'https://your-project.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-anon-key'
};
```

Dapatkan URL dan Key di: **Supabase Dashboard → Settings → API**

---

## 📋 Setup Database (Wajib)

1. Buka **Supabase Dashboard** → **SQL Editor**
2. Copy-paste isi file `supabase/schema.sql`
3. Klik **Run** untuk membuat semua tabel
4. Copy-paste isi file `supabase/policies.sql`
5. Klik **Run** lagi untuk setup Row Level Security

---

## ✨ Fitur Unggulan

- **Mode Tamu** 🏪 — Pelanggan offline bisa checkout tanpa daftar
- **HanaPoin** ⭐ — Sistem loyalitas dengan tier Bronze → Silver → Gold → Pi Pioneer
- **Referral** 🎁 — Ajak teman, dapat poin berlipat
- **Koin Pi** 🪙 — Edukasi pembayaran crypto untuk generasi baru
- **Backoffice** 📊 — Dashboard admin lengkap dengan POS Restok, Manajemen Produk, dsb
- **Dark Mode** 🌙 — Nyaman di mata
- **Ikon Custom** 🎨 — 11 ikon kategori dengan desain warung asli

---

## 🛠️ Teknologi

- **React 18** (UMD build)
- **TailwindCSS** (via CDN)
- **Lucide Icons** (via CDN)
- **Supabase JS** (via CDN)
- **Vanilla JavaScript** — Tanpa build step!

---

## 🎨 Kustomisasi Ikon

Untuk mengubah warna/bentuk ikon kategori, edit file `js/category-icons.js`.

Strukturnya sederhana (mengikuti format Lucide UMD):

```javascript
window.lucide.icons.Sembako = [
  ["path", { d: "M5 9 L7 20 ...", fill: "#FFD8A8", stroke: "#8B5A2B" }],
  ["rect", { x: "9", y: "12", width: "10", height: "6", fill: "#D32F2F" }],
  // ... lebih banyak elemen
];
```

---

## 📜 Lisensi

© 2025 Toko Hana. Dibuat dengan ❤️ untuk UMKM Indonesia.

---

## 💡 Tips

- Gunakan GitHub Pages untuk hosting gratis
- Supabase Free Tier cukup untuk 500 MB database & 50k user
- Test di smartphone sebelum launch
- Backup database secara berkala
- Ikon custom bisa dimodifikasi sesuai branding warung Anda!

Selamat berbisnis! 🚀
