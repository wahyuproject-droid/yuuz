/* Route controller. Original project data and dialogs remain intact. */
(function(){
'use strict';
const main=document.querySelector('main.wrap'),nav=document.getElementById('nav');
if(!main||!nav)return;
const byId=id=>document.getElementById(id);
const art={home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',projects:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',downloads:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',dev:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',creators:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',support:'<path d="M20.8 8.5c0 4.7-8.8 10.5-8.8 10.5S3.2 13.2 3.2 8.5A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.8Z"/>',arrow:'<path d="M7 17 17 7M7 7h10v10"/>',tiktok:'<path d="M14 3v12a4 4 0 1 1-4-4m4-8c1 4 3 6 7 6"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'};
const icon=key=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+art[key]+'</svg>';
const routes=[['home','/','Home'],['projects','/projects','Project'],['downloads','/downloads','APK'],['dev','/dev','Dev'],['creators','/creators','Creator'],['support','/support','Support']];
const socials=[['tiktok','TikTok','@yuuz672','https://www.tiktok.com/@yuuz672?_r=1&_t=ZS-9C1w5enw1to'],['instagram','Instagram','@itzzz_w4hy','https://www.instagram.com/itzzz_w4hy?gwpx=c2Jnb2RlemF5d3I3'],['support','Sociabuzz','yuuzdisini','https://sociabuzz.com/yuuzdisini']];
const profile=document.createElement('section');profile.className='dev-profile';profile.id='developer-profile';
profile.innerHTML='<p class="portal-kicker">Behind the projects / 01</p><h1 class="dev-heading">Meet the <span>dev.</span></h1><article class="dev-card"><div class="dev-banner"><img src="/dev-banner.webp" alt="" loading="lazy"><span class="dev-banner-label">YUUZ / CRIMSON</span></div><div class="dev-content"><img class="dev-avatar" src="/dev-avatar.webp" alt="Foto profil YuuZ" width="144" height="144"><div class="dev-name"><h2>YuuZ</h2><span class="dev-tag">INDEPENDENT DEV</span></div><p class="dev-handle">@yuuz672 · @itzzz_w4hy</p><p class="dev-bio">Independent developer. Membangun proyek web, aplikasi Android, dan pengalaman digital dengan karakter sendiri.</p><div class="dev-socials">'+socials.map(([key,name,handle,url])=>'<a class="dev-social" href="'+url.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer"><span class="dev-social-icon">'+icon(key)+'</span><span class="dev-social-text"><strong>'+name+'</strong><small>'+handle+'</small></span>'+icon('arrow')+'</a>').join('')+'</div></div></article><section class="dev-buzz" aria-label="Dukungan developer"><div><h3>Support the creator.</h3><p>Dukung pengembangan karya YuuZ melalui Sociabuzz.</p></div><a class="button primary" href="https://sociabuzz.com/yuuzdisini" target="_blank" rel="noopener noreferrer">Support YuuZ '+icon('arrow')+'</a></section>';
const groups={home:[main.querySelector('.hero'),byId('showcase'),main.querySelector('.stats')],projects:[byId('projects')],downloads:[byId('downloads')],dev:[profile,main.querySelector('.marquee-section'),byId('location')],creators:[byId('creators')],support:[byId('support')]};
if(Object.values(groups).some(items=>items.some(x=>!x)))return;
const footer=main.querySelector('.footer'),views={};
for(const [key] of routes){const pane=document.createElement('div');pane.className='portal-view';pane.dataset.view=key;pane.tabIndex=-1;pane.hidden=true;main.insertBefore(pane,footer);groups[key].forEach(el=>pane.appendChild(el));views[key]=pane}
nav.innerHTML=routes.map(([key,url,label])=>'<a href="'+url+'" data-route="'+key+'">'+icon(key)+label+'</a>').join('');
const legacy={home:'home',projects:'projects',downloads:'downloads',dev:'dev',location:'dev',creators:'creators',support:'support',showcase:'home'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null;
function resolve(){const hash=location.hash.slice(1);if(Object.hasOwn(legacy,hash))return {key:legacy[hash],anchor:hash==='location'?'location':null};const path=location.pathname.length>1&&location.pathname.endsWith('/')?location.pathname.slice(0,-1):location.pathname;return {key:routes.find(r=>r[1]===path)?.[0]||'home',anchor:null}}
function show(key,anchor,focus){if(!Object.hasOwn(views,key))key='home';const changed=active!==key;
for(const [id,pane] of Object.entries(views)){pane.hidden=id!==key;pane.classList.remove('is-entering')}
active=key;const pane=views[key];if(changed&&!reduced.matches){void pane.offsetWidth;pane.classList.add('is-entering')}
nav.querySelectorAll('[data-route]').forEach(a=>{const selected=a.dataset.route===key;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
document.title=key==='home'?'YuuZ — Project Archive':(routes.find(r=>r[0]===key)[2]+' — YuuZ');
if(focus&&changed)pane.focus({preventScroll:true});
if(anchor)requestAnimationFrame(()=>byId(anchor)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth'}));else if(changed)window.scrollTo({top:0,behavior:'instant'});
}
function fromURL(focus){const route=resolve();show(route.key,route.anchor,focus)}
function go(key,anchor){const url=routes.find(r=>r[0]===key)?.[1];if(!url)return;const target=url+(anchor?'#'+anchor:'');if(location.pathname+location.hash!==target)history.pushState({key},'',target);show(key,anchor,true)}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;const raw=a.getAttribute('href')||'';const hash=raw.startsWith('#')?raw.slice(1):'';const key=a.dataset.route||(Object.hasOwn(legacy,hash)?legacy[hash]:null)||routes.find(r=>r[1]===raw)?.[0];if(!key)return;e.preventDefault();go(key,hash==='location'?'location':null)});
window.addEventListener('popstate',()=>fromURL(true));window.addEventListener('hashchange',()=>fromURL(false));fromURL(false);
const intro=document.querySelector('.intro');
if(intro){let seen=false;try{seen=sessionStorage.getItem('yuuz-crimson-intro')==='1';sessionStorage.setItem('yuuz-crimson-intro','1')}catch{}
if(!seen&&!reduced.matches){const word='YUUZ.',alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';const b=intro.querySelector('b');b.innerHTML=[...word].map(c=>'<span>'+c+'</span>').join('');intro.querySelector('small').textContent='PROJECT ARCHIVE / INITIALIZING';const progress=document.createElement('div');progress.className='intro-progress';intro.firstElementChild.append(progress);intro.classList.add('portal-intro');
const letters=[...b.children],start=performance.now();let last=0;
function animate(now){const t=Math.min(1,(now-start)/1350);if(now-last>55||t===1){last=now;letters.forEach((span,i)=>{const settle=Math.min(1,Math.max(0,(t-i*.065)/.62));const remain=1-settle;span.textContent=settle>=1?word[i]:alphabet[Math.floor(Math.random()*alphabet.length)];span.style.setProperty('--dx',(Math.sin(now*.024+i*4)*30*remain)+'px');span.style.setProperty('--dy',(Math.cos(now*.019+i*3)*32*remain)+'px');span.style.setProperty('--rot',(Math.sin(now*.018+i)*22*remain)+'deg');span.style.setProperty('--op',String(.55+.45*settle))})}
if(t<1)requestAnimationFrame(animate);else{intro.querySelector('small').textContent='PROJECT ARCHIVE / READY';intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),400)}}requestAnimationFrame(animate);
}else intro.remove()}
})();