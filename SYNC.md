# Sinkron Otomatis Offline -> Online

## Alurnya
1. Admin ubah data saat OFFLINE -> tersimpan di HP (localStorage) + masuk antrian `pptq_offline_queue`
2. Muncul badge: `⏳ 3 belum tersinkron`
3. HP online lagi -> otomatis kirim ke Supabase (tanpa pencet apa-apa)
4. Badge berubah jadi `✅ Tersinkron`
5. HP Wali buka aplikasi saat online -> otomatis ambil data terbaru dari Supabase

## Untuk APK
- Pakai PWA Install (Chrome -> Tambahkan ke Layar Utama) = paling stabil untuk offline+sync
- Kalau pakai wrapper APK (Median / WebIntoApp / AppsGeyser):
  - Aktifkan: Enable Caching / Offline Cache / Allow Local Storage
  - Jangan aktifkan: Clear Cache on Exit
  - URL: link GitHub Pages kamu

## Supabase - tabel opsional untuk log sinkron
Jalankan di SQL Editor Supabase:
```sql
create table if not exists pptq_sync_log (id bigint generated always as identity primary key, type text, data jsonb, waktu timestamptz default now());
```
Kalau tabel belum dibuat, sinkron tetap jalan (data lokal tetap tersimpan), hanya log server yang dilewati.

## Cek antrian di HP
Buka Console / di aplikasi, ketik di DevTools:
`JSON.parse(localStorage.getItem('pptq_offline_queue'))`
