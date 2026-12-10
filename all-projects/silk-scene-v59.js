(function(){
'use strict';
function cpu(hero,canvas,reduce){
 const replacement=document.createElement('canvas');replacement.className=canvas.className;canvas.replaceWith(replacement);canvas=replacement;
 const ctx=canvas.getContext('2d');if(!ctx)return;let w=0,h=0,t=1.6,px=0,py=-.4,force=0,tx=0,ty=-.4,target=0,frame=0,last=0,visible=true;
 const R=innerWidth<650?72:112,S=innerWidth<650?44:64;
 function shape(u,v){let x=u*2-1,y=v*2-1,X=x*5.4+y*.7+Math.sin(y*2.5+x*2+t*.25)*.48,Y=-1.48+y*1.5+Math.sin(2.1*x+1.8*y+t*.47)*.66+Math.sin(x*3.8-y*1.4-t*.31)*.31+x*.43,Z=1.12*Math.sin(y*2.5+x*1.55+t*.35)+Math.sin(x*2.5-y*2.1+t*.29)*.52,dX=X/5.4-px,dY=Y/3-py,f=Math.exp(-(dX*dX+dY*dY)*3.2)*force;return [X+f*dX*.5,Y+f*.64,Z+f*.84]}
 function proj(p){const z=6.8-p[2],s=h*1.24/z;return [w*.5+p[0]*s*Math.min(1,w/h/.85),h*.5-p[1]*s]}
 function draw(){if(!w||!h)return;ctx.clearRect(0,0,w,h);const quads=[];for(let row=0;row<R;row++){const a=row/R,b=(row+.76)/R;let p=shape(0,a),q=shape(0,b);for(let i=1;i<=S;i++){const u=i/S,r=shape(u,a),s=shape(u,b),d=r.map((v,k)=>v-p[k]),e=q.map((v,k)=>v-p[k]);let nx=d[1]*e[2]-d[2]*e[1],ny=d[2]*e[0]-d[0]*e[2],nz=d[0]*e[1]-d[1]*e[0],l=Math.hypot(nx,ny,nz)||1;if(nz<0)l=-l;nx/=l;ny/=l;nz/=l;const diffuse=Math.max(0,-.30*nx+.58*ny+.76*nz),spec=Math.pow(Math.max(0,-.16*nx+.38*ny+.91*nz),25),spec2=Math.pow(Math.max(0,.48*nx-.18*ny+.86*nz),14),z=(p[2]+q[2]+r[2]+s[2])/4,edge=Math.min(1,u*15,(1-u)*15,a*20,(1-a)*20),tone=Math.round(Math.min(1,(.035+diffuse*.23+spec*.63+spec2*.18+Math.pow(1-Math.abs(nz),2)*.19)*(.81+.19*Math.sin(z*8+p[0]*1.8)))*255*edge);quads.push([z,tone,proj(p),proj(r),proj(s),proj(q)]);p=r;q=s;}}
 quads.sort((a,b)=>a[0]-b[0]);for(const [,v,a,b,c,d] of quads){if(v<5)continue;ctx.fillStyle='rgb('+v+','+v+','+Math.min(255,v+3)+')';ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.lineTo(...d);ctx.closePath();ctx.fill();}canvas.classList.add('silk-ready59')}
 function resize(){let r=canvas.getBoundingClientRect();if(r.width<2||r.height<2)return;w=canvas.width=Math.round(r.width);h=canvas.height=Math.round(r.height);draw()}
 function run(){return visible&&!document.hidden&&!reduce.matches&&hero.getClientRects().length>0}
 function tick(now){frame=0;if(!run())return;if(!last||now-last>45){const dt=last?Math.min(.05,(now-last)/1000):.04;last=now;t+=dt;const e=1-Math.exp(-dt*5);px+=(tx-px)*e;py+=(ty-py)*e;force+=(target-force)*e;draw()}frame=requestAnimationFrame(tick)}
 function sync(){if(run()&&!frame){last=0;frame=requestAnimationFrame(tick)}else if(!run()&&frame){cancelAnimationFrame(frame);frame=0}}
 function point(e){const r=canvas.getBoundingClientRect();if(r.width&&r.height){tx=(e.clientX-r.left)/r.width*2-1;ty=1-(e.clientY-r.top)/r.height*2;target=1}}
 hero.addEventListener('pointermove',point,{passive:true});hero.addEventListener('pointerdown',point,{passive:true});for(const ev of ['pointerleave','pointerup','pointercancel'])hero.addEventListener(ev,()=>target=0,{passive:true});if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize,{passive:true});if(typeof IntersectionObserver==='function')new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)resize();sync()},{threshold:.01}).observe(hero);document.addEventListener('visibilitychange',sync);reduce.addEventListener?.('change',sync);resize();sync();
}
window.createSilk59=function(hero){
 if(!hero||hero.dataset.silkInit)return;hero.dataset.silkInit='1';const canvas=hero.querySelector('canvas');if(!canvas)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let gl;try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:false,powerPreference:'low-power'})}catch{}
 if(!gl){cpu(hero,canvas,reduced);return}
 const vs=`attribute vec2 aUV;
 uniform float uTime,uAspect;uniform vec3 uTouch;
 varying vec3 vP,vN;varying vec2 vUV;
 vec3 shape(vec2 uv){
 float x=uv.x*2.-1.,v=uv.y*2.-1.;float t=uTime;
 float wave=sin(2.1*x+1.8*v+t*.47);
 float curl=sin(v*2.5+x*1.55+t*.35);
 float X=x*5.4+v*.7+sin(v*2.5+x*2.+t*.25)*.48;
 float Y=-1.48+v*1.5+wave*.66+sin(x*3.8-v*1.4-t*.31)*.31+x*.43;
 float Z=1.12*curl+sin(x*2.5-v*2.1+t*.29)*.52;
 vec2 d=vec2(X/5.4,Y/3.)-uTouch.xy;float f=exp(-dot(d,d)*3.2)*uTouch.z;
 Y+=f*.64;Z+=f*.84;X+=f*d.x*.5;return vec3(X,Y,Z);}
 void main(){vec3 p=shape(aUV);vec3 dx=shape(aUV+vec2(.002,0.))-p;vec3 dy=shape(aUV+vec2(0.,.002))-p;vN=normalize(cross(dx,dy));vP=p;vUV=aUV;
 float w=6.8-p.z;float scale=2.48;gl_Position=vec4(p.x*scale/uAspect*min(1.,uAspect/.85),p.y*scale,((w-1.)/15.)*w,w);}`;
 const fs=`precision mediump float;
 varying vec3 vP,vN;varying vec2 vUV;
 void main(){vec3 n=normalize(vN);if(n.z<0.)n=-n;
 vec3 V=normalize(vec3(0.,0.,6.8)-vP),L=normalize(vec3(-.4,.8,1.)),L2=normalize(vec3(.85,-.3,.65));
 float diffuse=max(dot(n,L),0.);float spec=pow(max(dot(n,normalize(L+V)),0.),32.);float spec2=pow(max(dot(n,normalize(L2+V)),0.),14.);
 float stripe=.5+.5*sin(vP.z*8.+vP.x*1.8);float reflectance=pow(max(0.,1.-abs(dot(n,V))),2.);
 float thread=.80+.20*sin(vUV.y*722.);float tone=(.035+diffuse*.23+spec*.63+spec2*.18+reflectance*.19)*thread;
 tone*=.62+.38*stripe;float fade=smoothstep(0.,.065,vUV.x)*(1.-smoothstep(.935,1.,vUV.x));fade*=smoothstep(0.,.045,vUV.y)*(1.-smoothstep(.96,1.,vUV.y));
 gl_FragColor=vec4(vec3(tone*.97,tone,tone*1.035),fade);}`;
 function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn('Silk shader:',gl.getShaderInfoLog(s));gl.deleteShader(s);return null}return s}
 const vert=shader(gl.VERTEX_SHADER,vs),frag=shader(gl.FRAGMENT_SHADER,fs);if(!vert||!frag){cpu(hero,canvas,reduced);return}
 const p=gl.createProgram();gl.attachShader(p,vert);gl.attachShader(p,frag);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(p));cpu(hero,canvas,reduced);return}
 gl.useProgram(p);const uv=gl.getAttribLocation(p,'aUV'),time=gl.getUniformLocation(p,'uTime'),aspect=gl.getUniformLocation(p,'uAspect'),touch=gl.getUniformLocation(p,'uTouch');
 const mobile=matchMedia('(max-width:650px)').matches,rows=mobile?96:156,segments=mobile?66:96,data=[];
 for(let row=0;row<rows;row++){const a=row/rows,b=(row+.77)/rows;for(let i=0;i<segments;i++){const x=i/segments,y=(i+1)/segments;data.push(x,a,y,a,x,b,x,b,y,a,y,b)}}
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
 let visible=false,started=false,frame=0,last=0,t=1.6,w=0,h=0,tx=0,ty=-.4,tforce=0,x=0,y=-.4,force=0,lost=false;
 function resize(){if(lost)return;const r=canvas.getBoundingClientRect();if(r.width<2||r.height<2)return;let d=Math.min(devicePixelRatio||1,mobile?1.25:1.6);w=Math.round(r.width*d);h=Math.round(r.height*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);draw()}
 function draw(){if(lost||!w||!h)return;gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(time,t);gl.uniform1f(aspect,w/h);gl.uniform3f(touch,x,y,force);gl.drawArrays(gl.TRIANGLES,0,data.length/2);canvas.classList.add('silk-ready59')}
 function tick(now){frame=0;if(!shouldRun())return;let dt=last?Math.min(.04,(now-last)/1000):1/60;last=now;t+=dt;const ease=1-Math.exp(-dt*5);x+=(tx-x)*ease;y+=(ty-y)*ease;force+=(tforce-force)*ease;draw();frame=requestAnimationFrame(tick)}
 function shouldRun(){return started&&visible&&!document.hidden&&!reduced.matches&&!lost&&hero.getClientRects().length>0}
 function sync(){if(shouldRun()&&!frame){last=0;frame=requestAnimationFrame(tick)}else if(!shouldRun()&&frame){cancelAnimationFrame(frame);frame=0}}
 function point(e){const r=canvas.getBoundingClientRect();if(r.width&&r.height){tx=(e.clientX-r.left)/r.width*2-1;ty=1-(e.clientY-r.top)/r.height*2;tforce=1}}
 hero.addEventListener('pointermove',point,{passive:true});hero.addEventListener('pointerdown',point,{passive:true});for(const type of ['pointerup','pointerleave','pointercancel'])hero.addEventListener(type,()=>{tforce=0},{passive:true});
 if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(canvas);else window.addEventListener('resize',resize,{passive:true});
 if(typeof IntersectionObserver==='function')new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resize();sync()},{threshold:.01}).observe(hero);else visible=true;
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(lost)return;lost=true;sync();cpu(hero,canvas,reduced)});
 document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',()=>{if(reduced.matches){tforce=force=0;draw()}sync()});
 started=true;resize();sync();
};
})();