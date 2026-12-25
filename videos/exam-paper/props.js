// Every object the episode reuses: exam paper, phone, sealed packet, clock, furniture and printed signs.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {V,random,contact} from './effects.js';
const {sin,cos,PI}=Math;
export const std=(color,roughness=.6,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
export function add(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o}
export const steel=std(0xc9ced1,.24,.95),chrome=std(0xf1f3f4,.09,1),dark=std(0x25282a,.55,.55),brass=std(0xc89443,.3,.9),black=std(0x17191a,.5),red=std(0xb5281c,.38,.12),cream=std(0xf0e3c8,.42,.05),
 wood=std(0x8a5a36,.72),ply=std(0xb08a5c,.75),khaki=std(0xb59a6a,.8),skin=std(0xc98f6a,.62),hairM=std(0x241a14,.9),glassM=std(0xbfd3d8,.08,.1,{transparent:true,opacity:.35});
export const wire=(g,pts,r,m)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),pts.length*14,r,9),m);
export function canvasTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return {c,x:c.getContext('2d'),t}}
export const rrect=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
const fit=(x,text,max,size,fam,weight=700)=>{for(;;size--){x.font=`${weight} ${size}px ${fam}`;if(x.measureText(text).width<=max||size<10)return size}};
export const DEV=/[\u0900-\u097F]/;
// Devanagari and Latin live in the same family, so mixed lines keep one voice.
export const FAM=t=>DEV.test(t)?'Noto':'Poppins';

// ---------- Exam paper ----------
// Q7 repeats Q1 on purpose: the moderator catches it later.
export const QUESTIONS=['बाबूराव का पूरा नाम लिखिए।','Star Garage पर किसका phone आया था?','"25 दिन में पैसा double" किसने कहा?','Raju और Shyam किसके किराएदार थे?','Devi Prasad की पोती का नाम लिखिए।','Star Garage का number directory में किसके नाम से छपा?','बाबूराव का पूरा नाम लिखिए।','Raju की माँ कहाँ रहती थीं?','फ़िल्म किस भाषा की फ़िल्म का remake है?','फ़िल्म के director का नाम लिखिए।'];
export const REPLACEMENT='कहानी किस शहर में है?';
const ORDER_B=[3,0,6,8,1,9,2,4,7,5];
export const questionsFor=(set)=>set==='B'?ORDER_B.map(i=>QUESTIONS[i]):QUESTIONS;
export function drawPaper(x,o={}){
 const W=768,H=1086;x.clearRect(0,0,W,H);x.fillStyle='#f4efe0';x.fillRect(0,0,W,H);
 const r=random(5);x.globalAlpha=.06;for(let i=0;i<700;i++){x.fillStyle=r()<.5?'#8a7a5a':'#ffffff';x.fillRect(r()*W,r()*H,1+r()*34,1)}x.globalAlpha=1;
 x.strokeStyle='#d9463c';x.lineWidth=2;x.beginPath();x.moveTo(62,44);x.lineTo(62,H-44);x.stroke();
 const list=o.questions??QUESTIONS;x.textAlign='left';x.textBaseline='alphabetic';
 // Header is printed; the questions are written by hand below it.
 x.fillStyle='#1c2233';x.font='800 46px Noto';x.fillText('HERA PHERI',92,120);
 x.font='700 20px Noto';x.fillStyle='#5a5a5a';x.fillText('Sample exam paper  ·  Max marks 10  ·  Time 30 minutes',92,154);
 x.fillStyle='#b5281c';rrect(x,W-182,60,126,56,8);x.fill();x.fillStyle='#fff';x.font='800 32px Noto';x.textAlign='center';x.fillText('SET '+(o.set??'A'),W-119,99);x.textAlign='left';
 const total=list.reduce((a,t)=>a+t.length+5,0);let budget=(o.write??1)*total;
 const ends=[];
 list.forEach((t,i)=>{const y=240+i*84,q='Q'+(i+1)+'. ',full=q+t,share=Math.max(0,Math.min(1,budget/full.length));budget-=full.length;
  x.save();x.beginPath();x.rect(66,y-46,share*(W-190),66);x.clip();
  x.fillStyle='#1b2a6b';x.font='800 27px Noto';x.fillText(q,92,y);const qw=x.measureText(q).width;
  x.font='700 25px Noto';let s=t;while(x.measureText(s).width>W-92-qw-150&&s.length>4)s=s.slice(0,-2)+'…';x.fillText(s,92+qw+4,y);
  x.restore();ends.push([92,92+qw+4+x.measureText(s).width,y]);
  if(o.marks?.tick?.includes(i)){x.strokeStyle='#1d8a3c';x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(694,y-14);x.lineTo(704,y-4);x.lineTo(724,y-34);x.stroke()}
  if(o.marks?.cross?.includes(i)){x.strokeStyle='#c62a1d';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(692,y-36);x.lineTo(722,y-6);x.moveTo(722,y-36);x.lineTo(692,y-6);x.stroke()}
  if(o.marks?.strike?.includes(i)){const [a,b]=ends[i];x.strokeStyle='#c62a1d';x.lineWidth=4;x.beginPath();x.moveTo(a-6,y-10);x.lineTo(b+6,y-14);x.stroke();x.fillStyle='#c62a1d';x.font='800 20px Poppins';x.fillText('REPEAT',a,y-50);x.font='700 26px Baloo';x.fillStyle='#c62a1d';x.fillText(o.marks.replace??REPLACEMENT,a+8,y+30)}
  if(o.marks?.circles?.includes(i)){const [a,b]=ends[i];x.strokeStyle='#e03b2a';x.lineWidth=5;x.beginPath();x.ellipse((a+b)/2,y-12,(b-a)/2+22,46,-.03,0,2*PI);x.stroke()}
 });
 if((o.stamp??0)>0){x.save();x.translate(400,420);x.rotate(-.18);x.globalAlpha=Math.min(1,o.stamp);x.strokeStyle='#c62a1d';x.lineWidth=6;rrect(x,-240,-44,480,88,10);x.stroke();x.fillStyle='rgba(198,42,29,.92)';x.font='800 40px Noto';x.textAlign='center';x.fillText('SYLLABUS SE BAHAR',0,14);x.restore()}
 return {ends}
}
// A sheet lying in the XY plane, printed side up when rotated flat.
export function sheet({w=.21,h=.297,set='A'}={}){
 const g=new T.Group(),{c,x,t}=canvasTex(768,1086),m=new T.MeshStandardMaterial({map:t,roughness:.92,side:T.DoubleSide});
 add(g,new T.PlaneGeometry(w,h),m);const side=add(g,new T.PlaneGeometry(w,h),std(0xe9e2d0,.95));side.rotation.y=PI;side.position.z=-.0004;
 g.userData.draw=(o={})=>{drawPaper(x,{set,...o});t.needsUpdate=true;return g};g.userData.texture=t;g.userData.draw();return g
}
export function miniSheet(texture,w=.15){const g=new T.Group(),m=new T.MeshStandardMaterial({map:texture,roughness:.9});add(g,new T.PlaneGeometry(w,w*1086/768),m);return g}

