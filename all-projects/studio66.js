document.addEventListener('DOMContentLoaded',()=>{
 const $=q=>document.querySelector(q),reduce=matchMedia('(prefers-reduced-motion:reduce)');
 document.body.id='winter';
 const hat='<img class="cap" alt="" src="/cap.webp">';
 $('.brand').insertAdjacentHTML('beforeend',hat);
 $('.avatar-decor').insertAdjacentHTML('beforeend',hat);
 $('.intro .noir-intro-word')?.insertAdjacentHTML('beforeend',hat);
 $(".intro")?.insertAdjacentHTML("beforeend",'<div class="gift63" aria-hidden="true"><b></b></div>');
 const home=$('#about-me');
 home.querySelector('.silk-stage59').remove();
 home.querySelector('.hero-copy').innerHTML=`<div class="season">YuuZ Studio &nbsp; / &nbsp; Christmas edition</div><h1>Merry<br><em>Christmas</em></h1><p>Selamat datang di ruang karya YuuZ.</p><div class="explore"><a href="/apk">Jelajahi APK <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13 13 3M3 3h10v10"/></svg></span></a><a href="/website">Website <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13 13 3M3 3h10v10"/></svg></span></a></div>`;
 $('.silk-foot59').remove();
 const profile=$('#developer-profile');
 const card=$('.dev-card'),banner=$('.dev-banner'),info=$('.dev-content');
 profile.replaceChildren(card);
 card.prepend(banner);
 $('.dev-identity-text').insertAdjacentHTML('afterbegin','<div class="season">Developer</div>');
 $('.dev-bio').textContent='Gue YuuZ, developer dari Depok. Di sini gue berbagi aplikasi dan website yang gue buat.';
 const social=$('.dev-socials');profile.append(social);
 home.classList.add('winterview');
 home.querySelector('h1').innerHTML='YuuZ<em>!</em>';
 home.querySelector('.season').textContent='Christmas Edition';
 home.querySelector('p').textContent='Koleksi aplikasi Android dan website buatan YuuZ.';
 home.querySelector('.explore a').firstChild.textContent='Unduh APK ';
 home.querySelector('.explore a:last-child').firstChild.textContent='Lihat website ';
 home.insertAdjacentHTML('beforeend','<button type="button" id="globe" aria-label="Goyangkan bola salju"><span class="sphere"><img class="fir" src="/winter.webp" alt=""><canvas></canvas></span><span class="base66">Y U U Z</span><small>Ketuk untuk menggoyangkan salju</small></button>');
 const globe=$('#globe'),glass=$('.sphere canvas'),gc=glass.getContext('2d');
 if(reduce.matches){globe.querySelector("small").textContent="Ketuk untuk mengubah cahaya";globe.ariaLabel="Ubah cahaya bola salju"}
 glass.width=glass.height=640;
 const particles=Array.from({length:240},()=>({x:Math.random()*640,y:Math.random()*640,d:Math.random(),v:0,u:0}));
 let tick=0,loop=0;
 function render(t){
  loop=requestAnimationFrame(render);
  if(t-tick<26)return;
  const dt=Math.min(.05,(t-tick)/1000);tick=t;gc.clearRect(0,0,640,640);
  for(const p of particles){
   p.v*=Math.exp(-dt*2.6);p.u*=Math.exp(-dt*2);
   p.y=(p.y+dt*(28+p.d*75+p.v)+640)%640;
   p.x=(p.x+dt*(Math.sin(t*.001+p.y*.01)*21+p.u)+640)%640;
   gc.globalAlpha=.3+.65*p.d;gc.fillStyle='white';gc.beginPath();gc.arc(p.x,p.y,.6+p.d*2.8,0,Math.PI*2);gc.fill()
  }
 }
 let visible=false;
 function run(){cancelAnimationFrame(loop);if(visible&&!document.hidden&&!reduce.matches)loop=requestAnimationFrame(render)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(globe);
 document.addEventListener('visibilitychange',run);reduce.addEventListener('change',run);
 globe.onclick=()=>{
  if(reduce.matches){globe.classList.toggle('bright');return}
  globe.animate([{rotate:'0deg'},{rotate:'-9deg'},{rotate:'7deg'},{rotate:'-3deg'},{rotate:'1deg'},{rotate:'0deg'}],{duration:680,easing:'ease-in-out'});
  for(const p of particles){p.v=-450-Math.random()*1200;p.u=(Math.random()-.5)*1800}
 };
 card.classList.add('winterview');
 $('.dev-identity-text .season').remove();
 $('.dev-identity-text p').textContent='Developer  /  Depok, Indonesia';
 $('.dev-bio').remove();
 info.insertAdjacentHTML('beforeend','<div class="profile-links"><a href="/apk">Aplikasi saya</a><a href="/website">Website saya</a></div>');
 for(const el of [$('#downloads'),$('#projects')]){
  const apk=el.id==='downloads',head=el.querySelector('.sectionhead'),items=[...el.querySelectorAll('article')];
  head.innerHTML='<div><div class="season">YuuZ &nbsp; / &nbsp; '+(apk?'Android':'Web')+'</div><h2>'+(apk?'Unduh APK':'Website')+'</h2></div><input type="search" aria-label="Cari '+(apk?'aplikasi':'website')+'" placeholder="Cari '+(apk?'aplikasi':'website')+'…">';
  const empty=document.createElement('p');empty.className='miss';empty.hidden=true;empty.textContent='Tidak ada hasil. Coba nama lain.';head.after(empty);
  head.querySelector('input').oninput=e=>{
   const q=e.target.value.toLowerCase().trim();
   for(const row of items)row.hidden=!row.querySelector('.catalog-body').textContent.toLowerCase().includes(q);
   empty.hidden=items.some(row=>!row.hidden)
  };
  for(const row of items){
   const name=row.querySelector('h3').textContent;
   const copy={'YuuZMusik':'Pemutar musik untuk Android.','YuuZPime':'Jelajahi dan tonton anime.','YuuZTube':'Tonton video, Shorts, dan siaran langsung.','Mishkat':'Baca Al-Qur’an di browser.','YuuZ Script':'Kumpulan skrip dan alat developer.'};
   if(copy[name])row.querySelector('.catalog-body p').textContent=copy[name];
   for(const a of row.querySelectorAll('.catalog-actions>*'))a.setAttribute('aria-label',a.textContent+' '+name);
  }
 }
 const nav=$('#nav'),tracker=document.createElement('i');tracker.className='tracker';nav.append(tracker);
 function track(){const a=nav.querySelector('.active');if(!a)return;tracker.style.width=a.offsetWidth+'px';tracker.style.transform='translateX('+a.offsetLeft+'px)'}
 new ResizeObserver(track).observe(nav);
 new MutationObserver(track).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current']});track();
 const snow=document.createElement('canvas');snow.id='flurries';snow.ariaHidden='true';document.body.append(snow);
 const ctx=snow.getContext('2d'),rand=Math.random;
 let w,h,bursts=[],flakes=[],gust=0,wind=0,last=0,raf,prevX;
 function resize(){
  w=snow.width=innerWidth;h=snow.height=innerHeight;
  flakes=Array.from({length:Math.min(70,Math.round(w*h/14000)+15)},()=>({x:rand()*w,y:rand()*h,z:.18+rand()**3,phase:rand()*6.28}))
 }
 const flake=document.createElement('canvas');flake.width=flake.height=32;
 const b=flake.getContext('2d'),g=b.createRadialGradient(16,16,0,16,16,16);
 g.addColorStop(0,'#fff');g.addColorStop(.38,'#f6fcffcc');g.addColorStop(1,'#ecfaff00');b.fillStyle=g;b.fillRect(0,0,32,32);
 function frame(t){
  raf=requestAnimationFrame(frame);if(t-last<24)return;
  const dt=Math.min(.05,(t-last)/1000);last=t;
  gust*=.94;wind+=(gust-wind)*.09;
  ctx.clearRect(0,0,w,h);
  bursts=bursts.filter(p=>p.life>0);
  for(const p of bursts){p.life-=dt*1.35;p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=130*dt;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle="#ffdc88";ctx.fillRect(p.x-3*p.life,p.y,6*p.life,1);ctx.fillRect(p.x,p.y-3*p.life,1,6*p.life)}
  for(const p of flakes){
   p.x+=(wind+13+19*Math.sin(t*.0006+p.phase)+12*Math.sin(t*.00021))*dt*(p.z+.25);
   p.y+=dt*(18+52*p.z+6*Math.cos(t*.001+p.phase));
   if(p.y>h+9){p.y=-8;p.x=rand()*w}
   if(p.x< -10)p.x=w+9;if(p.x>w+10)p.x=-9;
   const d=1+6*p.z*p.z;ctx.globalAlpha=.12+.24*Math.sin(p.phase+t*.001)**2;
   ctx.drawImage(flake,p.x,p.y,d,d)
  }
 }
 addEventListener('pointermove',e=>{
  if(prevX!=null)gust=Math.max(-140,Math.min(140,gust+(e.clientX-prevX)*.58));prevX=e.clientX
 },{passive:true});
 addEventListener('pointerdown',e=>{if(!reduce.matches)for(let i=0;i<16;i++){const a=rand()*Math.PI*2,s=30+rand()*95;bursts.push({x:e.clientX,y:e.clientY,vx:s*Math.cos(a),vy:s*Math.sin(a)-35,life:1})}prevX=e.clientX;gust=e.clientX>w/2?-75:75},{passive:true});
 function play(){cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);if(!document.hidden&&!reduce.matches)raf=requestAnimationFrame(frame)}
 resize();play();addEventListener('resize',resize);document.addEventListener('visibilitychange',play);reduce.addEventListener('change',play);
});
