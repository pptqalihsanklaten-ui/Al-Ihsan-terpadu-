// supabase-load.js - FIXED: pakai const SUPABASE_URL / SUPABASE_ANON_KEY (tanpa window.)
(function(){
  async function sync(){
    try{
      var url = (typeof SUPABASE_URL !== 'undefined' ? SUPABASE_URL : (window.SUPABASE_URL||''));
      var key = (typeof SUPABASE_ANON_KEY !== 'undefined' ? SUPABASE_ANON_KEY : (window.SUPABASE_ANON_KEY||''));
      if(!url || !key || url.indexOf('ISI-DENGAN')!==-1) return;
      var headers = { 'apikey': key, 'Authorization': 'Bearer ' + key };
      var r1 = await fetch(url + '/rest/v1/santri?select=*&order=id', { headers: headers });
      var s = await r1.json();
      if(!Array.isArray(s)) { console.log('santri fetch gagal', s); return; }
      var r2 = await fetch(url + '/rest/v1/kode_wali?select=*&order=kode', { headers: headers });
      var k = await r2.json();
      if(!Array.isArray(k)) k = [];
      var santri = s.map(function(x){ return { id: x.id, nama: x.nama, nis: x.nis||'', kelas: x.kelas||'', kamar: x.kamar||'', wali: x.wali||'', hp: x.hp||'', syahriah: x.syahriah||'mandiri', nominal: x.nominal||0 }; });
      var kodeWali = k.map(function(x){ return { kode: x.kode, nama: x.nama||x.nama_wali||'', santriIds: Array.isArray(x.santri_ids) ? x.santri_ids : (x.santri_id ? [x.santri_id] : []), aktif: x.aktif!==false }; });
      var stored = {};
      try{ stored = JSON.parse(localStorage.getItem('pptq_al_ihsan')||'{}'); }catch(e){ stored={}; }
      var before = JSON.stringify(stored.santri||[]) + JSON.stringify(stored.kodeWali||[]);
      stored.santri = santri;
      stored.kodeWali = kodeWali;
      localStorage.setItem('pptq_al_ihsan', JSON.stringify(stored));
      var after = JSON.stringify(santri) + JSON.stringify(kodeWali);
      // Kalau data berubah dan user sudah login, reload sekali biar Dashboard ke-update
      if(before !== after && stored.user){
        if(!sessionStorage.getItem('pptq_synced_once')){
          sessionStorage.setItem('pptq_synced_once','1');
          location.reload();
        }
      } else {
        // Kalau belum login / belum ada state, coba render ulang kalau fungsi-nya ada
        try{
          if(typeof state !== 'undefined' && state){
            state.santri = santri; state.kodeWali = kodeWali;
            if(state.user && state.role==='admin' && typeof showAdmin==='function') showAdmin();
            else if(state.user && state.role==='wali' && typeof showWali==='function') showWali();
          }
        }catch(e){}
      }
    }catch(e){ console.log('sync gagal', e); }
  }
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(sync, 500); });
  setTimeout(sync, 1200);
  setTimeout(sync, 3500);
})();
