/* Opening facts: tabs on phones */
(function(){
 function init(){
  var m=document.querySelector('.ci-hero .ci-meta');if(!m)return;
  var panels=[].filter.call(m.children,function(e){return e.tagName==='DIV'&&e.querySelector('b');});
  if(!panels.length)return;
  var tl=document.createElement('div');tl.className='ci-tabs';tl.setAttribute('role','tablist');tl.setAttribute('aria-label','About this project');
  var btns=panels.map(function(p,i){
   var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='mt'+i;b.textContent=p.querySelector('b').textContent;
   p.id='mp'+i;p.setAttribute('aria-labelledby','mt'+i);b.setAttribute('aria-controls',p.id);
   b.addEventListener('click',function(){sel(i,false);});
   b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();sel((i+(e.key==='ArrowRight'?1:panels.length-1))%panels.length,true);}});
   tl.appendChild(b);return b;});
  function sel(i,focus){
   panels.forEach(function(p,j){p.classList.toggle('on',j===i);btns[j].setAttribute('aria-selected',j===i?'true':'false');btns[j].tabIndex=j===i?0:-1;});
   if(focus){btns[i].focus();}
  }
  m.appendChild(tl);
  var mq=window.matchMedia('(max-width:860px)');
  function apply(){m.classList.toggle('tabs',mq.matches);panels.forEach(function(p){if(mq.matches)p.setAttribute('role','tabpanel');else p.removeAttribute('role');});}
  sel(0,false);apply();
  if(mq.addEventListener)mq.addEventListener('change',apply);else mq.addListener(apply);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* Four marks on one grid */
(function(){
  /* YOUR MARKS: bg is the ground, fg the squares, c the filled cells as [column,row], from 0 to 2, six at most */
  var st=[
   {bg:"#000000",fg:"#ffffff",gl:"rgba(255,255,255,.4)",c:[[0,0],[0,1],[0,2],[1,2],[2,2]]},
   {bg:"#000000",fg:"#ffffff",gl:"rgba(255,255,255,.4)",c:[[1,0],[0,1],[1,1],[2,1],[1,2]]},
   {bg:"#000000",fg:"#ffffff",gl:"rgba(255,255,255,.4)",c:[[0,0],[2,0],[1,1],[0,2],[2,2]]},
   {bg:"var(--brand-1)",fg:"var(--brand-2)",gl:"rgba(255,255,255,.4)",c:[[0,0],[1,0],[2,0],[1,1],[1,2]]}
  ];
  var P=document.getElementById("evoP"),G=document.getElementById("evoG"),L=document.getElementById("evoL");
  if(!P||!G||!L)return;
  var sq=[],i;
  for(i=0;i<6;i++){var e=document.createElement("i");G.appendChild(e);sq.push(e);}
  var btns=L.querySelectorAll("button"),cur=-1,timer=null;
  function show(n){
    cur=n;var s=st[n],used={},k;
    s.c.forEach(function(p){used[p[0]+","+p[1]]=1;});
    var free=[],x,y;
    for(y=0;y<3;y++)for(x=0;x<3;x++)if(!used[x+","+y])free.push([x,y]);
    sq.forEach(function(e,j){
      var p,on=j<s.c.length;
      if(on){
        p=s.c[j];
        if(e.getAttribute("data-on")!=="1"){
          e.classList.add("tp");
          e.style.left=(p[0]*33.3333)+"%";e.style.top=(p[1]*33.3333)+"%";
          void e.offsetWidth;e.classList.remove("tp");
        }else{
          e.style.left=(p[0]*33.3333)+"%";e.style.top=(p[1]*33.3333)+"%";
        }
        e.style.opacity="1";e.style.transitionDelay=e.getAttribute("data-on")==="1"?"0s":".35s";
      }else{
        e.style.opacity="0";e.style.transitionDelay="0s";
      }
      e.setAttribute("data-on",on?"1":"0");
      e.style.background=s.fg;
    });
    P.style.background=s.bg;P.style.setProperty("--gl",s.gl);
    btns.forEach(function(b,j){b.setAttribute("aria-current",j===n?"true":"false");});
  }
  function next(){if(window.__evoHold)return;show((cur+1)%st.length);}
  function play(){clearInterval(timer);if(!window.matchMedia("(prefers-reduced-motion:reduce)").matches)timer=setInterval(next,2800);}
  btns.forEach(function(b){b.addEventListener("click",function(){show(+b.getAttribute("data-i"));play();});});
  show(0);play();
})();

