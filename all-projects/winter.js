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
 const pages=[home,card,$('#downloads .sectionhead'),$('#projects .sectionhead')];
 for(const [i,el] of pages.entries()){
  el.classList.add('winterview');
  el.insertAdjacentHTML('afterbegin','<div class="scenery" aria-hidden="true"><img class="fir" src="/winter.webp" alt=""><div class="sparkles"></div></div>');
  if(i>=2){
   el.querySelector('.mini').className='season';
   el.querySelector('.season').textContent=i===2?'Koleksi YuuZ   /   Android':'Koleksi YuuZ   /   Web';
   el.querySelector('h2').textContent=i===2?'Aplikasi':'Website';
   el.querySelector('.catalog-sub').textContent=i===2?'Pilih APK untuk melihat detail atau mengunduh.':'Buka langsung dari browser kamu.';
  }
 }
 const image=$('.fir');
 image.decode().then(()=>{
  const plane=document.createElement('canvas');plane.width=650;plane.height=366;
  const brush=plane.getContext('2d');brush.drawImage(image,0,0,650,366);
  const data=brush.getImageData(0,0,650,366).data,points=[];
  for(let y=24;y<294;y+=2)for(let x=350;x<601;x+=2){
   const k=4*(y*650+x);
   if(data[k]>247&&data[k+1]>200&&data[k+2]<211&&Math.abs(x-477)<y*.44+5&&points.every(([a,b])=>Math.hypot(a-x,b-y)>15))points.push([x,y])
  }
  const html=points.map(([x,y],i)=>'<i style="left:'+x/6.5+'%;top:'+y/3.66+'%;animation-delay:-'+(i*1.317%4)+'s;animation-duration:'+(2+i%5*.44)+'s"></i>').join('');
  for(const box of document.querySelectorAll('.sparkles'))box.innerHTML=html;
 }).catch(()=>{});
 const snow=document.createElement('canvas');snow.id='flurries';snow.ariaHidden='true';document.body.append(snow);
 const ctx=snow.getContext('2d'),rand=Math.random;
 let w,h,bursts=[],flakes=[],gust=0,wind=0,last=0,raf,prevX;
 function resize(){
  w=snow.width=innerWidth;h=snow.height=innerHeight;
  flakes=Array.from({length:Math.min(220,Math.round(w*h/3600)+35)},()=>({x:rand()*w,y:rand()*h,z:.18+rand()**3,phase:rand()*6.28}))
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
   const d=1+6*p.z*p.z;ctx.globalAlpha=.24+.35*Math.sin(p.phase+t*.001)**2;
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
