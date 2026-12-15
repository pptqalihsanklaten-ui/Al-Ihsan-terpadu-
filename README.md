# PPTQ Al Ihsan Terpadu - Key di config.js SAJA

## Aturan baru (sesuai maumu)
- Key HANYA di config.js, TIDAK di APK.
- Di APK tidak ada lagi kotak tempel key.
- Kalau mau ganti key, edit HANYA config.js.

## Cara isi key
1. Buka Supabase > Settings > API > anon public > Copy
2. Buka file config.js di GitHub (atau di HP)
3. Cari baris ini:
   SUPABASE_ANON_KEY: "TEMPEL_ANON_KEY_DI_SINI",
4. Ganti TEMPEL_ANON_KEY_DI_SINI dengan key kamu, jadi:
   SUPABASE_ANON_KEY: "eyJhbGciOi...",
   Jangan sampai hilang tanda " di depan dan belakang.
5. Save / Upload config.js ke GitHub, tunggu 1 menit.
6. Buka APK / link GitHub, langsung Login ADMIN. Tidak ada lagi minta key.

## File-nya
- index.html = tampilan saja
- style.css = desain premium + popup WA
- app.js = logika (baca key dari config.js)
- config.js = TEMPAT KEY - edit ini saja
- supabase.sql = RLS + data awal
