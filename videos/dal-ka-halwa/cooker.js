// The pressure cooker, the stove it sits on, and every prop the reel handles.
// Every rig exposes set(state) and update(state, time); shots only choose state and camera.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {V,random,smoke,flow,fire} from './effects.js';
import {std,add,wire,canvasTex,steel,chrome,dark,brass,black,red,cream,wood} from './props.js';
const {sin,cos,PI,max,min}=Math;

const granite=()=>{const {c,x,t}=canvasTex(256,256);x.fillStyle='#4a4744';x.fillRect(0,0,256,256);
 const r=random(21);for(let i=0;i<2600;i++){const g=40+r()*120;x.fillStyle=`rgb(${g},${g*.97},${g*.93})`;x.fillRect(r()*256,r()*256,1+r()*2.4,1+r()*2.4)}
 for(let i=0;i<40;i++){x.strokeStyle='rgba(20,18,17,.35)';x.lineWidth=.6+r();x.beginPath();const a=r()*256,b=r()*256;x.moveTo(a,b);x.lineTo(a+(r()-.5)*90,b+(r()-.5)*90);x.stroke()}return t};

// ---------- The cooker ----------
export function makeCooker(){
 const root=new T.Group();
 const steelM=std(0xa9b0b6,.5,.78,{side:T.DoubleSide});
 const aluM=std(0xc3c9cc,.3,.85,{side:T.DoubleSide}),blackM=std(0x191a1c,.45,.2),brassM=std(0xc89443,.25,.92),rubberM=std(0x101010,.92,.02);
 const prof=[[.104,0],[.14,.028],[.151,.082],[.15,.138],[.133,.178],[.125,.198],[.121,.214]].map(p=>new T.Vector2(...p));
 const bodyFull=add(root,new T.LatheGeometry(prof,72),steelM);
 const bodyHalf=add(root,new T.LatheGeometry(prof,72,PI*.5,PI),aluM);
 for(const s2 of [-1,1]){const e=add(root,new T.BoxGeometry(.01,.215,.024),std(0xe8ebed,.45,.3),s2*.148,.107,0);e.visible=false;(root.cutEdges??=[]).push(e)}
 add(root,new T.CircleGeometry(.104,40).rotateX(-PI/2),std(0x9aa1a5,.4,.8),0,.004,0);
 // Rolled lip and the two bakelite handles.
 add(root,new T.TorusGeometry(.121,.008,10,72),steelM,0,.214,0,PI/2);
 for(const s of [-1,1]){add(root,new T.BoxGeometry(.075,.024,.05),blackM,s*.163,.128,0,0,0,0,.01);
  add(root,new T.BoxGeometry(.03,.016,.03),steelM,s*.128,.128,0)}
 // Lid, its handle, the brass vent and the safety valve.
 const lid=new T.Group();root.add(lid);
 const lidProf=[[0,.05],[.052,.047],[.092,.034],[.116,.016],[.128,.004],[.131,-.006],[.124,-.015],[.114,-.011]].map(p=>new T.Vector2(...p));
 const lidFull=add(lid,new T.LatheGeometry(lidProf,72),steelM);
 const lidHalf=add(lid,new T.LatheGeometry(lidProf,72,PI*.5,PI),aluM);
 for(const s2 of [-1,1]){const e=add(lid,new T.BoxGeometry(.01,.02,.024),std(0xe8ebed,.45,.3),s2*.128,.028,0);e.visible=false;(lid.cutEdges??=[]).push(e)}
 add(lid,new T.BoxGeometry(.17,.017,.032),blackM,0,.062,0,0,0,0,.008);
 for(const s of [-1,1])add(lid,new T.BoxGeometry(.02,.026,.024),steelM,s*.072,.048,0);
 add(lid,new T.CylinderGeometry(.0115,.013,.05,24),brassM,0,.088,0);
 add(lid,new T.CylinderGeometry(.016,.016,.008,24),brassM,0,.062,0);
 const ventHole=add(lid,new T.CircleGeometry(.0072,20).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x050505}),0,.1135,0);
 // A piece of dal skin that can lodge in the vent throat.
 const chhilka=add(lid,new T.PlaneGeometry(.022,.016,6,4),std(0x6a3f1c,.85,0,{side:T.DoubleSide}),0,.104,.004,.5,0,.3);
 chhilka.visible=false;
 // Safety valve: hex nut with a fusible core.
 const valve=new T.Group();valve.position.set(.074,.042,.024);lid.add(valve);
 add(valve,new T.CylinderGeometry(.0165,.0165,.02,6),brassM,0,.006,0);
 const coreM=std(0xc9ccd0,.3,.6,{emissive:0xff5a10,emissiveIntensity:0});
 add(valve,new T.CylinderGeometry(.0095,.0095,.007,20),coreM,0,.019,0);
 for(let i=0;i<3;i++)add(valve,new T.BoxGeometry(.004,.012,.004),brassM,0,.019,0,0,i*PI/3);
 // Rubber gasket, sitting in the lid groove until it is fitted.
 const gasket=new T.Group();lid.add(gasket);
 add(gasket,new T.TorusGeometry(.117,.0075,10,64),rubberM,0,-.006,0,PI/2);
 gasket.scale.setScalar(.55);
 // The pressure weight (seeti).
 const weight=new T.Group();weight.position.set(0,.113,0);lid.add(weight);
 const wProf=[[0,0],[.03,.004],[.031,.017],[.017,.029],[.016,.041],[.03,.053],[.031,.065],[.021,.074],[0,.078]].map(p=>new T.Vector2(...p));
 add(weight,new T.LatheGeometry(wProf,40),chrome);
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4;add(weight,new T.CylinderGeometry(.0045,.0045,.006,10),blackM,.019*cos(a),.035,.019*sin(a),PI/2,0,a)}
 add(weight,new T.CylinderGeometry(.006,.006,.008,14),blackM,0,.081,0);
 // Contents: water, swelling grains, gravy, and the burnt halwa at the end.
 const water=add(root,new T.CylinderGeometry(.128,.128,.012,40),std(0xc8b06a,.3,.05,{transparent:true,opacity:.72}),0,.136,0);
 const grainGeo=new T.SphereGeometry(.0075,8,6),grainMat=std(0xc9971f,.55,.05);
 const grains=new T.InstancedMesh(grainGeo,grainMat,90);grains.castShadow=false;root.add(grains);
 const gPos=[];{const r=random(13);for(let i=0;i<90;i++){const a=r()*6.28,d=Math.sqrt(r())*.108;gPos.push([d*cos(a),.126+r()*.022,d*sin(a),.7+r()*.6])}}
 const gravyMat=std(0xc98a3a,.5,.02,{transparent:true,opacity:0});
 const gravy=add(root,new T.CylinderGeometry(.126,.126,.022,40),gravyMat,0,.146,0);
 const halwa=new T.Group();root.add(halwa);
 add(halwa,new T.CylinderGeometry(.124,.124,.026,44),std(0x3a2110,.85,.02),0,.152,0);
 add(halwa,new T.CylinderGeometry(.1,.1,.012,36),std(0x2a1608,.9),0,.168,0);
 const spoon=new T.Group();spoon.position.set(.04,.168,.02);spoon.rotation.set(.18,0,-.22);halwa.add(spoon);
 add(spoon,new T.CylinderGeometry(.0045,.0045,.17,10),chrome,0,.085,0);
 add(spoon,new T.SphereGeometry(.021,16,12,0,6.28,0,1.5),chrome,0,.17,0);
 halwa.visible=false;
 // Steam and pressure.
 const jet=smoke(14,(u,a,b)=>V(.014*sin(a*7+u*9),.1+.62*u,.014*cos(b*5+u*7)),{size:.055,grow:2.6,color:0xffffff,opacity:.4,speed:.55,seed:4,fade:.18});
 const geyser=smoke(22,(u,a,b)=>V(.03*sin(a*6+u*8),.1+1.0*u,.03*cos(b*5+u*7)),{size:.07,grow:3.2,color:0xffffff,opacity:.48,speed:.6,seed:9,fade:.14});
 const side=smoke(12,(u,a,b)=>{const g=a*PI;return V((.13+.3*u)*cos(g),.196+.04*u+.02*b,(.13+.3*u)*sin(g))},{size:.045,grow:2.2,color:0xffffff,opacity:.5,speed:.5,seed:6,fade:.2});
 const whistle=smoke(12,(u,a,b)=>{const g=a*PI*2;return V((.02+.26*u)*cos(g),.112+.05*u+.02*b,(.02+.26*u)*sin(g))},{size:.04,grow:2.4,color:0xffffff,opacity:.55,speed:.6,seed:11,fade:.15});
 const valveJet=smoke(9,(u,a,b)=>V(.09+.34*u,.05+.12*u*u,.03+.07*u),{size:.032,grow:2.2,color:0xffffff,opacity:.34,speed:.7,seed:15,fade:.13});
 root.add(jet,geyser,side,whistle,valveJet);
 const arrows=flow([0,1,2,3,4,5].map(i=>{const a=i*PI/3;return[[.06*cos(a),.02,.06*sin(a)],[.03*cos(a),.1,.03*sin(a)],[0,.17,0]]}),{color:0xffa02e,radius:.007,opacity:.95});
 const seal=flow([0,1,2,3].map(i=>{const a=i*PI/2;return[[.11*cos(a),.2,.11*sin(a)],[.06*cos(a),.205,.06*sin(a)],[0,.2,0]]}),{color:0x59d6ff,radius:.006,opacity:.95});
 root.add(arrows,seal);
 const dummy=new T.Object3D();
 root.set=st=>{
  const cut=st.cut??0;bodyFull.visible=cut<.5;bodyHalf.visible=cut>=.5;lidFull.visible=cut<.5;lidHalf.visible=cut>=.5;root.cutEdges.forEach(e=>e.visible=cut>=.5);lid.cutEdges.forEach(e=>e.visible=cut>=.5);
 };
 root.update=(st,time)=>{
  lid.visible=!(st.lidOff>0);lid.position.y=st.lidY??0;lid.rotation.set(st.lidTiltX??0,0,st.lidTilt??0);
  weight.position.y=.113+(st.weightY??0);weight.rotation.y=st.weightSpin??0;
  gasket.position.y=(st.gasketY??0);gasket.scale.setScalar(.55+.45*(st.gasketK??1));
  ventHole.scale.setScalar(max(.001,st.ventOpen??0));
  chhilka.visible=(st.chhilka??0)>.02;if(chhilka.visible)chhilka.rotation.set(.5+.2*sin(time*3),0,.3);
  const g=st.valveGlow??0;coreM.emissiveIntensity=g*2.6;coreM.color.setRGB(1-.25*g,.62-.3*g,.55-.35*g);
  jet.update(time,st.steam??0);geyser.update(time,st.geyser??0);side.update(time,st.side??0);whistle.update(time,st.whistle??0);valveJet.update(time,st.valve??0);
  arrows.update(time,st.arrows??0);seal.update(time,st.seal??0);
  const gs=st.grains??1,gc=st.grainCook??0;grainMat.color.setRGB(.79-.3*gc,.59-.25*gc,.12-.02*gc);
  for(let i=0;i<90;i++){const p=gPos[i];dummy.position.set(p[0],p[1]+.012*gc,p[2]);dummy.scale.setScalar(gs*p[3]);dummy.updateMatrix();grains.setMatrixAt(i,dummy.matrix)}
  grains.instanceMatrix.needsUpdate=true;grains.visible=!(st.halwa>0);
  gravyMat.opacity=st.gravy??0;water.visible=!(st.halwa>0)&&!(st.dry>0);
  halwa.visible=st.halwa>0;
  const soot=st.soot??0;steelM.color.setHex(0xdfe3e5).multiplyScalar(1-.55*soot);aluM.color.setHex(0xc3c9cc).multiplyScalar(1-.55*soot);
  steelM.roughness=.17+.6*soot;
  const d=st.danger??0;steelM.emissive.setRGB(.6*d*(.7+.3*sin(time*9)),.03*d,.01*d);
  root.position.y=1.0+(st.bounce??0);
 };
 root.parts={lid,weight,gasket,valve,halwa,grains,gravy,water};return root
}

