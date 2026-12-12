// push-auto.js V2 - Perbaikan: Simpan Admin langsung ke Supabase + kirim push
// Masalah sebelumnya: Admin Simpan hanya tersimpan di HP Admin (localStorage),
// tidak sampai ke Supabase, jadi HP Wali tetap Rp 0 dan push tidak jalan.
// File ini membungkus fungsi simpan & notify yang sudah ada:
// - setiap Admin Simpan -> kirim juga ke tabel Supabase (sangu + notifikasi)
// - lalu langsung panggil Edge Function send-push
// Cara pasang: TIMPA file push-auto.js lama di GitHub dengan file ini (Upload -> Commit).
// index.html TIDAK perlu diubah lagi, sudah ada <script src="push-auto.js"></script>
(function(){
  function supaHeaders(){ return { "apikey": window.SUPABASE_ANON_KEY, "Authorization": "Bearer "+window.SUPABASE_ANON_KEY, "Content-Type":"application/json", "Prefer":"return=minimal" }; }
  function ok(){ return window.SUPABASE_URL && window.SUPABASE_ANON_KEY && !String(window.SUPABASE_URL).includes("ISI-DENGAN"); }
  async function keSupabase(tabel, body){
    if(!ok()) return;
    try{ await fetch(window.SUPABASE_URL+"/rest/v1/"+tabel, { method:"POST", headers: supaHeaders(), body: JSON.stringify(body) }); }catch(e){ console.log("gagal ke Supabase", tabel, e); }
  }
  async function kirimPush(judul, isi, santriId){
    if(!ok()) return;
    try{
      await fetch(window.SUPABASE_URL+"/functions/v1/send-push", { method:"POST", headers:{ "Content-Type":"application/json", "Authorization":"Bearer "+window.SUPABASE_ANON_KEY, "apikey": window.SUPABASE_ANON_KEY }, body: JSON.stringify({ title: judul||"PPTQ Al Ihsan Terpadu", message: isi||"", santri_id: santriId||"" }) });
    }catch(e){ console.log("gagal send-push", e); }
  }
  // 1) Bungkus notify(id, judul, isi, kategori) -> simpan notifikasi ke Supabase + kirim push
  if(typeof window.notify === "function" && !window.notify.__pptqWrapped){
    const oriNotify = window.notify;
    const wrapped = function(id, judul, isi, kategori){
      try{ oriNotify(id, judul, isi, kategori); }catch(e){}
      // Cari santriId: id bisa berupa id santri atau sudah santri_id
      let santriId = id;
      try{ const s = (window.state && window.state.santri||[]).find(x=>x.id===id); if(s) santriId = s.id; }catch(e){}
      keSupabase("notifikasi", { santri_id: santriId, judul: judul, isi: isi, waktu: new Date().toISOString(), kategori: kategori||"" });
      kirimPush(judul, isi, santriId);
    };
    wrapped.__pptqWrapped = true;
    window.notify = wrapped;
  }
  // 2) Bungkus simpanSangu(id) -> setelah simpan lokal, kirim transaksi terakhir ke Supabase
  function bungkusSangu(){
    if(typeof window.simpanSangu !== "function" || window.simpanSangu.__pptqWrapped) return;
    const ori = window.simpanSangu;
    const wrapped = function(id){
      const sebelum = (window.state && window.state.sangu||[]).length;
      try{ ori(id); }catch(e){ console.log(e); }
      setTimeout(()=>{
        try{
          const list = window.state && window.state.sangu||[];
          const tr = list[list.length-1];
          if(tr && list.length > sebelum){
            keSupabase("sangu", { santri_id: tr.santriId||id, jenis: tr.jenis||"", ket: tr.ket||"", jumlah: tr.jumlah||0, tanggal: tr.tanggal||new Date().toLocaleDateString("id-ID") });
          }
        }catch(e){}
      }, 300);
    };
    wrapped.__pptqWrapped = true;
    window.simpanSangu = wrapped;
  }
  bungkusSangu();
  setTimeout(bungkusSangu, 1000);
  console.log("push-auto V2 aktif");
})();
