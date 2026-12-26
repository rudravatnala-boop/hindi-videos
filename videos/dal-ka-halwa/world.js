// One bright kitchen. Every shot is the same set with different props, light and camera.
import * as T from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {V,random,smoke,contact,fire} from './effects.js';
import {makePerson} from './person.js';
import {std,add,wire,steel,chrome,dark,brass,black,red,cream,wood,canvasTex} from './props.js';
import {makeCooker,makeStove,makeCylinder,makeLadle,makeBowl,makeStone,makeBelan,makeMeter,makeCracks,makeReelPhone,makeDM} from './cooker.js';
const {sin,cos,PI}=Math;

function tex(draw,w=512,h=512){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const tiles=tex((x,w,h)=>{x.fillStyle='#ded7c6';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#eae4d6':'#f2eee4';x.fillRect(i*128+4,j*128+4,120,120)}
 const r=random(4);for(let i=0;i<900;i++){x.fillStyle=`rgba(120,110,95,${.02+r()*.05})`;x.fillRect(r()*w,r()*h,1+r()*3,1+r()*3)}});
const splash=tex((x,w,h)=>{x.fillStyle='#dfe7e2';x.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#eef2ec':'#d3ded8';x.fillRect(i*64+3,j*64+3,58,58)}
 x.fillStyle='#7fa8a0';x.fillRect(0,0,w,26);x.fillStyle='#e8f0ea';for(let i=0;i<8;i++)x.fillRect(i*64+30,4,4,18)});
const sky=tex((x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7fc0ee');g.addColorStop(.55,'#cfe8f6');g.addColorStop(1,'#f6f2df');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='rgba(255,255,255,.85)';for(const [cx,cy,s] of [[140,120,46],[330,190,34],[430,90,28]])for(let j=0;j<4;j++){x.beginPath();x.ellipse(cx+(j-1.5)*s*.5,cy+(j%2)*s*.14,s*.5,s*.2,0,0,7);x.fill()}
 x.fillStyle='#9fbe6f';x.fillRect(0,h*.78,w,h*.22);x.fillStyle='#7fa855';for(let i=0;i<7;i++){x.beginPath();x.arc(40+i*72,h*.8,34,0,7);x.fill()}});

export async function makeWorld(renderer){
 const scene=new T.Scene(),L=new T.TextureLoader();
 const hdr=await new HDRLoader().loadAsync('/assets/sunset.hdr');hdr.mapping=T.EquirectangularReflectionMapping;const env=new T.PMREMGenerator(renderer).fromEquirectangular(hdr).texture;
 const surf={};
 await Promise.all([['clay','clay_plaster',.5],['brick','brick_wall_001',.55],['wood','oak_wood_planks',1.1]].map(async([k,n,s])=>{
  const [map,normalMap,arm]=await Promise.all(['Diffuse','nor_gl','arm'].map(x=>L.loadAsync(`/assets/${n}${x}.jpg`)));map.colorSpace=T.SRGBColorSpace;
  for(const t of [map,normalMap,arm]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2}
  surf[k]=(color=0xffffff,more={})=>new T.MeshStandardMaterial({map,normalMap,roughnessMap:arm,aoMap:arm,aoMapIntensity:.7,color,userData:{s},...more})}));
 function box(g,m,x,y,z,w,h,d,rx=0,ry=0,rz=0,round=0){const geo=round?new RoundedBoxGeometry(w,h,d,3,round):new T.BoxGeometry(w,h,d),s=m.userData.s;
  if(s){const {position:p,normal:n,uv}=geo.attributes;for(let i=0;i<p.count;i++){const X=Math.abs(n.getX(i))>.6,Y=Math.abs(n.getY(i))>.6;uv.setXY(i,((X?p.getZ(i):p.getX(i))+x)*s,((Y?p.getZ(i):p.getY(i))+(Y?z:y))*s)}}
  return add(g,geo,m,x,y,z,rx,ry,rz)}
 const G=()=>{const g=new T.Group();scene.add(g);return g};

 // ---------- Room shell ----------
 const kitchen=G();
 const tileM=new T.MeshStandardMaterial({map:tiles,roughness:.42,metalness:.04});tileM.map.repeat.set(5,5);
 box(kitchen,tileM,0,-.05,0,5.2,.1,4.6);
 box(kitchen,surf.clay(0xb6ac98),0,1.32,-1.72,5.0,2.7,.16);
 box(kitchen,new T.MeshStandardMaterial({map:splash,roughness:.3,metalness:.06}),0,1.28,-1.63,4.3,.72,.04);
 box(kitchen,surf.wood(0x6b4127),0,1.65,-1.6,4.3,.05,.06);
 // Doorway on the right, with warm light behind it.
 box(kitchen,surf.clay(0xb6ac98),1.86,2.36,-1.72,.62,.66,.16);
 for(const x of [1.5,2.19])box(kitchen,surf.wood(0x8a5a2e),x,1.05,-1.66,.09,2.1,.12);
 box(kitchen,surf.wood(0x8a5a2e),1.845,2.08,-1.66,.78,.1,.12);
 {const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#fff3d6');g.addColorStop(1,'#e8b877');x.fillStyle=g;x.fillRect(0,0,64,256);
  const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});add(kitchen,new T.PlaneGeometry(.6,2.05),m,1.845,1.02,-1.9)}
 // Window over the counter: the sun comes in here.
 box(kitchen,surf.wood(0x6b4127),-.62,1.86,-1.66,1.22,1.02,.1);
 add(kitchen,new T.PlaneGeometry(1.06,.86),new T.MeshBasicMaterial({map:sky}),-.62,1.86,-1.6);
 for(const a of [-.19,.19])box(kitchen,surf.wood(0x7c4d2e),-.62+a,1.86,-1.58,.04,.9,.04);
 box(kitchen,surf.wood(0x7c4d2e),-.62,1.86,-1.58,1.1,.04,.04);
 box(kitchen,surf.wood(0x7c4d2e),-.62,1.36,-1.56,1.26,.08,.2);
 // Ceiling and joists.
 box(kitchen,surf.clay(0xa89e8a),0,2.68,0,5.2,.12,4.6);
 for(let i=-3;i<=3;i++)box(kitchen,surf.wood(0x5d3c26),i*.62,2.6,-.1,.1,.14,3.9);
 // Counter run with an open bay on the left for the cylinder.
 const counter=G();
 box(counter,surf.wood(0x9a7248),0,.9,-1.4,3.0,.06,.62);
 box(counter,std(0x8a9094,.5,.25),0,.935,-1.4,3.0,.02,.64);
 box(counter,surf.wood(0x8a6238),0,.44,-1.1,2.36,.86,.05);
 for(let i=0;i<4;i++){const x=-1.22+i*.6;box(counter,surf.wood(0x9a7248),x,.46,-1.06,.56,.8,.04);box(counter,std(0xb9a06a,.5,.3),x+.2,.62,-1.03,.02,.16,.03)}
 box(counter,surf.wood(0x7a5230),-1.72,.02,-1.36,.02,.04,.6);
 // Open bay: dark inside, cylinder sits on the floor.
 box(counter,std(0x2a241d,.95),-1.72,.44,-1.68,.68,.86,.04);
 // Shelf with jars and spice boxes.
 box(kitchen,surf.wood(0x8a5a2e),-.2,2.06,-1.58,3.0,.05,.26);
 for(const [x,r,h,c] of [[-1.5,.075,.2,0xc9a86a],[-1.28,.06,.14,0x8a6a3a],[-.95,.08,.22,0xb5281c],[-.62,.055,.12,0xd8d2c2],[-.3,.07,.18,0x6a8a4a],[.12,.06,.16,0xc98a3a],[.45,.075,.2,0x8a5a2a]]){
  add(kitchen,new T.CylinderGeometry(r,r,h,24),std(c,.35,.05),x,2.08+h/2,-1.58);add(kitchen,new T.CylinderGeometry(r*.92,r*.92,.02,20),steel,x,2.08+h,-1.58)}
 box(kitchen,std(0xc9ced1,.25,.9),.86,2.11,-1.56,.34,.1,.22);
 // Wall clock and a small calendar.
 {const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#f6f1e4';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#26282c';x.lineWidth=5;x.beginPath();x.arc(64,64,58,0,7);x.stroke();
  x.strokeStyle='#26282c';x.lineWidth=4;x.beginPath();x.moveTo(64,64);x.lineTo(64,26);x.moveTo(64,64);x.lineTo(92,74);x.stroke();
  add(kitchen,new T.CircleGeometry(.11,32),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}),.86,2.16,-1.58)}
 // Hanging ladles and a spatula.
 for(const [x,l] of [[-1.86,.26],[-1.74,.3],[-1.62,.22]]){wire(kitchen,[[x,2.02,-1.56],[x,2.02-l,-1.56]],.005,steel);add(kitchen,new T.CylinderGeometry(.045,.05,.02,20),steel,x,1.99-l,-1.56,PI/2)}

 // ---------- Rigs ----------
 const cooker=makeCooker();cooker.position.set(0,1.0,-1.3);scene.add(cooker);
 const stove=makeStove();stove.position.set(.17,.945,-1.3);scene.add(stove);
 const cylinder=makeCylinder();cylinder.position.set(-1.72,0,-1.38);scene.add(cylinder);
 wire(kitchen,[[-1.72,.66,-1.38],[-1.72,.75,-1.5],[-1.2,.8,-1.56],[-.6,.9,-1.56],[-.17,.945,-1.36]],.008,black);
 const ladle=makeLadle();ladle.position.set(.02,1.02,-1.3);scene.add(ladle);
 const bowl=makeBowl();bowl.position.set(-.24,1.22,-1.12);scene.add(bowl);
 const stone=makeStone();stone.position.set(0,1.3,-1.3);scene.add(stone);
 const belan=makeBelan();scene.add(belan);
 const meter=makeMeter();meter.position.set(-.44,1.05,-1.12);meter.rotation.y=.25;scene.add(meter);
 const cracks=makeCracks();scene.add(cracks);
 const reelPhone=makeReelPhone();scene.add(reelPhone);
 const dm=makeDM();scene.add(dm);
 // Dal pouring from the bowl, and the splash it makes.
 const pour=new T.Group();scene.add(pour);const pourBits=[];
 {const r=random(19);for(let i=0;i<46;i++){const q=add(pour,new T.SphereGeometry(.008,6,5),std(0xe0b24a,.55));q.castShadow=false;pourBits.push([q,r(),r()*.4,r()*6.28])}}
 const splashG=new T.Group();scene.add(splashG);const drops=[];
 {const r=random(23);for(let i=0;i<16;i++){const q=add(splashG,new T.SphereGeometry(.006,6,5),std(0xd9c48a,.3));q.castShadow=false;drops.push([q,r()*6.28,r()])}}
 const burst=smoke(18,(u,a,b)=>V(.16*cos(a*6.28)*u,.1+.5*u,.16*sin(a*6.28)*u),{size:.09,grow:3,color:0xffffff,opacity:.55,speed:.45,seed:29,fade:.12});
 cooker.add(burst);
 // The cast.
 const hero=await makePerson({shirt:0x2f6f8f,pant:0x2b3450,skin:[1.06,1.02,.98],cap:false});
 const mummy=await makePerson({shirt:0xb03a4a,saree:0x2f7a5a,pallu:0xd8a63c,hem:0xd8a63c,bun:true,glasses:true,hair:0x1d1613,skin:[.98,.92,.86],cap:false});
 scene.add(hero,mummy);
 const mummyL=new T.PointLight(0xffe2c4,0,2.6,2);mummyL.position.set(0,1.62,.55);mummy.add(mummyL);

 // ---------- Lights ----------
 const hemi=new T.HemisphereLight(0xbfd6f0,0x4a3a2c,.9);scene.add(hemi);
 const key=new T.DirectionalLight(0xffe6c4,2.2);key.position.set(-2.6,3.4,2.2);key.castShadow=true;key.shadow.mapSize.setScalar(2048);
 Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.6,bottom:-3,near:.2,far:16});key.shadow.normalBias=.012;key.shadow.bias=-.0002;scene.add(key,key.target);
 const sun=new T.PointLight(0xfff0d0,3,6,1.6);sun.position.set(-.62,1.95,-1.3);scene.add(sun);
 const room=new T.PointLight(0xfff2dd,3,7,1.5);room.position.set(.1,2.5,-.4);scene.add(room);
 const fireL=new T.PointLight(0xff8a30,0,2,1.8);fireL.position.set(-.17,1.05,-1.3);scene.add(fireL);
 const phoneL=new T.PointLight(0xbfe0ff,0,.9,2);scene.add(phoneL);
 const dangerL=new T.PointLight(0xff2a12,0,1.6,1.8);dangerL.position.set(0,1.2,-1.3);scene.add(dangerL);

 const all={kitchen,counter,cooker,stove,cylinder,ladle,bowl,stone,belan,meter,cracks,reelPhone,dm,pour,splashG,hero,mummy,burst};
 const shiny=new Set();scene.traverse(o=>{const m=o.material;if(m?.isMeshStandardMaterial&&(m.metalness>.3||m.roughness<.4)&&!m.userData.s){m.envMap=env;shiny.add(m)}});
 const lights=[key,sun,room,fireL,phoneL,dangerL];
 const P={hero:{x:1.05,z:-.62,yaw:.5,lean:.1,head:[.05,-.1],L:[.26,.94,.3],R:[-.24,.96,.32],palm:[0,.25,1],curl:.3,shawl:false},
           mummy:{x:1.72,z:-2.1,yaw:-.8,lean:.06,head:[.05,0],L:[.2,.95,.2],R:[-.2,1.05,.28],palm:[0,0,1],curl:.55,shawl:false}};
 function apply(s,time=0){
  for(const g of Object.values(all))g.visible=false;const on=new Set(s.show.split(' '));
  for(const k of on){if(!all[k])throw Error('Unknown group '+k);all[k].visible=true}
  scene.background=new T.Color(s.bg??0x1a1712);scene.fog=null;
  const l={env:.7,hemi:1.3,key:1.8,room:2.4,sun:2.4,fire:0,phone:0,danger:0,...s.light};
  for(const m of shiny)m.envMapIntensity=l.env;hemi.intensity=l.hemi+l.env*.9;
  key.intensity=l.key;sun.intensity=l.sun;room.intensity=l.room;fireL.intensity=l.fire;phoneL.intensity=l.phone;dangerL.intensity=l.danger;
  cooker.set(s.cooker??{});cooker.update(s.cooker??{},time);
  stove.update({flame:s.flame??0},time);cylinder.set(s.cyl??0);
  meter.set(s.temp??100);
  cracks.update(s.crackK??0,time);
  // Ladle scooping, bowl pouring, stone falling.
  ladle.visible=on.has('ladle');if(ladle.visible){ladle.position.y=1.02+.03*(s.ladleK??0);ladle.set(s.ladleK??0)}
  bowl.visible=on.has('bowl');if(bowl.visible){bowl.position.set(-.24+.05*(s.pour??0),1.22+.02*(s.pour??0),-1.12);bowl.set(s.pour??0)}
  stone.position.y=s.stoneY??1.3;stone.visible=on.has('stone');
  // Dal stream from the bowl lip into the pot.
  pour.visible=(s.pour??0)>.02;
  if(pour.visible)for(const [q,a,d,b] of pourBits){const u=(a+time*1.1)%1;q.position.set(-.24+.02+.05*(s.pour??0)+.03*sin(b+u*9),1.2-.9*u,-1.12+.02+.03*cos(b+u*7));q.visible=u<.92}
  splashG.visible=(s.splash??0)>.02;
  if(splashG.visible)for(const [q,a,b] of drops){const u=(b+time*2.4)%1;q.position.set(.02+.05*cos(a)*u,1.1+.09*u*(1-u)*4,1.3-.3+.05*sin(a)*u);q.visible=u<.7}
  burst.update(time,s.burst??0);
  // Belan in Mummy's hand.
  belan.visible=on.has('belan');if(belan.visible){belan.position.copy(mummy.hand('Right'));belan.quaternion.setFromUnitVectors(V(1,0,0),V(...(s.belanDir??[-.35,.9,.25])).normalize())}
  // The reel phone and its DM popup.
  reelPhone.visible=on.has('reelPhone');
  if(reelPhone.visible){reelPhone.position.set(...(s.phoneAt??[.3,1.3,-.5]));if(s.phoneHand)reelPhone.position.copy(hero.hand(s.phoneSide??'Left')).add(V(...(s.phoneOff??[.03,-.02,.1])));reelPhone.rotation.set(...(s.phoneRot??[-.5,0,0]));reelPhone.userData.glow.intensity=(s.phoneGlow??0)*2.2;
   phoneL.position.copy(reelPhone.position).add(V(0,0,.12));reelPhone.userData.draw({dm:s.dmK??0})}
  dm.visible=(s.dmK??0)>.02;if(dm.visible){dm.position.set(...(s.dmAt??[.3,1.62,-.5]));dm.set(s.dmK??0)}
  // People.
  if(on.has('hero')){hero.pose({...P.hero,...(s.hero??{})},time)}
  mummyL.intensity=on.has('mummy')?1.5:0;
  if(on.has('mummy')){mummy.pose({...P.mummy,...(s.mummy??{})},time)}
  for(const q of lights)q.visible=q.intensity>.001;
 }
 return {scene,apply,all,hero,mummy}
}
