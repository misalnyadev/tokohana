# ⚡ Quick Start - 5 Menit Online!

Untuk Anda yang sudah familiar dengan GitHub + Supabase, ini shortcut-nya:

## 🎯 TL;DR

### 1. Setup Supabase (2 menit)
- Buat project di https://supabase.com
- **SQL Editor** → Run `supabase/schema.sql` lalu `supabase/policies.sql`
- **Settings → API** → Copy `URL` & `anon public key`

### 2. Edit config.js (1 menit)
```javascript
window.SUPABASE_CONFIG = {
  url: 'https://abc123.supabase.co',     // ← paste URL di sini
  anonKey: 'eyJhbGciOi...',              // ← paste anon key di sini
  ...
};
```

### 3. Push ke GitHub (2 menit)
```bash
cd toko-hana-app
git init
git add .
git commit -m "Initial: Toko Hana v1.0"
git branch -M main
git remote add origin https://github.com/USERNAME/toko-hana.git
git push -u origin main
```

### 4. Enable GitHub Pages
- Repo → **Settings** → **Pages** → Source: `main` / `(root)` → Save
- Tunggu 1 menit, buka `https://USERNAME.github.io/toko-hana/`

## 🎉 Done!

Aplikasi langsung jalan, tinggal share URL ke pelanggan!

---

Butuh panduan detail? Baca **PANDUAN_DEPLOY.md** (file terpisah di repo ini).
