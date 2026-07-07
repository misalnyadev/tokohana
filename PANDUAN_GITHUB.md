# 🚀 Panduan Deploy ke GitHub Pages (5 Menit)

Kawan sudah punya repo kosong di GitHub. Ikuti langkah-langkah ini dengan teliti:

---

## 📋 LANGKAH 1: Buat Repository Baru (kalau belum)

1. Login ke **https://github.com**
2. Klik tombol **"+"** (kanan atas) → **"New repository"**
3. Isi form:
   - **Repository name**: `tokohana` ⚠️ (harus nama ini, lowercase, tanpa spasi)
   - **Description**: `Toko Hana - Warungnya Rakyat 🇮🇩`
   - **Public** ✅ (supaya GitHub Pages gratis aktif)
   - ❌ JANGAN centang "Add a README file"
   - ❌ JANGAN centang "Add .gitignore"
4. Klik **"Create repository"**

URL repo Anda akan jadi: `https://github.com/USERNAME/tokohana`

---

## 📋 LANGKAH 2: Upload File (Pilih Salah Satu)

### 🅰️ Cara Drag & Drop (Paling Mudah)

1. Di halaman repo baru, cari pesan **"uploading an existing file"** — klik link tersebut
2. **Drag & drop** semua file dari folder `tokohana/` ke area upload:

```
📁 tokohana/
├── 📄 index.html
├── 📄 config.js
├── 📄 README.md
├── 📄 .nojekyll
├── 📄 .gitignore
├── 📄 PANDUAN_DEPLOY.md
├── 📄 PANDUAN_GITHUB.md
├── 📄 QUICKSTART.md
├── 📄 CHANGELOG.md
├── 📄 CNAME
├── 📁 assets/
│   ├── 🖼️ logo_hana_512.png
│   └── favicon.png
├── 📁 js/
│   └── 📄 category-icons.js
├── 📁 supabase/
│   ├── 📄 schema.sql
│   └── 📄 policies.sql
```

3. Tunggu sampai semua ter-upload (progress 100%)
4. Klik **"Commit changes"**
5. ✅ Selesai! Lanjut ke Langkah 3

### 🅱️ Cara Upload ZIP (Lebih Praktis)

1. Saya sudah siapkan file ZIP di `/home/user/tokohana.zip` (687 KB)
2. Di GitHub, klik **"uploading an existing file"**
3. Drag & drop file `tokohana.zip` ke area upload
4. ⚠️ **JANGAN commit dulu!** Klik file ZIP yang sudah ter-upload
5. Klik kanan → "Extract" atau extract otomatis di GitHub (kalau ada)
6. Atau, lebih baik: extract ZIP di komputer Anda, lalu drag & drop folder hasil extract (cara 🅰️)

---

## 📋 LANGKAH 3: Aktifkan GitHub Pages

1. Di repo Anda, klik tab **"Settings"** (di atas)
2. Scroll ke bawah, klik **"Pages"** di sidebar kiri
3. Di bagian **"Source"**:
   - Pilih **"Deploy from a branch"**
   - Branch: **`main`**
   - Folder: **`/ (root)`**
4. Klik **"Save"**
5. ⏳ Tunggu 30 detik - 2 menit (GitHub sedang build)

Setelah selesai, Anda akan lihat:
```
✅ Your site is live at https://USERNAME.github.io/tokohana/
```

---

## 📋 LANGKAH 4: Konfigurasi Supabase (Opsional tapi Disarankan)

Tanpa Supabase, aplikasi jalan dengan **data dummy** (10 produk contoh). Untuk data asli & multi-device, setup Supabase:

### 4.1 Buat Project Supabase
1. Buka **https://supabase.com** → klik **"Start your project"**
2. Login dengan GitHub (recommended)
3. Klik **"New Project"**
4. Isi:
   - **Name**: `toko-hana` (atau bebas)
   - **Database Password**: Buat password kuat (CATAT!)
   - **Region**: **Singapore** (paling dekat Indonesia)
