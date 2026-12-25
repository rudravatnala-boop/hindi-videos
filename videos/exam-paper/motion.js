// What moves in each shot. Every function is pure: same time in, same picture out.
import {QUESTIONS,REPLACEMENT} from './props.js';
const {sin,cos,PI,min,max,abs,floor}=Math;
const clamp=x=>min(1,max(0,x)),ease=(x,a,b)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
const mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],k)):a+(b-a)*k;
// Falls, touches down at k=1 and bounces twice.
const drop=(x,a,b)=>{const k=max(0,(x-a)/(b-a));return k<1?1-k*k:k<1.5?.07*sin((k-1)*2*PI):k<1.8?.02*sin((k-1.5)/.3*PI):0};
const hit=(s,t,at,r,o={})=>s.hit={k:t<=0?0:t/(o.sec??.9),at,r,...o};
const jolt=(s,t,a=.014)=>{if(t>=0)s.shake=max(s.shake??0,a*max(0,1-t*3.4))};
const from=(s,cam,k)=>s.cam=mix(cam,s.cam,k);
const TOTAL=QUESTIONS.reduce((a,t)=>a+t.length+5,0);
// Where the nib is for a given amount of written text (paper lies at y .777, centre x -.08 z .04).
// The writer's sheet sits a little closer to him and slightly smaller (see writeSheet in shots.js).
const SHEET={x:-.08,y:.777,z:-.06,s:.92},rawZ=i=>(543-(240+84*i))/1086*.297;
function penAt(w){let budget=clamp(w)*TOTAL;for(let i=0;i<QUESTIONS.length;i++){const full=5+QUESTIONS[i].length;if(budget>=full){budget-=full;continue}const f=budget/full;return [SHEET.x+(-.065+.15*f)*SHEET.s,SHEET.y,SHEET.z-rawZ(i)*SHEET.s]}return [SHEET.x+.085*SHEET.s,SHEET.y,SHEET.z-rawZ(9)*SHEET.s]}
const lineZ=i=>.04-(543-(240+84*i))/1086*.297;
function writing(s,w,who='teacher'){const p=penAt(w);s.pen=[p[0],p[1]+.002,p[2]];s.people[who].R=[p[0]-.006,.803,p[2]-(s.people[who].z??0)+.008];s.sheet.write=w}
const M={
 '01'(s,t,u){from(s,[[-1.75,1.55,1.1],[-.72,1.3,-1.15],46],ease(u,0,1));s.phone.n=1+min(5,floor(t*2.5));s.phone.glow=1.3+.3*max(0,sin(t*9));s.people.student.head=[.42+.03*sin(t*2),.02*sin(t*1.3)]},
 '02'(s,t,u){s.cam=[[.02*sin(t*3),1.3,0],[.02*sin(t*3),1.26,-1],40];s.phone.n=1+min(5,floor((t-.25)*3.5));jolt(s,t-.02,.006);s.pulse=t<.2?.5*(1-t/.2):0},
 '03'(s,t,u){from(s,[[.1,2.06,-.45],[-.3,2.05,-1.78],34],ease(u,.2,1));s.clockBed=15+225*ease(t,0,1.7);s.people.student.head=[.2+.05*sin(t*1.5),0];s.phone.glow=1.2+.25*max(0,sin(t*7))},
 '04'(s,t,u){const k=ease(t,.05,.42);from(s,[[-1.1,1.6,1.5],[0,1.0,0],44],ease(u,0,1));s.sheetAt=[-.08,.777+(1-k)*.45,.04];s.sheetRot=[-PI/2,0,(1-k)*.6];hit(s,t-.42,[-.08,.78,.04],.32);jolt(s,t-.42,.008);s.bigK=ease(t,.55,.75);if(s.bigK<.01)delete s.big},
 '05'(s,t,u){from(s,[[.22,1.5,.46],[-.08,.78,-.06],36],ease(u,-.1,1));writing(s,.22*ease(t,.35,3))},
 '06'(s,t,u){from(s,[[.12,1.42,.42],[-.08,.78,-.06],34],ease(u,0,1));writing(s,.22+.78*ease(t,.15,1.9));s.tags[0][3]=(ease(t,1.9,2.1))},
 '07'(s,t,u){const k=ease(t,.1,.7),p=s.people.teacher;from(s,[[.35,1.15,1.25],[-.02,1.05,-.18],36],ease(u,0,1));s.sheetAt=mix([-.08,.777,.04],[-.02,1.12,-.18],k);s.sheetRot=mix([-PI/2,0,0],[-.35,0,0],k);s.sheetScale=1+.3*k;p.R=mix([-.12,.8,.47],[.098,1.1,.29],k);p.L=mix([.22,.79,.45],[-.132,1.02,.29],k);p.head=mix([.5,0],[.12,0],k);p.lean=.45-.3*k;s.bigK=ease(t,.6,.8)},
 '08'(s,t,u){from(s,[[1.3,1.5,1.9],[0,1.0,0],40],ease(u,0,1));s.cam[0][0]+=.01*sin(t*7);const f=t-1.5;s.flash=max(0,1-abs(f)*5)*.5;s.flashLight=4*max(0,1-abs(f)*8);s.flashAt=[.03,1.0,.15];s.people.friend.R=[-.02+.004*sin(t*5),1.08,.62];s.people.friend.head=[.7-.25*ease(f,0,.3),0]},
 '09'(s,t,u){const k=ease(t,.15,.5);s.phone.photo=k;s.phone.typing=.5+.5*sin(t*6);s.pulse=k*(.22+.12*sin(t*10))*(1-ease(t,1.4,1.8));s.cam=[[.01*sin(t*2.5),1.3,0],[0,1.27,-1],40]},
 '10'(s,t,u){from(s,[[.6,2.9,3.3],[0,.88,-.55],52],ease(u,0,1));writing(s,.6);for(const k of ['teacher2','teacher3'])s.people[k].R=[-.2+.14*((t*1.7+(k==='teacher3'?.5:0))%1),.8,.6]},
 '11'(s,t,u){const k=ease(t,.5,1.1),a=ease(t,1.3,1.9);from(s,[[.05,2.15,.8],[0,.82,.02],42],ease(u,0,1));s.pick={pick:k,away:a};s.people.teacher.R=[0,.9+.1*k-.05*a,.6-.1*k+.1*a];s.people.teacher.head=[.45-.1*k,0]},
 '12'(s,t,u){from(s,[[-.3,1.35,.5],[-.08,.78,0],34],ease(u,0,1));s.sheet.marks.circles=t<.9?[0]:[0,6];jolt(s,t-.9,.005)},
 '13'(s,t,u){const k=ease(t,.9,1.1);from(s,[[.5,1.4,.6],[.3,.78,.15],34],ease(u,0,1));s.sheet.stamp=k;hit(s,t-.9,[.1,.78,.1],.22,{dust:.6});jolt(s,t-.9,.012);s.tags[0][3]=(ease(t,.1,.4)*(1-ease(t,.8,1)))},
 '14'(s,t,u){from(s,[[-.95,1.5,.55],[-.05,.85,.05],40],ease(u,0,1));s.people.mod.R=[-.085,.82,lineZ(0)+.62+.12]},
 '15'(s,t,u){from(s,[[-.45,1.3,.55],[-.1,.78,0],34],ease(u,0,1));s.sheet.marks.tick=t<.8?[0]:[0,1];s.sheet.marks.cross=t>1.5?[2]:[];const i=t<.8?0:t<1.5?1:2,f=t<.8?ease(t,.2,.8):t<1.5?ease(t,.9,1.5):ease(t,1.6,2.2);s.redpen=[-.145+.15*f,.78,lineZ(i)+.02];s.people.mod.R=[-.145+.15*f,.82,lineZ(i)+.62+.12];if(t>1.5){jolt(s,t-1.5,.008);s.flash=max(0,1-abs(t-1.55)*7)*.25;s.flashColor='255,80,50'}},
 '16'(s,t,u){from(s,[[.1,1.3,.85],[-.08,.78,.14],34],ease(u,0,1));s.sheet.marks.replace=t>.6?REPLACEMENT:'';s.redpen=[-.08+.05*ease(t,.6,1.4),.78,lineZ(6)+.02];s.people.mod.R=[-.08+.05*ease(t,.6,1.4),.82,lineZ(6)+.62+.12]},
 '17'(s,t,u){from(s,[[2.5,2.0,3.0],[.15,1.0,-.7],50],ease(u,0,1));s.press.roll=t*7;s.press.sheets=t*.22},
 '18'(s,t,u){const k=ease(t,1.0,1.5);from(s,[[-.7,1.68,1.35],[1.0,1.1,-.4],42],ease(u,0,1));s.cam[0][1]+=.01*sin(t*9);if(t>1.0)s.phone=undefined;else{const f=ease(t,.75,1.0);if(f>0)s.phone={...s.phone,at:mix([.9,1.23,-.5],[-.6,1.5,-.2],f)}}s.people.worker.R=mix([-.05,1.25,.25],[-.06,1.06,.3],k);s.tags[0][3]=(ease(t,1.05,1.25));s.press.roll=t*7;s.press.sheets=t*.3},
 '19'(s,t,u){from(s,[[-1.9,1.5,-.5],[-1.9,1.75,-2.5],44],ease(u,.25,.9));s.press.roll=t*7;s.press.sheets=t*.3},
 '20'(s,t,u){from(s,[[2.6,1.5,1.9],[1.72,.84,.98],40],ease(u,0,1));s.packetLift=.08*(1-ease(t,0,.5));hit(s,t-.5,[1.8,.8,1.0],.18,{dust:.5,sec:.6});s.sealOn=ease(t,1.3,1.9);s.tags[0][3]=ease(t,1.3,1.9);jolt(s,t-1.6,.006);s.people.worker.R=mix([-.12,.94,.42],[-.12,.85,.4],ease(t,1.3,1.6));s.press.roll=t*7;s.press.sheets=t*.3},
 '21'(s,t,u){from(s,[[-.5,1.1,.8],[0,.3,-.1],40],ease(u,0,1));s.cam[0][0]+=.006*sin(t*11);s.cam[0][1]+=.004*sin(t*13);s.torchAt=[-.2+.4*sin(t*1.8),.3,-.1];s.hand=ease(t,.6,1.5)*.7},
 '22'(s,t,u){const f=t-1.1;from(s,[[-.28,1.9,-.72],[-.72,.93,.1],48],ease(u,0,1));s.flash=max(0,1-abs(f)*6)*.8;s.flashLight=10*max(0,1-abs(f)*8);s.flashAt=[-.75,.95,-.02];s.tags[0][3]=(ease(t,1.2,1.4));s.people.principal.R=[.0+.02*sin(t*2),.98,.5];s.people.principal.L=[.24,1.0,.5]},
 '23'(s,t,u){from(s,[[-1.3,1.3,.6],[-.3,.9,-1.0],40],ease(u,0,1));s.almirah=ease(t,1.1,1.9);hit(s,t-1.9,[1.3,.9,-.75],.3,{dust:.2,sec:.5});jolt(s,t-1.9,.006)},
 '24'(s,t,u){const k=ease(t,.2,1.0);from(s,[[-.4,1.15,.4],[-.75,.82,-.05],30],ease(u,0,1));s.peel=k;s.pulse=k*(.35+.3*sin(t*14));jolt(s,t-1.0,.01);s.flash=max(0,1-abs(t-1.02)*8)*.3;s.flashColor='255,60,40'},
 '25'(s,t,u){const k=ease(u,.16,.86);from(s,[[1.5,1.85,11.2],[1.5,1.5,2.4],54],k);s.people.invig.head=[.3,.05*sin(t*1.5)];if(k<1){s.light={...s.light,env:.95,hemi:2.0,key:2.5};s.bg=0x74b4e2}},
 '26'(s,t,u){const k=drop(t,-.1,.45),c=ease(t,1.0,1.6);from(s,[[-.5,1.78,-.1],[-.33,.78,-1.45],44],ease(u,0,1));s.setDrop=.5*k;hit(s,t-.45,[-.33,.76,-1.5],.2,{dust:.6,sec:.6});s.sealCut=c;s.people.student.R=mix([-.2,.95,.3],[-.08,.8,.42],c);s.people.student.R=mix(s.people.student.R,[-.2,.95,.3],ease(k,0,1)*(1-c))},
 '27'(s,t,u){const k=ease(t,.3,1.0),p=s.people.student,f=s.people.friend;from(s,[[-.75,1.72,-3.3],[-.05,.95,-1.2],46],ease(u,0,1));p.head=[.15,.8*k];p.lean=.36+.1*k;f.L=mix([-.18,.79,.4],[.02,.78,.42],k);f.head=[.1,-.5*k]},
 '28'(s,t,u){from(s,[[0,2.9,-.7],[0,.75,-1.5],48],ease(u,0,1));s.tags[0][3]=(ease(t,.3,.5));s.tags[1][3]=(ease(t,.6,.8))},
 '29'(s,t,u){from(s,[[-.35,1.42,-3.0],[-.33,1.1,-1.12],36],ease(u,0,1));s.people.student.head=[.12,.5+.3*sin(t*3.2)];s.people.student.lean=.44},
 '30'(s,t,u){from(s,[[0,1.15,.95],[0,1.1,0],36],ease(u,0,1));s.fanK=ease(t,.2,1.6)},
 '31'(s,t,u){from(s,[[.95,1.4,-2.9],[.33,1.1,-1.12],36],ease(u,0,1));s.noteK=ease(t,.8,1.0);s.people.friend.head=mix([.5,.35],[.12,.05],ease(t,1.6,2.2))},
 '32'(s,t,u){s.phone.glow=1.3+.3*max(0,sin(t*9))},
};
export function animate(shot,t){const s=structuredClone(shot),u=clamp(t/shot.sec);M[s.id](s,t,u);
 // Headline cards, tags and leader-line labels pop in on their own unless the shot drives them.
 if(s.big&&s.bigK===undefined)s.bigK=ease(t,.12,.42)*(1-ease(t,shot.sec-.3,shot.sec-.06));
 if(s.label&&s.labelK===undefined)s.labelK=ease(t,.3,.6)*(1-ease(t,shot.sec-.25,shot.sec-.05));
 for(const g of s.tags??[])if(g[3]===1)g[3]=ease(t,.2,.5);
 return s}