// ---------- Phone with a chat screen ----------
export const CHAT=[{me:0,name:'Rohit',text:'भाई, PAPER LEAK हो गया!'},{me:0,name:'Aman',text:'Kahan?? Sach mein?'},{me:1,text:'Screenshot bhejo'},{me:0,name:'Rohit',text:'Group mein aaya hai. Sabko forward karo.'},{me:0,name:'Sunny',text:'Ye wala paper hai kya?'},{me:1,text:'Mummy ko mat batana'}];
export function drawChat(x,o={}){
 const W=360,H=780;x.clearRect(0,0,W,H);x.fillStyle='#e9e1d6';x.fillRect(0,0,W,H);
 x.fillStyle='#1f2c34';x.fillRect(0,0,W,112);x.fillStyle='#fff';x.font='700 22px Poppins';x.textAlign='left';x.fillText(o.time??'01:12',18,36);
 x.font='800 24px Noto';x.fillText('10B BOYS',78,62);x.font='600 17px Noto';x.fillStyle='#b9c4c9';x.fillText('Aman, Rohit, Sunny, you',78,90);
 x.beginPath();x.arc(46,60,20,0,7);x.fillStyle='#5891a8';x.fill();x.fillStyle='#fff';x.font='800 22px Poppins';x.textAlign='center';x.fillText('10B',46,68);x.textAlign='left';
 const wrap=(t,max)=>{const words=t.split(' '),lines=[];let l='';for(const w of words){const n=l?l+' '+w:w;if(x.measureText(n).width>max&&l){lines.push(l);l=w}else l=n}lines.push(l);return lines};
 let y=o.photo?44:140;const shown=Math.min(o.n??CHAT.length,CHAT.length,o.photo?4:99);
 for(let i=0;i<shown;i++){const m=CHAT[i];x.font='700 21px Noto';const lines=wrap(m.text,230),bh=lines.length*28+20,bw=Math.max(...lines.map(l=>x.measureText(l).width))+30;
  const bx=m.me?W-14-bw:14;x.fillStyle=m.me?'#d9fdd3':'#ffffff';rrect(x,bx,y,bw,bh,14);x.fill();
  if(i===0){x.strokeStyle='#e03b2a';x.lineWidth=4;rrect(x,bx,y,bw,bh,14);x.stroke()}
  if(!m.me){x.fillStyle='#3b6ea5';x.font='700 15px Noto';x.fillText(m.name,bx+14,y+18);y+=4}
  x.fillStyle='#111b21';lines.forEach((l,j)=>x.fillText(l,bx+15,y+26+j*28));x.fillStyle='#667781';x.font='600 14px Poppins';x.textAlign=m.me?'right':'left';x.fillText(m.me?'01:11 ✓':'01:10',m.me?W-26:bx+bw-10,y+bh-8);x.textAlign='left';y+=bh+12}
 if(o.photo>0){const k=o.photo,bw=220,bh=250,bx=W-14-bw;x.fillStyle='#fff';rrect(x,bx,y,bw,bh,14);x.fill();x.save();rrect(x,bx,y,bw,bh,14);x.clip();x.fillStyle='#f4efe0';x.fillRect(bx+22,y+14,bw-44,bh-28);x.fillStyle='#b5281c';x.fillRect(bx+22,y+14,bw-44,36);x.fillStyle='#fff';x.font='800 16px Poppins';x.fillText('SET A',bx+34,y+39);x.fillStyle='#333';for(let j=0;j<9;j++)x.fillRect(bx+36,y+70+j*18,(bw-70)*(j%3?.9:.6),3);x.restore();
  x.fillStyle='#667781';x.font='600 15px Poppins';x.fillText('Forwarded '+Math.round(k*128)+' times',bx+4,y+bh+22);y+=bh+44}
 // Input bar, so the screen reads as a real chat app.
 x.fillStyle='#e9e1d6';x.fillRect(0,H-64,W,64);x.fillStyle='#fff';rrect(x,12,H-52,W-84,40,20);x.fill();x.fillStyle='#8a969c';x.font='600 19px Noto';x.fillText('Message',32,H-26);x.fillStyle='#1f8f5f';x.beginPath();x.arc(W-38,H-32,17,0,7);x.fill();x.fillStyle='#fff';x.font='700 16px Poppins';x.textAlign='center';x.fillText('>',W-38,H-26);x.textAlign='left';
 if(o.typing>0){x.fillStyle='#fff';rrect(x,14,y,70,44,14);x.fill();x.fillStyle='#6b7a80';for(let j=0;j<3;j++){x.beginPath();x.arc(34+j*16,y+22,4+(o.typing>.5&&j===1?1.5:0),0,7);x.fill()}}
}
export function phone(){
 const g=new T.Group();add(g,new RoundedBoxGeometry(.078,.158,.009,3,.008),black);
 const {c,x,t}=canvasTex(360,780),screen=add(g,new T.PlaneGeometry(.068,.148),new T.MeshBasicMaterial({map:t}));screen.position.z=.0048;screen.receiveShadow=false;screen.castShadow=false;
 add(g,new T.CircleGeometry(.0035,10),dark,0,.07,.0051);g.userData.draw=(o={})=>{drawChat(x,o);t.needsUpdate=true};g.userData.draw();return g
}

