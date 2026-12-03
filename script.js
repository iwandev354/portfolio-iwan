(function(){
  var root=document.documentElement;
  document.getElementById('yr').textContent=new Date().getFullYear();
  try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')root.setAttribute('data-theme',t);}catch(e){}
  var btn=document.getElementById('theme');
  function current(){return root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}
  function sync(){btn.textContent=current()==='dark'?'☀️':'🌙';}
  sync();
  btn.addEventListener('click',function(){
    var next=current()==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
    sync();
  });

  /* Animasi: dilewati jika pengguna memilih reduced motion */
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var hasGsap=!!(window.gsap&&window.ScrollTrigger);
  if(hasGsap)gsap.registerPlugin(ScrollTrigger);

  /* Lenis: smooth scroll */
  if(window.Lenis){
    var lenis=new Lenis({lerp:0.1});
    if(hasGsap){
      lenis.on('scroll',ScrollTrigger.update);
      gsap.ticker.add(function(t){lenis.raf(t*1000);});
      gsap.ticker.lagSmoothing(0);
    }else{
      (function f(t){lenis.raf(t);requestAnimationFrame(f);})(0);
    }
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click',function(e){
        var id=a.getAttribute('href');
        var el=id.length>1&&document.querySelector(id);
        if(el){e.preventDefault();lenis.scrollTo(el);}
      });
    });
  }

  /* GSAP + ScrollTrigger: judul muncul per kata */
  if(hasGsap){
    document.querySelectorAll('h1,h2').forEach(function(h){
      var text=h.textContent.trim();
      h.setAttribute('aria-label',text);
      h.innerHTML=text.split(/\s+/).map(function(w){
        return '<span class="w" aria-hidden="true"><span class="wi">'+w+'</span></span>';
      }).join(' ');
      gsap.from(h.querySelectorAll('.wi'),{
        yPercent:115,duration:.9,ease:'power4.out',stagger:.09,
        scrollTrigger:{trigger:h,start:'top 88%',once:true}
      });
    });
  }

  /* Motion: card masuk saat terlihat + hover */
  if(window.Motion&&Motion.inView&&Motion.animate){
    var M=Motion;
    var items=document.querySelectorAll('.skill,.contact a,.contact .soon,.timeline li');
    items.forEach(function(c){
      c.style.opacity='0';
      var i=Array.prototype.indexOf.call(c.parentNode.children,c);
      var done=false;
      M.inView(c,function(){
        if(done)return;done=true;
        M.animate(c,{opacity:[0,1],y:[28,0]},{duration:.7,delay:i*.1,ease:[.22,1,.36,1]});
      },{amount:.25});
    });
    if(M.hover){
      M.hover('.skill,.contact a',function(el){
        el.classList.add('lift');
        M.animate(el,{x:-4,y:-4},{duration:.2});
        return function(){
          el.classList.remove('lift');
          M.animate(el,{x:0,y:0},{duration:.2});
        };
      });
    }
  }
})();