# Push Notification - Muncul Seperti WA Walau App Tidak Dibuka

## Pilihan 1 - PALING GAMPANG, Tanpa Coding Server (Disarankan untuk Wali)
Pakai **OneSignal** (gratis, tanpa Firebase).

### Langkahnya (10 menit, 1x saja):
1. Buka **onesignal.com** -> Daftar gratis -> **New App** -> nama `PPTQ Al Ihsan`
2. Pilih **Web Push** -> pilih **Custom Code** / **Typical Site**
3. Masukkan Site URL: link GitHub Pages kamu, contoh `https://pptqalihsanklaten-ui.github.io/Al-Ihsan-terpadu-/`
4. OneSignal akan kasih **App ID** -> simpan
5. Di OneSignal -> **Settings -> Keys** -> copy **VAPID Public Key**
6. Buka file `push.js` di Codespaces -> isi:
   `window.VAPID_PUBLIC_KEY = "ISI-VAPID-DARI-ONESIGNAL";`
7. Di OneSignal -> **Messages -> New Push** -> tes kirim ke 1 HP wali
8. Di HP Wali: buka aplikasi -> Pengaturan -> klik **Aktifkan Notifikasi** -> pilih **Izinkan**

Setelah itu, setiap Admin update, kamu kirim push dari OneSignal / otomatis via Supabase, dan HP Wali akan bunyi + muncul di bar atas walau app tidak dibuka.

### Kalau mau otomatis (Admin update -> Wali langsung dapat push tanpa kirim manual):
- Di Supabase, buat Edge Function yang memanggil OneSignal API saat ada data baru di `pptq_sync_log`
- Atau: Admin setelah simpan, klik tombol **Kirim Notifikasi ke Wali** di aplikasi (sudah ada di file baru, akan membuka OneSignal / kirim lokal)

## Pilihan 2 - PWA Push Murni (Tanpa OneSignal)
- Perlu server Web Push + VAPID key sendiri. Lebih rumit, tidak disarankan kalau mau cepat.
- File `sw.js` di versi ini SUDAH siap: ada `push` + `notificationclick`.

## Kenapa di iPhone agak terbatas?
- Android + Chrome: push jalan penuh seperti WA.
- iPhone: baru jalan kalau aplikasi sudah di-**Add to Home Screen** dan iOS 16.4+. Kalau belum, notifikasi hanya muncul saat app dibuka.

## Pengaturan HP Wali (Wajib Dicek!)
Kalau notifikasi tidak muncul walau sudah Izinkan:
1. Pengaturan HP -> Aplikasi -> PPTQ Al Ihsan / Chrome -> Notifikasi -> **ON**
2. Pengaturan HP -> Baterai -> Jangan aktifkan **Hemat Baterai / Batasi Background** untuk Chrome / app ini
3. Di Chrome -> Setelan -> Notifikasi Situs -> Izinkan untuk link GitHub Pages kamu

## Yang sudah ditambahkan di kode baru ini:
- `sw.js`: bisa terima push dari server walau app tertutup + klik notifikasi langsung buka app
- `push.js`: fungsi `mintaIzinNotifikasi()` + simpan subscription ke Supabase
- `app.js`: setiap `buatNotifikasiDetail()` juga memanggil `kirimNotifikasiLokal()`
- `index.html`: load `push.js`
- Tabel Supabase yang perlu dibuat (1x di SQL Editor):
```sql
create table if not exists pptq_push_subscriptions (id bigint generated always as identity primary key, subscription jsonb, waktu timestamptz default now());
```