// ---------- Sealed packet ----------
export function drawSeal(x,o={}){const W=1024,H=150;x.fillStyle='#b5281c';x.fillRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<H;i+=6)x.fillRect(0,i,W,2);
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';const t='SEALED · DO NOT OPEN';let s=56;for(;s>12;s--){x.font=`800 ${s}px Poppins`;if(x.measureText(t).width<=W/2-40)break}
 for(const cx of [W*.25,W*.75])x.fillText(t,cx,H/2);x.globalAlpha=.5;x.font='700 22px Poppins';x.fillText('10:00 AM',W/2,H/2);x.globalAlpha=1}
export function drawLabel(x,o={}){const W=512,H=380;x.fillStyle='#efe6cf';x.fillRect(0,0,W,H);x.fillStyle='#1c2233';x.font='800 40px Poppins';x.textAlign='left';x.fillText('QUESTION PAPERS',28,60);x.font='700 30px Poppins';x.fillStyle='#444';x.fillText(o.label??'SET A · CLASS X · 24 COPIES',28,108);
 x.fillStyle='#111';const r=random(41);for(let i=0;i<13;i++)for(let j=0;j<13;j++)if(r()<.5)x.fillRect(28+i*9,150+j*9,9,9);x.fillStyle='#444';x.font='700 24px Poppins';x.fillStyle='#b5281c';x.font='800 30px Poppins';x.fillText('Seal No. 4471',28,300);x.fillStyle='#444';x.font='700 24px Poppins';x.fillText('Open in the examination room',28,336);x.fillText('before 02 candidates.',28,364)}
