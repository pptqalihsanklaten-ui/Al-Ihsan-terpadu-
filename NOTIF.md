# Notifikasi Detail Wali

## Format notifikasi (otomatis saat Admin simpan)
- Jajan: `Fauzi jajan Rp 5.000 (Jajan di kantin) pada 11 Desember 2026, 20.15 • Sisa saldo: Rp 45.000`
- Sangu Masuk: `Fauzi menerima Rp 100.000 dari Kiriman Orang Tua • Sisa saldo: Rp 145.000`
- Bayar Kas: `Fauzi bayar kas Rp 10.000 untuk bulan Desember 2026 • Sisa saldo: Rp 35.000 • Rincian: Rp 5.000 alat kebersihan + Rp 5.000 keperluan pondok`
- Bayar Syahriah: `Fauzi bayar syahriah Rp 250.000 untuk bulan Desember 2026 • Sisa saldo: Rp 20.000 • Status: LUNAS`
- Menabung: `Fauzi menabung Rp 20.000 • Sisa saldo: Rp 30.000 • Tabungan bertambah`
- Amaliyah / Mengaji / Tahfidz: nama santri + kategori + nilai + keterangan + waktu

## Di aplikasi
- Wali buka lonceng 🔔 -> lihat list lengkap dengan judul, isi detail, sisa saldo, waktu, dan tombol Tandai Sudah Dibaca
- Notifikasi yang belum dibaca ada angka merah di lonceng
- Saat offline, notifikasi disimpan di HP, saat online otomatis tersinkron ke HP wali

## Untuk Admin (di Codespaces)
Setiap tombol Simpan di Sangu / Syahriah / Kas / Penilaian harus memanggil:
`buatNotifikasiDetail('sangu_keluar_jajan', {santri: nama, nominal: 5000, keterangan: '...', saldoSebelum, saldoSesudah})`
Jenis yang tersedia: sangu_keluar_jajan, sangu_keluar_tabung, sangu_masuk, sangu_keluar_kas, sangu_keluar_syahriah, penilaian_amaliyah, penilaian_mengaji, penilaian_tahfidz, syahriah_lunas, kas_lunas
