// app.js - Semua logika aplikasi. Jangan edit kalau tidak perlu.
// Ambil config dari config.js + dari penyimpanan HP
let SB_URL = CONFIG.SUPABASE_URL;
let SB_KEY = CONFIG.SUPABASE_ANON_KEY; // <-- Key diambil dari config.js saja, bukan dari APK
let ROLE = ''; let MY_IDS = [];
// Key sudah di config.js, tidak ada lagi kotak key di APK
function showPopup(title, msg) {
  document.getElementById('popTitle').innerText = title;
  document.getElementById('popMsg').innerText = msg;
  document.getElementById('popup').classList.add('show');
  try { navigator.vibrate([200,100,200]); } catch(e){}
  try { new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg').play(); } catch(e){}
  setTimeout(hidePopup, 5000);
}
function hidePopup(){ document.getElementById('popup').classList.remove('show'); }
function testNotif(){ showPopup('Al Ihsan Terpadu','Tes notifikasi berhasil! Sangu Rozaq Rp 50.000 sudah dicatat.'); }
async function api(t, ex=''){ let r=await fetch(SB_URL+'/rest/v1/'+t+'?select=*'+ex,{headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY}}); let txt=await r.text(); if(!r.ok) throw new Error('Tabel '+t+' gagal: '+r.status+' '+txt.slice(0,300)); return JSON.parse(txt); }
async function apiPost(t,b){ let r=await fetch(SB_URL+'/rest/v1/'+t,{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(b)}); let txt=await r.text(); if(!r.ok) throw new Error(txt.slice(0,500)); return JSON.parse(txt); }
function saveConfig(){ alert('Key sudah di config.js, tidak perlu tempel di APK lagi.'); return; } function saveConfigOld(){ SB_KEY=document.getElementById('sbKey').value.trim(); if(!SB_KEY||SB_KEY.length<20){ document.getElementById('setupMsg').innerHTML='<p class=err>Anon Key belum ditempel!</p>'; return; } localStorage.setItem('SB_URL',SB_URL); localStorage.setItem('SB_KEY',SB_KEY); document.getElementById('setupMsg').innerHTML='<p class=ok>✅ Tersimpan!</p>'; document.getElementById('setupCard').style.display='none'; showPopup('Berhasil Tersambung','Selamat datang di Al Ihsan Terpadu'); }
function logout(){ localStorage.removeItem('ROLE'); location.reload(); }
async function loadAll(){
  if(!SB_KEY || SB_KEY==='TEMPEL_ANON_KEY_DI_SINI'){ alert('Key belum diisi di config.js! Buka config.js, tempel Anon Key di SUPABASE_ANON_KEY, lalu upload lagi.'); return; }
  document.getElementById('diag').innerHTML='Memuat...';
  try{
    let santri=await api('santri'); let wali=await api('kode_wali');
    let sangu=[]; try{ sangu=await api('sangu'); }catch(e){}
    let syah=[]; try{ syah=await api('syahriah'); }catch(e){}
    let show=santri; if(ROLE==='WALI'&&MY_IDS.length) show=santri.filter(s=>MY_IDS.includes(s.id));
    document.getElementById('cSantri').innerText=show.length;
    document.getElementById('cWali').innerText=ROLE==='ADMIN'?wali.length:'1';
    document.getElementById('cSangu').innerText=sangu.length;
    document.getElementById('cSyah').innerText=syah.length;
    document.getElementById('listSantri').innerHTML='<table><tr><th>Nama</th><th>Kelas</th><th>ID</th></tr>'+show.map(s=>`<tr><td>${s.nama||'-'}</td><td>${s.kelas||'Tahfidz 1'}</td><td><span class=badge>${s.id}</span></td></tr>`).join('')+'</table>';
    document.getElementById('listWali').innerHTML='<table><tr><th>Kode</th><th>Nama</th></tr>'+wali.map(w=>`<tr><td><b>${w.kode}</b></td><td>${w.nama||w.nama_wali||'-'}</td></tr>`).join('')+'</table>';
    document.getElementById('listRiwayat').innerHTML=[...sangu.map(x=>({t:'SANGU',...x})),...syah.map(x=>({t:'SYAHRIAH',...x}))].slice(-10).reverse().map(x=>`<div style="padding:8px 0;border-bottom:1px solid #ffffff14">${x.t} - ${x.nama||x.santri_id||''} - Rp ${x.jumlah||x.nominal||'-'}</div>`).join('')||'Belum ada riwayat';
    document.getElementById('diag').innerHTML='<p class=ok>✅ Nyambung ke Project BARU. Santri: '+santri.length+' | Wali: '+wali.length+'</p>';
  }catch(e){ document.getElementById('diag').innerHTML='<p class=err>❌ '+e.message+'</p>'; }
}
function loginAdmin(){ if(!SB_KEY || SB_KEY==='TEMPEL_ANON_KEY_DI_SINI'){ alert('Key belum diisi di config.js! Buka config.js, tempel Anon Key di SUPABASE_ANON_KEY, lalu upload lagi.'); return; } ROLE='ADMIN'; localStorage.setItem('ROLE','ADMIN'); document.getElementById('app').classList.remove('hidden'); document.getElementById('adminMenu').style.display='block'; loadAll(); window.scrollTo(0,0); showPopup('Selamat Datang Admin','Dashboard siap, Total Santri dimuat.'); }
async function loginWali(){
  if(!SB_KEY || SB_KEY==='TEMPEL_ANON_KEY_DI_SINI'){ alert('Key belum diisi di config.js! Buka config.js, tempel Anon Key di SUPABASE_ANON_KEY, lalu upload lagi.'); return; }
  let kode=document.getElementById('kodeWali').value.trim().toUpperCase(); if(!kode) return alert('Isi kode wali dulu');
  try{
    let wali=await api('kode_wali','&kode=eq.'+encodeURIComponent(kode)); if(!wali.length){ document.getElementById('loginMsg').innerHTML='<p class=err>Kode tidak ditemukan</p>'; return; }
    let w=wali[0]; let ids=w.santri_ids; if(typeof ids==='string'){ try{ ids=JSON.parse(ids); }catch(e){ ids=ids.split(','); } } if(!Array.isArray(ids)) ids=[w.santri_id].filter(Boolean);
    MY_IDS=ids; ROLE='WALI'; document.getElementById('app').classList.remove('hidden'); document.getElementById('adminMenu').style.display='none'; loadAll(); window.scrollTo(0,0); showPopup('Selamat Datang Wali','Kamu login sebagai '+kode+' - '+(w.nama||''));
  }catch(e){ document.getElementById('loginMsg').innerHTML='<p class=err>'+e.message+'</p>'; }
}
function showForm(k){ let fa=document.getElementById('formArea');
  if(k==='santri') fa.innerHTML=`<h3>Tambah Santri</h3><input id=f_nama placeholder="Nama santri"><input id=f_kelas value="Tahfidz 1"><input id=f_id placeholder="ID, contoh s5"><button class=btn-blue onclick="doSantri()">SIMPAN SANTRI</button><div id=fmsg></div>`;
  if(k==='kode') fa.innerHTML=`<h3>Tambah Kode Wali</h3><input id=f_kode placeholder="Kode, contoh ROZAQ-RIDHO"><input id=f_ids placeholder="Santri IDs, contoh s1,s2"><input id=f_nama placeholder="Nama, contoh Rozaq, Ridho"><button class=btn-green onclick="doKode()">SIMPAN KODE</button><div id=fmsg></div>`;
  if(k==='sangu') fa.innerHTML=`<h3>Catat Sangu</h3><input id=f_sid placeholder="ID Santri, contoh s1"><input id=f_jml type=number placeholder="Jumlah, contoh 50000"><input id=f_ket placeholder="Keterangan"><button class=btn-orange onclick="doCatat('sangu')">SIMPAN SANGU</button><div id=fmsg></div>`;
  if(k==='syahriah') fa.innerHTML=`<h3>Catat Syahriah</h3><input id=f_sid placeholder="ID Santri"><input id=f_jml type=number placeholder="Jumlah"><input id=f_ket placeholder="Keterangan"><button class=btn-pink onclick="doCatat('syahriah')">SIMPAN SYAHRIAH</button><div id=fmsg></div>`;
  if(k==='kas') fa.innerHTML=`<h3>Catat Kas</h3><input id=f_sid placeholder="ID Santri"><input id=f_jml type=number placeholder="Jumlah"><input id=f_ket placeholder="Keterangan"><button class=btn-blue onclick="doCatat('kas')">SIMPAN KAS</button><div id=fmsg></div>`;
  if(k==='nilai') fa.innerHTML=`<h3>Input Nilai</h3><input id=f_sid placeholder="ID Santri"><input id=f_jml type=number placeholder="Nilai, contoh 90"><input id=f_ket placeholder="Mapel"><button class=btn-green onclick="doCatat('penilaian')">SIMPAN NILAI</button><div id=fmsg></div>`;
}
async function doSantri(){ try{ await apiPost('santri',{id:document.getElementById('f_id').value.trim(),nama:document.getElementById('f_nama').value.trim(),kelas:document.getElementById('f_kelas').value.trim()}); document.getElementById('fmsg').innerHTML='<p class=ok>Berhasil!</p>'; loadAll(); showPopup('Santri Ditambah','Santri baru berhasil ditambah.'); }catch(e){ document.getElementById('fmsg').innerHTML='<p class=err>'+e.message+'</p>'; } }
async function doKode(){ let ids=document.getElementById('f_ids').value.split(',').map(s=>s.trim()).filter(Boolean); try{ await apiPost('kode_wali',{kode:document.getElementById('f_kode').value.trim().toUpperCase(),santri_ids:ids,nama:document.getElementById('f_nama').value.trim(),aktif:true}); document.getElementById('fmsg').innerHTML='<p class=ok>Berhasil!</p>'; loadAll(); }catch(e){ document.getElementById('fmsg').innerHTML='<p class=err>'+e.message+'</p>'; } }
async function doCatat(tbl){ try{ await apiPost(tbl,{santri_id:document.getElementById('f_sid').value.trim(),jumlah:parseInt(document.getElementById('f_jml').value||0),nominal:parseInt(document.getElementById('f_jml').value||0),keterangan:document.getElementById('f_ket').value,nama:document.getElementById('f_ket').value}); document.getElementById('fmsg').innerHTML='<p class=ok>Berhasil!</p>'; loadAll(); showPopup('Catatan Baru',tbl.toUpperCase()+' berhasil dicatat, wali akan dapat popup.'); }catch(e){ document.getElementById('fmsg').innerHTML='<p class=err>'+e.message+'</p>'; } }
if(localStorage.getItem('ROLE')==='ADMIN'&&SB_KEY){ setTimeout(loginAdmin,300); }