export function packet({w=.34,d=.25,h=.045,label}={}){
 const g=new T.Group();add(g,new RoundedBoxGeometry(w,h,d,2,.004),khaki);
 const L=canvasTex(512,380);drawLabel(L.x,{label});const lab=add(g,new T.PlaneGeometry(w*.9,d*.86),std(0xffffff,.9,0,{map:L.t}));lab.rotation.x=-PI/2;lab.position.y=h/2+.0008;
 const S=canvasTex(1024,150);drawSeal(S.x);const seal=add(g,new T.PlaneGeometry(w*.98,.075),new T.MeshStandardMaterial({map:S.t,roughness:.7}));seal.rotation.x=-PI/2;seal.position.set(0,h/2+.0012,d*.18);
 // Flap and a strip of tape along the short side.
 add(g,new T.BoxGeometry(w*.9,.002,.06),std(0xd8c89c,.6,0,{transparent:true,opacity:.7}),0,h/2+.001,-d*.3);
 g.userData.seal=seal;g.userData.label=lab;return g
}

// ---------- Clock, furniture, signs ----------
export function clock(r=.14){
 const g=new T.Group(),{c,x,t}=canvasTex(256,256);x.fillStyle='#f6f1e6';x.beginPath();x.arc(128,128,124,0,7);x.fill();x.strokeStyle='#2a2a2a';x.lineWidth=8;x.stroke();
 x.fillStyle='#222';x.textAlign='center';x.textBaseline='middle';x.font='800 34px Poppins';[['12',128,52],['3',206,128],['6',128,206],['9',50,128]].forEach(([n,a,b])=>x.fillText(n,a,b));
 for(let i=0;i<60;i++){const a=i*PI/30;x.strokeStyle='#333';x.lineWidth=i%5?2:5;x.beginPath();x.moveTo(128+112*sin(a),128-112*cos(a));x.lineTo(128+(i%5?118:106)*sin(a),128-(i%5?118:106)*cos(a));x.stroke()}
 add(g,new T.CircleGeometry(r,48),new T.MeshStandardMaterial({map:t,roughness:.6}));add(g,new T.TorusGeometry(r,.012,10,48),black,0,0,.004);
 const hg=new T.BoxGeometry(.016,r*.5,.004);hg.translate(0,r*.25,0);const mg=new T.BoxGeometry(.011,r*.82,.004);mg.translate(0,r*.41,0);const hour=add(g,hg,black,0,0,.008),minute=add(g,mg,black,0,0,.01);add(g,new T.CylinderGeometry(.012,.012,.014,16),brass,0,0,.012,PI/2);
 g.userData.set=(mins)=>{hour.rotation.z=-(mins/60%12)/12*2*PI;minute.rotation.z=-(mins%60)/60*2*PI};g.userData.set(10*60+10);return g
}
export function desk(){const g=new T.Group();add(g,new RoundedBoxGeometry(.62,.025,.44,2,.006),ply,0,.74);for(const [a,b] of [[-.28,-.19],[.28,-.19],[-.28,.19],[.28,.19]])add(g,new T.BoxGeometry(.025,.73,.025),steel,a,.365,b);add(g,new T.BoxGeometry(.56,.03,.02),steel,0,.62,.19);g.add(contact(.9,.7,.6));return g}
export function chair(){const g=new T.Group();add(g,new RoundedBoxGeometry(.4,.035,.4,2,.008),ply,0,.45);add(g,new RoundedBoxGeometry(.4,.42,.03,2,.008),ply,0,.69,.185,-.12);for(const [a,b] of [[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])add(g,new T.BoxGeometry(.022,.45,.022),steel,a,.225,b);return g}
// A student seen from behind: shirt, hair and hands are all that shows in the hall.
export function student(color=0x6b8fb3,u={}){
 const g=new T.Group(),shirt=std(u.uniform?0xe9e5d6:color,.85),trouser=std(u.uniform?0x2b3450:0x2d3238,.9),sk=std(u.skin??0xc98d63,.7);
 const torso=add(g,new RoundedBoxGeometry(.36,.46,.2,2,.06),shirt,0,.76,.02,-.22);
 add(g,new T.CylinderGeometry(.045,.05,.08,12),sk,0,1.0,.0);
 const head=add(g,new T.SphereGeometry(.105,20,16),sk,0,1.11,-.03,-.2);
 const hair=add(g,new T.SphereGeometry(.109,20,16,0,2*PI,0,PI*.62),hairM,0,1.11,-.03,-.2);hair.rotation.x=-.2;
 for(const s of [-1,1]){const a=add(g,new T.CylinderGeometry(.045,.04,.3,10),shirt,s*.2,.83,.16,-PI/2+.35,0,0);add(g,new T.CylinderGeometry(.032,.03,.24,10),sk,s*.17,.775,.36,-PI/2,0,0);add(g,new T.SphereGeometry(.04,10,8),sk,s*.17,.775,.47);
  add(g,new RoundedBoxGeometry(.15,.13,.36,2,.04),trouser,s*.1,.5,.2)}
 return g
}
export function sign(text,{w=.5,h=.16,bg='#b5281c',fg='#fff',size=54,sub,fam}={}){
 const g=new T.Group(),{c,x,t}=canvasTex(Math.round(w*1024),Math.round(h*1024));x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(8,8,c.width-16,c.height-16);
 x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const lines=text.split('|');const s=fit(x,lines[0],c.width-40,size,fam??(DEV.test(lines[0])?'Baloo':'Poppins'),800);lines.forEach((l,i)=>x.fillText(l,c.width/2,c.height/2+(i-(lines.length-1)/2)*s*1.15-(sub?s*.2:0)));if(sub){x.font='600 '+Math.round(s*.4)+'px '+(fam??(DEV.test(lines[0])?'Baloo':'Poppins'));x.fillText(sub,c.width/2,c.height-s*.45)}
 add(g,new T.BoxGeometry(w,h,.012),std(0x3a3a3a,.6));const f=add(g,new T.PlaneGeometry(w,h),std(0xffffff,.6,0,{map:t}));f.position.z=.007;return g
}
export function qrPlane(w=.05){const {c,x,t}=canvasTex(128,128);x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#111';const r=random(9);for(let i=0;i<15;i++)for(let j=0;j<15;j++)if(r()<.48)x.fillRect(4+i*8,4+j*8,8,8);for(const [a,b] of [[4,4],[92,4],[4,92]]){x.fillStyle='#111';x.fillRect(a,b,32,32);x.fillStyle='#fff';x.fillRect(a+8,b+8,16,16);x.fillStyle='#111';x.fillRect(a+12,b+12,8,8)}
 const g=new T.Group();add(g,new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:t}));return g}