// ---------- Stove, burner and gas pipe ----------
export function makeStove(){
 const g=new T.Group();
 add(g,new RoundedBoxGeometry(.66,.05,.44,3,.012),std(0x2c2f33,.35,.7),0,0,0);
 add(g,new T.BoxGeometry(.64,.012,.42),std(0x15171a,.5,.5),0,.03,0);
 for(const x of [-.17,.17]){
  add(g,new T.CylinderGeometry(.072,.078,.016,32),std(0x1b1d1f,.5,.6),x,.042,0);
  add(g,new T.CylinderGeometry(.026,.03,.02,20),std(0x3a3d40,.4,.8),x,.052,0);
  for(let i=0;i<4;i++){const a=i*PI/2+PI/4;add(g,new T.BoxGeometry(.15,.008,.012),std(0x24262a,.4,.8),x,.056,0,0,a,0)}
 }
 add(g,new T.CylinderGeometry(.016,.016,.02,18),black,0,.032,.225,PI/2);
 add(g,new T.BoxGeometry(.05,.006,.012),cream,0,.032,.235);
 wire(g,[[.3,.02,.1],[.42,.02,.16],[.5,.05,.1],[.52,.2,.05]],.008,black);
 const flame=fire(.22,.15,4);flame.position.set(-.17,.055,0);g.add(flame);
 const light=new T.PointLight(0xff8a30,0,1.4,2);light.position.set(-.17,.12,0);g.add(light);
 g.update=(st,time)=>{const f=st.flame??0;flame.visible=f>.01;flame.update(time,f*.55,0,false);light.intensity=f*2.6};
 return g
}

