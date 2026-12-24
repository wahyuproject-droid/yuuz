document.addEventListener('DOMContentLoaded',()=>{
 const $=s=>document.querySelector(s), hero=$('#about-me'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 const style=document.createElement('style');
 style.textContent=`
 .brand{position:relative;overflow:visible!important}
 .xhat{position:absolute;width:39px;height:auto;top:-8px;left:-13px;transform:rotate(-21deg);pointer-events:none;z-index:6}
 .brand:hover .xhat{transform:rotate(-10deg);transition:transform .35s}
 #about-me{background:#080809!important;padding:24px 5% 14px!important;min-height:clamp(545px,calc(100svh - 110px),940px)!important}
 #about-me .silk-stage59>*:not(#pine),#about-me .m62-hero-particles{display:none!important}
 #pine{width:100%;height:100%;display:block;position:absolute;inset:0}
 #about-me .hero-copy{transform:none!important;align-items:flex-start!important;text-align:left!important;max-width:none;pointer-events:none}
 #about-me .hero-actions{pointer-events:auto}
 #about-me h1.silk-title59{font-size:clamp(54px,min(8.4vw,13vh),128px)!important;line-height:.96!important;text-align:inherit!important;margin:0 0 21px!important}
 #about-me em,#about-me .silk-eyebrow59{color:#f7d59e!important}
 #about-me .silk-eyebrow59{letter-spacing:.19em;font-size:10px}
 #about-me .silk-eyebrow59 i{background:#fa474d;box-shadow:0 0 12px #ef323c}
 #about-me .hero-copy p{margin:0 0 25px!important;color:#d6cfca!important;font:400 clamp(14px,1.3vw,19px)/1.45 Arial,sans-serif!important}
 #about-me .hero-actions a.button{background:#af1e34!important;color:white!important;border:1px solid #f97b8166!important;box-shadow:0 6px 32px #950e2229!important}
 #about-me .hero-actions a.button:hover{background:#ce2b42!important}
 #about-me .silk-foot59{width:100%;color:#c2b4a5!important}
 .snow63{position:fixed;inset:0;pointer-events:none;z-index:25;overflow:hidden}
 .snow63 i{position:absolute;top:-8px;border-radius:50%;background:#fff;animation:fall63 linear infinite}
 body:not(.dark) .snow63 i{background:#9ca6ae}
 @keyframes fall63{to{transform:translate(52px,103vh)}}
 .gift63{position:absolute;top:calc(50% + 110px);left:calc(50% - 30px);width:60px;height:45px;background:#ab1630;border-radius:3px;animation:pop63 .6s both}
 .gift63 b{position:absolute;background:#e32f42;width:68px;height:14px;left:-4px;top:-7px;box-shadow:0 4px 7px #44000655;animation:open63 .75s .55s both}
 .gift63:before,.gift63 b:before{content:'';display:block;margin:auto;width:10px;height:100%;background:#ffda93}
 .gift63 b:after{content:'∞';font:bold 42px/1 Georgia;position:absolute;left:16px;top:-29px;color:#ffda93}
 @keyframes pop63{from{transform:translateY(40px) scale(.3);opacity:0}70%{transform:translateY(-6px)}}
 @keyframes open63{to{transform:translate(65px,-60px) rotate(65deg);opacity:0}}
 @media(max-width:740px){
 #about-me{padding:14px 6px 10px!important;min-height:max(614px,calc(100svh - 125px))!important}
 #about-me .hero-copy{align-self:end;align-items:center!important;text-align:center!important;padding-bottom:20px!important}
 #about-me h1.silk-title59{font-size:clamp(43px,13.7vw,67px)!important;margin-bottom:12px!important}
 #about-me .hero-copy p{margin-bottom:15px!important;font-size:14px!important}
 #about-me .silk-eyebrow59{margin-bottom:12px!important;font-size:9px}
 .xhat{width:31px;left:-9px;top:-5px}
 }
 @media(prefers-reduced-motion:reduce){.snow63{display:none}}
 `;
 document.head.append(style);
 $('.brand').insertAdjacentHTML('beforeend',`<svg class="xhat" viewBox="0 0 100 84" aria-hidden="true"><path fill="#c41931" d="M5 48Q19 3 40 4Q76 0 92 55L82 60 60 35 75 64 15 61Z"/><path fill="#ff4351" d="M13 46Q30 3 50 9Q34 11 28 49Z"/><path fill="#860e22" d="M41 54L60 25 85 55 66 43 75 62Z"/><path fill="#fffaf1" stroke="#d9d4cc" d="M6 46Q37 39 76 55Q85 59 77 76Q75 81 67 77Q40 63 8 68Q-2 68 6 46Z"/><circle fill="#fffaf1" cx="88" cy="55" r="12"/></svg>`);
 $('.intro')?.insertAdjacentHTML('beforeend','<div class="gift63" aria-hidden="true"><b></b></div>');
 $('.silk-title59').innerHTML='<span>Merry</span><span><em>Christmas.</em></span>';
 $('.silk-eyebrow59').innerHTML='<i></i> YUUZ! &nbsp; / &nbsp; CHRISTMAS EDITION';
 $('#about-me p').textContent='Aplikasi dan website karya YuuZ.';
 const link=$('.hero-actions a'); link.href='/apk';link.dataset.route='downloads';link.innerHTML='Jelajahi APK <span aria-hidden="true">↗</span>';
 $('.silk-interact59').innerHTML='<i></i> GESER UNTUK MEMUTAR';
 const snow=document.createElement('div');snow.className='snow63';snow.ariaHidden='true';
 for(let i=0;i<48;i++){const flake=document.createElement('i');flake.style.cssText='left:'+(i*37.7%108-8)+'%;width:'+(1+i%3)+'px;aspect-ratio:1;opacity:'+(0.2+i%6*.09)+';animation-duration:'+(9+i%11)+'s;animation-delay:-'+i*3.24+'s';snow.append(flake)}
 document.body.append(snow);
 const c=document.createElement('canvas');c.id='pine';$('.silk-stage59').append(c);
 const ctx=c.getContext('2d'),copy=$('.hero-copy');
 let seed=97;function rand(){return (seed=seed*16807%2147483647)/2147483647}
 const dots=[],tau=Math.PI*2;
 for(let i=0;i<4100;i++){
  const y=Math.sqrt(rand()),a=rand()*tau;
  dots.push([y,a,(.04+y*.59)*(.42+.58*Math.sqrt(rand()))*(.92+.08*Math.sin(35*y)),rand()*1.65+.24,i%13===0?1:0]);
 }
 for(let i=0;i<610;i++){
  const y=i/610;dots.push([y,y*39,.035+y*.65,1.1+rand()*1.45,2]);
 }
 for(let i=0;i<91;i++){const y=Math.sqrt(rand());dots.push([y,rand()*tau,.04+y*.6,3+rand()*6,i%3?3:4])}
 function glow(colors){
  const s=document.createElement('canvas');s.width=s.height=96;const k=s.getContext('2d'),g=k.createRadialGradient(42,38,0,48,48,48);
  colors.forEach(([p,col])=>g.addColorStop(p,col));k.fillStyle=g;k.fillRect(0,0,96,96);return s
 }
 const light=glow([[0,'#fff'],[.12,'#fff9db'],[.26,'#ffbc54ad'],[1,'#ff870000']]),
 red=glow([[0,'#fff0cb'],[.18,'#fa4c44'],[.56,'#c60c21'],[.94,'#600819'],[1,'#63081100']]),
 gold=glow([[0,'#fff'],[.32,'#ffde8b'],[.87,'#aa551b'],[1,'#cf7c1300']]);
 let w,h,cx,cy,size,angle=0,target=0,last=0,frame=0,visible=false;
 function resize(){
  w=c.clientWidth;h=c.clientHeight;if(!w||!h)return;
  const d=Math.min(2,devicePixelRatio);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0);
  const mobile=innerWidth<=740,space=mobile?copy.getBoundingClientRect().top-c.getBoundingClientRect().top:h-24;
  size=Math.min(w*(mobile?.81:.353),space*.75);cx=w*(mobile?.5:.746);cy=space*.53-size*.5;draw(last)
 }
 function draw(t){
  ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(cx,cy);ctx.scale(size/400,size/400);
  ctx.globalAlpha=.19;ctx.drawImage(light,-365,-86,760,770);
  const spin=t*.00017+angle;
  for(const [y,a,r,b,k] of dots){
   const z=Math.cos(a+spin),x=Math.sin(a+spin)*r*310,v=y*364+z*r*49;
   const s=b*(.91+z*.25),f=.76+.24*Math.sin(t*.002+a*68+y*200);
   ctx.globalAlpha=(.63+.37*z)*f;
   if(k===0){ctx.fillStyle=b>1.3?'#ffcf89':'#94ae9c';ctx.fillRect(x,v,s,s)}
   else if(k<3){const m=s*(k===1?8:5);ctx.drawImage(light,x-m/2,v-m/2,m,m)}
   else if(z>-.15){ctx.drawImage(k===3?red:gold,x-s,v-s,s*2,s*2)}
  }
  ctx.globalAlpha=1;ctx.drawImage(light,-54,-71,120,120);ctx.fillStyle='#fff2c5';ctx.beginPath();
  for(let i=0;i<10;i++){let a=tau*i/10-Math.PI/2,r=i%2?10:24;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r-21)}ctx.fill();ctx.restore()
 }
 function tick(t){if(t-last>=32){angle+=(target-angle)*.095;draw(t);last=t}frame=requestAnimationFrame(tick)}
 function start(){cancelAnimationFrame(frame);if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick);else if(visible)draw(last)}
 new ResizeObserver(resize).observe(hero);new ResizeObserver(resize).observe(copy);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(hero);
 hero.style.touchAction="pan-y pinch-zoom";hero.addEventListener('pointermove',e=>{target=(e.clientX/innerWidth-.5)*4});
 document.addEventListener('visibilitychange',start);motion.addEventListener('change',start);
 if(motion.matches)$('.silk-interact59').hidden=true;
});