export function lockers(n=5){const g=new T.Group();for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.26;add(g,new T.BoxGeometry(.24,.34,.3),std(0x5f6b73,.5,.6),x,.95);add(g,new T.BoxGeometry(.21,.3,.012),std(0x6f7c85,.45,.6),x,.95,.155);add(g,new T.BoxGeometry(.012,.05,.012),chrome,x+.08,.95,.165);const s=sign(String(i+1),{w:.07,h:.07,bg:'#6f7c85',size:90});s.position.set(x-.06,1.06,.163);g.add(s)}return g}
export function cctv(){const g=new T.Group();add(g,new T.BoxGeometry(.03,.03,.14),std(0xe8e8e8,.5),0,0,-.07);add(g,new T.BoxGeometry(.07,.07,.16),std(0xe8e8e8,.5),0,0,.03,-.35);add(g,new T.CylinderGeometry(.022,.026,.03,16),black,0,-.03,.115,PI/2-.35);add(g,new T.SphereGeometry(.006,8,6),new T.MeshBasicMaterial({color:new T.Color(3,.2,.1)}),.02,-.005,.09);return g}
export function lamp(){const g=new T.Group();add(g,new T.CylinderGeometry(.09,.11,.025,28),dark,0,.012);add(g,new T.CylinderGeometry(.012,.012,.42,12),steel,0,.22,0,0,0,.25);add(g,new T.CylinderGeometry(.012,.012,.3,12),steel,.05,.42,0,0,0,1.2);const shade=add(g,new T.ConeGeometry(.13,.16,32,1,true),std(0x2f5f58,.5,.2,{side:T.DoubleSide}),.19,.46,0,0,0,-1.2);const bulb=add(g,new T.SphereGeometry(.03,16,12),new T.MeshBasicMaterial({color:new T.Color(3,2.2,1.2)}),.19,.43,0);g.userData.bulb=bulb;return g}
export function books(n=5,seed=3){const g=new T.Group(),r=random(seed),cols=[0x2d5b8a,0xa33a2a,0x3f7a4b,0xd3a232,0x5b4a8a,0x2d6f6a];for(let i=0;i<n;i++){const w=.2+r()*.03,h=.03+r()*.012,d=.27+r()*.02,b=add(g,new T.BoxGeometry(w,h,d),std(cols[i%cols.length],.8),(r()-.5)*.02,i*.038+h/2,(r()-.5)*.02,0,(r()-.5)*.3);add(g,new T.BoxGeometry(w*.9,h*.6,.002),cream,0,0,d/2+.001).position.set(b.position.x,b.position.y,b.position.z+d/2+.001).applyAxisAngle(V(0,1,0),b.rotation.y)}return g}
export function folder(color){const g=new T.Group();add(g,new T.BoxGeometry(.24,.013,.31),std(color,.8),0,.007,0);add(g,new T.BoxGeometry(.1,.015,.028),std(color,.8),-.065,.008,-.152);const l=sign('SET',{w:.11,h:.05,bg:'#fff',fg:'#222',size:80});l.rotation.x=-PI/2;l.position.set(0,.016,.03);g.userData.label=l;return g}
export function hand(color=0x2a2a2e){const g=new T.Group();add(g,new RoundedBoxGeometry(.085,.028,.1,2,.012),std(color,.8));for(let i=0;i<4;i++)add(g,new T.CylinderGeometry(.009,.008,.07,8),std(color,.8),-.03+i*.02,.004,-.08,PI/2,0,0);add(g,new T.CylinderGeometry(.01,.009,.06,8),std(color,.8),.05,-.002,.0,0,0,1.1);add(g,new T.CylinderGeometry(.032,.03,.3,10),std(color,.9),0,-.01,.2,PI/2,0,0);return g}