// ---------- LPG cylinder with a gauge ----------
export function makeCylinder(){
 const g=new T.Group();
 add(g,new T.CylinderGeometry(.155,.155,.52,40),std(0xb5281c,.45,.25),0,.26,0);
 add(g,new T.SphereGeometry(.155,32,18,0,6.28,0,1.35),std(0xb5281c,.45,.25),0,.52,0);
 add(g,new T.CylinderGeometry(.03,.03,.05,18),brass,0,.665,0);
 add(g,new T.CylinderGeometry(.045,.045,.02,20),brass,0,.69,0);
 add(g,new T.TorusGeometry(.06,.008,8,32),brass,0,.6,0,PI/2);
 const {c,x,t}=canvasTex(128,128);x.fillStyle='#f2ede2';x.beginPath();x.arc(64,64,60,0,7);x.fill();
 x.strokeStyle='#222';x.lineWidth=3;x.beginPath();x.arc(64,64,58,0,7);x.stroke();
 x.strokeStyle='#b5281c';x.lineWidth=9;x.beginPath();x.arc(64,64,49,PI*1.15,PI*1.75);x.stroke();
 x.fillStyle='#333';x.font='700 20px Poppins';x.textAlign='center';x.fillText('LPG',64,40);x.font='600 15px Poppins';x.fillText('kg',64,58);
 const face=new T.Mesh(new T.CircleGeometry(.05,32),new T.MeshBasicMaterial({map:t}));face.position.set(0,.5,.152);g.add(face);
 const needle=new T.Group();needle.position.set(0,.5,.158);g.add(needle);
 add(needle,new T.BoxGeometry(.004,.042,.003),std(0xb5281c,.4),0,.019,0);
 g.set=a=>{needle.rotation.z=a};
 return g
}

