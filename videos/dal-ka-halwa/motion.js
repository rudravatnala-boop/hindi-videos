// Every shot is a pure function of its local time. Nothing here stores state between frames.
const {sin,cos,PI,max,min,abs}=Math;
const clamp=(v,a=0,b=1)=>min(b,max(a,v));
const ease=(t,a,b)=>{const k=clamp((t-a)/(b-a));return k*k*(3-2*k)};
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
// Dolly the eye from the shot's opening position to its closing one; the look point stays put.
const dolly=(s,k)=>{const [e,l,f]=s.cam,t=s.camTo??e,e2=Array.isArray(t[0])?t[0]:t,l2=Array.isArray(t[1])?t[1]:l;
 s.cam=[e.map((v,i)=>v+(e2[i]-v)*k),l.map((v,i)=>v+(l2[i]-v)*k),f]};
const jolt=(s,t,amt)=>{if(t>=0&&t<.34)s.shake=amt*(1-t/.34)};
const M={
 '01'(s,t,u){dolly(s,ease(u,0,1));s.cyl=-1.2+.22*sin(t*1.7);s.flame=.4+.12*sin(t*13)+.06*sin(t*29);s.cooker.steam=.1+.05*sin(t*3);s.tags[0].push(ease(t,.15,.45))},
 '02'(s,t,u){dolly(s,ease(u,0,1));s.ladleK=ease(t,.1,.95);s.cooker.steam=.22+.08*sin(t*4);s.tags[0].push(ease(t,.2,.5))},
 '03'(s,t,u){dolly(s,ease(u,0,1));s.pour=ease(t,.1,.45)*(1-ease(t,1.45,1.75));s.splash=s.pour;s.cooker.grains=.5+.25*ease(t,.4,1.6);s.tags[0].push(ease(t,.15,.45))},
 '04'(s,t,u){dolly(s,ease(u,0,1));s.cooker.lidY=.3*(1-ease(t,.08,.4));jolt(s,t-.4,.006);s.stoneY=1.3-.22*ease(t,.7,1.0);jolt(s,t-1.0,.012);s.cooker.steam=.12+.25*ease(t,1.0,1.5);s.tags[0].push(ease(t,.5,.8))},
 '05'(s,t,u){dolly(s,ease(u,0,1));s.cooker.lidY=1.15*ease(t,.18,.45);s.stoneY=1.08+1.6*ease(t,.18,.5);s.crackK=ease(t,.32,.7);s.burst=ease(t,.15,.45)*(1-ease(t,1.3,2.0));s.cooker.steam=1.2*(1-ease(t,1.4,2.1));jolt(s,t-.4,.014);s.flash=max(0,1-abs(t-.4)*4)*.3;s.flashColor='255,240,205';s.bigK=ease(t,.45,.65);if(s.bigK<.01)delete s.big},
 '06'(s,t,u){dolly(s,ease(u,0,1));s.cooker.lidTilt=.46*ease(t,.15,1.3);s.cooker.lidY=-.015*ease(t,.5,1.3);s.labelK=ease(t,.5,.7)},
 '07'(s,t,u){dolly(s,ease(u,0,1));s.cooker.arrows=ease(t,.1,.45);s.cooker.seal=ease(t,.45,1.0);s.cooker.lidTilt=.12*(1-ease(t,.6,1.2));s.labelK=ease(t,.5,.7)},
 '08'(s,t,u){dolly(s,ease(u,0,1));s.cooker.side=1;s.cooker.arrows=.25+.15*sin(t*6);s.labelK=ease(t,.3,.5)},
 '09'(s,t,u){dolly(s,ease(u,0,1));s.cooker.gasketK=ease(t,.3,.85);s.cooker.gasketY=.26*(1-ease(t,.3,.8));s.cooker.side=.9*(1-ease(t,.75,1.4));s.labelK=ease(t,.55,.75)},
 '10'(s,t,u){dolly(s,ease(u,0,1));const k=ease(t,.15,2.1);s.temp=100+21*k;s.cooker.grains=1+.75*k;s.cooker.grainCook=ease(t,.4,2.2);s.cooker.gravy=ease(t,.8,2.2);s.tags[0].push(ease(t,.5,.8))},
 '11'(s,t,u){dolly(s,ease(u,0,1));s.cooker.ventOpen=ease(t,.3,1.2);s.labelK=ease(t,.55,.75)},
 '12'(s,t,u){dolly(s,ease(u,0,1));s.temp=121-21*ease(t,.25,1.3);s.flame=1-.92*ease(t,.45,1.15);s.cyl=-1.15-.5*ease(t,.35,1.3);s.cooker.geyser=1-ease(t,1.4,1.95);s.cooker.steam=.35*(1-ease(t,.25,.6));s.tags[0].push(ease(t,.4,.7))},
 '13'(s,t,u){dolly(s,ease(u,0,1));s.cooker.weightY=.18*(1-ease(t,.2,1.05));s.cooker.weightSpin=.4*ease(t,.2,1.05);s.labelK=ease(t,.6,.8)},
 '14'(s,t,u){dolly(s,ease(u,0,1));s.cooker.weightY=.032*ease(t,.3,.7);s.cooker.whistle=ease(t,.35,.55);s.cooker.arrows=ease(t,.05,.35);s.cooker.weightSpin=.5+2.4*ease(t,.35,2.2);s.tags[0].push(ease(t,.4,.6))},
 '15'(s,t,u){dolly(s,ease(u,0,1));s.cooker.weightY=.032*(1-ease(t,.25,.85));s.cooker.whistle=.6*(1-ease(t,.25,.85));s.cooker.arrows=.7*(1-ease(t,.15,.75));s.tags[0].push(ease(t,.35,.55))},
 '16'(s,t,u){dolly(s,ease(u,0,1));s.cooker.danger=.55+.3*abs(sin(t*7));s.cooker.chhilka=1;s.tags[0].push(ease(t,.25,.5))},
 '17'(s,t,u){dolly(s,ease(u,0,1));const g=ease(t,.15,1.05);s.cooker.valveGlow=g*(1-ease(t,1.85,2.35));s.cooker.valve=ease(t,1.05,1.45);s.cooker.danger=.35*g;s.flash=max(0,1-abs(t-1.1)*5)*.22;s.flashColor='255,150,60';s.labelK=ease(t,.5,.7)},
 '18'(s,t,u){dolly(s,ease(u,0,1));s.hero.head=[.1,-.35+.05*sin(t*2)];s.cooker.steam=.45+.12*sin(t*3);s.tags[0].push(ease(t,.3,.55))},
 '19'(s,t,u){dolly(s,ease(u,0,1));s.dmK=ease(t,.45,1.05);s.phoneGlow=1;s.hero.head=[.06,-.55+.05*sin(t*3)]},
 '20'(s,t,u){dolly(s,ease(u,0,1));s.cooker.bounce=.004*abs(sin(t*9));s.cooker.steam=1.05+.15*sin(t*5);s.tags[0].push(ease(t,.35,.6))},
 '21'(s,t,u){dolly(s,ease(u,0,1));s.cooker.halwa=1;s.cooker.soot=1;s.cooker.lidOff=1},
 '22'(s,t,u){dolly(s,ease(u,0,1));s.hero.head=[.02,.55*ease(t,.15,.85)];s.tags[0].push(ease(t,.3,.55))},
 '23'(s,t,u){dolly(s,ease(u,0,1));s.mummy.z=-1.35+.57*ease(t,.05,1.7);s.mummy.yaw=-.85+.08*sin(t*4);s.mummy.head=[.06,-.1];s.hero.head=[.06,.7*ease(t,.1,.8)]},
 '24'(s,t,u){dolly(s,ease(u,0,1));s.mummy.z=-1.05-.2*ease(t,.2,1.9);s.mummy.yaw=-.8+.05*sin(t*5);s.hero.head=[.14+.03*sin(t*7),.15];s.bigK=ease(t,.35,.6);s.noteK=ease(t,.8,1.05)},
};
export function animate(shot,t){const s=structuredClone(shot),u=clamp(t/shot.sec);M[s.id](s,t,u);return s}
