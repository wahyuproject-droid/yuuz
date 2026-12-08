import * as T from './vendor/three-r160.module.min.js';
export function startDelivery(stage,{onFinish}) {
 let renderer,frame=0,disposed=false;const owned=new Set();
 const scene=new T.Scene();scene.background=new T.Color(0x111111);scene.fog=new T.Fog(0x111111,9,20);
 const camera=new T.PerspectiveCamera(38,1,.1,45);
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),part=(t,a,b)=>clamp((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p,smooth=p=>p*p*(3-2*p),ease=p=>1-Math.pow(1-p,3);
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const rand=(n)=>((Math.sin(n*127.1+78.233)*43758.5453)%1+1)%1;
 function mat(color,rough=.65,metal=0,extra={}){const m=new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,...extra});owned.add(m);return m}
 function mesh(geo,material,parent=scene,x=0,y=0,z=0){owned.add(geo);const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
 const group=(parent=scene,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g};
 function ball(parent,material,x,y,z,sx,sy,sz){const m=mesh(new T.SphereGeometry(1,24,16),material,parent,x,y,z);m.scale.set(sx,sy,sz);return m}
 function block(parent,material,x,y,z,w,h,d){return mesh(new T.BoxGeometry(w,h,d),material,parent,x,y,z)}
 function limb(parent,material,r1,r2){const m=mesh(new T.CylinderGeometry(r1,r2,1,16,1),material,parent);return m}
 function connect(m,a,b){const d=b.clone().sub(a);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.y=Math.max(.001,d.length());m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
 function canvasTex(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;owned.add(t);return t}
 try{
 renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 renderer.domElement.className='yuuz-cinema-canvas';stage.append(renderer.domElement);
 const hemi=new T.HemisphereLight(0xe4e4e4,0x585858,1.55);scene.add(hemi);
 const key=new T.SpotLight(0xe5e5e5,84,22,.60,.64,1.6);key.position.set(-3.5,6.5,5.5);key.target.position.set(0,.8,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0003;key.shadow.normalBias=.025;scene.add(key,key.target);
 const rim=new T.DirectionalLight(0xb7b7b7,2.3);rim.position.set(4,4,-5);scene.add(rim);
 const fill=new T.DirectionalLight(0xcccccc,.65);fill.position.set(0,1,5);scene.add(fill);
 const flash=new T.PointLight(0xdcdcdc,0,8,2);flash.position.set(0,1.1,0);scene.add(flash);
 const floor=mesh(new T.PlaneGeometry(200,200),mat(0x212121,.92));floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 const poolTex=canvasTex(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(202,202,202,.18)');g.addColorStop(.5,'rgba(202,202,202,.045)');g.addColorStop(1,'rgba(202,202,202,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
 const poolMat=new T.MeshBasicMaterial({map:poolTex,transparent:true,depthWrite:false});owned.add(poolMat);
 const pool=mesh(new T.PlaneGeometry(9,9),poolMat,scene,0,.009,0);pool.rotation.x=-Math.PI/2;pool.castShadow=false;
 // Articulated, shaded delivery character. Arm and leg segments follow joints rather than rotate as a single sticker.
 const cloth=mat(0x2e2e2e,.9),clothLight=mat(0x484848,.88),clothDark=mat(0x1b1b1b,.94),pants=mat(0x252525,.87),skin=mat(0x8a8a8a,.78),skinDark=mat(0x626262,.8),shoe=mat(0x1a1a1a,.6),sole=mat(0x6c6c6c,.9),hair=mat(0x181818,.88),white=mat(0xe9e9e9,.5),dark=mat(0x171717,.5);
 const courier=group();const upper=group(courier,0,1.12,0);
 ball(upper,cloth,0,.42,0,.35,.46,.23);ball(upper,clothDark,0,.05,0,.29,.13,.20);
 const jacket=ball(upper,clothLight,0,.41,.12,.26,.40,.13);
 block(upper,clothDark,0,.38,.241,.026,.64,.016);
 for(const side of [-1,1]){block(upper,clothDark,side*.17,.21,.19,.17,.14,.025);block(upper,clothLight,side*.17,.29,.21,.17,.025,.023)}
 const badgeTex=canvasTex(256,96,(c,w,h)=>{c.fillStyle='#171717';c.fillRect(0,0,w,h);c.strokeStyle='#a9a9a9';c.lineWidth=5;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#f7f7f7';c.font='900 50px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('YUUZ',w/2,h/2)});
 const badge=mesh(new T.PlaneGeometry(.16,.06),mat(0xffffff,.9,0,{map:badgeTex}),upper,.17,.56,.227);badge.rotation.y=.15;
 const neck=mesh(new T.CylinderGeometry(.095,.12,.15,18),skin,upper,0,.84,0);
 const head=group(upper,0,1.04,0);
 ball(head,skin,0,.035,.015,.185,.238,.18);
 ball(head,skin,0,-.105,.047,.146,.12,.14);
 for(const s of [-1,1]){ball(head,skinDark,s*.177,.025,0,.040,.067,.045);ball(head,white,s*.071,.064,.16,.036,.022,.017);ball(head,dark,s*.071,.064,.174,.017,.016,.009);const brow=ball(head,hair,s*.071,.104,.154,.047,.010,.012);brow.rotation.z=s*.08}
 ball(head,skin,0,.016,.195,.038,.064,.05);
 ball(head,skinDark,0,-.08,.165,.047,.008,.016);
 ball(head,hair,0,.142,-.018,.185,.15,.169);
 const cap=ball(head,clothDark,0,.166,.01,.205,.13,.185);
 const brim=ball(head,cloth,0,.127,.153,.21,.022,.15);brim.rotation.x=-.12;
 const capLogo=mesh(new T.PlaneGeometry(.14,.048),mat(0xffffff,.85,0,{map:badgeTex}),head,0,.175,.18);
 const legs=[],arms=[];
 for(const s of [-1,1]){
  const thigh=limb(courier,pants,.129,.12),shin=limb(courier,pants,.113,.088);
  const knee=ball(courier,pants,0,0,0,.119,.12,.119);
  const boot=group(courier);ball(boot,shoe,0,.07,.055,.122,.088,.19);ball(boot,sole,0,.02,.055,.132,.033,.198);legs.push({s,thigh,shin,knee,boot});
  const shoulder=ball(upper,cloth,0,0,0,.143,.143,.143);
  const arm=limb(upper,cloth,.135,.105),fore=limb(upper,clothLight,.104,.08),elbow=ball(upper,cloth,0,0,0,.106,.106,.106),hand=ball(upper,skin,0,0,0,.083,.075,.107);arms.push({s,shoulder,arm,fore,elbow,hand})
 }
 // Corrugated cardboard, individually hinged flaps and printed label.
 function paper(front=false){return canvasTex(512,512,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#afafaf');grad.addColorStop(.55,'#909090');grad.addColorStop(1,'#767676');c.fillStyle=grad;c.fillRect(0,0,w,h);
  for(let i=0;i<4700;i++){let x=rand(i*3+1)*w,y=rand(i*3+2)*h; c.fillStyle=i%2?'rgba(48,48,48,.055)':'rgba(236,236,236,.08)';c.fillRect(x,y,1+rand(i*3+3)*5,.6+rand(i+19)*1.4)}
  c.strokeStyle='rgba(45,45,45,.25)';c.lineWidth=3;c.strokeRect(7,7,w-14,h-14);
  if(front){c.fillStyle='#222222';c.textAlign='center';c.font='900 113px Arial';c.fillText('YUUZ',w/2,265);c.font='700 22px Arial';c.fillText('SPECIAL DELIVERY',w/2,303);c.fillStyle='#dbdbdb';c.fillRect(30,389,113,74);c.fillStyle='#3c3c3c';for(let i=0;i<24;i++){const x=38+i*4;c.fillRect(x,401,i%3===0?3:1,36)}c.font='bold 13px monospace';c.fillText('YZ-001',86,453);c.strokeStyle='#393939';c.lineWidth=6;c.beginPath();c.moveTo(440,451);c.lineTo(440,396);c.lineTo(428,409);c.moveTo(440,396);c.lineTo(452,409);c.stroke()}
 })}
 const paperPlain=paper(),paperFront=paper(true),paperMat=mat(0xffffff,.98,0,{map:paperPlain}),frontMat=mat(0xffffff,.96,0,{map:paperFront}),inside=mat(0x696969,1),edge=mat(0x555555,1),tapeMat=mat(0xc7c7c7,.73);
 const box=group();const bw=1.12,bh=.76,bd=.83,th=.025;
 block(box,inside,0,th/2,0,bw,th,bd);
 block(box,frontMat,0,bh/2,bd/2,bw,bh,th);
 block(box,paperMat,0,bh/2,-bd/2,bw,bh,th);
 for(const s of [-1,1]){block(box,paperMat,s*bw/2,bh/2,0,th,bh,bd);block(box,edge,s*bw/2,bh+.006,0,.018,.018,bd)}
 const flaps=[];
 for(const s of [-1,1]){
 const g=group(box,0,bh,s*bd/2);block(g,paperMat,0,0,-s*bd/4,bw,.024,bd/2);block(g,edge,0,0,-s*bd/2,bw,.027,.011);flaps.push({g,s,axis:'x'});
 const h=group(box,s*bw/2,bh-.013,0);block(h,paperMat,-s*bw*.235,0,0,bw*.47,.024,bd);flaps.push({g:h,s,axis:'z'});
 }
 const tape=block(box,tapeMat,0,bh+.018,0,.115,.012,bd+.015);block(box,tapeMat,0,bh-.07,bd/2+.015,.115,.14,.006);
 // Solid beveled letters, not text sprites.
 function letterShape(ch){const s=new T.Shape();if(ch==='Y'){s.moveTo(-.36,.55);s.lineTo(-.15,.55);s.lineTo(0,.20);s.lineTo(.15,.55);s.lineTo(.36,.55);s.lineTo(.105,-.01);s.lineTo(.105,-.55);s.lineTo(-.105,-.55);s.lineTo(-.105,-.01)}else if(ch==='U'){s.moveTo(-.35,.55);s.lineTo(-.145,.55);s.lineTo(-.145,-.19);s.quadraticCurveTo(-.145,-.37,0,-.37);s.quadraticCurveTo(.145,-.37,.145,-.19);s.lineTo(.145,.55);s.lineTo(.35,.55);s.lineTo(.35,-.2);s.quadraticCurveTo(.35,-.57,0,-.57);s.quadraticCurveTo(-.35,-.57,-.35,-.2)}else{s.moveTo(-.34,.55);s.lineTo(.34,.55);s.lineTo(.34,.37);s.lineTo(-.07,-.36);s.lineTo(.34,-.36);s.lineTo(.34,-.55);s.lineTo(-.34,-.55);s.lineTo(-.34,-.37);s.lineTo(.07,.36);s.lineTo(-.34,.36)}s.closePath();return s}
 const letterMat=mat(0xe6e6e6,.22,.42),letterEdge=mat(0x888888,.34,.5);
 const letters=['Y','U','U','Z'].map((ch,i)=>{const geo=new T.ExtrudeGeometry(letterShape(ch),{depth:.15,bevelEnabled:true,bevelThickness:.028,bevelSize:.023,bevelSegments:3,curveSegments:12,steps:1});geo.translate(0,0,-.075);const m=mesh(geo,[letterMat,letterEdge]);m.visible=false;return {m,i}});
 const dustCount=112,positions=new Float32Array(dustCount*3),alphas=new Float32Array(dustCount),sizes=new Float32Array(dustCount);
 const pgeo=new T.BufferGeometry();pgeo.setAttribute('position',new T.BufferAttribute(positions,3));pgeo.setAttribute('aAlpha',new T.BufferAttribute(alphas,1));pgeo.setAttribute('aSize',new T.BufferAttribute(sizes,1));owned.add(pgeo);
 const pm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{},vertexShader:'attribute float aAlpha;attribute float aSize;varying float vAlpha;void main(){vAlpha=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*48.0/-mv.z,1.0,13.0);}',fragmentShader:'varying float vAlpha;void main(){float r=length(gl_PointCoord-0.5);float a=pow(max(0.0,1.0-r*2.0),1.8)*vAlpha;gl_FragColor=vec4(0.92,0.92,0.92,a);}'});owned.add(pm);
 const points=new T.Points(pgeo,pm);points.frustumCulled=false;scene.add(points);
 const scraps=Array.from({length:22},(_,i)=>{const m=block(scene,i%3===0?tapeMat:paperMat,0,0,0,.026+rand(i)*.08,.009,.035+rand(i+43)*.07);m.visible=false;return m});
 const rings=[];for(let i=0;i<2;i++){const m=new T.MeshBasicMaterial({color:0xb2b2b2,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});owned.add(m);const r=mesh(new T.RingGeometry(.98,1,96),m,scene,.34,.016+i*.004,0);r.rotation.x=-Math.PI/2;r.castShadow=false;rings.push(r)}
 const caption=document.createElement('div');caption.className='yuuz-cinema-caption';caption.textContent='PROJECT ARCHIVE';stage.append(caption);
 let aspect=1,started=performance.now();
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;aspect=w/h;renderer.setSize(w,h,false);camera.aspect=aspect;camera.updateProjectionMatrix()}
 resize();window.addEventListener('resize',resize);
 function update(t){
 const arrive=smooth(part(t,0,1.24)),exit=smooth(part(t,1.83,2.65));const cx=mix(-4.9,-1.52,arrive)-3.7*exit;
 const stepFactor=t<1.24?Math.min(1,Math.max(0,(1.24-t)*5)):t>1.83?Math.min(1,(t-1.83)*5):0;
 const stride=(3.38*arrive+3.7*exit)*Math.PI/.51, bob=Math.abs(Math.sin(stride))*.036*stepFactor;
 courier.position.set(cx,0,0);courier.rotation.y=mix(.91,-1.16,smooth(part(t,1.76,2.05)));courier.visible=exit<.99;
 const throwP=part(t,1.24,1.82),load=Math.sin(throwP*Math.PI),release=ease(throwP);
 upper.position.y=1.12+bob-.08*load;upper.rotation.z=-.11*load;upper.rotation.x=.12*load;head.rotation.y=.16+.28*load;head.rotation.x=.03+.13*load;
 for(const o of legs){const phase=stride+(o.s===1?0:Math.PI),sw=Math.sin(phase)*stepFactor,heel=Math.max(0,Math.cos(phase))*.17*stepFactor;const hip=V(o.s*.15,1.15+bob,0),foot=V(o.s*.16,.11+heel,sw*.26),knee=V(o.s*.15,.62+heel*.48,sw*.15+.08);connect(o.thigh,hip,knee);connect(o.shin,knee,foot);o.knee.position.copy(knee);o.boot.position.set(foot.x,heel,foot.z);o.boot.rotation.x=-sw*.18}
 for(const o of arms){const shoulder=V(o.s*.32,.68,0),elbow=V(o.s*.46,.35,.23+.24*load),hand=V(o.s*.42,.21+.32*load,.72+.35*load);if(t>=1.82){const p=smooth(part(t,1.82,2.14));elbow.lerp(V(o.s*.36,.36,0),p);hand.lerp(V(o.s*.37,.02,Math.sin(stride+(o.s===1?0:Math.PI))*.16),p)}o.shoulder.position.copy(shoulder);o.elbow.position.copy(elbow);o.hand.position.copy(hand);connect(o.arm,shoulder,elbow);connect(o.fore,elbow,hand)}
 // Keep the carton attached to the actual hands until release.
 courier.updateMatrixWorld(true);
 const held=courier.localToWorld(V(0,1.30+bob-.03*load,.73+.28*load));
 if(t<1.55){box.position.copy(held);box.rotation.set(.03*load,courier.rotation.y,-.07*load)}
 else if(t<2.18){const p=part(t,1.55,2.18),l=Math.sin(part(1.55,1.24,1.82)*Math.PI),z0=.73+.28*l,x0=-1.52+Math.sin(.91)*z0,y0=1.30-.03*l;box.position.set(mix(x0,.34,p),mix(y0,.045,p)+3.4*p*(1-p),mix(Math.cos(.91)*z0,.02,p));box.rotation.set(.03*l*(1-p)+Math.sin(p*Math.PI)*.36,mix(.91,.05,p)+Math.sin(p*Math.PI)*.60,-.07*l*(1-p)+Math.sin(p*Math.PI)*.48)}
 else{const p=part(t,2.18,2.47),bounce= p<.68?Math.sin(p/.68*Math.PI)*.125:Math.sin((p-.68)/.32*Math.PI)*.035;box.position.set(.34,.045+bounce,.02);box.rotation.set(Math.sin(p*Math.PI*2)*.08*(1-p),.05,Math.sin(p*Math.PI*2)*.10*(1-p))}
 let opening=ease(part(t,2.47,2.91));opening+=Math.sin(part(t,2.70,3.15)*Math.PI*3)*.065*(1-part(t,2.70,3.15));for(const {g,s,axis} of flaps)g.rotation[axis]=(axis==='x'?s:-s)*opening*2.55;
 tape.visible=t<2.51;box.scale.setScalar(1-.34*smooth(part(t,3.87,4.46)));box.visible=t<4.46;
 const impact=part(t,2.18,2.86);rings.forEach((r,i)=>{r.scale.setScalar(.36+impact*(1.6+i*.45));r.material.opacity=t<2.18?0:(1-impact)*(.4-i*.12)});
 const burst=part(t,2.65,3.32);flash.intensity=t<2.65?0:Math.sin(burst*Math.PI)*12;
 for(let i=0;i<dustCount;i++){const p=part(t,2.66+(i%9)*.012,3.65+(i%7)*.1),a=i*2.399963,speed=.7+rand(i+7)*2.4;positions[i*3]=.34+Math.cos(a)*speed*p;positions[i*3+1]=.87+(1.6+rand(i+13)*2.7)*p-2.1*p*p;positions[i*3+2]=.05+Math.sin(a)*speed*p;alphas[i]=t<2.66+(i%9)*.012?0:Math.sin(p*Math.PI)*(.5+rand(i+67)*.5);sizes[i]=1+rand(i+5)*1.9}
 for(const a of ['position','aAlpha','aSize'])pgeo.attributes[a].needsUpdate=true;
 scraps.forEach((m,i)=>{const p=part(t,2.63+i%5*.021,3.65+i%4*.15),a=i*2.39; m.visible=p>0&&p<1;m.position.set(.34+Math.cos(a)*(1+rand(i+9))*p,.85+2.9*p-3.3*p*p,.02+Math.sin(a)*1.5*p);m.rotation.set(p*6+i,p*4,i+p*8);m.scale.setScalar(1-p*.35)});
 const targets=[-1.27,-.43,.43,1.27],scatter=[[-1.95,2.7,.6],[-.79,3.1,-.35],[1.23,2.84,.65],[2.15,2.38,-.25]];
 letters.forEach(({m,i})=>{const start=2.70+i*.045,p=part(t,start,4.28+i*.035);m.visible=t>=start;let x,y,z,rx,ry,rz,k;
 if(p<.44){const a=p/.44,e=ease(a),q=scatter[i];x=mix(.34,q[0],e);y=mix(.86,q[1],e)+Math.sin(a*Math.PI)*.28;z=mix(.02,q[2],e);rx=(i%2?1:-1)*e*1.1;ry=(i%2?-1:1)*e*2.1;rz=(i%2?-1:1)*e*1.9;k=mix(.10,.84,e)}
 else{const a=(p-.44)/.56,e=ease(a),q=scatter[i],spring=Math.sin(a*Math.PI*3)*(1-a)*.09;x=mix(q[0],targets[i],e)+spring;y=mix(q[1],1.60,e)+spring;z=mix(q[2],.48,e);rx=(i%2?1:-1)*1.1*(1-e);ry=(i%2?-1:1)*2.1*(1-e);rz=(i%2?-1:1)*1.9*(1-e);k=mix(.84,1,e)+Math.sin(a*Math.PI)*.065}
 m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.setScalar(k)});
 const final=smooth(part(t,3.45,4.65)),follow=mix(-1.1,-.03,smooth(part(t,1.1,2.5))),wide=Math.max(1,1.15/Math.max(.6,aspect));const dist=mix(7.65*wide,5.8*wide,final);
 const shake=t>=2.18?Math.sin((t-2.18)*49)*Math.exp(-(t-2.18)*10)*.045:0;camera.position.set(mix(2.35,0,final)+shake,mix(2.95,1.75,final)+shake*.5,dist);camera.lookAt(follow,mix(1.32,1.55,final),0);
 caption.style.opacity=String(smooth(part(t,4.30,4.75)));caption.style.transform='translateY('+((1-smooth(part(t,4.30,4.75)))*8)+'px)';
 renderer.render(scene,camera);
 }
 function clean(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);window.removeEventListener('resize',resize);for(const obj of owned)obj.dispose?.();renderer.dispose();renderer.forceContextLoss?.();renderer.domElement.remove();caption.remove()}
 function loop(now){if(disposed)return;try{const t=Math.min((now-started)/1000,5.15);update(t);if(t>=5.15){onFinish();return}frame=requestAnimationFrame(loop)}catch(err){console.warn('YUUZ cinema frame:',err);onFinish()}}
 update(0);frame=requestAnimationFrame(loop);return clean;
 }catch(err){cancelAnimationFrame(frame);for(const obj of owned)obj.dispose?.();renderer?.dispose();renderer?.domElement?.remove();throw err}
}