// ---------- Ladle, bowl, stone, belan ----------
export function makeLadle(){
 const g=new T.Group();
 add(g,new T.CylinderGeometry(.006,.007,.3,12),steel,0,.15,0);
 const bowl=[];for(let i=0;i<=12;i++){const a=i/12*PI/2;bowl.push(new T.Vector2(.05*sin(a)+.001,-.05*cos(a)))}
 add(g,new T.LatheGeometry(bowl,28),chrome,0,.3,0);
 g.set=k=>{g.rotation.set(-.5+.9*k,0,.15-.3*k)};
 return g
}
export function makeBowl(){
 const g=new T.Group();
 const prof=[];for(let i=0;i<=14;i++){const a=i/14*PI/2;prof.push(new T.Vector2(.115*sin(a)+.002,-.075*cos(a)))}
 add(g,new T.LatheGeometry(prof,40),chrome);
 add(g,new T.TorusGeometry(.116,.004,8,40),steel,0,0,0,PI/2);
 g.set=k=>{g.rotation.z=-.15-.95*k;g.rotation.x=.1};
 return g
}
export function makeStone(){
 const g=new T.Group(),m=new T.MeshStandardMaterial({map:granite(),roughness:.85});
 add(g,new T.BoxGeometry(.36,.055,.28),m,0,0,0,0,0,0);
 add(g,new T.BoxGeometry(.34,.012,.26),m,0,.032,0);
 g.set=y=>{g.position.y=y};
 return g
}
export function makeBelan(){
 const g=new T.Group(),m=std(0xb98a4e,.62,.05);
 add(g,new T.CylinderGeometry(.021,.021,.34,20),m,0,0,0,PI/2);
 for(const s of [-1,1])add(g,new T.CylinderGeometry(.013,.021,.05,16),m,s*.195,0,0,PI/2);
 return g
}
export function makeSpoon(){
 const g=new T.Group();add(g,new T.CylinderGeometry(.005,.005,.18,10),chrome,0,.09,0);
 add(g,new T.SphereGeometry(.022,16,12,0,6.28,0,1.5),chrome,0,.18,0);return g
}

