// One bedroom, one teacher's room, a press, a bank strong room and one exam hall. Shots switch sets and move the camera.
import * as T from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {V,random,smoke,contact,motes,sparks,flow} from './effects.js';
import {makePerson} from './person.js';
import {std,add,wire,steel,chrome,dark,brass,black,red,cream,wood,ply,khaki,skin,hairM,sheet,miniSheet,phone,packet,clock,desk,chair,student,sign,qrPlane,lockers,cctv,lamp,books,folder,hand,canvasTex,drawChat,questionsFor,palm,gate} from './props.js';
const {sin,cos,PI,min,max}=Math;
const clamp=x=>min(1,max(0,x));
export async function makeWorld(renderer){
 const scene=new T.Scene(),L=new T.TextureLoader();
 const hdr=await new HDRLoader().loadAsync('/assets/sunset.hdr');hdr.mapping=T.EquirectangularReflectionMapping;const env=new T.PMREMGenerator(renderer).fromEquirectangular(hdr).texture;
 const surf={};
 await Promise.all([['plaster','blue_plaster_weathered',.55],['clay','clay_plaster',.5],['brick','brick_wall_001',.55],['cobble','cobblestone_floor_03',.42],['wood','oak_wood_planks',1.1]].map(async([k,n,s])=>{
  const [map,normalMap,arm]=await Promise.all(['Diffuse','nor_gl','arm'].map(x=>L.loadAsync(`/assets/${n}${x}.jpg`)));map.colorSpace=T.SRGBColorSpace;
  for(const t of [map,normalMap,arm]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2}
  surf[k]=(color=0xffffff,more={})=>new T.MeshStandardMaterial({map,normalMap,roughnessMap:arm,aoMap:arm,aoMapIntensity:.7,color,userData:{s},...more})}));
 function box(g,m,x,y,z,w,h,d,rx=0,ry=0,rz=0,round=0){const geo=round?new RoundedBoxGeometry(w,h,d,3,round):new T.BoxGeometry(w,h,d),s=m.userData.s;
  if(s){const {position:p,normal:n,uv}=geo.attributes;for(let i=0;i<p.count;i++){const X=Math.abs(n.getX(i))>.6,Y=Math.abs(n.getY(i))>.6;uv.setXY(i,((X?p.getZ(i):p.getX(i))+x)*s,((Y?p.getZ(i):p.getY(i))+(Y?z:y))*s)}}
  return add(g,geo,m,x,y,z,rx,ry,rz)}
 const G=()=>{const g=new T.Group();scene.add(g);return g};
 const rnd=random(88);
 const pane=(draw,w=256,h=256)=>{const {c,x,t}=canvasTex(w,h);draw(x,w,h);const m=add(new T.Group(),new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t}));return m};

 // ---------- Bedroom, night ----------
 const bedroom=G();
 box(bedroom,surf.wood(0xb59a86),0,-.05,-.4,5,.1,5.2);box(bedroom,surf.plaster(0x2f6a70),0,1.4,-1.9,5,2.8,.2);box(bedroom,surf.plaster(0x27605f),-2.45,1.4,.3,.2,2.8,4.6);
 box(bedroom,surf.wood(0x6b4a32),0,2.78,-1.78,5,.14,.1);
 // Window with moon, stars and sleeping buildings.
 const night=pane((x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1730');g.addColorStop(1,'#27405e');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#e9eef7';x.beginPath();x.arc(190,60,22,0,7);x.fill();x.fillStyle='#0a1730';x.beginPath();x.arc(200,52,19,0,7);x.fill();const r=random(3);x.fillStyle='#dfe8f5';for(let i=0;i<60;i++){x.globalAlpha=.3+r()*.7;x.fillRect(r()*w,r()*h*.6,1.6,1.6)}x.globalAlpha=1;x.fillStyle='#0b1220';for(let i=0;i<9;i++){const bw=14+r()*26,bh=40+r()*70;x.fillRect(i*30-8,h-bh,bw,bh);x.fillStyle=r()<.6?'#f3d27a':'#0b1220';for(let j=0;j<6;j++)if(r()<.35)x.fillRect(i*30-8+3+(j%2)*10,h-bh+6+Math.floor(j/2)*12,5,6);x.fillStyle='#0b1220'}});
 night.scale.set(.96,1.06,1);night.position.set(.95,1.5,-1.79);bedroom.add(night);
 for(const [x,y,w,h] of [[.95,2.05,1.08,.07],[.95,.95,1.08,.07],[.43,1.5,.07,1.16],[1.47,1.5,.07,1.16],[.95,1.5,1.0,.04],[.95,1.5,.04,1.1]])box(bedroom,surf.wood(0x4f3a2a),x,y,-1.77,w,h,.08);
 for(const s of [-1,1]){const cur=box(bedroom,std(0x3a4b5c,.95),.95+s*.72,1.5,-1.68,.22,1.5,.06,0,0,s*.06);cur.castShadow=true}
 box(bedroom,surf.wood(0x4f3a2a),.95,2.42,-1.74,1.7,.06,.14);
 // Bed with the head against the back wall.
 const bed=G();bedroom.add(bed);bed.position.set(-.7,0,-.85);
 for(const [x,z] of [[-.42,-.86],[.42,-.86],[-.42,.86],[.42,.86]])add(bed,new T.CylinderGeometry(.035,.045,.46,16),surf.wood(0x71401f),x,.23,z);
 for(const x of [-.42,.42])box(bed,surf.wood(0x7c4a28),x,.4,0,.06,.07,1.75);for(const z of [-.86,.86])box(bed,surf.wood(0x7c4a28),0,.4,z,.86,.07,.06);
 box(bed,surf.wood(0x6b3f22),0,.72,-.9,.95,.7,.06);box(bed,std(0xd9cdb4,.95),0,.47,0,.9,.1,1.7,0,0,0,.045);
 {const geo=new T.PlaneGeometry(1.02,1.1,46,46),p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.07+.016*sin(x*21)*sin(y*19)-Math.max(0,Math.abs(x)-.42)*2.4)}geo.computeVertexNormals();const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#2f4f78';x.fillRect(0,0,256,256);x.fillStyle='#e8dfc8';for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.beginPath();x.arc(16+i*32+(j%2)*16,16+j*32,3,0,7);x.fill()}const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;add(bed,geo,std(0xffffff,.96,0,{map:m,side:T.DoubleSide}),0,.47,.4,-PI/2)}
 box(bed,std(0xe9e2d2,.95),0,.56,-.66,.58,.12,.32,.12,0,0,.05);bed.add(contact(1.3,2.2,.7));
 // Bedside table, books, glass, charger, slippers, bag.
 const table0=G();bedroom.add(table0);table0.position.set(.25,0,-1.5);box(table0,surf.wood(0x6b4a32),0,.5,0,.42,.04,.42);for(const [x,z] of [[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])box(table0,surf.wood(0x6b4a32),x,.25,z,.04,.5,.04);
 const bks=books(4,11);bks.position.set(-.08,.52,0);bks.rotation.y=.2;table0.add(bks);
 add(table0,new T.CylinderGeometry(.035,.03,.1,20),std(0xcfe0e8,.05,.1,{transparent:true,opacity:.45}),.13,.57,.1);wire(table0,[[.05,.52,-.15],[.2,.52,-.1],[.22,.52,.15],[.05,.53,.05]],.003,black);
 const bedLamp=lamp();bedLamp.scale.setScalar(.6);bedLamp.position.set(.1,.5,-.14);table0.add(bedLamp);
 for(const s of [0,1])add(bedroom,new RoundedBoxGeometry(.09,.03,.24,2,.014),std(0x3a5a8a,.9),.05+s*.12,.015,-.55,-0,.3+s*.2);
 add(bedroom,new RoundedBoxGeometry(.3,.36,.14,2,.05),std(0x8a3a2a,.9),1.95,.18,-1.5,0,-.5);add(bedroom,new RoundedBoxGeometry(.32,.05,.16,2,.02),std(0x6a2a1a,.9),1.95,.4,-1.5,0,-.5);
 // Wall clock, a calendar with our logo and an exam timetable.
 const clockBed=clock(.15);clockBed.position.set(-.3,2.05,-1.78);bedroom.add(clockBed);
 {const c=document.createElement('canvas');c.width=256;c.height=360;const x=c.getContext('2d');x.fillStyle='#f3ead3';x.fillRect(0,0,256,360);x.fillStyle='#a92d1c';x.fillRect(0,0,256,120);const logo=new Image();logo.src='/assets/logo.jpg';await logo.decode();x.drawImage(logo,0,-22,256,169);x.textAlign='center';x.fillStyle='#403129';x.font='bold 26px Poppins';x.fillText('FEBRUARY',128,156);x.font='bold 60px Poppins';x.fillStyle='#a92d1c';x.fillText('16',128,230);x.font='14px Poppins';x.fillStyle='#403129';x.fillText('EXAM DAY · MATHEMATICS',128,262);x.font='13px Poppins';for(let i=0;i<31;i++)x.fillText(i+1,32+(i%7)*32,292+Math.floor(i/7)*22);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;add(bedroom,new T.PlaneGeometry(.36,.5),std(0xffffff,.8,0,{map:m}),1.75,1.75,-1.78)}
 {const c=document.createElement('canvas');c.width=300;c.height=220;const x=c.getContext('2d');x.fillStyle='#fffbe9';x.fillRect(0,0,300,220);x.fillStyle='#1c2233';x.font='bold 24px Poppins';x.fillText('TIMETABLE',16,34);x.strokeStyle='#1c2233';x.lineWidth=2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(16,56+i*26);x.lineTo(284,56+i*26);x.stroke()}x.font='15px Poppins';['MON  Maths','TUE  Science','WED  English','THU  Hindi','FRI  SST'].forEach((t,i)=>x.fillText(t,22,76+i*26));const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;add(bedroom,new T.PlaneGeometry(.32,.24),std(0xffffff,.8,0,{map:m}),1.32,1.55,-1.78,-.04)}
 box(bedroom,std(0x2a3a2a,.9),-2.2,1.0,-.7,.12,1.6,.7,0,0,.12);

 // ---------- Teacher's room ----------
 const studyRoom=G();
 box(studyRoom,surf.wood(0xb59a78),0,-.05,0,7,.1,4);box(studyRoom,surf.plaster(0xdcc79c),0,1.4,-1.75,7,2.8,.2);box(studyRoom,surf.plaster(0xcaae85),-3.4,1.4,.2,.2,2.8,4);
 box(studyRoom,surf.wood(0x6b4a32),0,2.78,-1.63,7,.14,.1);
 const day=pane((x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff6d8');g.addColorStop(1,'#ffd9a0');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#e9b86a';for(let i=0;i<5;i++){x.beginPath();x.arc(40+i*55,h-30-(i%2)*20,26,0,7);x.fill()}x.fillStyle='#fff3d0';x.fillRect(0,0,w,60)});
 day.scale.set(1.0,1.1,1);day.position.set(-2.2,1.55,-1.64);studyRoom.add(day);
 for(const [x,y,w,h] of [[-2.2,2.12,1.14,.07],[-2.2,.98,1.14,.07],[-2.76,1.55,.07,1.2],[-1.64,1.55,.07,1.2],[-2.2,1.55,1.06,.04],[-2.2,1.55,.04,1.14]])box(studyRoom,surf.wood(0x5a3f2b),x,y,-1.62,w,h,.08);
 // Bookshelf.
 const shelf=G();studyRoom.add(shelf);shelf.position.set(1.9,0,-1.55);for(const x of [-.6,.6])box(shelf,surf.wood(0x6b4a32),x,.95,0,.05,1.9,.32);for(const y of [.05,.5,.95,1.4,1.85])box(shelf,surf.wood(0x6b4a32),0,y,0,1.2,.04,.32);box(shelf,surf.wood(0x5a3f2b),0,1.9,.0,1.26,.06,.36);
 for(const y of [.07,.52,.97,1.42]){const r=random(y*97);let x=-.55;while(x<.5){const w=.035+r()*.03,h=.22+r()*.1,c=[0x8a3a2a,0x2d5b8a,0x3f7a4b,0xd3a232,0x5b4a8a,0x2d6f6a,0xe0d6c0][Math.floor(r()*7)];add(shelf,new T.BoxGeometry(w,h,.2),std(c,.8),x+w/2,y+.02+h/2,0);x+=w+.006}}
 {const c=document.createElement('canvas');c.width=400;c.height=280;const x=c.getContext('2d');x.fillStyle='#f6f1e2';x.fillRect(0,0,400,280);x.strokeStyle='#8a7a5a';x.lineWidth=8;x.strokeRect(14,14,372,252);x.fillStyle='#1c2233';x.textAlign='center';x.font='bold 26px Poppins';x.fillText('CERTIFICATE',200,80);x.font='16px Poppins';x.fillText('Best Teacher · 2019',200,120);x.beginPath();x.arc(200,190,36,0,7);x.fillStyle='#c9a44a';x.fill();const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;add(studyRoom,new T.PlaneGeometry(.5,.35),std(0xffffff,.8,0,{map:m}),.9,1.95,-1.63)}
 // Desk unit: table, lamp, cup, pen jar, syllabus card, the paper and a pen.
 const deskUnit=G();studyRoom.add(deskUnit);
 box(deskUnit,surf.wood(0xb59a78),0,.75,0,1.5,.05,.68);for(const x of [-.68,.68])for(const z of [-.27,.27])box(deskUnit,surf.wood(0x7b4c2c),x,.37,z,.06,.74,.06);box(deskUnit,surf.wood(0x7b4c2c),0,.68,.29,1.36,.08,.03);
 box(deskUnit,surf.wood(0x7b4c2c),.95,.38,-.1,.5,.72,.5,0,0,0,.01);box(deskUnit,std(0x5a4030,.7),.95,.5,.155,.44,.02,.02);const dl=sign('BACKUP SETS',{w:.34,h:.08,bg:'#f3ead3',fg:'#1c2233',size:60});dl.position.set(.95,.6,.16);deskUnit.add(dl);
 const deskLamp=lamp();deskLamp.position.set(-.55,.775,-.2);deskLamp.rotation.y=.3;deskUnit.add(deskLamp);
 add(deskUnit,new T.CylinderGeometry(.05,.045,.09,22),cream,.52,.82,-.14);add(deskUnit,new T.TorusGeometry(.035,.008,8,22),cream,.585,.82,-.14,0,PI/2);add(deskUnit,new T.CylinderGeometry(.044,.044,.002,22),std(0x4a2a14,.3),.52,.866,-.14);
 add(deskUnit,new T.CylinderGeometry(.04,.04,.1,18),std(0x2f5f58,.5),.45,.825,-.26);for(let i=0;i<5;i++)add(deskUnit,new T.CylinderGeometry(.004,.004,.16,8),i%2?std(0xc62c1d,.4):std(0x1d3a8a,.4),.43+(i%3)*.02,.9,-.27+Math.floor(i/3)*.02,(i-2)*.12);
 for(let i=0;i<6;i++)add(deskUnit,new T.PlaneGeometry(.21,.297),std(0xe9e2d0,.95),-.5,.776+i*.0012,.22,0,0,(i%2?1:-1)*.05).rotation.x=-PI/2;
 const syllabus=(()=>{const c=document.createElement('canvas');c.width=512;c.height=360;const x=c.getContext('2d');x.fillStyle='#fff7dc';x.fillRect(0,0,512,360);x.fillStyle='#1c2233';x.font='bold 44px Poppins';x.fillText('SYLLABUS',28,60);x.strokeStyle='#1c2233';x.lineWidth=3;x.beginPath();x.moveTo(28,80);x.lineTo(484,80);x.stroke();x.font='700 34px Noto';x.fillText('Subject: Hera Pheri (2000)',28,140);x.font='700 28px Noto';x.fillStyle='#b5281c';x.fillText('Sequel shamil nahi hai.',28,196);x.font='700 24px Poppins';x.fillStyle='#1c2233';x.fillText('Chapters: 1-10  ·  Full film',28,250);x.fillText('Sample questions: 10',28,290);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
 const syl=add(deskUnit,new T.PlaneGeometry(.2,.14),std(0xffffff,.9,0,{map:syllabus}),.4,.777,.2,0,0,-PI/2);syl.rotation.x=-PI/2;syl.rotation.z=-.25;
 const heroSheet=sheet();deskUnit.add(heroSheet);heroSheet.rotation.x=-PI/2;
 const pen=new T.Group();add(pen,new T.CylinderGeometry(.005,.005,.14,12),std(0x1d3a8a,.35),0,0,0);add(pen,new T.ConeGeometry(.005,.02,12),brass,0,-.08,0,PI);add(pen,new T.BoxGeometry(.003,.04,.006),brass,0,.05,.006);pen.rotation.set(PI/2-.35,0,.3);deskUnit.add(pen);
 const redpen=pen.clone();redpen.children[0].material=std(0xc62c1d,.35);redpen.children[1].visible=false;deskUnit.add(redpen);redpen.visible=false;
 // Three folders for the random pick.
 const pick=G();deskUnit.add(pick);const folders=[0xb5281c,0x2d5b8a,0x3f7a4b].map((c,i)=>{const f=folder(c);f.position.set(-.3+i*.3,.778,.05);pick.add(f);return f});
 const setLabel=(f,text)=>{const l=f.userData.label;l.children[1].material.map=null;const {c,x,t:tx}=canvasTex(128,96);x.fillStyle='#fff';x.fillRect(0,0,128,96);x.fillStyle='#222';x.font='bold 44px Poppins';x.textAlign='center';x.fillText(text,64,64);tx.colorSpace=T.SRGBColorSpace;l.children[1].material.map=tx;l.children[1].material.color.set(0xffffff);l.children[1].material.needsUpdate=true};
 for(const f of folders){f.userData.setText=t=>setLabel(f,t);const l=f.userData.label;l.children[1].material.map=null;f.userData.setText=text=>{const {c,x,t:tx}=canvasTex(128,96);x.fillStyle='#fff';x.fillRect(0,0,128,96);x.fillStyle='#222';x.font='bold 44px Poppins';x.textAlign='center';x.fillText(text,64,64);tx.colorSpace=T.SRGBColorSpace;l.children[1].material.map=tx;l.children[1].material.color.set(0xffffff);l.children[1].material.needsUpdate=true}}
 folders.forEach((f,i)=>f.userData.setText('SET '+('ABC'[i])));
 // Two more desks with teachers for the wide shot.
 const rowDesks=G();studyRoom.add(rowDesks);for(const x of [-.78,.78]){const d=desk();d.scale.set(1.35,1,1.15);d.position.set(x,0,-.56);rowDesks.add(d);const l=lamp();l.position.set(x-.42,.755,-.74);l.scale.setScalar(.8);rowDesks.add(l);const s=sheet({set:x<0?'B':'C'});s.position.set(x+.04,.757,-.53);s.rotation.x=-PI/2;s.rotation.z=.1;rowDesks.add(s);const f=folder(x<0?0x2d5b8a:0x3f7a4b);f.position.set(x+.36,.757,-.72);f.rotation.set(0,.4,0);setLabel(f,'SET '+(x<0?'B':'C'));rowDesks.add(f)}
 const chair0=chair();chair0.position.set(0,0,-.62);chair0.rotation.y=PI;studyRoom.add(chair0);

 // ---------- Printing press ----------
 const press=G();
 box(press,surf.cobble(0x6e6e68),0,-.05,-.5,6,.1,6);box(press,surf.clay(0x9c9078),0,1.5,-2.6,6,3,.2);box(press,surf.clay(0x948872),-3,1.5,-.3,.2,3,5);box(press,surf.clay(0x948872),3,1.5,-.3,.2,3,5);box(press,std(0x3a3a3a,.9),0,2.98,-.3,6,.1,5);
 const machine=G();press.add(machine);machine.position.set(0,0,-1.35);add(machine,new RoundedBoxGeometry(2.6,1.0,.9,3,.04),std(0x3d5a4c,.5,.5),0,.55,0);add(machine,new RoundedBoxGeometry(2.4,.3,.7,3,.03),std(0x2f463a,.5,.5),0,1.15,0);
 const rollers=[];for(const z of [-.2,.2]){const r=add(machine,new T.CylinderGeometry(.1,.1,2.3,24),z<0?steel:black,0,1.36,z,0,0,PI/2);rollers.push(r)}
 for(const x of [-1.15,1.15])add(machine,new T.BoxGeometry(.08,.34,.5),std(0x2f463a,.5,.5),x,1.3,0);
 const panel=add(machine,new T.BoxGeometry(.5,.3,.04),std(0x1f2a2a,.6),.9,.75,.46,-.2);for(let i=0;i<4;i++)add(machine,new T.SphereGeometry(.014,10,8),new T.MeshBasicMaterial({color:new T.Color(i<3?.14:2.2,i<3?1.5:.22,.12)}),.72+i*.12,.8,.49);
 for(let i=0;i<7;i++)add(machine,new T.PlaneGeometry(.21,.297),std(0xe9e2d0,.95),-.5,1.32+i*.0012,0,0,0,0).rotation.x=-PI/2;
 // Conveyor with freshly printed sheets.
 const belt=G();press.add(belt);add(belt,new T.BoxGeometry(.6,.03,2.4),black,-.75,.78,.6);for(const z of [-.5,1.7])add(belt,new T.CylinderGeometry(.06,.06,.6,16),steel,-.75,.78,z,0,0,PI/2);for(const x of [-1.0,-.5])for(const z of [-.4,.3,1.0,1.6])add(belt,new T.BoxGeometry(.03,.74,.03),steel,x,.37,z);
 const miniTex=heroSheet.userData.texture;const beltSheets=[];for(let i=0;i<6;i++){const m=miniSheet(miniTex,.17);m.rotation.x=-PI/2;m.position.set(-.75,.8,-.4+i*.4);belt.add(m);beltSheets.push(m)}
 const outTable=G();press.add(outTable);outTable.position.set(-.75,0,1.95);box(outTable,surf.wood(0xb59a78),0,.75,0,1.0,.05,.7);for(const x of [-.42,.42])for(const z of [-.27,.27])box(outTable,surf.wood(0x7b4c2c),x,.37,z,.06,.74,.06);
 const stack=[];for(let i=0;i<14;i++){const m=miniSheet(miniTex,.17);m.rotation.x=-PI/2;m.position.set(0,.776+i*.0015,0);outTable.add(m);stack.push(m)}
 // Packing table: tape, seal strips and a finished packet.
 const pack=G();press.add(pack);pack.position.set(1.6,0,.9);box(pack,surf.wood(0xb59a78),0,.75,0,1.0,.05,.7);for(const x of [-.42,.42])for(const z of [-.27,.27])box(pack,surf.wood(0x7b4c2c),x,.37,z,.06,.74,.06);
 for(let i=0;i<10;i++)add(pack,new T.PlaneGeometry(.21,.297),std(0xe9e2d0,.95),-.2,.776+i*.0015,.05,0,0,0).rotation.x=-PI/2;
 const tape=add(pack,new T.TorusGeometry(.042,.014,10,26),std(0xd8c89c,.35,.1,{transparent:true,opacity:.85}),.12,.8,-.22);tape.rotation.x=PI/2;add(pack,new T.CylinderGeometry(.02,.02,.05,14),std(0xb08a5c,.8),.12,.8,-.22);
 const packPacket=packet();packPacket.position.set(.2,.8,.1);packPacket.rotation.y=-.4;pack.add(packPacket);packPacket.visible=false;
 const doorSign=sign('AUTHORIZED|PERSONNEL ONLY',{w:.7,h:.36,bg:'#b5281c',size:70});doorSign.position.set(-1.9,1.8,-2.49);press.add(doorSign);
 for(const x of [-2.35,-1.45])box(press,surf.wood(0x4a3a2a),x,1.05,-2.55,.08,2.1,.1);box(press,surf.wood(0x4a3a2a),-1.9,2.12,-2.55,1.0,.08,.1);
 const lockerRow=lockers(5);lockerRow.position.set(-2.85,0,-.3);lockerRow.rotation.y=PI/2;press.add(lockerRow);const ph=sign('PHONES|HERE',{w:.4,h:.2,bg:'#f3ead3',fg:'#1c2233',size:70});ph.position.set(-2.82,1.4,-.3);ph.rotation.y=PI/2;press.add(ph);
 const noPhone=sign('NO PHONE BEYOND THIS POINT',{w:.9,h:.14,bg:'#b5281c',size:56});noPhone.position.set(-2.6,1.78,-1.3);noPhone.rotation.y=PI/2;press.add(noPhone);
 for(const [x,z,ry] of [[-2.85,-2.3,PI/2*.75],[2.85,-2.3,-PI/2*.75]]){const c=cctv();c.position.set(x,2.7,z);c.rotation.y=ry;press.add(c)}
 for(const x of [-1.6,0,1.6]){add(press,new T.CylinderGeometry(.02,.02,.5,10),black,x,2.7,-.3);add(press,new T.ConeGeometry(.2,.16,24,1,true),std(0x2f463a,.5,.3,{side:T.DoubleSide}),x,2.42,-.3);add(press,new T.SphereGeometry(.04,12,10),new T.MeshBasicMaterial({color:new T.Color(3,2.3,1.3)}),x,2.4,-.3)}

 // ---------- Van interior at night ----------
 const van=G();box(van,std(0x2b2d33,.9),0,-.03,0,1.8,.06,1.6);box(van,std(0x34363e,.9),0,.6,-.8,1.8,1.2,.06);box(van,std(0x303239,.9),-.9,.6,0,.06,1.2,1.6);box(van,std(0x303239,.9),.9,.6,0,.06,1.2,1.6);
 const trunk=G();van.add(trunk);trunk.position.set(0,.0,-.1);add(trunk,new RoundedBoxGeometry(.62,.3,.42,2,.02),std(0x7b838a,.4,.8),0,.15,0);const lid=new T.Group();trunk.add(lid);lid.position.set(0,.3,-.21);add(lid,new RoundedBoxGeometry(.62,.03,.42,2,.01),std(0x7b838a,.4,.8),0,.015,.21);lid.rotation.x=-1.1;
 const vanPackets=[];for(const [x,z,r] of [[-.16,.02,.1],[.17,.03,-.2],[.02,-.12,.5]]){const p=packet({w:.26,d:.2,h:.035});p.position.set(x,.33,z);p.rotation.y=r;trunk.add(p);vanPackets.push(p)}
 const darkHand=hand(0x34343c);darkHand.position.set(.75,.62,-.1);darkHand.rotation.set(-1.2,-PI/2,0);van.add(darkHand);
 const torch=new T.SpotLight(0xfff2d0,0,4,.42,.5,1.2);torch.position.set(-.7,1.3,.6);van.add(torch);van.add(torch.target);torch.target.position.set(0,.3,-.1);
 // Van body, wheels and open rear doors — only the outside is drawn, so the cargo interior stays clear.
 const shellMat=std(0xe9e7e0,.5,.2);
 for(const s2 of [-1,1])box(van,shellMat,s2*.965,.74,-.32,.05,1.5,2.4);
 box(van,shellMat,0,1.47,-.32,1.94,.06,2.4);box(van,shellMat,0,.02,-.32,1.94,.08,2.4);
 box(van,shellMat,0,.74,-1.5,1.94,1.5,.06);box(van,shellMat,0,1.42,.86,1.94,.16,.06);box(van,shellMat,0,.06,.86,1.94,.12,.06);
 for(const s2 of [-1,1])box(van,shellMat,s2*.905,.74,.86,.13,1.5,.06);
 box(van,shellMat,0,.55,-1.95,1.8,1.1,1.0);box(van,shellMat,0,1.12,-1.5,1.86,.5,.5);
 for(const s2 of [-1,1])box(van,std(0xb5281c,.6),s2*.992,.98,-.32,.02,.3,2.36);
 for(const [x,z] of [[-.86,1.02],[.86,1.02],[-.86,-1.62],[.86,-1.62]]){
  add(van,new T.CylinderGeometry(.31,.31,.2,20),std(0x24262a,.85),x,.31,z,0,0,PI/2);
  add(van,new T.CylinderGeometry(.13,.13,.22,14),std(0x9aa0a6,.4,.8),x,.31,z,0,0,PI/2)}
 for(const s2 of [-1,1]){const d=new T.Group();d.position.set(s2*.97,.05,.79);d.rotation.y=-s2*2.75;van.add(d);
  box(d,shellMat,s2*-.45,.72,0,.9,1.44,.05);box(d,std(0xb5281c,.7),s2*-.45,.72,-.03,.88,.4,.02)}
 box(van,std(0xb5281c,.6),0,.62,-1.96,1.82,.22,1.02);
 box(van,std(0x2a2c31,.85),0,1.5,-.32,1.9,.06,2.36);
 for(const s2 of [-1,1])add(van,new T.BoxGeometry(.34,.14,.05),new T.MeshBasicMaterial({color:new T.Color(5,4.4,3.4)}),s2*.62,.66,-2.46);
 add(van,new T.BoxGeometry(1.7,.1,.05),std(0x2a2c31,.8),0,.42,-2.46);
 // Street: asphalt, lane paint, kerbs, a far wall, sodium lamps and trees.
 const street=G();van.add(street);
 box(street,std(0x24262b,.96),0,-.07,5,15,.08,16);
 for(let z=-2;z<12;z+=2.4)box(street,std(0xcfc9b4,.8),0,.002,z,1.9,.014,.14);
 for(const x of [-3.4,3.4]){box(street,std(0x8d8578,.95),x,.05,5,.5,.12,16)}
 for(const x of [-4.2,4.2])box(street,std(0x6b6357,.96),x,1.5,7,3.4,3,3);
 for(const [x,z] of [[-3.0,-1.0],[3.0,4.0],[-3.0,8.5]]){
  const p=new T.Group();p.position.set(x,0,z);street.add(p);
  add(p,new T.CylinderGeometry(.05,.08,5.2,10),std(0x8a9096,.5,.7),0,2.6,0);
  add(p,new T.BoxGeometry(1.0,.06,.06),std(0x8a9096,.5,.7),.46,5.14,0);
  add(p,new T.BoxGeometry(.36,.09,.18),new T.MeshBasicMaterial({color:new T.Color(4,3.2,2.1)}),.9,5.08,0);
  const l=new T.PointLight(0xffd9a0,16,10,1.6);l.position.set(.9,4.9,0);p.add(l)}
 for(const [x,z,h] of [[-4.4,1.5,3.2],[-4.4,7.0,2.7],[4.4,9.5,3.0]]){
  add(street,new T.CylinderGeometry(.12,.19,h,8),std(0x7a5a38,.92),x,h/2,z);
  const leaf=new T.MeshStandardMaterial({color:0x2f6b34,roughness:.9});
  for(let i=0;i<3;i++){const q=new T.Mesh(new T.SphereGeometry(.85-i*.12,10,8),leaf);q.position.set(x+(i-1)*.35,h+.2-i*.25,z+(i%2)*.3);street.add(q)}}

 // ---------- Bank strong room ----------
 const bank=G();box(bank,surf.cobble(0x5f5d57),0,-.05,0,3.6,.1,3);box(bank,surf.clay(0x9b988c),0,1.35,-1.35,3.6,2.7,.2);box(bank,surf.clay(0x918e82),-1.8,1.35,.2,.2,2.7,3.2);box(bank,surf.clay(0x918e82),1.8,1.35,.2,.2,2.7,3.2);box(bank,std(0x4a4842,.9),0,2.7,.2,3.6,.1,3.2);
 const racks=G();bank.add(racks);const bankPackets=[];
 for(const cx of [-.95,.15]){for(const x of [cx-.45,cx+.45])for(const z of [-1.1,-.75])box(racks,std(0x5f6b73,.5,.6),x,.9,z,.04,1.8,.04);for(const y of [.3,.8,1.3])box(racks,std(0x6f7c85,.45,.6),cx,y,-.92,.96,.03,.4);for(const y of [.3,.8,1.3])for(let i=0;i<3;i++){const p=packet({w:.26,d:.2,h:.035});p.position.set(cx-.3+i*.3,y+.02+(i%2)*.035,-.92);p.rotation.y=(i-1)*.06;racks.add(p);bankPackets.push(p);if(i%2){const p2=packet({w:.26,d:.2,h:.035});p2.position.set(cx-.3+i*.3,y+.055,-.92);p2.rotation.y=.04;racks.add(p2)}}}
 const almirah=G();bank.add(almirah);almirah.position.set(1.3,0,-1.0);add(almirah,new T.BoxGeometry(.6,1.7,.45),std(0x4e5a62,.45,.7),0,.85,0);const doorL=new T.Group(),doorR=new T.Group();almirah.add(doorL,doorR);doorL.position.set(-.3,0,.22);doorR.position.set(.3,0,.22);
 add(doorL,new T.BoxGeometry(.3,1.62,.02),std(0x5f6b73,.45,.7),.15,.85,0);add(doorR,new T.BoxGeometry(.3,1.62,.02),std(0x5f6b73,.45,.7),-.15,.85,0);add(doorL,new T.BoxGeometry(.02,.14,.02),chrome,.27,.9,.02);add(doorR,new T.BoxGeometry(.02,.14,.02),chrome,-.27,.9,.02);doorR.rotation.y=-1.6;
 for(const y of [.3,.8,1.3])for(let i=0;i<2;i++){const p=packet({w:.26,d:.2,h:.035});p.position.set(-.14+i*.28,y+.02,-.02);almirah.add(p);bankPackets.push(p)}
 const vault=new T.Group();bank.add(vault);vault.position.set(1.72,1.05,.2);vault.rotation.y=-PI/2;add(vault,new T.TorusGeometry(.42,.09,14,48),std(0x6f7c85,.35,.8));add(vault,new T.CylinderGeometry(.36,.36,.08,48),std(0x5a666e,.4,.8),0,0,0,PI/2);add(vault,new T.TorusGeometry(.12,.025,10,32),chrome,0,0,.06);for(let i=0;i<6;i++){const a=i*PI/3;add(vault,new T.BoxGeometry(.03,.18,.03),chrome,.2*cos(a),.2*sin(a),.06,0,0,a)}
 const counter=G();bank.add(counter);counter.position.set(-.6,0,-.1);box(counter,surf.wood(0x7b6a52),0,.75,0,1.1,.05,.6);for(const x of [-.48,.48])for(const z of [-.22,.22])box(counter,surf.wood(0x5a4a38),x,.37,z,.06,.74,.06);
 const register=books(2,5);register.scale.set(1.3,1,1.1);register.position.set(.3,.775,-.1);counter.add(register);
 const counterPacket=packet();counterPacket.position.set(-.15,.8,.05);counterPacket.rotation.y=.15;counter.add(counterPacket);
 add(bank,new T.CylinderGeometry(.02,.02,.4,10),black,0,2.5,.2);add(bank,new T.SphereGeometry(.06,14,10),new T.MeshBasicMaterial({color:new T.Color(3,2.2,1.2)}),0,2.28,.2);
 {const c=cctv();c.position.set(-1.6,2.4,-1.2);c.rotation.y=PI/4;bank.add(c)}
 const guard=chair();guard.position.set(1.2,0,.9);guard.rotation.y=-2.2;bank.add(guard);

 // ---------- Exam hall ----------
 const hall=G();
 box(hall,surf.wood(0xc2a984),0,-.05,-1.2,5.4,.1,7);box(hall,surf.plaster(0xe2d6ae),0,1.5,-4.7,5.4,3,.2);box(hall,surf.plaster(0xd8cba4),-2.7,1.5,-1.2,.2,3,7);box(hall,surf.plaster(0xd8cba4),2.7,1.5,-1.2,.2,3,7);box(hall,std(0xe8e2d2,.9),0,2.98,-1.2,5.4,.1,7);
 // Back wall with the door the packets came through, so close shots have a background.
 // Back wall built around a real doorway, so the courtyard outside shows through it.
 for(const [x,w] of [[-.85,3.7],[2.35,.7]])box(hall,surf.plaster(0xe2d6ae),x,1.5,2.28,w,3,.2);
 box(hall,surf.plaster(0xe2d6ae),1.5,2.56,2.28,1.0,.88,.2);
 for(const x of [1.0,2.0])box(hall,surf.wood(0x8a6a4a),x,1.05,2.28,.08,2.1,.24);
 box(hall,surf.wood(0x8a6a4a),1.5,2.12,2.28,1.08,.08,.24);
 const doorLeaf=new T.Group();hall.add(doorLeaf);doorLeaf.position.set(2.0,0,2.2);doorLeaf.rotation.y=1.85;
 box(doorLeaf,surf.wood(0x8a6a4a),-.5,1.05,0,1.0,2.1,.06);box(doorLeaf,std(0xe8e2d2,.9),-.5,1.05,-.035,.86,1.96,.02);add(doorLeaf,new T.SphereGeometry(.03,12,8),brass,-.86,1.05,-.07);
 const yardPane=(x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(0,'#7fb8e0');g.addColorStop(.5,'#cfe6f2');g.addColorStop(.5,'#e8dcc0');g.addColorStop(.78,'#e8dcc0');g.addColorStop(.78,'#9c9282');x.fillStyle=g;x.fillRect(0,0,a,b);
  x.fillStyle='#f2e6c8';x.fillRect(a*.06,b*.30,a*.34,b*.26);x.fillRect(a*.52,b*.34,a*.30,b*.22);
  x.fillStyle='#8a7a5a';for(let i=0;i<3;i++){x.fillRect(a*.10+i*a*.10,b*.36,a*.05,b*.07);x.fillRect(a*.56+i*a*.08,b*.40,a*.04,b*.06)}
  x.fillStyle='#4f8a44';for(let i=0;i<5;i++){x.beginPath();x.arc(a*(.12+i*.19),b*.56,b*.13,0,7);x.fill()}
  x.fillStyle='#3f7a3a';for(let i=0;i<4;i++){x.beginPath();x.arc(a*(.2+i*.2),b*.62,b*.10,0,7);x.fill()}};
 for(const x of [-1.6,-.3]){const w=pane(yardPane);w.scale.set(.9,1.1,1);w.position.set(x,1.7,2.16);w.rotation.y=PI;hall.add(w);box(hall,surf.wood(0x5a3f2b),x,1.7,2.14,1.0,.06,.06);box(hall,surf.wood(0x5a3f2b),x,1.7,2.14,.06,1.2,.06)}box(hall,surf.wood(0x6b4a32),0,.5,-4.68,5.4,.9,.03);
 {const c=document.createElement('canvas');c.width=1024;c.height=460;const x=c.getContext('2d');x.fillStyle='#22392f';x.fillRect(0,0,1024,460);const r=random(21);x.globalAlpha=.08;for(let i=0;i<500;i++){x.fillStyle='#fff';x.fillRect(r()*1024,r()*460,20+r()*80,2)}x.globalAlpha=1;x.fillStyle='#e9e9d8';x.font='bold 54px Poppins';x.fillText('CLASS X  ·  MATHEMATICS',60,90);x.font='34px Poppins';x.fillText('10:30 am  —  1:30 pm',60,160);x.fillText('Write your question paper code on the answer book.',60,230);x.font='30px Poppins';x.fillText('Mobile phones are not allowed in the hall.',60,300);x.font='bold 70px Poppins';x.fillText('a² + b² = c²',640,400);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(hall,new T.PlaneGeometry(2.6,1.17),std(0xffffff,.85,0,{map:t}),0,1.5,-4.58)}
 box(hall,surf.wood(0x8a6a4a),0,.9,-4.6,2.7,.05,.12);
 const clockHall=clock(.2);clockHall.position.set(0,2.5,-4.58);hall.add(clockHall);
 for(const z of [-3.4,-2.1,-.8]){const w=pane(yardPane);w.scale.set(1.0,1.2,1);w.position.set(-2.68,1.6,z);w.rotation.y=PI/2;hall.add(w);for(const [y,h,dy] of [[2.24,.08,0],[.96,.08,0]])box(hall,surf.wood(0x5a3f2b),-2.66,y,z,.08,h,1.16);for(const dz of [-.56,.56])box(hall,surf.wood(0x5a3f2b),-2.66,1.6,z+dz,.08,1.3,.07);box(hall,surf.wood(0x5a3f2b),-2.66,1.6,z,.08,1.2,.04)}
 box(hall,surf.wood(0x5a3f2b),2.66,1.1,-3.6,.08,2.2,1.0);add(hall,new T.SphereGeometry(.03,12,8),brass,2.6,1.1,-3.2);
 for(const z of [-3.4,-1.2,1.0]){add(hall,new T.BoxGeometry(1.2,.04,.1),std(0xf4f4f0,.4),0,2.93,z);add(hall,new T.BoxGeometry(1.1,.05,.14),new T.MeshBasicMaterial({color:new T.Color(2.4,2.4,2.1)}),0,2.9,z)}
 for(const x of [-1.3,1.3]){add(hall,new T.CylinderGeometry(.02,.02,.4,10),std(0x8a8a8a,.4,.8),x,2.78,-1.2);add(hall,new T.CylinderGeometry(.1,.1,.06,20),std(0x8a8a8a,.4,.8),x,2.56,-1.2);for(let i=0;i<3;i++)add(hall,new T.BoxGeometry(.5,.01,.12),std(0xb9b39a,.5,.3),x+.3*cos(i*2.1),2.56,-1.2+.3*sin(i*2.1),0,-i*2.1)}
 const seats=G();hall.add(seats);const dummies=[];for(const [x,z] of [[-1.25,-1.6],[1.25,-1.6],[-1.25,-2.6],[1.25,-2.6],[-1.25,-3.5],[1.25,-3.5]]){const d=desk();d.position.set(x,0,z);seats.add(d);const c=chair();c.position.set(x,0,z+.5);seats.add(c);
  const s=student(0,{uniform:true,skin:[0xc98d63,0x8a5a34,0xb87a52,0xa06a44,0xd09a6a,0x9a6238][dummies.length%6]});s.position.set(x,0,z+.5);seats.add(s);dummies.push(s)}
 {const c=document.createElement('canvas');c.width=520;c.height=360;const x=c.getContext('2d');x.fillStyle='#b98b52';x.fillRect(0,0,520,360);
  x.strokeStyle='#7a4f22';x.lineWidth=14;x.strokeRect(7,7,506,346);
  x.fillStyle='#fdfaf0';x.fillRect(28,26,150,110);x.fillRect(196,26,150,110);x.fillRect(364,26,128,110);
  x.fillStyle='#fdfaf0';x.fillRect(28,156,214,176);x.fillRect(262,156,230,176);
  x.fillStyle='#2b3a44';x.font='700 22px Poppins';x.fillText('EXAM HALL',44,64);x.fillText('RULES',44,92);
  x.font='600 15px Poppins';x.fillText('10:00 reporting',44,120);x.fillText('No phones',210,64);x.fillText('Admit card',210,92);x.fillText('compulsory',210,118);x.fillText('SET A / B',378,64);x.fillText('do not open',378,92);
  x.font='700 20px Poppins';x.fillText('SEATING PLAN',44,186);x.font='600 15px Poppins';['A1 - A12  Row 1','B1 - B12  Row 2','C1 - C12  Row 3'].forEach((t,i)=>x.fillText(t,44,214+i*30));
  x.font='700 20px Poppins';x.fillText('WATER',278,186);x.font='600 15px Poppins';x.fillText('only outside',278,214);
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;add(hall,new T.PlaneGeometry(1.15,.8),std(0xffffff,.85,0,{map:m}),2.58,1.55,-.9,-PI/2)}
 {const wc=new T.Group();wc.position.set(2.2,0,1.5);hall.add(wc);box(wc,std(0xdfe6e8,.6),0,.5,0,.34,.9,.34);box(wc,std(0x9fc4d8,.4),0,.96,0,.3,.1,.3);
  add(wc,new T.CylinderGeometry(.05,.05,.12,12),std(0x9fc4d8,.3),0,1.06,0);box(wc,std(0x2a3a44,.6),.1,.62,.18,.05,.12,.06)}
 for(const x of [-.33,.33]){const d=desk();d.position.set(x,0,-1.6);seats.add(d);const c=chair();c.position.set(x,0,-1.1);seats.add(c)}
 const setA=sheet({w:.15,h:.212,set:'A'}),setB=sheet({w:.15,h:.212,set:'B'});setA.userData.draw({set:'A',questions:questionsFor('A')});setB.userData.draw({set:'B',questions:questionsFor('B')});seats.add(setA,setB);setA.rotation.x=setB.rotation.x=-PI/2;
 const setSeal=new T.Group();add(setSeal,new T.BoxGeometry(.16,.002,.03),red);add(setSeal,new T.PlaneGeometry(.1,.012),new T.MeshBasicMaterial({color:0xffffff}));seats.add(setSeal);
 for(const x of [-.78,.78]){const s=student(x<0?0x6b8fb3:0xa33a2a);s.position.set(x,0,-4.0);s.rotation.y=PI;seats.add(s)}
 const hallPacket=packet({w:.3,d:.22,h:.04});hall.add(hallPacket);

 // ---------- Courtyard outside the hall door ----------
 const yard=G();hall.add(yard);
 box(yard,std(0x8b8375,.96),0,-.03,8.9,16,.06,13.2);
 box(yard,std(0xa89c86,.96),1.5,.005,7.4,1.5,.02,10.2);
 for(let z=3.4;z<12.4;z+=1.1)box(yard,std(0xa89d88,.96),1.5,.012,z,1.5,.012,.05);
 for(const x of [-6.0,6.4])box(yard,std(0xc3ae86,.96),x,.45,8.9,.3,.9,13.2);
 box(yard,std(0xc3ae86,.96),0,.55,15.2,16,1.1,.3);
 for(const x of [-6.2,6.6])box(yard,std(0xb59c74,.96),x,.7,15.2,.5,1.4,.5);
 {const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#5aa0dc');g.addColorStop(.55,'#a8d2ee');g.addColorStop(1,'#e8f2f6');x.fillStyle=g;x.fillRect(0,0,512,512);
  const r=random(31);x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<16;i++){const cx=r()*512,cy=40+r()*220,s=30+r()*46;
   for(let j=0;j<5;j++){x.beginPath();x.ellipse(cx+(j-2)*s*.42,cy+(j%2)*s*.12,s*.42,s*.2,0,0,7);x.fill()}}
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;
  add(yard,new T.PlaneGeometry(26,13),new T.MeshBasicMaterial({map:m}),0,6.0,16.4)}
 {const c=document.createElement('canvas');c.width=1024;c.height=320;const x=c.getContext('2d');
  x.fillStyle='#17544a';x.fillRect(0,0,1024,320);x.strokeStyle='#e6d5a4';x.lineWidth=10;x.strokeRect(14,14,996,292);
  x.textAlign='center';x.fillStyle='#f6eed8';x.font='800 104px Baloo';x.fillText('परीक्षा केंद्र',512,136);
  x.fillStyle='#ffd98a';x.font='700 50px Poppins';x.fillText('SARASWATI VIDYA MANDIR · CLASS X',512,208);
  x.fillStyle='#bfe0d4';x.font='600 42px Poppins';x.fillText('EXAM CENTRE',512,266);
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;
  add(yard,new T.PlaneGeometry(2.1,.66),new T.MeshBasicMaterial({map:m}),1.5,2.62,2.42)}
 for(const x of [-1.6,-.3]){box(yard,std(0x2b3a44,.7),x,1.55,2.4,1.0,1.24,.05);for(const [dx,dy,w,h] of [[0,0,1.12,.08],[0,0,.08,1.32],[0,.62,1.12,.08],[0,-.62,1.12,.08]])box(yard,std(0xe6dcc4,.9),x+dx,1.55+dy,2.43,w,h,.05)}
 const pl1=palm(3.4,7);pl1.position.set(-2.75,0,5.0);yard.add(pl1);
 const pl2=palm(3.0,11);pl2.position.set(3.6,0,6.6);yard.add(pl2);
 const pl3=palm(2.6,17);pl3.position.set(-4.2,0,9.4);yard.add(pl3);
 const g=gate(3.1,1.95);g.position.set(1.5,0,12.4);yard.add(g);
 for(const [x,z,ry,sk] of [[-1.55,5.2,.5,0xc98d63],[3.5,5.9,-2.7,0x8a5a34],[.35,6.9,2.9,0xb87a52],[-3.3,7.6,1.2,0xa06a44],[2.6,8.8,-1.9,0xd09a6a],[-.6,9.6,2.2,0xc98d63]]){const st=student(0,{uniform:true,skin:sk});st.position.set(x,0,z);st.rotation.y=ry;yard.add(st)}
 for(const x of [-2.2,-.9,2.6])box(yard,std(0xd9d2c0,.95),x,3.16,2.3,1.1,.34,.34);
 box(yard,std(0xcfd8dc,.85),-2.2,3.62,2.3,.9,.62,.9);add(yard,new T.CylinderGeometry(.06,.06,.5,10),std(0x9aa4a8,.6),-2.2,3.2,2.3);
 {const cm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.92,fog:false});
  for(const [cx,cy,cz,s] of [[-2.4,4.9,7.5,1],[2.9,5.6,9.0,.8],[.4,4.5,11.2,.6]]){
   for(let j=0;j<4;j++){const q=new T.Mesh(new T.SphereGeometry(.55,10,8),cm);q.scale.set(1.5*s,.5*s,.7*s);q.position.set(cx+(j-1.5)*.62*s,cy+(j%2)*.12*s,cz);yard.add(q)}}}
 const flag=new T.Group();flag.position.set(-4.2,0,10.4);yard.add(flag);add(flag,new T.CylinderGeometry(.03,.05,4.6,10),std(0xd8d8d8,.5),0,2.3,0);
 {const f=add(flag,new T.PlaneGeometry(.9,.55),new T.MeshStandardMaterial({color:0xe8792a,roughness:.85,side:T.DoubleSide}),.47,4.1,0);
  const na=add(flag,new T.CircleGeometry(.09,16),new T.MeshBasicMaterial({color:0x1d3a8a}),.47,4.1,.002)}

 // ---------- The leak spreads: five students in the dark, every screen showing the same page ----------
 const leakRoom=G();leakRoom.position.set(0,0,-40);
 box(leakRoom,std(0x2b313b,.96),0,-.05,0,6.2,.1,5.4);
 box(leakRoom,std(0x252b34,.96),0,1.4,-2.5,6.2,2.8,.2);
 for(const x of [-3.05,3.05])box(leakRoom,std(0x20252d,.96),x,1.4,0,.2,2.8,5.4);
 box(leakRoom,std(0x1a1e24,.96),0,2.78,0,6.2,.12,5.4);
 {const w=pane((x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(0,'#0d1b33');g.addColorStop(1,'#2c4a6a');x.fillStyle=g;x.fillRect(0,0,a,b);
   x.fillStyle='#e9eef7';x.beginPath();x.arc(a*.72,b*.26,b*.085,0,7);x.fill();x.fillStyle='#0d1b33';x.beginPath();x.arc(a*.76,b*.23,b*.075,0,7);x.fill();
   x.fillStyle='#dfe8f5';const r=random(5);for(let i=0;i<40;i++){x.globalAlpha=.3+r()*.7;x.fillRect(r()*a,r()*b*.55,2,2)}x.globalAlpha=1});
  w.scale.set(1.15,1.2,1);w.position.set(1.55,1.6,-2.39);leakRoom.add(w);
  for(const [x,y,W,H] of [[1.55,2.24,1.36,.08],[1.55,.96,1.36,.08],[.9,1.6,.08,1.36],[2.2,1.6,.08,1.36],[1.55,1.6,1.3,.04],[1.55,1.6,.04,1.3]])box(leakRoom,std(0x4a3a2a,.9),x,y,-2.37,W,H,.08)}
 const leakPhones=[];
 for(const [x,z,ry,sk,sh] of [[-1.55,-.45,.55,0xc98d63,0x6b8fb3],[-.55,.45,-.45,0x8a5a34,0xa33a2a],[.55,-.35,.95,0xb87a52,0x3f7a4b],[1.55,.55,-.75,0xa06a44,0x5b4a8a],[0,-1.35,.15,0xd09a6a,0xd3a232]]){
  const st=student(sh,{skin:sk});st.position.set(x,0,z);st.rotation.set(.17,ry,0);leakRoom.add(st);
  const ph=phone();ph.scale.setScalar(1.35);ph.position.set(x+.05*Math.sin(ry),1.1,z+.26*Math.cos(ry));ph.rotation.set(-1.15,ry,0);
  ph.userData.draw({n:6,photo:1,time:'02:41'});ph.traverse(m=>{if(m.isMesh&&m.material.map)m.material.color.setRGB(.62,.68,.8)});leakRoom.add(ph);leakPhones.push(ph);
  const gl=new T.PointLight(0xcfe2ff,.34,1.1,1.7);gl.position.set(x,1.14,z+.42);leakRoom.add(gl);
 }
 const leakFlow=flow([-.9,0,.9].map(dy=>[[-1.55,1.05+dy*.15,-.1],[-.55,1.12+dy*.12,.05],[.55,1.06+dy*.1,-.05],[1.55,1.12+dy*.15,0]]),{color:0xff3a2a,radius:.0035,opacity:.32});
 leakRoom.add(leakFlow);

 // ---------- Fan of sets ----------
 const fan=G();const fanSheets=['A','B','C'].map((st,i)=>{const s=sheet({set:st});s.userData.draw({set:st,questions:questionsFor(st)});fan.add(s);return s});fan.position.set(0,1.1,0);
 // Wall of floating sets in the hall shot is the same group.

 // ---------- People ----------
 const P={};const defs={student:{},friend:{cap:false,shirt:0x2f6fb3,pant:0x30343a,skin:[1.05,.95,.85]},teacher:{cap:false,shirt:0x7c8b5a,pant:0x4a4038,hair:0x8a8378,glasses:true},teacher2:{cap:false,shirt:0x1f5555,saree:0x2f7a7a,pallu:0x3f8f8a,bun:true,hair:0x1d1613,skin:[1.02,.86,.72]},teacher3:{cap:false,shirt:0x7a1f1a,saree:0xa8382e,pallu:0xc04a3a,bun:true,hair:0x241a14,skin:[.95,.76,.6]},mod:{cap:false,shirt:0x6b5b95,pant:0x3a3a40,hair:0x2a2a2a,glasses:true},worker:{cap:false,shirt:0x4d5f6e,pant:0x3b4550,hair:0x2a211c},principal:{cap:false,shirt:0x2a4a28,saree:0x3d6b3a,pallu:0x5a8f52,bun:true,hair:0xb8b2a8,glasses:true,skin:[1.05,.92,.8]},invig:{cap:false,shirt:0x1d3557,saree:0x2a4a7a,pallu:0x3f6ba8,bun:true,hair:0x2a1a12,skin:[.98,.78,.62]}};
 for(const [k,o] of Object.entries(defs)){P[k]=await makePerson(o);scene.add(P[k])}
 const heroPhone=phone();scene.add(heroPhone);
 const glowLight=new T.PointLight(0xcfe2ff,0,1.3,2);scene.add(glowLight);
 // Dust thrown out when something lands.
 const dust=G(),grit=[];for(let i=0;i<34;i++){const q=smoke(1,()=>V(),{size:.2,grow:0,opacity:1,color:0xb9a892,seed:i*7+3}).children[0];dust.add(q);grit.push([q,i*2.4+rnd()*.5,.55+.75*rnd(),rnd()])}
 const flashCube=new T.PointLight(0xffffff,0,2.6,2);scene.add(flashCube);

 // ---------- Lights ----------
 const hemi=new T.HemisphereLight(0x9db9e6,0x3a2a22,.5);scene.add(hemi);
 const moonLight=new T.DirectionalLight(0x8fb4ff,1);moonLight.position.set(1.4,2.6,-1.2);const key=new T.DirectionalLight(0xffe2bd,1);key.position.set(-2.4,3.2,3);
 for(const l of [moonLight,key]){l.castShadow=true;l.shadow.mapSize.setScalar(2048);Object.assign(l.shadow.camera,{left:-4,right:4,top:4,bottom:-3.5,near:.2,far:18});l.shadow.normalBias=.012;l.shadow.bias=-.0002;scene.add(l,l.target)}
 const lampLight=new T.PointLight(0xffc27a,0,4,1.5);scene.add(lampLight);const roomLight=new T.PointLight(0xffd7a0,0,8,1.4);scene.add(roomLight);const tubeLight=new T.DirectionalLight(0xfff6e0,0);tubeLight.position.set(-2,2.9,-1.2);tubeLight.target.position.set(0,0,-2.2);scene.add(tubeLight,tubeLight.target);
 const sunPatch=new T.SpotLight(0xffe7c0,0,9,.7,.6,1.2);sunPatch.position.set(-2.6,2.5,-1.6);scene.add(sunPatch,sunPatch.target);sunPatch.target.position.set(.6,0,-2.2);

 // ---------- Atmosphere: dust, sparks and light shafts ----------
 const atmos=[],addAtmos=(parent,g)=>{parent.add(g);atmos.push(g);return g};
 const shafts=(list,f,o)=>flow(list.map((v,i)=>f(v,i)),{color:o?.color??0xffdca8,radius:o?.radius??.02,opacity:o?.opacity??.42});
 addAtmos(bedroom,motes(46,{size:[3.6,1.8,2.6],at:[0,1.15,-1.0],color:0xffd9a0,r:.0038,speed:.02,seed:7}));
 addAtmos(studyRoom,motes(85,{size:[5,2.3,2.2],at:[0,1.2,-.3],color:0xffe6b8,r:.0042,speed:.022,seed:4}));
 addAtmos(studyRoom,shafts([-.4,-.15,.1],(x)=>[[-2.2+x*.5,2.1,-1.62],[-1.7+x*.6,1.75,-1.05],[-1.1+x*.7,1.35,-.45],[-.5+x*.8,.92,.05]]));
 addAtmos(press,motes(90,{size:[5,2.6,4],at:[0,1.4,-.5],color:0xffe2b0,r:.0045,speed:.028,seed:6}));
 addAtmos(press,shafts([-1.6,0,1.6],(x,i)=>[[x,2.4,-.3],[x+.18*(i-1),1.7,-.24],[x+.36*(i-1),.9,-.18]],{color:0xfff0d0,opacity:.3}));
 addAtmos(machine,sparks(26,{rise:.6,spread:.3,seed:13})).position.set(1.2,1.35,0);
 addAtmos(hall,motes(110,{size:[4.6,2.4,5],at:[0,1.5,-1.4],color:0xffe9c4,r:.0045,speed:.02,seed:8}));
 addAtmos(hall,shafts([-3.4,-2.1,-.8],(z)=>[[-2.6,2.25,z+.1],[-1.8,1.85,z+.45],[-1.0,1.4,z+.75],[-.2,.95,z+1.0]]));
 addAtmos(bank,motes(55,{size:[3,2,2.4],at:[0,1.3,-.3],color:0xcfe0ff,r:.004,speed:.02,seed:11}));
 addAtmos(van,motes(34,{size:[1.5,1.1,1.3],at:[0,.65,-.1],color:0xffe6b8,r:.003,speed:.05,seed:15}));

 const all={leakRoom,bedroom,bed,table0,clockBed,studyRoom,deskUnit,pick,rowDesks,chair0,press,machine,belt,outTable,pack,lockerRow,van,trunk,bank,racks,almirah,counter,hall,seats,fan,heroSheet,pen,redpen,heroPhone,dust,packPacket,hallPacket,setA,setB,setSeal,counterPacket,...Object.fromEntries(Object.entries(P).map(([k,v])=>['p_'+k,v]))};
 const shiny=new Set(),AMBIENT=1.8;scene.traverse(o=>{const m=o.material;if(m?.isMeshStandardMaterial&&(m.metalness>.3||m.roughness<.4)&&!m.userData.s){m.envMap=env;shiny.add(m)}});
 const lights=[moonLight,key,lampLight,roomLight,glowLight,tubeLight,sunPatch,torch,flashCube];
 const writePose={x:0,z:-.62,yaw:0,sit:.45,lean:.32,head:[.5,0],shawl:false,curl:.62,palm:[0,-.8,.6]};
 function apply(s,time=0){
  for(const g of Object.values(all))g.visible=false;const on=new Set(s.show.split(' '));
  for(const k of on){if(!all[k])throw Error('Unknown group '+k);all[k].visible=true}
  for(const k of Object.keys(s.people??{})){const g=all['p_'+k];if(g){g.visible=true;on.add('p_'+k)}}
  // Showing a set also shows everything inside it; individual props are switched later in this function.
  for(const k of on)all[k].traverse(o=>o.visible=true);
  heroSheet.visible=true;
  scene.background=new T.Color(s.bg??(on.has('bedroom')||on.has('van')?0x07090f:on.has('fan')?0x0b0f14:0x101010));scene.fog=null;
  const l={env:.2,hemi:.55,moon:0,key:0,lamp:0,glow:0,room:0,tube:0,sun:0,...s.light};for(const m of shiny)m.envMapIntensity=l.env;hemi.intensity=l.hemi+l.env*AMBIENT;
  moonLight.intensity=l.moon;key.intensity=l.key;key.position.set(...(s.keyAt??[-2.4,3.2,3]));key.color.set(s.keyColor??0xffe2bd);lampLight.intensity=l.lamp;roomLight.intensity=l.room;tubeLight.intensity=l.tube;sunPatch.intensity=l.sun;torch.intensity=l.torch??0;flashCube.intensity=(s.flashLight??0)*.3;
  lampLight.position.set(...(s.lampAt??[-.36,1.05,-.2]));roomLight.position.set(...(s.roomAt??[0,2.4,-.3]));flashCube.position.set(...(s.flashAt??[0,1.4,.4]));
  deskLamp.userData.bulb.material.color.setRGB(3,2.2,1.2).multiplyScalar(l.lamp>0?1:.15);bedLamp.userData.bulb.material.color.setRGB(3,2.2,1.2).multiplyScalar(l.lamp>0?1:.15);deskUnit.position.set(...(s.deskAt??[0,0,0]));deskUnit.rotation.y=s.deskYaw??0;
  // Paper, pen and marks.
  const sh=s.sheet??{};heroSheet.position.set(...(s.sheetAt??[-.08,.777,.04]));heroSheet.rotation.set(s.sheetRot?.[0]??-PI/2,s.sheetRot?.[1]??0,s.sheetRot?.[2]??0);heroSheet.scale.setScalar(s.sheetScale??1);
  if(sh.dirty!==false){heroSheet.userData.draw({set:sh.set??'A',questions:sh.questions,write:sh.write??1,marks:sh.marks,stamp:sh.stamp})}
    // A pen stands on its nib and leans up towards the camera, so the hand reads as gripping it.
  const PENDIR=V(.16,.78,.6).normalize(),holdPen=(o,at)=>{o.position.set(...at).addScaledVector(PENDIR,.082);o.quaternion.setFromUnitVectors(V(0,1,0),PENDIR)};
  pen.visible=!!s.pen;if(s.pen)holdPen(pen,s.pen);redpen.visible=!!s.redpen;if(s.redpen)holdPen(redpen,s.redpen)
  // Folders for the random pick.
  const pk=s.pick??{pick:0,away:0};folders.forEach((f,i)=>{f.position.set(-.3+i*.3+pk.away*(i===1?0:(i<1?-.9:.9)),.757+pk.pick*(i===1?.22:0),.05+pk.away*(i===1?0:.25));f.rotation.x=-pk.pick*(i===1?1.0:0)});
  clockBed.userData.set(s.clockBed??12*60+5);clockHall.userData.set(s.clockHall??10*60+10);
  // Press.
  const pr=s.press??{roll:0,sheets:0,stack:0};rollers.forEach((r,i)=>r.rotation.x=pr.roll*(i?-1:1)*3);beltSheets.forEach((m,i)=>{const u=((i/6+pr.sheets)%1);m.position.z=-.4+u*2.2;m.visible=u<.98});stack.forEach((m,i)=>m.visible=i<pr.stack*14);
  packPacket.visible=!!s.packPacket;packPacket.position.y=.8+(s.packetLift??0);packPacket.userData.seal.scale.x=s.sealOn??1;packPacket.userData.seal.position.x=-(1-(s.sealOn??1))*.17;
  // Phone.
  const ph=s.phone;if(ph){heroPhone.visible=true;heroPhone.position.set(...(ph.at??[0,0,0]));heroPhone.rotation.set(...(ph.rot??[0,0,0]));heroPhone.scale.setScalar(ph.scale??1);if(ph.cam){const e=new T.Vector3(...s.cam[0]),k=new T.Vector3(...s.cam[1]).sub(e).normalize();heroPhone.position.copy(e).addScaledVector(k,.42).addScaledVector(V(0,1,0),-.03);heroPhone.lookAt(e);heroPhone.scale.setScalar(ph.scale??2.2)}
   if(ph.draw!==false)heroPhone.userData.draw({n:ph.n??6,photo:ph.photo??0,typing:ph.typing??0,time:ph.time});glowLight.intensity=(l.glow||ph.glow||0)*.13;glowLight.position.copy(heroPhone.position).add(V(0,0,.08).applyQuaternion(heroPhone.quaternion));}
  else heroPhone.visible=false;
  // Van.
  lid.rotation.x=-1.1+(s.trunk??0)*1.1;darkHand.visible=!!s.hand;darkHand.position.set(.75-(s.hand??0)*.5,.62-(s.hand??0)*.22,-.1+(s.hand??0)*.05);torch.target.position.set(0,.3,-.1);
  // Bank.
  doorR.rotation.y=-1.6+(s.almirah??0)*1.6;counterPacket.userData.seal.scale.x=1-(s.peel??0);counterPacket.userData.seal.position.x=(s.peel??0)*.17;counterPacket.userData.seal.material.color.set(s.peel>0.5?0x6a6a6a:0xffffff);
  // Hall.
  setA.visible=!!s.sets;setB.visible=!!s.sets;setA.position.set(-.33,.757+(s.setDrop??0),-1.5+ (s.setDrop??0)*.6);setB.position.set(.33,.757,-1.5);setSeal.visible=!!s.setSeal;setSeal.position.set(-.33,.762+(s.setDrop??0),-1.5);setSeal.scale.set(1-(s.sealCut??0),1,1);setSeal.position.x=-.33+(s.sealCut??0)*.08;
  hallPacket.visible=!!s.hallPacket;hallPacket.position.set(...(s.hallPacketAt??[0,.95,-3.62]));hallPacket.rotation.set(...(s.hallPacketRot??[0,0,0]));hallPacket.userData.seal.scale.x=1-(s.envelopeCut??0);
  if(on.has('leakRoom')){leakPhones.forEach((q,i)=>{q.position.y=1.02+.012*sin(time*1.6+i*1.7);q.rotation.z=.03*sin(time*.9+i)});leakFlow.update(time,.3+.18*sin(time*2))}
  doorLeaf.rotation.y=s.door??1.85;
  fan.visible=on.has('fan');if(fan.visible){fanSheets.forEach((f,i)=>{const a=(i-1)*(.35+(s.fanK??0)*.35);f.position.set(sin(a)*.42*(s.fanK??0),0,(i-1)*.02);f.rotation.set(0,0,a*.9);f.rotation.y=(i-1)*.25*(s.fanK??0)})}
  // People poses.
  for(const [k,p] of Object.entries(s.people??{})){P[k].pose(p,time)}
  // Dust, sparks and shafts only animate while their set is on screen.
  for(const g of atmos){let v=true;for(let q=g;q;q=q.parent)if(!q.visible){v=false;break}if(v)g.update(time)}
  // Dust when something lands.
  {const h=s.hit,k=h?.k??0;dust.visible=k>0&&k<1;if(dust.visible){const R=h.r??.5,e=1-(1-k)**2.6;dust.position.set(...h.at);grit.forEach(([q,a,v,b])=>{const r=R*(.2+e*v*1.15);q.position.set(r*cos(a),.008+.05*e*b,r*sin(a));q.scale.setScalar(R*(.03+.05*e)*(.5+v));q.material.opacity=.34*(1-k)**1.5*(h.dust??1)})}}
  for(const q of lights)q.visible=q.intensity>.001;
  return on
 }
 return {scene,apply,all,P,heroPhone,heroSheet}
}
