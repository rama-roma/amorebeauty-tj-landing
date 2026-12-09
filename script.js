(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  els.forEach(function(el){el.style.setProperty('--d',el.dataset.delay||0)});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el)});

  // count up
  var cio=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target,end=parseFloat(el.dataset.count),dec=+(el.dataset.dec||0),suf=el.dataset.suffix||'';
      cio.unobserve(el);
      if(reduce){el.textContent=fmt(end,dec)+suf;return}
      var t0=performance.now(),dur=1600;
      (function tick(t){
        var p=Math.min((t-t0)/dur,1),v=end*(1-Math.pow(1-p,3));
        el.textContent=fmt(v,dec)+(p===1?suf:'');
        if(p<1)requestAnimationFrame(tick);
      })(t0);
    });
  },{threshold:.5});
  function fmt(v,d){var s=v.toFixed(d);return d?s:Math.round(v).toLocaleString('ru-RU').replace(/ /g,' ')}
  document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el)});

  // parallax + nav shadow
  var mob=window.matchMedia('(max-width:760px)');var par=document.querySelectorAll('[data-parallax]'),nav=document.querySelector('.nav-wrap'),ticking=false;
  function onScroll(){
    var y=window.scrollY;
    nav.classList.toggle('scrolled',y>20);
    if(!reduce&&y<window.innerHeight*1.4){
      par.forEach(function(el){el.style.translate=(el.classList.contains('hero-product')&&!mob.matches?'-50% ':'0 ')+(y*parseFloat(el.dataset.parallax)).toFixed(1)+'px'});
    }
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  // mobile menu
  var b=document.getElementById('burger'),m=document.getElementById('navLinks');
  b.addEventListener('click',function(){
    var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);
    b.querySelector('use').setAttribute('href',o?'#i-x':'#i-menu');
  });
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.querySelector('use').setAttribute('href','#i-menu')}});
})();
