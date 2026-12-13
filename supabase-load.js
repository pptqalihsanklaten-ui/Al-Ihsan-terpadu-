// supabase-load.js - Biar APK / WebView tidak kosong
// Masalah: Di APK, localStorage-nya baru & kosong, beda dengan Chrome.
// Aplikasi lalu tampil 0 Santri, 0 Sangu, 0 Kode Wali.
// File ini: setiap dibuka, paksa ambil data ASLI dari Supabase, lalu tampilkan.
// Data asli aman di Supabase, tidak hilang.
// Cara pasang:
// 1. Upload file ini ke GitHub
// 2. Di index.html, setelah <script src="login-persist.js"></script> tambahkan:
//    <script src="supabase-load.js"></script>
// 3. Commit, tunggu 1-2 menit
// 4. REBUILD APK-nya di Build Cepat (hapus APK lama, Build lagi, Download lagi, Install lagi)
//    APK lama tidak ikut update otomatis, harus build ulang.
// 5. Buka APK baru -> data harus muncul lagi (8 Santri, 3 Kode Wali)
(function(){
  async function ambil(tabel){
    const res = await fetch(window.SUPABASE_URL + "/rest/v1/" + tabel + "?select=*&limit=100", {
      headers: { "apikey": window.SUPABASE_ANON_KEY, "Authorization": "Bearer " + window.SUPABASE_ANON_KEY }
    });
    if(!res.ok) throw new Error(tabel + " " + res.status);
    return await res.json();
  }
  function normalSantri(r){
    return { id: r.id || r.santri_id || ("s"+Math.random()), nama: r.nama||"", nis: r.nis||"", kelas: r.kelas||"", kamar: r.kamar||"", wali: r.wali||"", hp: r.hp||"", syahriah: r.syahriah||"none", nominal: Number(r.nominal||0) };
  }
  function normalKode(r){
    let ids = r.santriIds || r.santri_ids || r.santriIdsList || [];
    if(typeof ids === "string"){ try{ ids = JSON.parse(ids); }catch(e){ ids = ids ? [ids] : []; } }
    return { kode: r.kode||"", nama: r.nama||"", santriIds: Array.isArray(ids)?ids:[], aktif: r.aktif !== false };
  }
  async function muat(){
    try{
      if(!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return;
      if(String(window.SUPABASE_URL).includes("ISI-DENGAN")) return;
      if(!window.state) return;
      const santri = await ambil("santri");
      const kode = await ambil("kode_wali").catch(()=>[]);
      if(santri && santri.length){
        window.state.santri = santri.map(normalSantri);
      }
      if(kode && kode.length){
        window.state.kodeWali = kode.map(normalKode);
      }
      // Coba ambil sangu + notifikasi juga, kalau tabelnya ada
      try{
        const sangu = await ambil("sangu");
        if(sangu && sangu.length){
          window.state.sangu = sangu.map(r=>({ santriId: r.santri_id||r.santriId||"", jenis: r.jenis||"masuk", ket: r.ket||"", jumlah: Number(r.jumlah||0), tanggal: r.tanggal||"" }));
        }
      }catch(e){}
      try{
        const notif = await ambil("notifikasi");
        if(notif && notif.length){
          window.state.notif = notif.map(r=>({ santriId: r.santri_id||r.santriId||"", judul: r.judul||"", isi: r.isi||"", waktu: r.waktu||r.created_at||"" }));
        }
      }catch(e){}
      if(typeof window.saveLocal === "function"){ try{ window.saveLocal(); }catch(e){} }
      // Gambar ulang sesuai role yang sedang login
      if(window.state.role === "admin" && typeof window.showAdmin === "function") window.showAdmin();
      else if(window.state.role === "wali" && typeof window.showWali === "function") window.showWali();
      console.log("supabase-load: santri", window.state.santri.length, "kode", window.state.kodeWali.length);
    }catch(e){ console.log("supabase-load gagal", e); }
  }
  setTimeout(muat, 1200);
  setTimeout(muat, 3500);
})();
