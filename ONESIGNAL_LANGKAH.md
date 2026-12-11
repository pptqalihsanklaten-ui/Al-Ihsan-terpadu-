# Bikin OneSignal - Langkah Klik Per Klik (HP)

## LANGKAH 1 - Daftar
1. Buka Chrome -> ketik onesignal.com
2. Klik Sign Up / Get Started
3. Daftar pakai Google / Email (pakai email pptqalihsan2@gmail.com biar sama dengan admin)
4. Verifikasi email kalau diminta

## LANGKAH 2 - Buat App
1. Di dashboard OneSignal, klik New App / Create App
2. Nama App: PPTQ Al Ihsan Terpadu
3. Klik Create / Next

## LANGKAH 3 - Pilih Web Push
1. Pilih Web Push (ikon globe / browser) - JANGAN pilih Android/iOS dulu
2. Pilih Typical Site / Custom Code
3. Klik Next

## LANGKAH 4 - Isi Site
- Site Name: PPTQ Al Ihsan Terpadu
- Site URL: https://pptqalihsanklaten-ui.github.io/Al-Ihsan-terpadu-/
  (ganti dengan link GitHub Pages kamu yang asli)
- Default Notification Icon: biarkan / upload icon-192.png kalau ada
- Klik Save / Next

## LANGKAH 5 - Ambil App ID
1. Masuk ke App PPTQ Al Ihsan Terpadu
2. Klik Settings (kiri bawah)
3. Klik Keys & IDs / Keys
4. Salin:
   - App ID (contoh: a1b2c3d4-xxxx-....)
   - REST API Key (JANGAN dibagikan ke wali, simpan di HP Admin saja)
   - VAPID Public Key (kalau ada)

## LANGKAH 6 - Tempel ke Aplikasi
1. Buka Codespaces repo Al-Ihsan-terpadu-
2. Buka file index.html -> cari tulisan ISI-APP-ID-ONESIGNAL-DISINI -> ganti dengan App ID kamu (2 tempat: di index.html dan di onesignal-config.js)
3. Buka file push.js / onesignal-config.js -> isi VAPID_PUBLIC_KEY
4. Commit -> Sync / Push
5. Tunggu 1-2 menit

## LANGKAH 7 - Tes di HP Wali
1. HP Wali: buka link GitHub Pages (online)
2. Akan muncul popup: "Tampilkan notifikasi?" -> klik Izinkan / Allow
3. Kalau tidak muncul popup: di aplikasi -> Pengaturan -> Aktifkan Notifikasi -> Izinkan
4. Di OneSignal dashboard (HP Admin): Messages -> New Push
5. Isi Judul: Tes Notifikasi, Isi: Fauzi jajan Rp 5.000, sisa saldo Rp 45.000
6. Kirim ke All / ke 1 HP wali
7. Tutup aplikasi di HP Wali -> tunggu 5 detik -> notifikasi harus muncul di bar atas seperti WA

## Kalau tidak muncul, cek ini di HP Wali:
- Pengaturan HP -> Aplikasi -> Chrome -> Notifikasi -> ON
- Chrome -> Setelan -> Notifikasi Situs -> Izinkan link GitHub Pages kamu
- Baterai -> Hemat Baterai -> MATIKAN untuk Chrome
- Pastikan HP Wali online
- Pastikan App ID sudah benar (tidak ada spasi / salah copy)

## Kirim Push Otomatis dari Admin (nanti setelah tes manual berhasil)
- Cara cepat: Admin setiap habis input, buka OneSignal -> New Push -> tulis detail (Fauzi jajan 5000, sisa 45000) -> Send
- Cara otomatis penuh: pakai Supabase Edge Function yang panggil OneSignal API saat ada data baru - ini langkah lanjutan, tes manual dulu.
