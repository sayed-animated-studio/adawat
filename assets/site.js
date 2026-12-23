(function(){
  var root=document.documentElement;
  var buttons=document.querySelectorAll('[data-set-lang]');
  function setLang(l){
    if(l!=='ar'&&l!=='en')l='ar';
    root.setAttribute('data-lang-active',l);
    root.setAttribute('lang',l);
    root.setAttribute('dir',l==='ar'?'rtl':'ltr');
    var t=root.getAttribute('data-title-'+l);
    if(t)document.title=t;
    for(var i=0;i<buttons.length;i++){buttons[i].setAttribute('aria-pressed',buttons[i].getAttribute('data-set-lang')===l?'true':'false');}
    try{localStorage.setItem('adawat_lang',l);}catch(e){}
  }
  var q=new URLSearchParams(location.search).get('lang');
  var saved=null;try{saved=localStorage.getItem('adawat_lang');}catch(e){}
  var guess=((navigator.language||'ar').toLowerCase().indexOf('ar')===0)?'ar':'en';
  setLang(q||saved||guess);
  for(var i=0;i<buttons.length;i++){
    buttons[i].addEventListener('click',function(){setLang(this.getAttribute('data-set-lang'));});
  }
  var links=window.ADAWAT_LINKS||{};
  var buy=document.querySelectorAll('a[data-product]');
  for(var j=0;j<buy.length;j++){
    var u=links[buy[j].getAttribute('data-product')];
    if(u&&u.length>8){buy[j].setAttribute('href',u);}
  }
})();
