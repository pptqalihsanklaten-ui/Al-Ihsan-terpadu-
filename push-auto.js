// push-auto.js - Jembatan AUTO PUSH
// Cara pasang: upload file ini ke GitHub (sejajar index.html)
// Lalu di index.html tambahkan sebelum </body>:
// <script src="push-auto.js"></script>
// Kerjanya: setiap 20 detik cek notifikasi terbaru di Supabase.
// Kalau ada notifikasi baru (dari Admin Simpan), langsung kirim push lewat Edge Function send-push.
// Jadi Admin tidak perlu kirim manual dari OneSignal lagi.
(function(){
  let lastSentId = localStorage.getItem("pptq_last_push_id") || "";
  async function cek(){
    try{
      if(!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return;
      if(SUPABASE_URL.includes("ISI-DENGAN")) return;
      const url = SUPABASE_URL + "/rest/v1/notifikasi?select=id,judul,isi,waktu,santri_id,created_at&order=created_at.desc&limit=1";
      const res = await fetch(url, { headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": "Bearer "+SUPABASE_ANON_KEY }});
      if(!res.ok) return;
      const rows = await res.json();
      if(!rows || !rows.length) return;
      const n = rows[0];
      if(String(n.id) === String(lastSentId)) return;
      // Hanya kirim kalau notifikasinya baru (max 3 menit lalu) biar tidak kirim ulang yang lama
      const t = new Date(n.created_at || n.waktu || Date.now()).getTime();
      if(Date.now() - t > 3*60*1000) { lastSentId = String(n.id); localStorage.setItem("pptq_last_push_id", lastSentId); return; }
      lastSentId = String(n.id);
      localStorage.setItem("pptq_last_push_id", lastSentId);
      await fetch(SUPABASE_URL + "/functions/v1/send-push", {
        method: "POST",
        headers: { "Content-Type":"application/json", "Authorization":"Bearer "+SUPABASE_ANON_KEY, "apikey": SUPABASE_ANON_KEY },
        body: JSON.stringify({ title: n.judul || "PPTQ Al Ihsan Terpadu", message: n.isi || "", santri_id: n.santri_id || "" })
      });
    }catch(e){ console.log("auto-push cek gagal", e); }
  }
  setInterval(cek, 20000);
  setTimeout(cek, 5000);
})();