// ---------- Dial thermometer ----------
export function makeMeter(){
 const g=new T.Group(),{c,x,t}=canvasTex(256,256);
 const draw=temp=>{x.clearRect(0,0,256,256);x.fillStyle='#f6f1e4';x.beginPath();x.arc(128,128,124,0,7);x.fill();
  x.strokeStyle='#26282c';x.lineWidth=5;x.beginPath();x.arc(128,128,120,0,7);x.stroke();
  x.strokeStyle='#b5281c';x.lineWidth=12;x.beginPath();x.arc(128,128,104,PI*1.12,PI*1.88);x.stroke();
  x.fillStyle='#26282c';x.textAlign='center';x.font='700 26px Poppins';
  for(let i=0;i<=10;i++){const a=PI*(1.12+.076*i),r1=i%5?96:88;x.save();x.translate(128+cos(a)*r1,128+sin(a)*r1);x.rotate(a+PI/2);x.fillRect(-1.6,-9,3.2,18);x.restore()}
  x.font='700 30px Poppins';x.fillText(Math.round(temp)+'°C',128,196);
  const a=PI*(1.12+.076*10*min(1,max(0,(temp-90)/40)));
  x.save();x.translate(128,128);x.rotate(a);x.fillStyle='#b5281c';x.beginPath();x.moveTo(-5,6);x.lineTo(0,-92);x.lineTo(5,6);x.closePath();x.fill();
  x.fillStyle='#26282c';x.beginPath();x.arc(0,0,9,0,7);x.fill();x.restore();t.needsUpdate=true};
 draw(100);
 add(g,new T.CylinderGeometry(.085,.085,.022,40),std(0x2b2d30,.4,.5),0,0,0,PI/2);
 const face=new T.Mesh(new T.CircleGeometry(.082,40),new T.MeshBasicMaterial({map:t}));face.position.z=.012;g.add(face);
 add(g,new T.CylinderGeometry(.012,.012,.1,12),std(0x2b2d30,.4,.5),0,-.13,-.01);
 add(g,new T.CylinderGeometry(.05,.05,.012,24),std(0x2b2d30,.4,.5),0,-.18,-.01);
 g.userData.draw=draw;g.set=(temp)=>draw(temp);return g
}

// ---------- Ceiling cracks and falling rubble ----------
export function makeCracks(){
 const g=new T.Group(),{c,x,t}=canvasTex(512,512);
 const r=random(33);x.clearRect(0,0,512,512);x.strokeStyle='rgba(30,26,22,.9)';
 for(let i=0;i<14;i++){let a=r()*6.28,px=256,py=256;x.lineWidth=2+r()*3;x.beginPath();x.moveTo(px,py);
  for(let j=0;j<9;j++){a+=(r()-.5)*.9;const d=14+r()*26;px+=cos(a)*d;py+=sin(a)*d;x.lineTo(px,py)}x.stroke()}
 for(let i=0;i<40;i++){x.fillStyle='rgba(60,52,44,.5)';x.beginPath();x.arc(r()*512,r()*512,2+r()*5,0,7);x.fill()}
 const m=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
 m.rotation.x=PI/2;m.position.y=2.63;g.add(m);
 const bits=[];for(let i=0;i<26;i++){const q=add(g,new T.BoxGeometry(.03+r()*.05,.02+r()*.04,.03+r()*.05),std(0xb9a892,.9));q.castShadow=false;bits.push([q,r()*6.28,.4+r()*.8,r()])}
 g.set=k=>{m.material.opacity=min(1,k*1.4);g.visible=k>0.01};
 g.update=(k,time)=>{g.set(k);bits.forEach(([q,a,v,b])=>{const u=(b+time*.6)%1;q.position.set(.2*cos(a)*v,2.6-2.2*u*v,2.63-2.63-.2+.2*sin(a)*v);q.visible=k>.2&&u<.9})};
 return g
}

