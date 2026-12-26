// The recurring cast, all built from one model. Options change clothes, hair, cap and glasses.
// Poses are world-space limb directions, so they work seated or standing.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {V,random,contact} from './effects.js';
const {sin,cos,PI,max,sqrt,abs}=Math;
const pos=o=>o.getWorldPosition(V());
function steer(bone,child,dir){
 const now=pos(child).sub(pos(bone)).normalize(),turn=new T.Quaternion().setFromUnitVectors(now,dir.clone().normalize());
 const parent=bone.parent.getWorldQuaternion(new T.Quaternion()),world=bone.getWorldQuaternion(new T.Quaternion());
 bone.quaternion.copy(parent.invert().multiply(turn).multiply(world));bone.updateWorldMatrix(true,true)
}
export async function makePerson(o={}){
 const root=new T.Group(),model=(await new GLTFLoader().loadAsync('/models/sunil.glb')).scene;root.add(model);
 const b={};model.traverse(o=>{if(o.isBone)b[o.name.replace(/^mixamorig:?/,'')]=o});
 const knit=document.createElement('canvas');knit.width=knit.height=128;const x=knit.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,128,128);
 for(let i=0;i<8;i++)for(let j=0;j<16;j++){x.strokeStyle=j%2?'#c8c8c8':'#b0b0b0';x.lineWidth=4;x.beginPath();x.moveTo(i*16+1,j*8);x.lineTo(i*16+8,j*8+7);x.lineTo(i*16+15,j*8);x.stroke()}
 const wool=new T.CanvasTexture(knit);wool.wrapS=wool.wrapT=T.RepeatWrapping;wool.repeat.set(14,14);
 const shirt=o.shirt??0x7a2d23,pant=o.pant??0x3a4148,hair=o.hair??0x1d1613,skin=o.skin??[1.1,1.12,1.14];
 model.traverse(m=>{if(!m.isMesh)return;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;const q=m.material=m.material.clone(),n=q.name;
  if(/Shirt/.test(n)){q.map=null;q.color.set(shirt);q.bumpMap=wool;q.bumpScale=1.2;q.roughness=.95}
  if(/Pant/.test(n)){q.map=null;q.color.set(pant);q.roughness=.93}
  if(/Skin/.test(n)){q.roughness=.6;q.color.setRGB(...skin)}
  if(/short0|eyebrow|lash/.test(n)){q.alphaTest=.35;q.transparent=false;q.side=T.DoubleSide;q.color.set(hair);q.roughness=.85}});
 model.updateWorldMatrix(true,true);
 const box=new T.Box3().setFromObject(model,true),k=1.7/(box.max.y-box.min.y);model.scale.multiplyScalar(k);model.position.y=-box.min.y*k;root.updateMatrixWorld(true);
 const rest={};for(const [n,o] of Object.entries(b))rest[n]=o.quaternion.clone();
 const hipHome=b.Hips.position.clone(),hipY=pos(b.Hips).y;
 const eyes=new T.Box3();model.traverse(m=>{if(/high-poly/.test(m.material?.name))eyes.setFromObject(m,true)});const eye=eyes.getCenter(V());
 // Woollen cap follows the head bone.
 const cap=new T.Group();
 if(o.cap!==false){
  const woolMat=new T.MeshStandardMaterial({color:o.capColor??0xc98a2b,roughness:.97,bumpMap:wool,bumpScale:2});
  const pts=[[.112,-.005],[.117,.02],[.116,.05],[.108,.085],[.088,.118],[.055,.14],[.02,.149],[0,.15]].map(p=>new T.Vector2(...p));
  const dome=new T.Mesh(new T.LatheGeometry(pts,48),woolMat);dome.scale.set(.86,1,1.08);
  const band=new T.Mesh(new T.TorusGeometry(.112,.02,12,56),new T.MeshStandardMaterial({color:o.band??0x7d2a1d,roughness:.97,bumpMap:wool,bumpScale:2}));band.rotation.x=PI/2;band.scale.set(.86,1.08,1.25);
  const pom=new T.Mesh(new T.IcosahedronGeometry(.034,3),band.material);pom.position.y=.165;{const p=pom.geometry.attributes.position,r=random(4);for(let i=0;i<p.count;i++){const s=.85+.3*r();p.setXYZ(i,p.getX(i)*s,p.getY(i)*s,p.getZ(i)*s)}pom.geometry.computeVertexNormals()}
  cap.add(dome,band,pom);cap.traverse(m=>m.castShadow=true);cap.position.set(0,eye.y+.052,eye.z-.082);cap.rotation.x=-.1;root.add(cap);root.updateMatrixWorld(true);b.Head.attach(cap);
 }
 // Spectacles sit on the nose and follow the head.
 if(o.glasses){
  const g=new T.Group(),frame=stdM(o.frame??0x2a2420);
  for(const s of [-1,1]){const r=new T.Mesh(new T.TorusGeometry(.033,.0032,8,40),frame);r.position.set(s*.035,0,0);g.add(r);const lens=new T.Mesh(new T.CircleGeometry(.032,32),new T.MeshStandardMaterial({color:0xcfe3ea,roughness:.05,metalness:.1,transparent:true,opacity:.22}));lens.position.set(s*.035,0,.001);g.add(lens)}
  const bridge=new T.Mesh(new T.BoxGeometry(.02,.004,.004),frame);g.add(bridge);
  for(const s of [-1,1]){const arm=new T.Mesh(new T.BoxGeometry(.004,.004,.11),frame);arm.position.set(s*.068,.004,-.052);g.add(arm)}
  g.traverse(m=>m.castShadow=true);g.position.set(0,eye.y-.004,eye.z+.052);root.add(g);root.updateMatrixWorld(true);b.Head.attach(g);
 }
 // Shawl, open at the front. Built in root space and rebuilt per pose from the neck.
 const cloth=document.createElement('canvas');cloth.width=cloth.height=512;{const c=cloth.getContext('2d');c.fillStyle='#5b6b52';c.fillRect(0,0,512,512);
  for(let i=0;i<512;i+=64){c.fillStyle='#2f3b3199';c.fillRect(i,0,26,512);c.fillRect(0,i,512,26);c.fillStyle='#d7b36a90';c.fillRect(i+42,0,4,512);c.fillRect(0,i+42,512,4)}
  const r=random(9);for(let i=0;i<30000;i++){c.fillStyle=r()<.5?'#0000001c':'#ffffff18';c.fillRect(r()*512,r()*512,2,1)}}
 const plaid=new T.CanvasTexture(cloth);plaid.colorSpace=T.SRGBColorSpace;plaid.wrapS=plaid.wrapT=T.RepeatWrapping;plaid.repeat.set(2.4,1.6);plaid.anisotropy=8;
 const N=110,M=44,shawl=new T.Mesh(new T.PlaneGeometry(1,1,N,M),new T.MeshStandardMaterial({map:plaid,side:T.DoubleSide,roughness:.96,bumpMap:wool,bumpScale:.8,vertexColors:true}));
 {const n=(N+1)*(M+1);shawl.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3))}shawl.castShadow=shawl.receiveShadow=true;shawl.frustumCulled=false;root.add(shawl);
 const scarf=new T.Mesh(new T.TorusGeometry(.082,.034,14,60),new T.MeshStandardMaterial({color:0x7d2a1d,roughness:.97}));scarf.rotation.x=PI/2-.12;scarf.castShadow=true;root.add(scarf);
 const shade=contact(.95,.7,.7);root.add(shade);
 // Saree: a flared skirt hanging from the hips and a pallu across the left shoulder.
 if(o.saree){
  const pts=[[.15,0],[.165,-.16],[.19,-.34],[.23,-.54],[.27,-.74],[.3,-.9],[.31,-.97]].map(q=>new T.Vector2(...q));
  const skirtGeo=new T.LatheGeometry(pts,64),skp=skirtGeo.attributes.position;
  for(let i=0;i<skp.count;i++){const x=skp.getX(i),z=skp.getZ(i),a=Math.atan2(z,x),r=Math.hypot(x,z),k=1+.05*Math.sin(a*14)*Math.min(1,-skp.getY(i)/.3);
   skp.setXYZ(i,Math.cos(a)*r*k,skp.getY(i),Math.sin(a)*r*k)}
  skirtGeo.computeVertexNormals();
  const skirt=new T.Mesh(skirtGeo,new T.MeshStandardMaterial({color:o.saree,roughness:.94,side:T.DoubleSide}));
  skirt.castShadow=skirt.receiveShadow=true;skirt.frustumCulled=false;skirt.position.set(0,pos(b.Hips).y,0);
  root.add(skirt);root.updateMatrixWorld(true);b.Hips.attach(skirt);
  const hem=new T.Mesh(new T.TorusGeometry(.305,.014,6,48),new T.MeshStandardMaterial({color:o.hem??0xd8a63c,roughness:.6,metalness:.35}));
  hem.rotation.x=PI/2;hem.position.y=-.965;skirt.add(hem);
  const pg=new T.PlaneGeometry(.34,.92,6,12),pp=pg.attributes.position;
  for(let i=0;i<pp.count;i++){const u=pp.getX(i)/.34,v=pp.getY(i)/.92;pp.setZ(i,.05*sin(u*PI)-.06*(1-Math.abs(u*2-1)))}
  pg.computeVertexNormals();
  const pallu=new T.Mesh(pg,new T.MeshStandardMaterial({color:o.pallu??o.saree,roughness:.95,side:T.DoubleSide}));
  pallu.castShadow=true;pallu.frustumCulled=false;
  const sp=pos(b.Spine1);pallu.position.set(.075,sp.y+.09,.055);pallu.rotation.set(.06,-.42,-.16);
  root.add(pallu);root.updateMatrixWorld(true);b.Spine1.attach(pallu);
 }
 // A knot of hair at the back of the head for the women.
 if(o.bun){
  const k=new T.Mesh(new T.SphereGeometry(.055,14,12),new T.MeshStandardMaterial({color:o.hair??0x1d1613,roughness:.85}));
  k.scale.set(1,.9,.8);k.castShadow=true;k.position.set(0,eye.y+.01,eye.z-.105);root.add(k);root.updateMatrixWorld(true);b.Head.attach(k);
 }
 const local=v=>v.clone().applyQuaternion(root.quaternion);
 function limb(side,arm,goal,hint){
  const [A,B,C]=arm?['Arm','ForeArm','Hand']:['UpLeg','Leg','Foot'],a=b[side+A],m=b[side+B],h=b[side+C];
  const pa=pos(a),l=pa.distanceTo(pos(m)),r=pos(m).distanceTo(pos(h)),d=goal.clone().sub(pa),dist=Math.min(l+r-.004,d.length()),axis=d.normalize();
  const along=(l*l-r*r+dist*dist)/(2*dist),mid=pa.clone().addScaledVector(axis,along).addScaledVector(local(hint).projectOnPlane(axis).normalize(),sqrt(max(0,l*l-along*along)));
  steer(a,m,mid.sub(pa));steer(m,h,goal.clone().sub(pos(m)))
 }
 const world=a=>root.localToWorld(V(...a));
 // p: x z yaw sit(seat height or 0) lean head[pitch,yaw] L/R(hand goals, root space) palm curl shawl
 root.pose=(p,t=0)=>{
  root.position.set(p.x??0,p.y??0,p.z??0);root.rotation.y=p.yaw??0;
  for(const [n,o] of Object.entries(b))o.quaternion.copy(rest[n]);b.Hips.position.copy(hipHome);root.updateMatrixWorld(true);
  const shiver=(p.shiver??0)*.006*sin(t*47),drop=p.sit?hipY-(p.sit+.09):0;
  const hp=pos(b.Hips);hp.y-=drop;b.Hips.position.copy(b.Hips.parent.worldToLocal(hp));b.Hips.updateWorldMatrix(true,true);
  for(const [n,w] of [['Spine',.4],['Spine1',.35],['Spine2',.25]]){const q=new T.Quaternion().setFromAxisAngle(local(V(1,0,0)),(p.lean??.05)*w+shiver),o=b[n],W=o.getWorldQuaternion(new T.Quaternion()),P=o.parent.getWorldQuaternion(new T.Quaternion());o.quaternion.copy(P.invert().multiply(q).multiply(W));o.updateWorldMatrix(true,true)}
  {const [px,py]=p.head??[0,0],q=new T.Quaternion().setFromAxisAngle(local(V(1,0,0)),px).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),py+shiver*3)),o=b.Head,W=o.getWorldQuaternion(new T.Quaternion()),P=o.parent.getWorldQuaternion(new T.Quaternion());o.quaternion.copy(P.invert().multiply(q).multiply(W));o.updateWorldMatrix(true,true)}
  if(p.sit)for(const [s,k] of [['Left',1],['Right',-1]]){limb(s,false,world([k*.17,.1,.43]),V(k*.25,1,.6));steer(b[s+'Foot'],b[s+'ToeBase'],local(V(k*.12,-.32,1)))}
  const neck=root.worldToLocal(pos(b.Neck));
  for(const [s,k,g] of [['Left',1,p.L],['Right',-1,p.R]]){
   const goal=g??[k*.2,neck.y-.62,.12];limb(s,true,world([goal[0],goal[1]+shiver,goal[2]]),V(k*.7,-1,-.35));
   if(p.palm){steer(b[s+'Hand'],b[s+'HandMiddle1'],local(V(...p.palm)))}
   for(const f of ['Index','Middle','Ring','Pinky'])for(const j of [1,2]){const o=b[s+'Hand'+f+j];if(o)o.rotateX((p.curl??.18)*(j===2?1.2:1))}
  }
  scarf.position.set(0,neck.y+.022,neck.z+.012);scarf.visible=shawl.visible=p.shawl!==false;
  if(shawl.visible){const q=shawl.geometry.attributes.position,uv=shawl.geometry.attributes.uv,col=shawl.geometry.attributes.color,len=p.shawlLength??(p.sit?.6:.68),lean=p.lean??.05;
   for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const u=i/N,v=j/M,gap=.3+.3*v,a=gap+u*(2*PI-2*gap),s=T.MathUtils.smoothstep(v,0,.3);
    const rx=.085+(.292-.085)*s+.045*v,rz=.088+(.182-.088)*s+.07*v,fold=(.004+.02*v)*(sin(a*9+2*v)+.5*sin(a*17+1));
    const y=neck.y+.035-.115*s*(.35+.65*abs(sin(a)))-len*Math.max(0,v-.1);
    q.setXYZ(j*(N+1)+i,(rx+fold)*sin(a),y+.008*sin(a*7)*v,neck.z-.012+(rz+fold)*cos(a)-(neck.y-y)*Math.tan(lean)*.75);uv.setXY(j*(N+1)+i,u,v);col.setXYZ(j*(N+1)+i,1,1,1)}
   q.needsUpdate=uv.needsUpdate=col.needsUpdate=true;shawl.geometry.computeVertexNormals()}
  root.updateMatrixWorld(true)
 };
 root.head=()=>pos(b.Head);root.hand=s=>pos(b[s+'HandMiddle1']);root.eyes=()=>root.localToWorld(eye.clone());return root
}
function stdM(c){return new T.MeshStandardMaterial({color:c,roughness:.4,metalness:.6})}
