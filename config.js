/**
 * ============================================================
 * 🔑 KONFIGURASI SUPABASE - EDIT FILE INI!
 * ============================================================
 *
 * 1. Buka Supabase Dashboard: https://app.supabase.com
 * 2. Pilih project Anda
 * 3. Settings → API
 * 4. Copy "Project URL" ke SUPABASE_URL
 * 5. Copy "anon public" key ke SUPABASE_ANON_KEY
 *
 * Aplikasi akan otomatis terkoneksi ke Supabase setelah
 * Anda mengisi kedua nilai di bawah ini.
 *
 * CATATAN: File ini aman untuk di-push ke GitHub
 * karena hanya berisi ANON KEY (public key).
 * ============================================================
 */

window.SUPABASE_CONFIG = {
  // 👇 GANTI DENGAN PROJECT URL SUPABASE ANDA
  url: 'https://YOUR-PROJECT-ID.supabase.co',

  // 👇 GANTI DENGAN ANON PUBLIC KEY SUPABASE ANDA
  anonKey: 'YOUR-ANON-PUBLIC-KEY-HERE',

  // 👇 Status koneksi (otomatis, jangan diedit)
  isConfigured: function () {
    return (
      this.url &&
      this.anonKey &&
      !this.url.includes('YOUR-PROJECT-ID') &&
      !this.anonKey.includes('YOUR-ANON')
    );
  }
};

/**
 * ============================================================
 * 🏪 KONFIGURASI TOKO (Opsional - bisa diubah nanti via Admin)
 * ============================================================
 */
window.STORE_CONFIG = {
  name: 'Toko Hana',
  tagline: 'Warungnya Rakyat 🇮🇩',
  phone: '628122792099', // Format: 62xxx (kode negara + nomor)
  address: 'Jl. Raya Pajajaran No. 10, Bogor',
  email: 'admin@tokohana.id'
};
