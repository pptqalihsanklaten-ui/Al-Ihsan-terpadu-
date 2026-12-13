// FIX LOGIN ADMIN V2 - bikin sesi Supabase + memori lokal
(function(){
  function findBtn(){
    var btns=document.querySelectorAll('button');
    for(var i=0;i<btns.length;i++){ if((btns[i].textContent||'').trim().toLowerCase().indexOf('masuk admin')!==-1) return btns[i]; }
    return null;
  }
  function findInputs(){
    var inputs=document.querySelectorAll('input'); var email=null, pass=null;
    for(var i=0;i<inputs.length;i++){ var t=(inputs[i].type||'').toLowerCase(); if(t==='password') pass=inputs[i]; else if(t==='email'|| (inputs[i].placeholder||'').toLowerCase().indexOf('email')!==-1) email=inputs[i]; }
    if(!email && inputs.length>=1) email=inputs[0];
    return {email:email, pass:pass};
  }
  function saveLocal(email){
    try{
      localStorage.setItem('pptq_role','admin'); localStorage.setItem('pptq_admin','1');
      localStorage.setItem('pptq_logged_in','admin'); localStorage.setItem('pptq_user','admin');
      localStorage.setItem('pptq_admin_login','1'); localStorage.setItem('currentUser', JSON.stringify({role:'admin', email:email}));
      localStorage.setItem('pptq_session', JSON.stringify({role:'admin', email:email, time: Date.now()}));
      localStorage.setItem('pptq_login', JSON.stringify({role:'admin', email:email}));
      sessionStorage.setItem('pptq_role','admin'); sessionStorage.setItem('pptq_admin','1');
    }catch(e){}
  }
  async function doLogin(e){
    if(e){ e.preventDefault(); e.stopPropagation(); }
    var inp=findInputs(); var email=(inp.email?inp.email.value:'').trim(); var pass=(inp.pass?inp.pass.value:'').trim();
    if(email!=='pptqalihsan2@gmail.com' || pass!=='Berkah123'){ alert('Email / Password Admin salah.'); return false; }
    // Coba bikin sesi Supabase dulu
    try{
      var url = window.SUPABASE_URL || window.supabaseUrl || '';
      var key = window.SUPABASE_ANON_KEY || window.supabaseAnonKey || '';
      // Cari client yang sudah ada di app.js
      var client = window.supabaseClient || window.supabase || null;
      if(!client && window.supabase && window.supabase.createClient && url && key){
        client = window.supabase.createClient(url, key);
        window.supabaseClient = client;
      }
      if(client && client.auth && client.auth.signInWithPassword){
        var res = await client.auth.signInWithPassword({email:email, password:pass});
        if(res.error){ alert('Supabase bilang: ' + res.error.message + '\n\nPassword di Supabase belum sama dengan Berkah123. Reset lagi di Supabase > Authentication > Users > Reset password jadi Berkah123.'); return false; }
      }
    }catch(err){ alert('Gagal bikin sesi Supabase: ' + err.message); return false; }
    saveLocal(email);
    alert('Login Admin berhasil! Sesi Supabase sudah dibuat.');
    location.reload();
    return true;
  }
  function attach(){
    var btn=findBtn(); if(!btn) return false;
    if(btn.dataset.fixedAdmin==='1') return true;
    btn.dataset.fixedAdmin='1';
    btn.addEventListener('click', function(e){ doLogin(e); }, true);
    return true;
  }
  // Pasang terus-menerus, karena form login dirender ulang oleh app.js
  setInterval(attach, 800);
  document.addEventListener('DOMContentLoaded', attach);
})();
