# PPTQ Al Ihsan Terpadu — GitHub + Supabase

Aplikasi pesantren: Admin + Wali Santri, Sangu, Syahriah, Kas, Penilaian, Notifikasi.

## 1. Buat Supabase
1. Buka supabase.com → New Project → simpan password DB.
2. Di Supabase Dashboard → SQL Editor → New Query → paste isi `supabase.sql` → Run.
3. Settings → API → copy **Project URL** dan **anon public key**.
4. Buka `config.js` → isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY`.
5. Simpan.

## 2. Upload ke GitHub
1. Buat repo baru di github.com, contoh `pptq-al-ihsan-terpadu` (Public).
2. Upload semua file di folder ini: `index.html`, `style.css`, `app.js`, `config.js`, `supabase.sql`, `README.md`.
   Bisa lewat tombol **Add file → Upload files**.
3. Settings → Pages → Branch: `main` → Folder: `/ (root)` → Save.
4. Tunggu 1-2 menit → buka link GitHub Pages yang muncul.

## 3. Login
- **Admin:** pptqalihsan2@gmail.com / Berkah123
- **Wali:** pakai Kode Wali dari menu Kode Wali di Dashboard Admin.
  Contoh kode demo: AHSAN-001, ROZAQ-RIDHO, MUQIT-FADLAN

## 4. Aturan yang sudah diterapkan
- Syahriah standar Rp 250.000/bulan.
- Rozaq & Ridho GABUNG Rp 300.000 berdua (bukan per orang).
- Muqit & Fadlan GABUNG (keluarga Muqaffi).
- Salahudin Al Ayyubi, Abdullah Muqaff, Zainal Abidin: TIDAK ADA Syahriah, disembunyikan di kartu.
- Kas Rp 10.000/santri/bulan TANPA TERKECUALI. Dibagi 5.000 kebersihan + 5.000 pondok.
- Bayar Syahriah/Kas lewat Sangu → otomatis sinkron ke tabel Syahriah/Kas pertahun.
- Pemasukan Sangu: opsi Kiriman Orang Tua, Sangu Bulanan, Hadiah, dll + jumlah CUSTOM bebas ketik.
- Notifikasi: setiap admin ubah riwayat → wali dapat notif lonceng + suara.
- Pengaturan roda gigi: Mode Gelap/Terang, Ganti Font, Berjalan di Aplikasi Lain, Suara Dering (default dulu, custom segera hadir).

## 5. Edit di GitHub
- Edit langsung di github.com: klik file → pensil (Edit) → Commit.
- Atau edit di HP pakai aplikasi GitHub → buka repo → edit file.
- Kalau mau edit besar, download repo → edit di VS Code / HP → upload lagi.

## 6. Supabase Realtime (agar notifikasi langsung)
Di Supabase → Database → Replication → aktifkan untuk tabel `notifikasi`, `sangu`, `syahriah`, `kas`.
Di `app.js`, fungsi `notify()` sudah menyimpan ke localStorage. Untuk produksi penuh, aktifkan juga insert ke tabel Supabase (lihat komentar di supabase.sql).

## Catatan
Versi ini memakai localStorage sebagai fallback agar tetap jalan walau Supabase belum diisi. Setelah Supabase diisi, data akan tersimpan di Supabase.
