// login-persist.js - Biar tidak isi Kode Wali terus setiap buka aplikasi
// Masalah: app.js selalu panggil showLogin() saat dibuka, walau state.user sudah tersimpan.
// File ini: setelah aplikasi kebuka, cek apakah sudah pernah login.
// Kalau sudah, langsung masuk ke Dashboard (Admin / Wali) tanpa isi kode lagi.
// Keluar tetap bisa: tombol Keluar akan hapus login tersimpan, jadi besoknya minta kode lagi (normal).
// Cara pasang:
// 1. Upload file ini ke GitHub (sejajar index.html)
// 2. Di index.html, setelah <script src="push-auto.js"></script> tambahkan:
//    <script src="login-persist.js"></script>
// 3. Commit, tunggu 1-2 menit. Login 1x lagi, setelah itu tutup-buka lagi sudah langsung masuk.
(function(){
  let sudah = false;
  function coba(){
    if(sudah) return;
    try{
      if(!window.state || !window.state.user || !window.state.role) return;
      // Jangan ganggu kalau user sedang di halaman login tapi baru saja klik Keluar:
      // Keluar sudah set state.user=null, jadi di atas sudah return.
      sudah = true;
      if(window.state.role === "admin" && typeof window.showAdmin === "function") window.showAdmin();
      else if(window.state.role === "wali" && typeof window.showWali === "function") window.showWali();
    }catch(e){}
  }
  // app.js jalan dulu, baru file ini jalan. Cek 3x biar keburu ke-load semua.
  setTimeout(coba, 800);
  setTimeout(coba, 2000);
  setTimeout(coba, 4000);
})();