// ---------- A phone showing a reel, and the DM popup ----------
export function drawReels(x,o={}){
 const W=360,H=780;x.fillStyle='#0b0d10';x.fillRect(0,0,W,H);
 const g=x.createLinearGradient(0,120,0,620);g.addColorStop(0,'#2a1c14');g.addColorStop(.5,'#7a3f1c');g.addColorStop(1,'#1a1210');
 x.fillStyle=g;x.fillRect(0,0,W,620);
 x.fillStyle='rgba(255,180,90,.25)';for(let i=0;i<7;i++){x.beginPath();x.arc(80+i*40,200+((i*53)%160),26+i*3,0,7);x.fill()}
 x.fillStyle='#fff';x.font='800 54px Poppins';x.textAlign='center';x.fillText('REEL',W/2,300);
 x.beginPath();x.moveTo(150,380);x.lineTo(150,460);x.lineTo(220,420);x.closePath();x.fill();
 x.fillStyle='#fff';x.font='700 22px Poppins';x.textAlign='left';x.fillText('dost.reels',18,700);
 x.font='600 19px Poppins';x.fillStyle='#c9cdd2';x.fillText('Ye dekh 😂 #halwa',18,728);
 for(const [i,glyph] of [[0,'♥'],[1,'💬'],[2,'➦']]){x.fillStyle='#fff';x.font='700 30px Poppins';x.textAlign='center';x.fillText(glyph,320,560+i*54)}
 x.fillStyle='#fff';x.beginPath();x.arc(320,80,26,0,7);x.fill();
 if(o.dm>0){x.save();x.globalAlpha=min(1,o.dm);x.translate(0,-40*(1-min(1,o.dm)));x.fillStyle='#fff';x.beginPath();x.roundRect(16,96,328,72,18);x.fill();
  x.fillStyle='#5891a8';x.beginPath();x.arc(52,132,20,0,7);x.fill();x.fillStyle='#fff';x.font='800 18px Poppins';x.textAlign='center';x.fillText('D',52,139);
  x.textAlign='left';x.fillStyle='#111';x.font='700 19px Poppins';x.fillText('Dost',84,124);x.fillStyle='#5a6a72';x.font='600 17px Poppins';x.fillText('Sent a reel 😂',84,150);x.restore()}
}
export function makeReelPhone(){
 const g=new T.Group();add(g,new RoundedBoxGeometry(.078,.158,.009,3,.008),black);
 const {c,x,t}=canvasTex(360,780);drawReels(x);
 const screen=add(g,new T.PlaneGeometry(.068,.148),new T.MeshBasicMaterial({map:t}));screen.position.z=.0048;screen.castShadow=false;
 const glow=new T.PointLight(0xbfe0ff,0,.7,2);glow.position.set(0,0,.1);g.add(glow);
 g.userData.draw=o=>{drawReels(x,o);t.needsUpdate=true};g.userData.glow=glow;return g
}
export function makeDM(){
 const g=new T.Group(),{c,x,t}=canvasTex(512,128);
 const draw=k=>{x.clearRect(0,0,512,128);x.fillStyle='#fff';x.beginPath();x.roundRect(4,4,504,120,26);x.fill();
  x.fillStyle='#5891a8';x.beginPath();x.arc(58,64,30,0,7);x.fill();x.fillStyle='#fff';x.font='800 30px Poppins';x.textAlign='center';x.fillText('D',58,75);
  x.textAlign='left';x.fillStyle='#111';x.font='700 30px Poppins';x.fillText('Dost',104,52);x.fillStyle='#5a6a72';x.font='600 26px Poppins';x.fillText('Sent a reel 😂',104,90)};
 draw();
 const m=new T.Mesh(new T.PlaneGeometry(.42,.105),new T.MeshBasicMaterial({map:t,transparent:true}));g.add(m);
 g.set=k=>{m.material.opacity=min(1,k*1.6);g.visible=k>.02};return g
}