/* Four marks: scrolling steps through them on phones */
(function(){
 var sec=document.querySelector('.ci-evo');if(!sec)return;
 var L=document.getElementById('evoL'),W=sec.querySelector('.wrapg');if(!L||!W)return;
 var mq=window.matchMedia('(max-width:860px) and (max-height:900px)'),btns=[].slice.call(L.querySelectorAll('button')),cur=-1,tick=false,run=0;
 function bar(){var b=document.querySelector('.bar');sec.style.setProperty('--evobar',(b?b.getBoundingClientRect().height:52)+'px');}
 function pick(){
  tick=false;if(!mq.matches)return;
  var start=sec.getBoundingClientRect().top+scrollY-((parseFloat(getComputedStyle(sec).getPropertyValue('--evobar'))||52)+8);
  var step=run/btns.length,k=Math.max(0,Math.min(btns.length-1,Math.floor((scrollY-start)/step)));
  if(k!==cur){cur=k;btns[k].click();}
 }
 function req(){if(!tick){tick=true;requestAnimationFrame(pick);}}
 function apply(){window.__evoHold=mq.matches;sec.classList.toggle('evo-scroll',mq.matches);bar();run=innerHeight*1.1;cur=-1;if(mq.matches)req();}
 window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',function(){apply();});
 if(mq.addEventListener)mq.addEventListener('change',apply);else mq.addListener(apply);
 apply();
})();

