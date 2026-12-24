window.addEventListener('DOMContentLoaded',()=>{
 const $=s=>document.querySelector(s),root=$('#developer-profile'),hero=$('.dev-card'),art=$('.dev-banner'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!root||!hero)return;
 const themes=['Noir','Frost','Ruby'];
 const bar=document.createElement('div');bar.className='lookbar';
 bar.innerHTML='<span>Gaya profil</span><div role="group" aria-label="Gaya profil">'+themes.map((x,i)=>'<button type="button" data-id="'+i+'"><i></i>'+x+'</button>').join('')+'</div>';
 root.prepend(bar);
 const controls=[...bar.querySelectorAll('button')];
 const names=['.avatar-decor','.dev-identity-text','.profile-links','.dev-banner'];
 hero.insertAdjacentHTML('afterbegin','<div class="drift67" aria-hidden="true"></div><div class="spark67" aria-hidden="true"></div>');
 const spark=$('.spark67');
 for(let i=0;i<25;i++){
  let a=document.createElement('i');a.style.cssText='left:'+(i*73%99)+'%;top:'+(i*31%99)+'%;animation-delay:-'+i*.48+'s;animation-duration:'+(4+i%4)+'s;scale:'+(i%5===0?1:.45);spark.append(a)
 }
 const query=new URLSearchParams(location.search).get('look');
 let saved;
 try{saved=localStorage.getItem('yuuz-style')}catch{}
 let selected=-1;
 function change(id,manual=false){
  if(selected===id)return;
  selected=id;
  const set=()=>{
   root.dataset.look=themes[id].toLowerCase();
   controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===id)));
   if(manual){
    try{localStorage.setItem('yuuz-style',root.dataset.look)}catch{}
    if(location.pathname==='/dev'){const url=new URL(location.href);url.searchParams.set('look',root.dataset.look);history.replaceState(history.state,'',url)}
   }
  };
  if(!manual||reduce.matches){set();return}
  const nodes=names.slice(0,3).map($);
  const old=nodes.map(el=>el.getBoundingClientRect());
  set();
  const now=nodes.map(el=>el.getBoundingClientRect());
  nodes.forEach((el,i)=>{
   const next=now[i],prev=old[i];
   const dx=prev.left+prev.width/2-next.left-next.width/2;
   const dy=prev.top+prev.height/2-next.top-next.height/2;
   const scale=next.width?Math.min(1.5,prev.width/next.width):1;
   el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'none'}],
     {duration:580+i*48,easing:i?'cubic-bezier(.17,.91,.26,1)':'cubic-bezier(.22,.96,.34,1.13)'})
  });
  art.animate([{opacity:0},{opacity:getComputedStyle(art).opacity}],{duration:480,easing:'ease-out'});

 }
 change(Math.max(0,themes.findIndex(x=>x.toLowerCase()===(query||saved||'frost'))));
 controls.forEach((button,i)=>button.onclick=()=>change(i,true));
 let down=null;
 hero.addEventListener('pointerdown',e=>{if(!e.target.closest('a,button'))down=[e.clientX,e.clientY]});
 hero.addEventListener('pointerup',e=>{
  if(!down)return;
  const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null;
  if(Math.abs(dx)>52&&Math.abs(dx)>1.7*Math.abs(dy))change((selected+(dx<0?1:2))%3,true)
 });
 let x=0,y=0,tx=0,ty=0,frame;
 function spring(){
  x+=(tx-x)*.13;y+=(ty-y)*.13;
  hero.style.setProperty('--dx',x.toFixed(2)+'px');hero.style.setProperty('--dy',y.toFixed(2)+'px');
  frame=Math.abs(tx-x)+Math.abs(ty-y)>.05?requestAnimationFrame(spring):0;
 }
 function move(a,b){tx=a;ty=b;if(!frame)frame=requestAnimationFrame(spring)}
 hero.addEventListener('pointermove',e=>{if(reduce.matches)return;const r=hero.getBoundingClientRect();move(22*((e.clientX-r.left)/r.width-.5),16*((e.clientY-r.top)/r.height-.5))});
 for(const event of ['pointerleave','pointercancel','pointerup'])hero.addEventListener(event,()=>{down=null;move(0,0)});
}, {once:true})
