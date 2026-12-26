import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {makeWorld} from './world.js';
import {shots,duration,FPS} from './shots.js';
import {animate} from './motion.js';
// 3D renders at 720p; captions and logo are drawn at the output scale.
const query=new URLSearchParams(location.search),R=+(query.get('scale')??1);
const $=id=>document.getElementById(id),W=720,H=1280,canvas=$('film'),c=canvas.getContext('2d');
const SAMPLE='Exam आ 10';await Promise.all(['700 40px Poppins','800 40px Poppins','700 40px Baloo','800 40px Baloo','700 40px Noto'].map(f=>document.fonts.load(f,SAMPLE)));
const renderer=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});canvas.width=W*R;canvas.height=H*R;renderer.setSize(W,H,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=0.97;
const world=await makeWorld(renderer),camera=new T.PerspectiveCamera(40,W/H,.02,120);
window.__r=renderer;window.__cam=camera;
const target=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:+(query.get('samples')??4)}),composer=new EffectComposer(renderer,target);
composer.addPass(new RenderPass(world.scene,camera));composer.addPass(new UnrealBloomPass(new T.Vector2(W/2,H/2),.17,.5,1.06));composer.addPass(new OutputPass());
// Hindi lines use Baloo 2, Latin lines keep Poppins, printed paper uses Noto.
const DEV=/[\u0900-\u097F]/,fam=t=>DEV.test(t)?'Baloo':'Poppins';
const font=(n,w=800,f='Poppins')=>c.font=`${w} ${n}px ${f}`;
const project=p=>{const v=new T.Vector3(...p).project(camera);return [(v.x+1)*W/2,(1-v.y)*H/2]};
function pill(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,h/2);c.fill()}
function outlined(s,x,y,color,width=9){c.lineJoin='round';c.lineWidth=width;c.strokeStyle='rgba(12,10,10,.82)';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y)}
const logo=new Image();logo.src='/assets/logo.jpg';await logo.decode();
function overlay(s,local){
 c.textBaseline='middle';
 {const g=c.createLinearGradient(0,860,0,1280);g.addColorStop(0,'rgba(6,8,12,0)');g.addColorStop(.35,'rgba(6,8,12,.42)');g.addColorStop(1,'rgba(6,8,12,.3)');c.fillStyle=g;c.fillRect(0,860,W,420)}
 for(const [text,color,p,k=1] of s.tags??[]){if(k<=0)continue;c.globalAlpha=k;let [x,y]=project(p);font(25,700,fam(text));const w=c.measureText(text).width+34;x=Math.max(w/2+24,Math.min(W-w/2-24,x));y=Math.max(60,Math.min(828,y));pill(x-w/2,y-23,w,46,'rgba(10,12,16,.76)');c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y+1);c.globalAlpha=1}
 const lk=s.labelK??1;if(s.label&&lk>0){c.globalAlpha=lk;const [x,y]=project(s.labelAt??s.label[1]);font(31,800,fam(s.label[0]));const w=c.measureText(s.label[0]).width,left=x<W/2+70,[ox,oy]=s.labelOff??[left?120:-120,-150],ex=Math.max(w/2+30,Math.min(W-w/2-30,x+ox)),ey=Math.max(212,Math.min(826,y+oy));c.lineCap='round';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey+24);c.stroke();c.fillStyle='#ffb13b';c.beginPath();c.arc(x,y,7,0,7);c.fill();c.textAlign='center';outlined(s.label[0],ex,ey,'#fff',8);c.globalAlpha=1}
 if(s.big){c.globalAlpha=s.bigK??1;c.textAlign='center';const [head,sub,color='#d6f25a',size0=170]=s.big,f=fam(head),y=Math.max(178,130+size0/2),g=.8+.2*(s.bigK??1);let size=size0;c.save();c.translate(W/2,y);c.scale(g,g);let w=0;for(;size>30;size--){font(size,800,f);if(c.measureText(head).width<640)break}outlined(head,0,0,color,Math.max(10,size*.095));font(32,800,fam(sub??''));if(sub)outlined(sub,0,size/2+22,'#fff',8);c.restore();c.globalAlpha=1}
 if(s.note&&s.noteK>0){const lines=s.note.split('|'),h=lines.length*46+26,y=150+30*(1-s.noteK);c.globalAlpha=s.noteK;c.textAlign='center';font(34,700,fam(s.note));const w=Math.max(...lines.map(l=>c.measureText(l).width))+56;c.fillStyle='rgba(255,248,232,.97)';c.beginPath();c.roundRect((W-w)/2,y,w,h,22);c.fill();c.fillStyle='#1c1512';lines.forEach((l,i)=>c.fillText(l,W/2,y+36+i*46));c.globalAlpha=1}
 const parts=s.caption.split('|'),weight=parts.map(p=>p.length+6),sum=weight.reduce((p,q)=>p+q);let n=0,edge=weight[0]/sum*s.sec,begin=0;while(n<parts.length-1&&local>=edge){begin=edge;n++;edge+=weight[n]/sum*s.sec}
 const pop=Math.min(1,(local-begin)/.16+(s.id==='01'?1:.25)),grow=.86+.14*(1-(1-pop)**3),bits=parts[n].split('*'),f=fam(s.caption);let size=DEV.test(s.caption)?50:48;for(;size>30;size--){font(size,800,f);if(c.measureText(bits.join('')).width<610)break}
 c.save();c.globalAlpha=pop;c.translate(W/2,968);c.scale(grow,grow);c.textAlign='left';let x=-c.measureText(bits.join('')).width/2;bits.forEach((b,i)=>{outlined(b,x,0,i%2?(s.tone==='danger'?'#ff5b3d':'#ffa02e'):'#fff');x+=c.measureText(b).width});c.restore();
 {font(24,700,'Poppins');const tw=c.measureText('@pura_scene').width,lw=68,x=(W-lw-12-tw)/2;c.globalAlpha=.9;badge(x,1041,lw);c.textAlign='left';c.fillStyle='#fff8e8';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=5;c.fillText('@pura_scene',x+lw+12,1064);c.shadowBlur=0;c.globalAlpha=1}
 if(s.card>0){const k=s.card,w=300;c.save();c.globalAlpha=k;c.translate(W/2,176);c.scale(.8+.2*k,.8+.2*k);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=24;badge(-w/2,-w*.33,w);c.restore()}
}
function badge(x,y,w){const h=w*516/780;c.save();c.beginPath();c.roundRect(x,y,w,h,w*.09);if(c.shadowBlur){c.fillStyle='#f3ead9';c.fill();c.shadowBlur=0}c.clip();c.drawImage(logo,x,y,w,h);c.restore()}
function draw(i,local,clean=false){
 const time=shots[i].start+local,s=animate(shots[i],local);world.apply(s,time);const [eye,look,fov]=s.cam;camera.position.set(...eye.map((v,k)=>look[k]+(v-look[k])*(s.back??1)));camera.fov=fov;if(s.shake){camera.position.x+=s.shake*Math.sin(time*83);camera.position.y+=s.shake*Math.sin(time*97)}camera.lookAt(...look);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
 // Keep the subject above the caption band.
 camera.setViewOffset(W,H,0,42,W,H);composer.render();c.setTransform(R,0,0,R,0,0);c.imageSmoothingQuality='high';c.drawImage(renderer.domElement,0,0,W,H);
 if(s.pulse||s.flash){c.fillStyle=s.pulse?`rgba(255,40,10,${.16*s.pulse})`:`rgba(${s.flashColor??'255,240,205'},${s.flash})`;c.fillRect(0,0,W,H)}
 if(!clean)overlay(s,local);return s
}
const total=Math.round(duration*FPS),show=n=>{const t=n/FPS;let i=shots.length-1;while(i&&shots[i].start>t+1e-6)i--;return draw(i,t-shots[i].start)};
let playing=false,start=0;const bar=$('bar');bar.max=total-1;
const seek=n=>{const s=show(+n);bar.value=n;$('info').value=`Shot ${s.id}  ${(n/FPS).toFixed(1)} s`;$('voice').textContent=s.voice};
const tick=()=>{if(!playing)return;const n=Math.floor((performance.now()-start)*FPS/1000);if(n>=total){playing=false;return}seek(n);requestAnimationFrame(tick)};
bar.oninput=()=>{playing=false;seek(bar.value)};$('play').onclick=()=>{playing=!playing;start=performance.now()-bar.value*1000/FPS;tick()};
window.__world=world;window.board={shots,duration,total,FPS,frame:n=>{show(n);return canvas.toDataURL('image/jpeg',.95).split(',')[1]}};
if(!query.has('capture'))seek(0);
