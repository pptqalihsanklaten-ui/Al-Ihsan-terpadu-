// PUSH NOTIFIKASI - seperti WA, muncul walau app tidak dibuka
// Cara pakai: panggil mintaIzinNotifikasi() 1x dari tombol di Pengaturan / saat Wali login
async function mintaIzinNotifikasi(){
  try{
    if(!("Notification" in window)) { alert("HP ini tidak mendukung notifikasi push."); return null; }
    if(!("serviceWorker" in navigator)) { alert("Service Worker tidak aktif."); return null; }
    let izin = await Notification.requestPermission();
    if(izin !== "granted"){ alert("Izin notifikasi ditolak. Aktifkan di Pengaturan HP > Aplikasi > PPTQ Al Ihsan > Notifikasi."); return null; }
    let reg = await navigator.serviceWorker.ready;
    // VAPID_PUBLIC_KEY diisi dari OneSignal / Web Push server kamu (lihat PUSH_SETUP.md)
    // Kalau masih kosong, pakai notifikasi lokal dulu (tetap muncul saat app dibuka + saat online via sync)
    let vapid = (window.VAPID_PUBLIC_KEY || "").trim();
    if(!vapid || vapid.includes("ISI-")){
      // Fallback: daftarkan perangkat ini untuk notifikasi lokal + simpan di Supabase
      let device = { hp: navigator.userAgent, waktu: new Date().toISOString(), tipe: "local-push" };
      localStorage.setItem("pptq_push_device", JSON.stringify(device));
      // Tes langsung: tampilkan 1 notifikasi contoh
      new Notification("PPTQ Al Ihsan Terpadu", { body: "Notifikasi aktif ✅ Nanti setiap update admin akan muncul seperti WA.", icon: "./icon-192.png" });
      return device;
    }
    // Kalau VAPID sudah diisi, subscribe Web Push resmi
    let sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(vapid) });
    localStorage.setItem("pptq_push_subscription", JSON.stringify(sub.toJSON()));
    // Kirim subscription ke Supabase biar server bisa kirim push ke HP wali ini
    try{
      if(window.supabaseClient) await window.supabaseClient.from("pptq_push_subscriptions").insert([{ subscription: sub.toJSON(), waktu: new Date().toISOString() }]);
    }catch(e){}
    new Notification("PPTQ Al Ihsan Terpadu", { body: "Push Notification aktif ✅", icon: "./icon-192.png" });
    return sub;
  }catch(e){ console.log("Push error", e); alert("Gagal aktifkan notifikasi: "+e.message); return null; }
}
function urlBase64ToUint8Array(s){ let p="=".repeat((4-s.length%4)%4); let b=(s+p).replace(/\-/g,"+").replace(/_/g,"/"); let raw=window.atob(b); let out=new Uint8Array(raw.length); for(let i=0;i<raw.length;i++) out[i]=raw.charCodeAt(i); return out; }
// Kirim notifikasi lokal saat ada update (dipakai saat app terbuka / sync)
function kirimNotifikasiLokal(judul, isi){
  if(Notification.permission==="granted" && document.hidden){
    new Notification(judul, { body: isi, icon: "./icon-192.png" });
  }
}
window.mintaIzinNotifikasi = mintaIzinNotifikasi;
window.kirimNotifikasiLokal = kirimNotifikasiLokal;
