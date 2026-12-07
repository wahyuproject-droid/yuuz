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
profile.innerHTML='<header class="dev-page-title"><h1>Developer<span>.</span></h1><p>Orang di balik YuuZ.</p></header><article class="dev-card"><div class="dev-banner"><img src="/dev-banner-snow.webp" alt="" width="498" height="278" decoding="async"></div><div class="dev-content"><div class="dev-identity"><div class="avatar-decor"><img class="dev-avatar" src="/dev-avatar.webp" alt="Foto profil YuuZ" width="144" height="144"><span class="avatar-ornament abyss-ornament" aria-hidden="true"><svg viewBox="0 0 200 200" focusable="false" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="abyss-silver" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fafafa"/><stop offset=".25" stop-color="#a7a7a7"/><stop offset=".48" stop-color="#292929"/><stop offset=".68" stop-color="#d5d5d5"/><stop offset="1" stop-color="#343434"/></linearGradient><linearGradient id="abyss-ink" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#090909"/><stop offset=".48" stop-color="#414141"/><stop offset=".7" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></linearGradient><mask id="abyss-window" maskUnits="userSpaceOnUse" x="-15" y="-15" width="230" height="230"><rect x="-15" y="-15" width="230" height="230" fill="#fff"/><circle cx="100" cy="100" r="70" fill="#000"/></mask></defs><g mask="url(#abyss-window)"><g class="abyss-ears"><path d="M30 61 Q14 41 19 7 Q47 9 69 37 L54 49 44 61Z M170 61 Q186 41 181 7 Q153 9 131 37 L146 49 156 61Z" fill="url(#abyss-silver)" stroke="#080808" stroke-width="2.5"/><path d="M30 43 Q24 29 26 17 Q43 23 51 39Z M170 43 Q176 29 174 17 Q157 23 149 39Z" fill="#151515" stroke="#9a9a9a" stroke-width="1.2"/><path d="M49 34 62 20 64 31 80 19 82 31 99 15 105 32 118 20 121 31 138 22 150 35" fill="url(#abyss-ink)" stroke="#bfbfbf" stroke-width="1.4"/></g><circle cx="100" cy="100" r="76" stroke="#080808" stroke-width="13"/><circle cx="100" cy="100" r="76" stroke="url(#abyss-silver)" stroke-width="4.5"/><g class="abyss-tendril left"><path d="M39 132 Q18 131 14 114 Q10 103 18 97 Q3 102 5 119 Q5 136 25 145 Q11 156 19 172 Q26 185 43 180 Q28 178 30 164 Q32 157 47 152 Q51 144 39 132Z" fill="url(#abyss-ink)" stroke="#b0b0b0" stroke-width="1.4"/><path d="M35 140 Q23 145 26 159 M16 119 Q17 130 30 135" fill="none" stroke="#ddd" stroke-width="1.2" opacity=".7"/></g><g transform="translate(200 0) scale(-1 1)"><g class="abyss-tendril right"><path d="M39 132 Q18 131 14 114 Q10 103 18 97 Q3 102 5 119 Q5 136 25 145 Q11 156 19 172 Q26 185 43 180 Q28 178 30 164 Q32 157 47 152 Q51 144 39 132Z" fill="url(#abyss-ink)" stroke="#b0b0b0" stroke-width="1.4"/><path d="M35 140 Q23 145 26 159 M16 119 Q17 130 30 135" fill="none" stroke="#ddd" stroke-width="1.2" opacity=".7"/></g></g><g class="abyss-jaw left"><path d="M9 78 C-1 62 10 49 24 40 Q37 28 58 29 L46 41 Q25 42 15 67 Q24 64 29 70 Q13 75 18 91 Q31 105 53 108 L60 123 Q39 126 23 113 Q1 104 9 78Z" fill="url(#abyss-silver)" stroke="#080808" stroke-width="2.5"/><path d="M11 75 Q20 50 47 45 Q30 68 34 83 Q37 100 49 113 Q22 109 12 92 Q6 83 11 75Z" fill="#050505" stroke="#727272" stroke-width="1.4"/><path d="M13 66 Q24 51 43 51 L38 59 32 57 28 66 23 62 19 71Z M12 91 Q25 111 47 112 L39 101 34 105 29 96 25 101 20 90Z" fill="url(#abyss-silver)" stroke="#222" stroke-width=".7"/><path d="M15 59 Q21 44 43 40 M11 99 Q25 119 46 118" stroke="#e0e0e0" opacity=".85" stroke-width="1.8" fill="none"/></g><g transform="translate(200 0) scale(-1 1)"><g class="abyss-jaw right"><path d="M9 78 C-1 62 10 49 24 40 Q37 28 58 29 L46 41 Q25 42 15 67 Q24 64 29 70 Q13 75 18 91 Q31 105 53 108 L60 123 Q39 126 23 113 Q1 104 9 78Z" fill="url(#abyss-silver)" stroke="#080808" stroke-width="2.5"/><path d="M11 75 Q20 50 47 45 Q30 68 34 83 Q37 100 49 113 Q22 109 12 92 Q6 83 11 75Z" fill="#050505" stroke="#727272" stroke-width="1.4"/><path d="M13 66 Q24 51 43 51 L38 59 32 57 28 66 23 62 19 71Z M12 91 Q25 111 47 112 L39 101 34 105 29 96 25 101 20 90Z" fill="url(#abyss-silver)" stroke="#222" stroke-width=".7"/><path d="M15 59 Q21 44 43 40 M11 99 Q25 119 46 118" stroke="#e0e0e0" opacity=".85" stroke-width="1.8" fill="none"/></g></g><g class="abyss-tail"><path d="M31 144 C8 157 12 178 39 187 C67 198 89 175 111 178 C133 181 150 200 184 188 Q164 181 158 166 C145 140 122 147 99 160 Q70 179 46 170 Q25 161 31 144Z" fill="url(#abyss-silver)" stroke="#101010" stroke-width="2.5"/><path d="M35 167 Q63 192 104 168 Q137 147 152 174 Q160 187 177 188" fill="none" stroke="#e8e8e8" stroke-width="2.3" opacity=".8"/><path d="M43 181 Q70 185 100 173 M136 163 Q146 168 151 180" stroke="#363636" stroke-width="1.7" fill="none"/></g><g class="abyss-eyes"><g transform="translate(27 136) rotate(-25)"><path d="M-8 0 Q0 -6.8 8 0 Q0 6.8 -8 0Z" fill="#ececec" stroke="#111" stroke-width="1.4"/><g class="abyss-pupil" style="--eye-delay:0s"><ellipse rx="2.08" ry="3.84" fill="#0a0a0a"/><circle cx="1" cy="-1.3" r=".8" fill="#fff"/></g></g><g transform="translate(45 170) rotate(30)"><path d="M-9 0 Q0 -7.6499999999999995 9 0 Q0 7.6499999999999995 -9 0Z" fill="#ececec" stroke="#111" stroke-width="1.4"/><g class="abyss-pupil" style="--eye-delay:0.67s"><ellipse rx="2.34" ry="4.32" fill="#0a0a0a"/><circle cx="1" cy="-1.3" r=".8" fill="#fff"/></g></g><g transform="translate(172 139) rotate(20)"><path d="M-8 0 Q0 -6.8 8 0 Q0 6.8 -8 0Z" fill="#ececec" stroke="#111" stroke-width="1.4"/><g class="abyss-pupil" style="--eye-delay:1.34s"><ellipse rx="2.08" ry="3.84" fill="#0a0a0a"/><circle cx="1" cy="-1.3" r=".8" fill="#fff"/></g></g><g transform="translate(156 174) rotate(-20)"><path d="M-9 0 Q0 -7.6499999999999995 9 0 Q0 7.6499999999999995 -9 0Z" fill="#ececec" stroke="#111" stroke-width="1.4"/><g class="abyss-pupil" style="--eye-delay:2.0100000000000002s"><ellipse rx="2.34" ry="4.32" fill="#0a0a0a"/><circle cx="1" cy="-1.3" r=".8" fill="#fff"/></g></g><g transform="translate(34 32) rotate(35)"><path d="M-6 0 Q0 -5.1 6 0 Q0 5.1 -6 0Z" fill="#ececec" stroke="#111" stroke-width="1.4"/><g class="abyss-pupil" style="--eye-delay:2.68s"><ellipse rx="1.56" ry="2.88" fill="#0a0a0a"/><circle cx="1" cy="-1.3" r=".8" fill="#fff"/></g></g><g transform="translate(166 32) rotate(-35)"><path d="M-6 0 Q0 -5.1 6 0 Q0 5.1 -6 0Z" fill="#ececec" stroke="#111" stroke-width="1.4"/><g class="abyss-pupil" style="--eye-delay:3.35s"><ellipse rx="1.56" ry="2.88" fill="#0a0a0a"/><circle cx="1" cy="-1.3" r=".8" fill="#fff"/></g></g></g></g></svg></span></div><div class="dev-identity-text"><h2>YuuZ<span>.</span></h2><p>Independent developer</p></div></div><p class="dev-bio">Building apps, websites &amp; digital experiences.</p><div class="dev-socials">'+socials.map(([key,name,handle,url])=>'<a class="dev-social" href="'+url.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+': '+handle+'"><span class="dev-social-icon">'+icon(key)+'</span><span class="dev-social-text"><strong>'+name+'</strong><small>'+handle+'</small></span>'+icon('arrow')+'</a>').join('')+'</div></div></article>';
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