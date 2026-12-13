// FIX LOGIN ADMIN - tidak pakai Supabase Auth lagi, cek lokal saja
(function(){
  function findBtn(){
    var btns = document.querySelectorAll('button');
    for(var i=0;i<btns.length;i++){
      if((btns[i].textContent||'').trim().toLowerCase().indexOf('masuk admin')!==-1) return btns[i];
    }
    return null;
  }
  function findInputs(){
    var inputs = document.querySelectorAll('input');
    var email=null, pass=null;
    for(var i=0;i<inputs.length;i++){
      var t=(inputs[i].type||'').toLowerCase();
      if(t==='password') pass=inputs[i];
      else if(t==='email' || (inputs[i].value||'').indexOf('@')!==-1 || (inputs[i].placeholder||'').toLowerCase().indexOf('email')!==-1) email=inputs[i];
    }
    if(!email && inputs.length>=1) email=inputs[0];
    return {email:email, pass:pass};
  }
  function doLogin(e){
    if(e){ e.preventDefault(); e.stopPropagation(); }
    var inp=findInputs();
    var email=(inp.email?inp.email.value:'').trim();
    var pass=(inp.pass?inp.pass.value:'').trim();
    if(email==='pptqalihsan2@gmail.com' && pass==='Berkah123'){
      try{
        localStorage.setItem('pptq_role','admin');
        localStorage.setItem('pptq_admin','1');
        localStorage.setItem('pptq_logged_in','admin');
        localStorage.setItem('pptq_user','admin');
        localStorage.setItem('pptq_admin_login','1');
        localStorage.setItem('pptq_session', JSON.stringify({role:'admin', email:email, time: Date.now()}));
        sessionStorage.setItem('pptq_role','admin');
        sessionStorage.setItem('pptq_admin','1');
      }catch(err){}
      alert('Login Admin berhasil!');
      location.reload();
      return true;
    } else {
      alert('Email / Password Admin salah. Email sudah ditentukan: pptqalihsan2@gmail.com');
      return false;
    }
  }
  function attach(){
    var btn=findBtn();
    if(!btn) return false;
    var nb=btn.cloneNode(true);
    btn.parentNode.replaceChild(nb, btn);
    nb.addEventListener('click', doLogin, true);
    nb.type='button';
    return true;
  }
  document.addEventListener('DOMContentLoaded', function(){ attach(); setTimeout(attach, 1000); setTimeout(attach, 3000); });
  setTimeout(attach, 1500);
})();