/* Gradient studio */
(function(){
  /* the three colours come from the top of style.css */
  var css=getComputedStyle(document.documentElement),col=function(n){return css.getPropertyValue("--brand-"+n).trim().toUpperCase()};
  var HEX={p:col(1),g:col(2),w:col(3)};
  var NAMES=["Main","Second","Light"];
  var PRE=[["p","g","w"],["g","w","p"],["w","p","g"]];
  var LAB=["Background","Color 1","Color 2"];
  var LEN=20;
  var Win=document.querySelector(".pal-win"),St=document.getElementById("palSt"),Bl=document.getElementById("palBl"),C=document.getElementById("palC");
  if(!Win||!St||!Bl||!C)return;
  var blobs=Bl.querySelectorAll("i"),rows=[],t=0,last=0,preset=-1;
  var elSel=document.getElementById("palSel"),fill=document.getElementById("palFill"),th=document.getElementById("palTh"),elPos=document.getElementById("palPos");
  var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var D="0123456789ABCDEF",TAU=Math.PI*2;
  Bl.style.filter="blur(45px)";
  for(var n=0;n<3;n++){var r=document.createElement("div");r.className="pal-r";r.innerHTML='<span class="lb">'+LAB[n]+'</span><span class="sw"></span><span class="hx"></span>';C.appendChild(r);rows.push(r);}
  function scr(el,to){var st=null;function f(ts){if(st===null)st=ts;var k=Math.min(1,(ts-st)/500),o="#";for(var i=1;i<7;i++)o+=k>=.3+i*.1?to.charAt(i):D.charAt(Math.floor(Math.random()*16));el.textContent=k>=1?to:o;if(k<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
  function setPreset(i,anim){
    if(i===preset)return;preset=i;
    var cols=PRE[i].map(function(k){return HEX[k];});
    rows.forEach(function(r,j){r.querySelector(".sw").style.background=cols[j];var h=r.querySelector(".hx");if(anim&&!reduce)scr(h,cols[j]);else h.textContent=cols[j];});
    St.style.background=cols[0];
    blobs.forEach(function(b,j){b.style.setProperty("--c",cols[j+1]);});
    elSel.textContent=NAMES[i];
  }
  /* every movement repeats exactly once per LEN seconds, so the loop has no jump */
  var K=[[1,2,0,0],[2,1,.5,.5]];
  function draw(){
    blobs.forEach(function(b,i){var k=K[i];
      var x=Math.sin(TAU*(k[0]*t/LEN+k[2]))*38,y=Math.cos(TAU*(k[1]*t/LEN+k[2]))*30,sc=1+.18*Math.sin(TAU*(t/LEN*2+i/3));
      b.style.transform="translate("+x+"%,"+y+"%) scale("+sc+")";});
    var pct=t/LEN*100;fill.style.width=pct+"%";th.style.left=pct+"%";elPos.textContent=t.toFixed(1)+" s";
    setPreset(Math.floor(t/(LEN/3))%3,true);
  }
  function tick(ts){if(last)t=(t+(ts-last)/1000)%LEN;last=ts;draw();requestAnimationFrame(tick);}
  setPreset(0,false);draw();
  if(!reduce)requestAnimationFrame(tick);
})();

/* 16 From blurred to sharp, 15 Pills that change the scene, 20 Carousel that turns by itself */
(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
  /* 16 */
  if(!rm&&'IntersectionObserver' in window){
    var imgs=$('.ci-dk .tile:not(.lg):not(.ed):not(.rc):not(.pal):not(.gp)>img:not(.xf)');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);e.target.classList.remove('bs')}})},{threshold:.12});
    imgs.forEach(function(im){im.classList.add('bs')});
    if(imgs.length)void imgs[0].offsetWidth;
    imgs.forEach(function(im){im.classList.add('bs-t');io.observe(im)});
  }
  /* 15 */
  var ed=document.getElementById('ed');
  if(ed){
    var ims=$('img',ed),bs=$('.ed-p button',ed),cap=$('.cap',ed)[0];
    var set=function(i){ims.forEach(function(m,j){m.classList.toggle('on',j===i)});bs.forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});if(cap)cap.textContent=bs[i].getAttribute('data-cap')};
    bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(bs.length-1);
  }
  /* 20 */
  $('.rc').forEach(function(rc){
    var ks=$('.k',rc),dots=$('.rc-d',rc)[0],a=0,tm=null,hov=false,vis=false,n=ks.length;
    if(!dots||n<3)return;
    var draw=function(){ks.forEach(function(k,i){var o=(i-a+n)%n,c=o===0?'c':o===1?'r':o===n-1?'l':'h',side=o<2||o===n-1;['c','r','l','h'].forEach(function(x){k.classList.remove(x)});k.classList.add(c);k.tabIndex=side?0:-1;k.setAttribute('aria-hidden',side?'false':'true')});$('button',dots).forEach(function(b,i){b.setAttribute('aria-current',i===a?'true':'false')})};
    var go=function(i){a=(i+n)%n;draw();restart()};
    var restart=function(){clearInterval(tm);if(rm||rc.id==='rc2')return;tm=setInterval(function(){if(!hov&&vis&&!document.hidden){a=(a+1)%n;draw()}},3400)};
    for(var i=0;i<n;i++)(function(i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show item '+(i+1));b.addEventListener('click',function(){go(i)});dots.appendChild(b)})(i);
    ks.forEach(function(k,i){k.addEventListener('click',function(){if(i!==a)go(i)});k.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();if(i!==a)go(i)}})});
    /* swipe: the photos follow the finger, then settle on the next or previous one */
    var x0=null,y0=0,dx=0,moved=0;
    rc.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'||!e.isPrimary)return;x0=e.clientX;y0=e.clientY;dx=0;moved=0});
    rc.addEventListener('pointermove',function(e){
      if(x0===null||!e.isPrimary)return;dx=e.clientX-x0;
      if(!rc.classList.contains('drag')){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-y0))return;rc.classList.add('drag');try{rc.setPointerCapture(e.pointerId)}catch(_){}}
      rc.style.setProperty('--dx',dx+'px');
    });
    var end=function(e){
      if(x0===null)return;var on=rc.classList.contains('drag');x0=null;rc.classList.remove('drag');rc.style.removeProperty('--dx');
      if(on){moved=Date.now();if(e.type==='pointerup'&&Math.abs(dx)>36)go(a+(dx<0?1:-1))}
    };
    rc.addEventListener('pointerup',end);rc.addEventListener('pointercancel',end);
    rc.addEventListener('click',function(e){if(Date.now()-moved<400){e.preventDefault();e.stopPropagation()}},true);
    rc.addEventListener('mouseenter',function(){hov=true});rc.addEventListener('mouseleave',function(){hov=false});
    rc.addEventListener('focusin',function(){hov=true});rc.addEventListener('focusout',function(){hov=false});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.4}).observe(rc);else vis=true;
    draw();restart();
  });
})();

