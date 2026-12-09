/* Route controller. Original project data and dialogs remain intact. */
(function(){
'use strict';
const main=document.querySelector('main.wrap'),nav=document.getElementById('nav');
if(!main||!nav)return;
// The fixed header reserves its actual height, including responsive rows and safe area.
const headerShell=document.querySelector('.site-header-shell');
if(headerShell){document.body.classList.add('portal-fixed-header');if('scrollRestoration' in history)history.scrollRestoration='manual'}
function syncHeaderSpace(){if(headerShell){const rect=headerShell.getBoundingClientRect();document.documentElement.style.setProperty('--header-space',Math.ceil(rect.height+8)+'px')}}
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
profile.innerHTML='<header class="dev-page-title"><div class="studio-dev-index">03 / CREATOR</div><h1>Developer<span>.</span></h1><p>Orang di balik karya digital YuuZ.</p></header><article class="dev-card"><div class="dev-banner"><img src="/dev-banner-snow.webp" alt="" width="498" height="278" decoding="async"></div><div class="dev-content"><div class="dev-identity"><div class="avatar-decor"><img class="dev-avatar" src="/dev-avatar.webp" alt="Foto profil YuuZ" width="144" height="144"></div><div class="dev-identity-text"><h2>YuuZ<span>.</span></h2><p>Independent developer</p></div></div><p class="dev-bio">Building apps, websites &amp; digital experiences.</p><div class="dev-socials">'+socials.map(([key,name,handle,url])=>'<a class="dev-social" href="'+url.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+': '+handle+'"><span class="dev-social-icon">'+icon(key)+'</span><span class="dev-social-text"><strong>'+name+'</strong><small>'+handle+'</small></span>'+icon('arrow')+'</a>').join('')+'</div></div></article>';
// Use the original animation when it is uploaded; keep the sharper still as fallback.
const banner=profile.querySelector('.dev-banner img');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const original=new Image();original.onload=()=>{banner.src=original.src};original.src='/dev-banner-original.gif?v=5'}

// Decorative GitHub-inspired one-year heatmap; never represent it as measured contributions.
const githubActivity=document.createElement('section');
githubActivity.className='github-activity';githubActivity.id='github-activity';
githubActivity.innerHTML='<div class="gh-activity-head"><div><div class="gh-activity-kicker">DEVELOPER ACTIVITY</div><h2><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.94.1-.73.4-1.22.71-1.5-2.49-.28-5.1-1.25-5.1-5.54 0-1.22.44-2.22 1.16-3.01-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.13-1.45 3.07-1.15 3.07-1.15.62 1.54.24 2.68.12 2.96.72.79 1.15 1.79 1.15 3.01 0 4.3-2.62 5.25-5.12 5.53.4.35.77 1.03.77 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg> GitHub Activity<span>.</span></h2></div><span class="gh-year"><i></i> 1 YEAR</span></div><div class="gh-account">wahyuproject-droid</div><div class="gh-calendar" role="img" aria-label="Ilustrasi kalender GitHub selama 365 hari, seluruh hari berwarna hijau. Bukan statistik kontribusi aktual."><div class="gh-months" aria-hidden="true"></div><div class="gh-days" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div><div class="gh-squares" aria-hidden="true"></div></div><div class="gh-activity-foot"><small>Ilustrasi aktivitas · bukan data kontribusi aktual</small><div class="gh-legend" aria-hidden="true"><span>Less</span><i data-level="1"></i><i data-level="2"></i><i data-level="3"></i><i data-level="4"></i><span>More</span></div></div>';
const ghMonths=githubActivity.querySelector('.gh-months'),ghSquares=githubActivity.querySelector('.gh-squares');
const ghEnd=new Date();ghEnd.setHours(12,0,0,0);const ghStart=new Date(ghEnd);ghStart.setDate(ghStart.getDate()-364);
const ghOffset=ghStart.getDay(),ghCols=Math.ceil((ghOffset+365)/7);
githubActivity.style.setProperty('--gh-cols',String(ghCols));
const ghMonthFmt=new Intl.DateTimeFormat('en',{month:'short'}),ghDateFmt=new Intl.DateTimeFormat('id-ID',{dateStyle:'long'});
const ghFrag=document.createDocumentFragment();
let ghLastMonth=-1,ghLastLabel=-4;
for(let i=0;i<365;i++){const day=new Date(ghStart);day.setDate(ghStart.getDate()+i);const pos=i+ghOffset,col=Math.floor(pos/7)+1,row=pos%7+1;const square=document.createElement('span');square.className='gh-square';square.dataset.level=String(1+((i*17+Math.floor(i/7)*3+Math.floor(i/23))%4));square.style.gridColumn=String(col);square.style.gridRow=String(row);square.style.setProperty('--gh-delay',Math.min(col*13,700)+'ms');square.title=ghDateFmt.format(day)+' — ilustrasi';ghFrag.append(square);if(day.getMonth()!==ghLastMonth){ghLastMonth=day.getMonth();if(col-ghLastLabel>=4){const label=document.createElement('span');label.textContent=ghMonthFmt.format(day);label.style.gridColumn=String(col);ghMonths.append(label);ghLastLabel=col}}}
ghSquares.append(ghFrag);
const obsFeatured=document.createElement('section');obsFeatured.className='obs-featured';
obsFeatured.innerHTML='<div class="obs-section-head"><div><div class="obs-kicker">01 / SELECTED WORKS</div><h2>Explore the collection.</h2></div><a href="/apk" data-route="downloads">All apps <span aria-hidden="true">↗</span></a></div><div class="obs-featured-grid"></div>';
const obsList=byId('obs-app-list'),obsGrid=obsFeatured.querySelector('.obs-featured-grid');
const obsApps=[...byId('downloadlist').querySelectorAll('.catalog-card')];
for(const [i,card] of obsApps.entries()){
 const link=document.createElement('a');link.className='obs-app-mini';link.href='/apk';link.dataset.route='downloads';link.style.setProperty('--obs-index',String(i));
 const projectIcon=card.querySelector('.projectlogo')?.cloneNode(true);if(projectIcon)link.append(projectIcon);
 const copy=document.createElement('div'),title=document.createElement('strong'),sub=document.createElement('small');title.textContent=card.querySelector('h3')?.textContent||'YuuZ';sub.textContent=card.querySelector('.catalog-category')?.textContent||'Android';copy.append(title,sub);link.append(copy);
 const arrow=document.createElement('span');arrow.className='obs-mini-arrow';arrow.textContent='↗';link.append(arrow);obsList.append(link);
 const clone=card.cloneNode(true);clone.classList.add('obs-work-card');obsGrid.append(clone)
}
const homeAbout=document.createElement('section');homeAbout.className='obs-about-section';homeAbout.id='about-me';
homeAbout.innerHTML='<div class="obs-section-head"><div><div class="obs-kicker">02 / ABOUT ME</div><h2>About me.</h2></div></div><article class="obs-about-card"><div class="obs-about-identity"><img src="/dev-avatar.webp" alt="Foto profil YuuZ" width="144" height="144" loading="lazy" decoding="async"><div><h3>YuuZ<span>.</span></h3><p>Independent developer</p></div></div><div class="obs-about-copy"><p>Halo, aku YuuZ. Aku mengembangkan aplikasi Android, website, dan berbagai karya digital, dengan fokus pada pengalaman pengguna yang sederhana dan nyaman.</p><div class="obs-about-tags"><span>Android</span><span>Web development</span><span>Digital projects</span></div><a class="button obs-secondary" href="/dev" data-route="dev">Lihat profil developer <span aria-hidden="true">↗</span></a></div></article>';
const groups={home:[main.querySelector('.hero'),main.querySelector('.stats'),obsFeatured,homeAbout,byId('showcase')],projects:[byId('projects')],downloads:[byId('downloads')],dev:[profile,githubActivity,main.querySelector('.marquee-section'),byId('location'),byId('creators')]};
if(Object.values(groups).some(items=>items.some(x=>!x)))return;
const footer=main.querySelector('.footer'),views={};
for(const [key] of routes){const pane=document.createElement('div');pane.className='portal-view';pane.dataset.view=key;pane.tabIndex=-1;pane.hidden=true;main.insertBefore(pane,footer);groups[key].forEach(el=>pane.appendChild(el));views[key]=pane}
nav.innerHTML='<span class="nav-motion-indicator" aria-hidden="true"></span>'+routes.map(([key,url,label])=>'<a href="'+url+'" data-route="'+key+'">'+icon(key)+label+'</a>').join('');
// Finite, viewport-triggered entrances: no hidden placeholders or permanent animation layers.
const entranceSelector='.hero-copy,.obs-section-head,.sectionhead,.dev-page-title';
let entranceObserver=null,motionUnlocked=false;
function observeMotion(pane){
 if(!pane||!motionUnlocked||reduced.matches)return;
 const items=[...pane.querySelectorAll(entranceSelector)];
 if(entranceObserver)entranceObserver.disconnect();
 items.forEach(el=>{el.classList.remove('studio-revealed');el.classList.remove('studio-in-view39')});
 if(typeof IntersectionObserver==='function'){
  entranceObserver=new IntersectionObserver(entries=>{
   const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
   visible.forEach((item,i)=>{const el=item.target;el.style.setProperty('--reveal-delay',Math.min(i,4)*65+'ms');el.classList.add('studio-revealed','studio-in-view39');entranceObserver.unobserve(el)})
  },{threshold:.10,rootMargin:'0px 0px -8px 0px'});
  items.forEach(el=>entranceObserver.observe(el));
 }else items.forEach(el=>el.classList.add('studio-revealed','studio-in-view39'));
}
function unlockStudioMotion(){motionUnlocked=true;observeMotion(views[active]);document.body.classList.add('obs-ready')}
const legacy={home:'home',projects:'projects',website:'projects',websites:'projects',apk:'downloads',downloads:'downloads',dev:'dev',location:'dev',creators:'dev',support:'dev',showcase:'home'};const aliases={'/projects':'projects','/downloads':'downloads','/creators':'dev','/support':'dev','/websites':'projects'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null,entranceTimer=0;
function resolve(){const hash=location.hash.slice(1);if(Object.hasOwn(legacy,hash))return {key:legacy[hash],anchor:['location','creators'].includes(hash)?hash:null};const path=location.pathname.length>1&&location.pathname.endsWith('/')?location.pathname.slice(0,-1):location.pathname;return {key:routes.find(r=>r[1]===path)?.[0]||aliases[path]||'home',anchor:path==='/creators'?'creators':null}}
function show(key,anchor,focus){if(!Object.hasOwn(views,key))key='home';const changed=active!==key;
if(changed){clearTimeout(entranceTimer);for(const [id,pane] of Object.entries(views)){pane.hidden=id!==key;pane.classList.remove('route-arriving','is-entering')}active=key;const next=views[key];if(!reduced.matches){next.classList.add('route-arriving');entranceTimer=setTimeout(()=>next.classList.remove('route-arriving'),220)}}const pane=views[key];
if(changed)observeMotion(pane)
nav.style.setProperty('--nav-index',String(routes.findIndex(r=>r[0]===key)));nav.querySelectorAll('[data-route]').forEach(a=>{const selected=a.dataset.route===key;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
document.title=key==='home'?'YuuZ — Project Archive':(routes.find(r=>r[0]===key)[2]+' — YuuZ');
if(focus&&changed)pane.focus({preventScroll:true});
if(anchor)requestAnimationFrame(()=>byId(anchor)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth'}));else if(changed){window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(()=>{if(active===key&&window.scrollY<Math.ceil(headerShell?.getBoundingClientRect().height||200)+40)window.scrollTo({top:0,left:0,behavior:'instant'})})}
}
function fromURL(focus){const route=resolve();transitionTo(route.key,route.anchor,focus)}
// Route changes are immediate; a single compositor-friendly fade decorates the new view.
function transitionTo(key,anchor,focus){show(key,anchor,focus)}
if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches){clearTimeout(entranceTimer);entranceObserver?.disconnect();for(const pane of Object.values(views)){pane.classList.remove('route-arriving');pane.querySelectorAll('.studio-revealed').forEach(el=>el.classList.remove('studio-revealed'))}}else observeMotion(views[active])});

function go(key,anchor){const url=routes.find(r=>r[0]===key)?.[1];if(!url)return;const target=url+(anchor?'#'+anchor:'');if(location.pathname+location.hash!==target)history.pushState({key},'',target);transitionTo(key,anchor,true)}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;const raw=a.getAttribute('href')||'';const hash=raw.startsWith('#')?raw.slice(1):'';const key=a.dataset.route||(Object.hasOwn(legacy,hash)?legacy[hash]:null)||routes.find(r=>r[1]===raw)?.[0];if(!key)return;e.preventDefault();go(key,['location','creators'].includes(hash)?hash:null)});
syncHeaderSpace();window.addEventListener('popstate',()=>fromURL(true));window.addEventListener('hashchange',()=>fromURL(false));fromURL(false);
// One small transform/opacity ripple per actual pointer press; no pointer-move layout work.
const rippleSelector='.nav a,.button,.hero-secondary,.iconbutton';
document.addEventListener('pointerdown',e=>{
 if(reduced.matches||e.button!==0)return;
 const target=e.target.closest(rippleSelector);if(!target)return;
 const rect=target.getBoundingClientRect();if(rect.width<8||rect.height<8)return;
 target.querySelector('.studio-press-flash')?.remove();
 const ink=document.createElement('i');ink.className='studio-press-flash';ink.setAttribute('aria-hidden','true');
 const size=Math.min(300,Math.max(rect.width,rect.height)*1.8);
 ink.style.setProperty('--press-size',size+'px');ink.style.setProperty('--press-x',(e.clientX-rect.left)+'px');ink.style.setProperty('--press-y',(e.clientY-rect.top)+'px');
 target.append(ink);ink.addEventListener('animationend',()=>ink.remove(),{once:true});setTimeout(()=>ink.remove(),500)
},{passive:true});
const intro=document.querySelector('.intro');
if(intro){
 let seen=false;try{seen=sessionStorage.getItem('yuuz-obsidian-v40')==='1';sessionStorage.setItem('yuuz-obsidian-v40','1')}catch{}
 if(!seen&&!reduced.matches){
  intro.classList.add('portal-intro','argent-minimal','obs-intro');intro.removeAttribute('aria-hidden');intro.setAttribute('aria-label','YUUZ');
  intro.innerHTML="<div class=\"obs-intro-stage\"><div class=\"obs-intro-rule\"><i></i></div><div class=\"obs-intro-logo\"><div class=\"obs-letter-mask\"><span style=\"--n:0;--dx:-32px;--dy:66px;--rot:-10deg\">Y</span></div><div class=\"obs-letter-mask\"><span style=\"--n:1;--dx:-12px;--dy:-66px;--rot:7deg\">U</span></div><div class=\"obs-letter-mask\"><span style=\"--n:2;--dx:12px;--dy:66px;--rot:-7deg\">U</span></div><div class=\"obs-letter-mask\"><span style=\"--n:3;--dx:32px;--dy:-66px;--rot:10deg\">Z</span></div></div><div class=\"obs-intro-caption\">INDEPENDENT / PROJECT ARCHIVE</div><div class=\"obs-intro-progress\"><i></i></div><span class=\"obs-intro-edition\">YUUZ® <span>2026</span></span></div>";
  let done=false,timer=0;
  function finish(){if(done)return;done=true;clearTimeout(timer);reduced.removeEventListener?.('change',reduceIntro);intro.classList.add('is-leaving');setTimeout(()=>{intro.remove();unlockStudioMotion()},260)}
  function reduceIntro(e){if(e.matches)finish()}
  reduced.addEventListener?.('change',reduceIntro);timer=setTimeout(finish,2150);
 }else{intro.remove();unlockStudioMotion()}
}else unlockStudioMotion();
})();