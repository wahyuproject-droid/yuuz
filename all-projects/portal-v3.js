/* Route controller. Original project data and dialogs remain intact. */
(function(){
'use strict';
const main=document.querySelector('main.wrap'),nav=document.getElementById('nav');
if(!main||!nav)return;
const byId=id=>document.getElementById(id);
const art={home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',projects:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',downloads:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',dev:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',creators:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',support:'<path d="M20.8 8.5c0 4.7-8.8 10.5-8.8 10.5S3.2 13.2 3.2 8.5A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.8Z"/>',arrow:'<path d="M7 17 17 7M7 7h10v10"/>',tiktok:'<path d="M14 3v12a4 4 0 1 1-4-4m4-8c1 4 3 6 7 6"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'};
art.projects='<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01m3 0h.01"/><path d="m10 13-2 2 2 2m4-4 2 2-2 2"/>';
const icon=key=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+art[key]+'</svg>';
const routes=[['home','/','Home'],['downloads','/apk','APK'],['projects','/website','Website'],['dev','/dev','Dev']];
const socials=[['tiktok','TikTok','@yuuz672','https://www.tiktok.com/@yuuz672?_r=1&_t=ZS-9C1w5enw1to'],['instagram','Instagram','@itzzz_w4hy','https://www.instagram.com/itzzz_w4hy?gwpx=c2Jnb2RlemF5d3I3'],['support','Sociabuzz','yuuzdisini','https://sociabuzz.com/yuuzdisini']];
const profile=document.createElement('section');profile.className='dev-profile';profile.id='developer-profile';
profile.innerHTML='<header class="dev-page-title"><h1>Developer<span>.</span></h1><p>Orang di balik YuuZ.</p></header><article class="dev-card"><div class="dev-banner"><img src="/dev-banner-snow.webp" alt="" width="498" height="278" decoding="async"></div><div class="dev-content"><div class="dev-identity"><img class="dev-avatar" src="/dev-avatar.webp" alt="Foto profil YuuZ" width="144" height="144"><div class="dev-identity-text"><h2>YuuZ<span>.</span></h2><p>Independent developer</p></div></div><p class="dev-bio">Building apps, websites &amp; digital experiences.</p><div class="dev-socials">'+socials.map(([key,name,handle,url])=>'<a class="dev-social" href="'+url.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+': '+handle+'"><span class="dev-social-icon">'+icon(key)+'</span><span class="dev-social-text"><strong>'+name+'</strong><small>'+handle+'</small></span>'+icon('arrow')+'</a>').join('')+'</div></div></article>';
// Use the original animation when it is uploaded; keep the sharper still as fallback.
const banner=profile.querySelector('.dev-banner img');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const original=new Image();original.onload=()=>{banner.src=original.src};original.src='/dev-banner-original.gif?v=5'}

const groups={home:[main.querySelector('.hero'),byId('showcase'),main.querySelector('.stats')],projects:[byId('projects')],downloads:[byId('downloads')],dev:[profile,main.querySelector('.marquee-section'),byId('location'),byId('creators')]};
if(Object.values(groups).some(items=>items.some(x=>!x)))return;
const footer=main.querySelector('.footer'),views={};
for(const [key] of routes){const pane=document.createElement('div');pane.className='portal-view';pane.dataset.view=key;pane.tabIndex=-1;pane.hidden=true;main.insertBefore(pane,footer);groups[key].forEach(el=>pane.appendChild(el));views[key]=pane}
nav.innerHTML='<span class="nav-motion-indicator" aria-hidden="true"></span>'+routes.map(([key,url,label])=>'<a href="'+url+'" data-route="'+key+'">'+icon(key)+label+'</a>').join('');
const legacy={home:'home',projects:'projects',website:'projects',websites:'projects',apk:'downloads',downloads:'downloads',dev:'dev',location:'dev',creators:'dev',support:'dev',showcase:'home'};const aliases={'/projects':'projects','/downloads':'downloads','/creators':'dev','/support':'dev','/websites':'projects'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null;
function resolve(){const hash=location.hash.slice(1);if(Object.hasOwn(legacy,hash))return {key:legacy[hash],anchor:['location','creators'].includes(hash)?hash:null};const path=location.pathname.length>1&&location.pathname.endsWith('/')?location.pathname.slice(0,-1):location.pathname;return {key:routes.find(r=>r[1]===path)?.[0]||aliases[path]||'home',anchor:path==='/creators'?'creators':null}}
function show(key,anchor,focus){if(!Object.hasOwn(views,key))key='home';const changed=active!==key;
for(const [id,pane] of Object.entries(views)){pane.hidden=id!==key;pane.classList.remove('is-entering')}
active=key;const pane=views[key];if(changed&&!reduced.matches&&!document.startViewTransition){void pane.offsetWidth;pane.classList.add('is-entering')}
nav.style.setProperty('--nav-index',String(routes.findIndex(r=>r[0]===key)));nav.querySelectorAll('[data-route]').forEach(a=>{const selected=a.dataset.route===key;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
document.title=key==='home'?'YuuZ — Project Archive':(routes.find(r=>r[0]===key)[2]+' — YuuZ');
if(focus&&changed)pane.focus({preventScroll:true});
if(anchor)requestAnimationFrame(()=>byId(anchor)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth'}));else if(changed)window.scrollTo({top:0,behavior:'instant'});
}
function fromURL(focus){const route=resolve();transitionTo(route.key,route.anchor,focus)}
let transitioning=null;function transitionTo(key,anchor,focus){if(active&&active!==key&&!reduced.matches&&typeof document.startViewTransition==='function'){if(transitioning)transitioning.skipTransition();const tr=document.startViewTransition(()=>show(key,anchor,focus));transitioning=tr;tr.finished.catch(()=>{}).finally(()=>{if(transitioning===tr)transitioning=null})}else show(key,anchor,focus)}
function go(key,anchor){const url=routes.find(r=>r[0]===key)?.[1];if(!url)return;const target=url+(anchor?'#'+anchor:'');if(location.pathname+location.hash!==target)history.pushState({key},'',target);transitionTo(key,anchor,true)}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;const raw=a.getAttribute('href')||'';const hash=raw.startsWith('#')?raw.slice(1):'';const key=a.dataset.route||(Object.hasOwn(legacy,hash)?legacy[hash]:null)||routes.find(r=>r[1]===raw)?.[0];if(!key)return;e.preventDefault();go(key,['location','creators'].includes(hash)?hash:null)});
window.addEventListener('popstate',()=>fromURL(true));window.addEventListener('hashchange',()=>fromURL(false));fromURL(false);
const quick=document.createElement('div');quick.className='home-destinations';quick.innerHTML=[['downloads','/apk','Android apps','03 aplikasi · download & rilis'],['projects','/website','Website','05 situs & portal resmi']].map(([key,url,title,sub])=>'<a class="destination-card" href="'+url+'" data-route="'+key+'"><span class="destination-icon">'+icon(key)+'</span><span class="destination-text"><strong>'+title+'</strong><small>'+sub+'</small></span><span class="destination-arrow">'+icon('arrow')+'</span></a>').join('');main.querySelector('.hero').after(quick);
const intro=document.querySelector('.intro');
if(intro){
 let seen=false;
 try{seen=sessionStorage.getItem('yuuz-intro-v6')==='1';sessionStorage.setItem('yuuz-intro-v6','1')}catch{}
 if(!seen&&!reduced.matches){
  const stage=intro.firstElementChild,b=stage.querySelector('b'),subtitle=stage.querySelector('small');
  const word='YUUZ.',alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  b.innerHTML=[...word].map((c,n)=>'<span class="throw-letter throw-'+n+'">'+c+'</span>').join('');
  subtitle.textContent='YUUZ';intro.classList.add('portal-intro','throw-intro');
  const dust=document.createElement('div');dust.className='throw-dust';dust.setAttribute('aria-hidden','true');
  for(let n=0;n<20;n++){const s=document.createElement('i');s.textContent=alphabet[(n*7+3)%alphabet.length];s.style.setProperty('--x',((n*73)%100)+'%');s.style.setProperty('--y',((n*37+13)%100)+'%');s.style.setProperty('--delay',(n%7)*38+'ms');s.style.setProperty('--spin',((n*91)%360-180)+'deg');dust.append(s)}
  intro.prepend(dust);
  const letters=[...b.children],start=performance.now();let last=0,finished=false;
  function finish(){if(finished)return;finished=true;letters.forEach((s,n)=>s.textContent=word[n]);intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),410)}
  function tick(now){if(finished)return;const elapsed=now-start;if(now-last>65){last=now;letters.forEach((s,n)=>{s.textContent=elapsed>=900+n*75?word[n]:alphabet[Math.floor(Math.random()*alphabet.length)]})}if(elapsed<1380)requestAnimationFrame(tick);else finish()}
  requestAnimationFrame(tick);setTimeout(finish,1900);
 }else intro.remove();
}
})();