/* 10 Depth: the image inside its frame moves more slowly than the page, so the frame reads as a window */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var els=[].slice.call(document.querySelectorAll('.px')),tick=false;
  if(!els.length)return;
  function upd(){tick=false;var h=innerHeight;els.forEach(function(el){var f=el.parentNode,r=f.getBoundingClientRect();if(r.bottom<-50||r.top>h+50)return;var p=(r.top+r.height/2-h/2)/(h/2+r.height/2);p=Math.max(-1,Math.min(1,p));el.style.setProperty('--py',(-p*r.height*.14).toFixed(1)+'px')})}
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
})();

/* Logo tile on phones: start turning when it is on screen, so the logo on colour is seen first */
(function(){
  var lc=document.getElementById('lc');if(!lc)return;
  if(!('IntersectionObserver' in window)){lc.classList.add('go');return}
  var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();lc.classList.add('go')}},{threshold:.6});
  [].forEach.call(lc.children,function(t){io.observe(t)});
})();

/* Plan to place: the plan, the graphics on it, the photo on site. They take turns while on screen. */
(function(){
  var v=document.getElementById('plv');if(!v)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.setAttribute('data-step','mock');return}
  var phone=matchMedia('(max-width:860px)'),steps=[['plan',2200],['mock',4000],['zoom',1300],['photo',4800]],i=0,tm=null,seen=false,q=function(s){return v.querySelector(s)};
  var pic={plan:q('.pl-plan img'),mock:q('.ov'),zoom:q('.ph'),photo:q('.ph')};
  function show(n){
    i=n%steps.length;
    if(steps[i][0]==='zoom'&&!phone.matches)i++;
    /* never show a step before its picture is here */
    var im=pic[steps[i][0]],k=i;clearTimeout(tm);
    if(im&&!(im.complete&&im.naturalWidth)){im.loading='eager';tm=setTimeout(function(){if(seen)show(k)},250);return}
    v.setAttribute('data-step',steps[i][0]);
    tm=setTimeout(function(){if(seen)show(i+1)},steps[i][1]);
  }
  if(!('IntersectionObserver' in window)){seen=true;show(0);return}
  new IntersectionObserver(function(es){var now=es[es.length-1].isIntersecting;if(now&&!seen){seen=true;show(0)}else if(!now){seen=false;clearTimeout(tm)}},{threshold:.3}).observe(v);
})();

/* Once the page is up, fetch the remaining pictures in order, two at a time, so they are ready before the reader gets there */
addEventListener('load',function(){
  if(navigator.connection&&navigator.connection.saveData)return;
  var list=[].slice.call(document.querySelectorAll('img[loading=lazy]'));
  function next(){
    var im=list.shift();if(!im)return;
    if(im.complete&&im.naturalWidth)return next();
    im.addEventListener('load',next,{once:true});im.addEventListener('error',next,{once:true});im.loading='eager';
  }
  next();next();
});