5. Klik **"Create new project"** → tunggu ~2 menit

### 4.2 Setup Database
1. Di sidebar kiri, klik **"SQL Editor"**
2. Klik **"New query"**
3. Copy-paste SELURUH isi dari `supabase/schema.sql` ke editor
4. Klik tombol **"Run"** (atau Ctrl+Enter) → tunggu ~10 detik
5. **Buat query baru lagi**
6. Copy-paste SELURUH isi dari `supabase/policies.sql`
7. Klik **"Run"** lagi

✅ Database siap! Ada 8 tabel baru: products, customers, orders, dll.

### 4.3 Ambil API Key
1. Di sidebar kiri, klik ⚙️ **"Settings"** → **"API"**
2. Catat:
   - 📋 **Project URL** → contoh: `https://abcxyz.supabase.co`
   - 🔑 **anon public key** → string panjang yang dimulai dengan `eyJ...`
3. ⚠️ JANGAN share **service_role** key ke siapapun!

### 4.4 Edit `config.js` di GitHub
1. Di repo GitHub Anda, klik file `config.js`
2. Klik ikon pensil ✏️ (Edit)
3. Ganti:
   ```javascript
   url: 'https://YOUR-PROJECT-ID.supabase.co',
   ```
   dengan URL Anda (dari 4.3)
4. Ganti:
   ```javascript
   anonKey: 'YOUR-ANON-PUBLIC-KEY-HERE',
   ```
   dengan anon key Anda
5. Scroll ke bawah, klik **"Commit changes"**

⏳ Tunggu 1-2 menit untuk GitHub rebuild. Refresh halaman GitHub Pages.

---

## 📋 LANGKAH 5: Testing Final

1. Buka URL GitHub Pages Anda di HP
2. Seharusnya muncul logo Toko Hana + produk
3. Coba klik kategori — ikon **custom warung** (keranjang, gelas, mangkok mie, dll) akan muncul ✅
4. Coba register akun baru (kalau sudah setup Supabase)
5. Share URL ke WhatsApp!

---

## 🎉 SELESAI!

URL Toko Hana Anda:
```
https://USERNAME.github.io/tokohana/
```

Tinggal share ke pelanggan! 🚀

---

## ❓ Troubleshooting

### ❌ "404 Not Found" saat buka URL
- Tunggu 1-3 menit setelah enable Pages (butuh waktu deploy)
- Cek tab **"Actions"** di repo → lihat status build
- Pastikan branch & folder benar (main / root)

### ❌ Halaman putih / blank
- Buka **Console** browser (F12) → lihat error
- Kemungkinan path file salah (case-sensitive!)
- Pastikan upload file **index.html** di root repo, bukan di sub-folder

### ❌ Ikon kategori masih Lucide default
- Pastikan file `js/category-icons.js` ikut ter-upload
- Cek Console: harus ada log `🏪 Ikon kategori custom (nuansa warung) berhasil di-load!`
- Hard refresh: Ctrl+Shift+R

### ❌ Supabase error
- Cek Console: `✅ Supabase connected` atau `Failed to connect`
- Pastikan URL & key di `config.js` benar (no trailing slash!)
- Pastikan RLS policies sudah di-run (lihat 4.2)

### ❌ Tombol WhatsApp tidak buka
- Cek nomor WA di `config.js` (format: 628xxx, tanpa +)
- Pastikan HP yang dibuka WhatsApp-nya

---

## 💡 Tips Pro

- **Custom domain**: Beli domain di Niagahoster / Namecheap, lalu setting di Settings → Pages → Custom domain
- **HTTPS otomatis**: GitHub Pages kasih SSL gratis
- **Auto-rebuild**: Setiap push ke main → otomatis deploy ulang
- **CDN global**: GitHub Pages pakai CloudFlare → cepat di seluruh dunia

---

Butuh bantuan? Bilang aja kawan! 🫡