// A palm tree: a tapered trunk and a crown of drooping fronds.
export function palm(h=3.1,seed=4){const g=new T.Group(),rnd=random(seed);
 add(g,new T.CylinderGeometry(.09,.17,h,10),std(0x9a7448,.92),0,h/2,0);
 for(let i=0;i<4;i++)add(g,new T.CylinderGeometry(.12,.13,.05,10),std(0x8a6440,.9),0,.35+i*.42,0);
 const leaf=new T.MeshStandardMaterial({color:0x2f8a3a,roughness:.9,side:T.DoubleSide});
 for(let i=0;i<10;i++){const a=i/10*PI*2+rnd()*.3,r=.52+rnd()*.14;
  const f=new T.Mesh(new T.SphereGeometry(.5,8,6),leaf);f.scale.set(1.45,.1,.4);
  f.position.set(cos(a)*r,h+.06,sin(a)*r);f.rotation.set(0,-a,.3+rnd()*.2);f.castShadow=true;g.add(f)}
 const nut=new T.Mesh(new T.SphereGeometry(.09,10,8),std(0x6a4a22,.8));nut.position.set(0,h-.02,0);g.add(nut);
 return g}

// An iron gate between two brick pillars.
export function gate(w=2.6,h=1.9){const g=new T.Group();
 for(const s of [-1,1]){add(g,new T.BoxGeometry(.24,h+.5,.24),std(0xb0703c,.9),s*w/2,(h+.5)/2,0);
  add(g,new T.BoxGeometry(.3,.1,.3),std(0xd8b070,.85),s*w/2,h+.55,0)}
 for(let i=-3;i<=3;i++){const x=i*(w-.3)/6;add(g,new T.BoxGeometry(.035,h,.035),std(0x2a3a4a,.6,.5),x,h/2,0)}
 add(g,new T.BoxGeometry(w,.05,.05),std(0x2a3a4a,.6,.5),0,h*.62,0);add(g,new T.BoxGeometry(w,.05,.05),std(0x2a3a4a,.6,.5),0,h*.22,0);
 return g}
