/* Route controller. Original project data and dialogs remain intact. */
(function(){
'use strict';
const main=document.querySelector('main.wrap'),nav=document.getElementById('nav');
if(!main||!nav)return;
// The fixed header reserves its actual height, including responsive rows and safe area.
const headerShell=document.querySelector('.site-header-shell');
function syncHeaderSpace(){if(headerShell)document.documentElement.style.setProperty('--header-space',Math.ceil(headerShell.getBoundingClientRect().height+12)+'px')}
syncHeaderSpace();
if(headerShell&&typeof ResizeObserver==='function'){const headerObserver=new ResizeObserver(syncHeaderSpace);headerObserver.observe(headerShell)}
window.addEventListener('resize',syncHeaderSpace,{passive:true});
if(document.fonts?.ready)document.fonts.ready.then(syncHeaderSpace);
const byId=id=>document.getElementById(id);
const art={home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',projects:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',downloads:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',dev:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',creators:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',support:'<path d="M20.8 8.5c0 4.7-8.8 10.5-8.8 10.5S3.2 13.2 3.2 8.5A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.8Z"/>',arrow:'<path d="M7 17 17 7M7 7h10v10"/>',tiktok:'<path d="M14 3v12a4 4 0 1 1-4-4m4-8c1 4 3 6 7 6"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'};
art.projects='<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01m3 0h.01"/><path d="m10 13-2 2 2 2m4-4 2 2-2 2"/>';
const icon=key=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+art[key]+'</svg>';
const routes=[['home','/','Home'],['downloads','/apk','APK'],['projects','/website','Website'],['dev','/dev','Dev']];
const socials=[['tiktok','TikTok','@yuuz672','https://www.tiktok.com/@yuuz672?_r=1&_t=ZS-9C1w5enw1to'],['instagram','Instagram','@itzzz_w4hy','https://www.instagram.com/itzzz_w4hy?gwpx=c2Jnb2RlemF5d3I3'],['support','Sociabuzz','yuuzdisini','https://sociabuzz.com/yuuzdisini']];
const profile=document.createElement('section');profile.className='dev-profile';profile.id='developer-profile';
profile.innerHTML='<header class="dev-page-title"><h1>Developer<span>.</span></h1><p>Orang di balik YuuZ.</p></header><article class="dev-card"><div class="dev-banner"><img src="/dev-banner-snow.webp" alt="" width="498" height="278" decoding="async"></div><div class="dev-content"><div class="dev-identity"><div class="avatar-decor"><img class="dev-avatar" src="/dev-avatar.webp" alt="Foto profil YuuZ" width="144" height="144"><span class="avatar-ornament" aria-hidden="true"><svg viewBox="0 0 160 160" focusable="false"><defs><linearGradient id="avatar-shadow-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#17151e"/><stop offset=".48" stop-color="#736080"/><stop offset=".7" stop-color="#27222f"/><stop offset="1" stop-color="#aa8dbb"/></linearGradient></defs><g class="avatar-orbit"><circle cx="80" cy="80" r="67" fill="none" stroke="#75608e" stroke-width="1.3" stroke-dasharray="3 12" opacity=".7"/><path d="M25 41 A67 67 0 0 1 105 18 M135 119 A67 67 0 0 1 55 142" fill="none" stroke="#aa8dbb" stroke-width="2.2" opacity=".85"/></g><g class="avatar-thorns" fill="url(#avatar-shadow-metal)" stroke="#9376a5" stroke-width=".6"><path d="M27 101 Q9 83 16 62 Q18 77 34 79 Q16 52 33 30 Q30 53 47 54 L39 66 Q27 80 38 101 Q23 93 27 101Z"/><path d="M133 59 Q151 77 144 98 Q142 83 126 81 Q144 108 127 130 Q130 107 113 106 L121 94 Q133 80 122 59 Q137 67 133 59Z"/><path d="M45 27 Q58 18 61 5 Q64 18 79 23 L66 29 Q56 25 45 27Z"/><path d="M115 133 Q102 142 99 155 Q96 142 81 137 L94 131 Q104 135 115 133Z"/></g><g class="avatar-sparks" fill="#c9b5db" stroke="none"><path d="M126 15 L128 22 135 24 128 26 126 33 124 26 117 24 124 22Z"/><path d="M18 118 L20 123 25 125 20 127 18 132 16 127 11 125 16 123Z"/><circle cx="142" cy="42" r="1.8"/><circle cx="33" cy="143" r="1.6"/></g></svg></span></div><div class="dev-identity-text"><h2>YuuZ<span>.</span></h2><p>Independent developer</p></div></div><p class="dev-bio">Building apps, websites &amp; digital experiences.</p><div class="dev-socials">'+socials.map(([key,name,handle,url])=>'<a class="dev-social" href="'+url.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+': '+handle+'"><span class="dev-social-icon">'+icon(key)+'</span><span class="dev-social-text"><strong>'+name+'</strong><small>'+handle+'</small></span>'+icon('arrow')+'</a>').join('')+'</div></div></article>';
// Use the original animation when it is uploaded; keep the sharper still as fallback.
const banner=profile.querySelector('.dev-banner img');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const original=new Image();original.onload=()=>{banner.src=original.src};original.src='/dev-banner-original.gif?v=5'}

const groups={home:[main.querySelector('.hero'),byId('showcase'),main.querySelector('.stats')],projects:[byId('projects')],downloads:[byId('downloads')],dev:[profile,main.querySelector('.marquee-section'),byId('location'),byId('creators')]};
if(Object.values(groups).some(items=>items.some(x=>!x)))return;
const footer=main.querySelector('.footer'),views={};
for(const [key] of routes){const pane=document.createElement('div');pane.className='portal-view';pane.dataset.view=key;pane.tabIndex=-1;pane.hidden=true;main.insertBefore(pane,footer);groups[key].forEach(el=>pane.appendChild(el));views[key]=pane}
nav.innerHTML='<span class="nav-motion-indicator" aria-hidden="true"></span>'+routes.map(([key,url,label])=>'<a href="'+url+'" data-route="'+key+'">'+icon(key)+label+'</a>').join('');
const legacy={home:'home',projects:'projects',website:'projects',websites:'projects',apk:'downloads',downloads:'downloads',dev:'dev',location:'dev',creators:'dev',support:'dev',showcase:'home'};const aliases={'/projects':'projects','/downloads':'downloads','/creators':'dev','/support':'dev','/websites':'projects'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null,entranceTimer=0,routeTicket=0,exitMotion=null;
function resolve(){const hash=location.hash.slice(1);if(Object.hasOwn(legacy,hash))return {key:legacy[hash],anchor:['location','creators'].includes(hash)?hash:null};const path=location.pathname.length>1&&location.pathname.endsWith('/')?location.pathname.slice(0,-1):location.pathname;return {key:routes.find(r=>r[1]===path)?.[0]||aliases[path]||'home',anchor:path==='/creators'?'creators':null}}
function show(key,anchor,focus){if(!Object.hasOwn(views,key))key='home';const changed=active!==key;
if(changed){clearTimeout(entranceTimer);for(const [id,pane] of Object.entries(views)){pane.hidden=id!==key;pane.classList.remove('is-entering')}active=key;const next=views[key];if(!reduced.matches){void next.offsetWidth;next.classList.add('is-entering');entranceTimer=setTimeout(()=>next.classList.remove('is-entering'),1100)}}const pane=views[key];
nav.style.setProperty('--nav-index',String(routes.findIndex(r=>r[0]===key)));nav.querySelectorAll('[data-route]').forEach(a=>{const selected=a.dataset.route===key;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
document.title=key==='home'?'YuuZ — Project Archive':(routes.find(r=>r[0]===key)[2]+' — YuuZ');
if(focus&&changed)pane.focus({preventScroll:true});
if(anchor)requestAnimationFrame(()=>byId(anchor)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth'}));else if(changed)window.scrollTo({top:0,behavior:'instant'});
}
function fromURL(focus){const route=resolve();transitionTo(route.key,route.anchor,focus)}
const vortex=document.createElement('div');
vortex.className='route-vortex';vortex.hidden=true;vortex.setAttribute('aria-hidden','true');
const blades=Array.from({length:6},(_,i)=>'<path transform="rotate('+(i*60)+' 500 500)" d="M500 500 C 350 460 355 235 720 -80 L 1040 -80 C 570 230 545 385 500 500Z" fill="url(#vortex-blade)"/>').join('');
const streaks=Array.from({length:6},(_,i)=>'<path transform="rotate('+(i*60)+' 500 500)" d="M500 500 C 350 460 355 235 720 -80" fill="none" stroke="url(#vortex-streak)" stroke-width="3"/>').join('');
vortex.innerHTML='<div class="vortex-disc"><svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><linearGradient id="vortex-blade" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#b72b43"/><stop offset=".34" stop-color="#552132"/><stop offset="1" stop-color="#141218"/></linearGradient><linearGradient id="vortex-streak"><stop stop-color="#f4a4b1" stop-opacity=".55"/><stop offset="1" stop-color="#f05265" stop-opacity=".05"/></linearGradient></defs><circle cx="500" cy="500" r="710" fill="#111016"/>'+blades+streaks+'<circle cx="500" cy="500" r="10" fill="#f05265" opacity=".65"/></svg></div><div class="vortex-label"><strong>YUUZ<span>.</span></strong><small></small></div>';
document.body.append(vortex);
function clearVortex(){if(exitMotion){exitMotion.cancel();exitMotion=null}vortex.hidden=true;vortex.classList.remove('is-spinning','is-revealing')}
async function transitionTo(key,anchor,focus){
 const ticket=++routeTicket;
 clearVortex();
 if(!active||key===active||reduced.matches||typeof vortex.animate!=='function'){show(key,anchor,focus);return}
 const old=views[active];old.classList.remove('is-entering');clearTimeout(entranceTimer);
 const from=routes.findIndex(r=>r[0]===active),to=routes.findIndex(r=>r[0]===key);
 const direction=to>=from?1:-1;
 document.documentElement.style.setProperty('--page-direction',String(direction));
 vortex.style.setProperty('--vortex-turn',direction===1?'1turn':'-1turn');
 vortex.querySelector('small').textContent=routes.find(r=>r[0]===key)?.[2]?.toUpperCase()||'YUUZ';
 vortex.hidden=false;vortex.classList.add('is-spinning');
 try{
  const cover=vortex.animate([{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(76% at 50% 50%)'}],{duration:340,easing:'cubic-bezier(.54,0,.2,1)',fill:'both'});
  exitMotion=cover;await cover.finished;if(ticket!==routeTicket)return;
  show(key,anchor,focus);
  vortex.classList.add('is-revealing');
  const reveal=vortex.animate([{clipPath:'circle(76% at 50% 50%)'},{clipPath:'circle(0% at 50% 50%)'}],{duration:380,easing:'cubic-bezier(.55,0,.2,1)',fill:'both'});
  exitMotion=reveal;cover.cancel();await reveal.finished;
 }catch(e){if(ticket===routeTicket&&active!==key)show(key,anchor,focus)}
 finally{if(ticket===routeTicket)clearVortex()}
}
if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches){++routeTicket;clearVortex();const r=resolve();show(r.key,r.anchor,false)}});

function go(key,anchor){const url=routes.find(r=>r[0]===key)?.[1];if(!url)return;const target=url+(anchor?'#'+anchor:'');if(location.pathname+location.hash!==target)history.pushState({key},'',target);transitionTo(key,anchor,true)}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;const raw=a.getAttribute('href')||'';const hash=raw.startsWith('#')?raw.slice(1):'';const key=a.dataset.route||(Object.hasOwn(legacy,hash)?legacy[hash]:null)||routes.find(r=>r[1]===raw)?.[0];if(!key)return;e.preventDefault();go(key,['location','creators'].includes(hash)?hash:null)});
syncHeaderSpace();window.addEventListener('popstate',()=>fromURL(true));window.addEventListener('hashchange',()=>fromURL(false));fromURL(false);
const quick=document.createElement('div');quick.className='home-destinations';quick.innerHTML=[['downloads','/apk','Android apps','03 aplikasi · download & rilis'],['projects','/website','Website','05 situs & portal resmi']].map(([key,url,title,sub])=>'<a class="destination-card" href="'+url+'" data-route="'+key+'"><span class="destination-icon">'+icon(key)+'</span><span class="destination-text"><strong>'+title+'</strong><small>'+sub+'</small></span><span class="destination-arrow">'+icon('arrow')+'</span></a>').join('');main.querySelector('.hero').after(quick);
// Pointer-follow lighting is decorative and disabled on touch/reduced motion.
const canGlow=matchMedia('(hover:hover) and (pointer:fine)');
function glow(e){if(reduced.matches||!canGlow.matches)return;const card=e.target.closest('.catalog-card,.destination-card,.dev-social');if(!card)return;const r=card.getBoundingClientRect();card.style.setProperty('--glow-x',(e.clientX-r.left)+'px');card.style.setProperty('--glow-y',(e.clientY-r.top)+'px')}
main.addEventListener('pointermove',glow,{passive:true});
const intro=document.querySelector('.intro');
if(intro){
 let seen=false;
 try{seen=sessionStorage.getItem('yuuz-intro-v7')==='1';sessionStorage.setItem('yuuz-intro-v7','1')}catch{}
 if(!seen&&!reduced.matches){
  const stage=intro.firstElementChild,b=stage.querySelector('b'),subtitle=stage.querySelector('small');
  const word='YUUZ.',alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  b.innerHTML=[...word].map((c,n)=>'<span class="throw-letter throw-'+n+'">'+c+'</span>').join('');
  subtitle.textContent='PROJECT ARCHIVE';intro.classList.add('portal-intro','throw-intro');const ring=document.createElement('span');ring.className='intro-impact';ring.setAttribute('aria-hidden','true');stage.append(ring);
  const dust=document.createElement('div');dust.className='throw-dust';dust.setAttribute('aria-hidden','true');
  for(let n=0;n<20;n++){const s=document.createElement('i');s.textContent=alphabet[(n*7+3)%alphabet.length];s.style.setProperty('--x',((n*73)%100)+'%');s.style.setProperty('--y',((n*37+13)%100)+'%');s.style.setProperty('--delay',(n%7)*38+'ms');s.style.setProperty('--spin',((n*91)%360-180)+'deg');dust.append(s)}
  intro.prepend(dust);
  const letters=[...b.children],start=performance.now();let last=0,finished=false;
  function finish(){if(finished)return;finished=true;letters.forEach((s,n)=>s.textContent=word[n]);intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),410)}
  function tick(now){if(finished)return;const elapsed=now-start;if(now-last>65){last=now;letters.forEach((s,n)=>{s.textContent=elapsed>=1120+n*75?word[n]:alphabet[Math.floor(Math.random()*alphabet.length)]})}if(elapsed<1780)requestAnimationFrame(tick);else finish()}
  requestAnimationFrame(tick);setTimeout(finish,2300);
 }else intro.remove();
}
})();