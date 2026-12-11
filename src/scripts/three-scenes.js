import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {TOOLS} from '../data/site.js';
const TOOLS_IDS=TOOLS.map(t=>t.id);

const isMobile=matchMedia('(max-width: 860px)').matches;
const DPR=Math.min(devicePixelRatio,isMobile?1.25:1.5);
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowEnd=(navigator.hardwareConcurrency||8)<=4;

/* ---------- materials ---------- */
/* materiales compartidos: se crean una sola vez y los reusan todas las piezas */
const once=f=>{let v;return()=>v||(v=f())};
const M={
  chrome:once(()=>new THREE.MeshStandardMaterial({color:0xe6e8eb,metalness:1,roughness:.14})),
  satin:once(()=>new THREE.MeshStandardMaterial({color:0xb9bdc3,metalness:1,roughness:.38})),
  black:once(()=>new THREE.MeshStandardMaterial({color:0x0b0b0c,metalness:.35,roughness:.22})),
  rubber:once(()=>new THREE.MeshStandardMaterial({color:0x111112,metalness:0,roughness:.85})),
};
function labelTex(text,w=512,h=128,size=64){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  x.fillStyle='rgba(0,0,0,0)';x.fillRect(0,0,w,h);x.fillStyle='#7CFF3A';x.font=`${size}px Anton, Impact, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}

/* ---------- models ---------- */
function makeClipper(){
  const g=new THREE.Group();
  const body=new THREE.Mesh(new RoundedBoxGeometry(1.05,2.9,.72,4,.34),M.black());g.add(body);
  // grip insets
  const grip=new THREE.Mesh(new RoundedBoxGeometry(1.08,1.1,.6,4,.25),M.rubber());grip.position.y=-.65;g.add(grip);
  const ribG=new THREE.BoxGeometry(1.1,.035,.62);for(let i=0;i<7;i++){const r=new THREE.Mesh(ribG,M.satin());r.position.y=-1.12+i*.155;g.add(r)}
  // chrome head
  const head=new THREE.Mesh(new RoundedBoxGeometry(1.16,.5,.8,4,.12),M.chrome());head.position.y=1.42;g.add(head);
  const plate=new THREE.Mesh(new THREE.BoxGeometry(1.08,.07,.5),M.chrome());plate.position.set(0,1.72,.06);g.add(plate);
  const blade=new THREE.Mesh(new THREE.BoxGeometry(1.0,.06,.42),M.satin());blade.position.set(0,1.79,.12);g.add(blade);
  const teeth=new THREE.InstancedMesh(new THREE.BoxGeometry(.03,.16,.05),M.chrome(),26);const m4=new THREE.Matrix4();
  for(let i=0;i<26;i++){m4.makeTranslation(-.48+i*.0384,1.88,.3);teeth.setMatrixAt(i,m4)}g.add(teeth);
  // taper lever
  const lever=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.5,16),M.chrome());lever.rotation.z=Math.PI/2.4;lever.position.set(.68,1.0,0);g.add(lever);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(.1,16,10),M.chrome());knob.position.set(.86,1.1,0);g.add(knob);
  // switch
  const sw=new THREE.Mesh(new RoundedBoxGeometry(.28,.5,.12,3,.05),M.chrome());sw.position.set(0,.45,.38);g.add(sw);
  // label
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(.9,.22),new THREE.MeshBasicMaterial({map:labelTex('SHENLI'),transparent:true}));lab.position.set(0,-.05,.365);g.add(lab);
  // bottom cap + cord
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,.2,24),M.chrome());cap.position.y=-1.52;g.add(cap);
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,-1.6,0),new THREE.Vector3(0,-2.2,.1),new THREE.Vector3(.5,-2.8,.4),new THREE.Vector3(1.4,-3.0,.2),new THREE.Vector3(2.4,-3.4,-.4),new THREE.Vector3(3.2,-4.4,-.8)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,48,.06,8),M.rubber()));
  g.userData.vibe=true;return g;
}
function makeRazor(){
  const g=new THREE.Group();
  const hs=new THREE.Shape();hs.moveTo(0,0);hs.quadraticCurveTo(1.4,-.18,2.9,.05);hs.lineTo(2.95,.28);hs.quadraticCurveTo(1.4,.12,0,.34);hs.quadraticCurveTo(-.18,.17,0,0);
  const handle=new THREE.Mesh(new THREE.ExtrudeGeometry(hs,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:16}),M.black());handle.position.z=-.06;g.add(handle);
  const bs=new THREE.Shape();bs.moveTo(0,0);bs.lineTo(.2,-.12);bs.quadraticCurveTo(1.2,-.18,2.3,-.02);bs.quadraticCurveTo(2.5,.2,2.35,.52);bs.quadraticCurveTo(1.2,.5,.2,.32);bs.lineTo(0,.2);
  const bladeG=new THREE.ExtrudeGeometry(bs,{depth:.035,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:2,curveSegments:16});
  const blade=new THREE.Mesh(bladeG,M.chrome());const piv=new THREE.Group();piv.position.set(.08,.17,0);blade.position.set(0,-.12,-.02);piv.add(blade);piv.rotation.z=.55;g.add(piv);
  const pin=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.24,20),M.chrome());pin.rotation.x=Math.PI/2;pin.position.set(.08,.17,0);g.add(pin);
  const pin2=pin.clone();pin2.position.set(2.85,.17,0);g.add(pin2);
  g.children.forEach(c=>c.position.x-=1.3);g.userData.piv=piv;return g;
}
function makeScissors(){
  const g=new THREE.Group();
  const s=new THREE.Shape();s.moveTo(0,-.07);s.lineTo(2.2,-.01);s.quadraticCurveTo(2.3,0,2.2,.03);s.lineTo(0,.12);s.lineTo(-.6,.08);s.lineTo(-.6,-.06);
  const geo=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});
  const mk=(sign)=>{const a=new THREE.Group();const b=new THREE.Mesh(geo,M.chrome());b.position.z=sign>0?0:-.07;a.add(b);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.3,.065,10,32),M.chrome());ring.position.set(-.95,sign*.2,sign>0?.02:-.05);a.add(ring);
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.5,12),M.chrome());arm.rotation.z=Math.PI/2+sign*.35;arm.position.set(-.62,sign*.08,sign>0?.02:-.05);a.add(arm);
    if(sign<0){const tang=new THREE.Mesh(new THREE.CylinderGeometry(.03,.02,.35,10),M.chrome());tang.position.set(-1.1,-.6,-.05);tang.rotation.z=.6;a.add(tang)}
    return a};
  const A=mk(1),Bb=mk(-1);g.add(A,Bb);
  const screw=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.2,24),M.satin());screw.rotation.x=Math.PI/2;g.add(screw);
  g.userData.A=A;g.userData.B=Bb;return g;
}
function makeComb(){
  const g=new THREE.Group();
  const base=new THREE.Mesh(new RoundedBoxGeometry(3.0,.34,.09,3,.04),M.black());g.add(base);
  const n=34,teeth=new THREE.InstancedMesh(new THREE.BoxGeometry(.045,1,.07),M.black(),n);const m4=new THREE.Matrix4(),sc=new THREE.Matrix4();
  for(let i=0;i<n;i++){const h=i<16?.62:.5;m4.makeTranslation(-1.42+i*.086,-.17-h/2,0);sc.makeScale(1,h,1);teeth.setMatrixAt(i,m4.multiply(sc))}g.add(teeth);
  const strip=new THREE.Mesh(new THREE.BoxGeometry(3.0,.03,.1),M.chrome());strip.position.y=.13;g.add(strip);
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.2),new THREE.MeshBasicMaterial({map:labelTex('SHENLI'),transparent:true}));lab.position.set(.6,-.02,.051);g.add(lab);
  return g;
}
function poleTex(){const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');x.fillStyle='#f4f4f2';x.fillRect(0,0,256,512);
  const cols=['#0a0a0b','#f4f4f2','#7CFF3A','#f4f4f2'];const w=64;for(let i=-8;i<16;i++){x.fillStyle=cols[((i%4)+4)%4];x.beginPath();x.moveTo(0,i*w);x.lineTo(256,i*w-256);x.lineTo(256,i*w-256+w);x.lineTo(0,i*w+w);x.fill()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1.4);t.colorSpace=THREE.SRGBColorSpace;return t}
function makePole(){
  const g=new THREE.Group();const tex=poleTex();
  const inner=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,3.2,40,1,true),new THREE.MeshStandardMaterial({map:tex,roughness:.35,metalness:.1}));g.add(inner);
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,3.25,40,1,true),new THREE.MeshStandardMaterial({color:0xffffff,metalness:.9,roughness:.05,transparent:true,opacity:.16,depthWrite:false}));g.add(glass);
  [1.72,-1.72].forEach((y,i)=>{const cap=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.24,32),M.chrome());cap.position.y=y;g.add(cap);
    const r=new THREE.Mesh(new THREE.TorusGeometry(.56,.04,8,32),M.chrome());r.rotation.x=Math.PI/2;r.position.y=y+(i?-.14:.14);g.add(r)});
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.44,32,16,0,Math.PI*2,0,Math.PI/2),M.chrome());ball.position.y=1.84;g.add(ball);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.16,.4,20),M.chrome());tip.rotation.x=Math.PI;tip.position.y=-2.02;g.add(tip);
  g.userData.tex=tex;return g;
}
const FACTORY={clipper:makeClipper,razor:makeRazor,scissors:makeScissors,comb:makeComb,pole:makePole};

function baseRenderer(canvas){
  const r=new THREE.WebGLRenderer({canvas,antialias:devicePixelRatio<1.5&&!lowEnd,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(DPR);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.outputColorSpace=THREE.SRGBColorSpace;return r}
function envFor(r){const p=new THREE.PMREMGenerator(r);const e=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose();return e}
function lights(scene){
  const k=new THREE.DirectionalLight(0xffffff,2.2);k.position.set(4,6,5);scene.add(k);
  const rim=new THREE.DirectionalLight(0x9dff5a,2.6);rim.position.set(-6,2,-4);scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff,.35));
}
function animTool(o,t){
  if(o.userData.tex)o.userData.tex.offset.y=-t*.25;
  if(o.userData.piv)o.userData.piv.rotation.z=.55+Math.sin(t*.8)*.35+.35;
  if(o.userData.A){const a=Math.sin(t*1.6)*.18+.18;o.userData.A.rotation.z=a;o.userData.B.rotation.z=-a}
}

/* ---------- bucle: solo corre si el canvas se ve y la pestaña está activa ---------- */
function runWhenVisible(canvas,r,frame){
  let onScreen=false,last=performance.now(),t=0;
  const tick=now=>{const dt=Math.min((now-last)/1000,.05);last=now;t+=dt;frame(t);};
  const update=()=>{const on=onScreen&&!document.hidden;
    if(on&&!REDUCED){last=performance.now();r.setAnimationLoop(tick)}else{r.setAnimationLoop(null);if(on)frame(t)}};
  new IntersectionObserver(([en])=>{onScreen=en.isIntersecting;update()},{rootMargin:'100px'}).observe(canvas);
  document.addEventListener('visibilitychange',update);
}
/* crea la escena la primera vez que el canvas se acerca a la pantalla */
function lazy(canvas,init){const io=new IntersectionObserver(([en])=>{if(en.isIntersecting){io.disconnect();init()}},{rootMargin:'300px'});io.observe(canvas)}

/* =================== HERO SCENE =================== */
(function hero(){
  const canvas=document.getElementById('hero3d');if(!canvas)return;
  const r=baseRenderer(canvas);const scene=new THREE.Scene();scene.environment=envFor(r);lights(scene);
  const cam=new THREE.PerspectiveCamera(35,1,.1,100);cam.position.set(0,0,14);
  const world=new THREE.Group();scene.add(world);
  const pole=makePole();pole.scale.setScalar(1.25);
  const clip=makeClipper();clip.scale.setScalar(1.05);
  const razor=makeRazor();razor.scale.setScalar(.9);
  const sc=makeScissors();sc.scale.setScalar(.85);
  const comb=makeComb();comb.scale.setScalar(.7);
  world.add(pole,clip,razor,sc,comb);
  // hair clippings particles
  const N=isMobile||lowEnd?180:450,pos=new Float32Array(N*3),spd=new Float32Array(N);
  for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*22;pos[i*3+1]=(Math.random()-.5)*14;pos[i*3+2]=(Math.random()-.5)*10-2;spd[i]=.2+Math.random()*.8}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0x9dff5a,size:.045,transparent:true,opacity:.7,sizeAttenuation:true}));scene.add(pts);
  // floor glow ring
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.6,2.62,96),new THREE.MeshBasicMaterial({color:0x7CFF3A,transparent:true,opacity:.3,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2.2;scene.add(ring);
  const ring2=ring.clone();ring2.scale.setScalar(1.5);ring2.material=ring.material.clone();ring2.material.opacity=.08;scene.add(ring2);

  let layout;
  function size(){const w=canvas.clientWidth,h=canvas.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
    const mob=w/h<1;layout=mob?
      {pole:[1.9,2.6,-2,.85],clip:[-.7,2.8,1,.8],razor:[-2.2,4.7,-1,.55],sc:[1.6,5.2,0,.55],comb:[-2,1.2,-2,.5],ring:[.4,.4]}:
      {pole:[4.6,.3,-1.5,1.25],clip:[2.0,.2,1.2,1.05],razor:[.6,2.9,-.5,.85],sc:[5.2,-2.6,1.5,.8],comb:[-1.2,-2.4,-1,.65],ring:[3.4,-2.6]};
    const L=layout;[[pole,L.pole],[clip,L.clip],[razor,L.razor],[sc,L.sc],[comb,L.comb]].forEach(([o,p])=>{o.position.set(p[0],p[1],p[2]);o.scale.setScalar(p[3]);o.userData.base=[p[0],p[1],p[2]]});
    ring.position.set(L.ring[0],L.ring[1],0);ring2.position.copy(ring.position);}
  size();addEventListener('resize',size);
  let mx=0,my=0,tx=0,ty=0,drag=null,spin=0;
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(drag!==null){spin+=(e.clientX-drag)*.01;drag=e.clientX}});
  canvas.addEventListener('pointerdown',e=>{drag=e.clientX});addEventListener('pointerup',()=>drag=null);
  runWhenVisible(canvas,r,function(t){
    tx+=(mx-tx)*.05;ty+=(my-ty)*.05;const sy=Math.min(scrollY/innerHeight,1.2);
    world.rotation.y=tx*.5+spin*.3;world.rotation.x=ty*.25;
    cam.position.y=-sy*2.5;cam.position.z=14+sy*3;cam.lookAt(0,-sy*2.5,0);
    pole.rotation.y=t*.3;animTool(pole,t*2.4);
    clip.rotation.set(.25+Math.sin(t*.7)*.12,-.6+Math.sin(t*.5)*.4+spin,-.35+Math.sin(t*.9)*.05);
    clip.position.y=clip.userData.base[1]+Math.sin(t*1.1)*.18;
    clip.position.x=clip.userData.base[0]+Math.sin(t*40)*.006; // motor vibe
    razor.rotation.set(Math.sin(t*.6)*.3,t*.4,.3+Math.sin(t*.8)*.2);razor.position.y=razor.userData.base[1]+Math.sin(t*.9+1)*.22;animTool(razor,t);
    sc.rotation.set(.4,t*.35,Math.sin(t*.5)*.4-.6);sc.position.y=sc.userData.base[1]+Math.sin(t*.8+2)*.2;animTool(sc,t);
    comb.rotation.set(.6+Math.sin(t*.4)*.2,Math.sin(t*.3)*.8,.4);comb.position.y=comb.userData.base[1]+Math.sin(t*.7+3)*.15;
    ring.rotation.z=t*.2;ring.scale.setScalar(1+Math.sin(t*1.5)*.03);
    const p=pg.attributes.position.array;for(let i=0;i<N;i++){p[i*3+1]-=spd[i]*.006;p[i*3]+=Math.sin(t+i)*.002;if(p[i*3+1]<-7)p[i*3+1]=7}pg.attributes.position.needsUpdate=true;
    pts.rotation.y=tx*.2;
    r.render(scene,cam);
  });
})();

/* =================== TOOLS SCENE =================== */
(function tools(){
  const canvas=document.getElementById('tools3d');if(!canvas)return;
  let pending=0;window.__setTool=i=>{pending=i};
  lazy(canvas,()=>{
  const r=baseRenderer(canvas);const scene=new THREE.Scene();scene.environment=envFor(r);lights(scene);
  const cam=new THREE.PerspectiveCamera(32,1,.1,100);cam.position.set(0,0,10);
  const holder=new THREE.Group();scene.add(holder);
  const models=TOOLS_IDS.map(id=>{const m=FACTORY[id]();m.visible=false;holder.add(m);return m});
  const fit={clipper:[.95,.2],razor:[1.15,0],scissors:[1.25,0],comb:[1.2,0],pole:[1.0,0]};
  let cur=0,target=0,trans=1;
  function size(){const w=canvas.clientWidth,h=canvas.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  size();addEventListener('resize',size);
  function show(i){target=i;trans=0;if(REDUCED){models[cur].visible=false;cur=i;trans=1;models[cur].visible=true;models[cur].scale.setScalar(fit[TOOLS_IDS[cur]][0]);r.render(scene,cam)}}
  models[0].visible=true;
  window.__setTool=show;if(pending)show(pending);
  let rotY=0,velY=.006,drag=null,rotX=0;
  canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;velY=dx*.004;rotY+=dx*.01;rotX=Math.max(-.6,Math.min(.6,rotX+dy*.006));drag={x:e.clientX,y:e.clientY}});
  canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
  runWhenVisible(canvas,r,function(t){
    if(!drag){rotY+=velY;velY+=(.006-velY)*.02;rotX*=.97}
    if(trans<1){trans=Math.min(1,trans+.04);
      if(trans<.5){const s=1-trans*2;models[cur].scale.setScalar(fit[TOOLS_IDS[cur]][0]*s);}
      else{if(cur!==target){models[cur].visible=false;cur=target;models[cur].visible=true}const s=(trans-.5)*2;const e=1-Math.pow(1-s,3);models[cur].scale.setScalar(fit[TOOLS_IDS[cur]][0]*e);rotY+=.15*(1-e)}
    }else models[cur].scale.setScalar(fit[TOOLS_IDS[cur]][0]);
    const m=models[cur];m.position.y=fit[TOOLS_IDS[cur]][1]+Math.sin(t*1.2)*.12;
    holder.rotation.y=rotY;holder.rotation.x=rotX+(TOOLS_IDS[cur]==='comb'||TOOLS_IDS[cur]==='scissors'||TOOLS_IDS[cur]==='razor'?.35:0);
    animTool(m,t);
    if(TOOLS_IDS[cur]==='clipper')m.position.x=Math.sin(t*45)*.006;
    r.render(scene,cam);
  });
  });
})();
