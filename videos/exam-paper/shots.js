// voice: Hindi narration (the user's script). caption: what appears on screen, *word* is highlighted, | splits it over the shot.
// cam: [eye, look, vertical fov] and is the END of the move; motion.js blends from a start. at: storyboard moments in seconds.
const PI=Math.PI;
// Heater-grade lighting: every set keeps its mood but sits in the same bright, contrasty range as bonfire-to-heater.
const night={env:.42,hemi:1.85,moon:3.0,key:.85,lamp:3.8},study={env:.6,hemi:1.45,moon:0,key:1.55,lamp:.85},press={env:.85,hemi:2.0,key:1.8,room:4.5},vanL={env:.34,hemi:.8,key:.3,moon:1.6,torch:7.5},bank={env:.6,hemi:1.4,key:1.2,room:4.0},hallL={env:.7,hemi:1.6,key:1.75,tube:2.2,sun:2.6},dark={env:.18,hemi:.55,key:.2};
const inBed={x:-.7,z:-1.22,yaw:0,sit:.52,lean:.3,head:[.42,0],shawl:false,L:[.11,.98,.3],R:[-.11,.98,.3],palm:[0,-.2,1],curl:.35};
const writePose={x:0,z:-.47,yaw:0,sit:.45,lean:.45,head:[.5,0],shawl:false,curl:.62,palm:[0,-.8,.6],L:[.22,.79,.5],R:[-.12,.8,.62]};
// The moderator keeps the older, more upright seat so his red pen lines up with the hand formulas in motion.js (14-16).
const markPose={...writePose,z:-.48,lean:.32,L:[.22,.79,.5]};
const writeSheet={sheetAt:[-.08,.777,-.06],sheetScale:.92};
const hallSit={x:-.33,z:-1.1,yaw:PI,sit:.45,lean:.36,head:[.5,0],shawl:false,R:[-.08,.8,.42],L:[.18,.79,.4],palm:[0,-.8,.6],curl:.5};
const friendSit={...hallSit,x:.33,R:[-.1,.8,.42],L:[-.18,.79,.4]};
const workerStand={x:1.15,z:-.35,yaw:-PI/2-.35,lean:.15,head:[.3,0],shawl:false,R:[-.05,.98,.42],L:[.1,.95,.38],palm:[0,-.6,.8],curl:.3};
export const FPS=24;
export const shots=[
 {id:'01',sec:2.4,at:[0,1.6],voice:'Exam से एक रात पहले group में message आया:',caption:'Exam se ek raat pehle|group mein *message* aaya:',move:'Night bedroom. Camera creeps from the door to over his shoulder. Only the phone lights his face; the moon is in the window.',
  show:'bedroom p_student',people:{student:inBed},phone:{at:[-.7,1.04,-.86],rot:[-1,0,0],n:5,glow:.6},light:night,cam:[[-1.35,1.4,.6],[-.72,1.3,-1.15],46]},
 {id:'02',sec:2.2,at:[.4,1.8],voice:'"भाई, paper leak हो गया!"',caption:'"Bhai, paper *leak* ho gaya!"',move:'Macro on the chat. The message lands with a buzz, then replies flood in. Slight handheld tilt.',
  show:'heroPhone',phone:{cam:1,scale:2.0,n:1},light:dark,cam:[[0,1.3,0],[0,1.26,-1],40]},
 {id:'03',sec:2.2,at:[.3,1.8],voice:'पूरी रात किसी को नींद नहीं आई।',caption:'Poori raat *neend* nahi aayi',move:'Starts on the wall clock racing from midnight to 3 am, then cranes down to him: still sitting, eyes wide.',
  show:'bedroom p_student',people:{student:{...inBed,head:[.2,0],lean:.22}},phone:{at:[-.7,1.04,-.86],rot:[-1,0,0],n:6,glow:.55},clockBed:15,light:night,cam:[[.5,1.25,1.0],[-.6,1.0,-1.1],42]},
 {id:'04',sec:2.6,at:[.5,2.2],voice:'पर सच क्या है? चलो paper zero से बनाते हैं।',caption:'Par *sach* kya hai?|Chalo paper *zero* se',big:['ZERO',null,'#d6f25a',130],move:'Hard cut to morning. A blank sheet drops onto the desk and the camera swings down from the window to the empty page.',
  show:'studyRoom deskUnit chair0 p_teacher',people:{teacher:{...writePose,R:[-.2,.8,.42],head:[.35,0]}},sheet:{write:0},...writeSheet,light:{...study,lamp:.3},cam:[[.1,1.45,1.2],[.02,1.0,0],44]},
 {id:'05',sec:3.2,at:[.6,2.6],voice:'एक copy में दस questions लिखो,',caption:'Ek copy mein *das questions* likho',move:'Top-down on the page. His pen writes the first questions; the ink appears under the nib. Slow push-in.',
  show:'studyRoom deskUnit chair0 p_teacher',people:{teacher:writePose},sheet:{write:.22},...writeSheet,light:study,cam:[[.1,1.42,.34],[-.08,.78,-.06],34]},
 {id:'06',sec:2.4,at:[.6,2.0],voice:'और कल बच्चों को दे दो।',caption:'Aur kal bachchon ko *de do*',move:'Time-lapse: the pen races down the page, Q2 to Q10 appear in a blink and a 10/10 counter pops.',
  show:'studyRoom deskUnit chair0 p_teacher',people:{teacher:writePose},sheet:{write:1},...writeSheet,light:study,tags:[['10 / 10','#d6f25a',[.32,1.0,.1],1]],cam:[[0,1.38,.3],[-.08,.78,-.06],34]},
 {id:'07',sec:2.0,at:[.5,1.6],voice:'बन गया paper!',caption:'*Ban gaya* paper!',big:['BAN GAYA PAPER!',null,'#d6f25a',64],move:'He lifts the finished sheet toward the camera like a trophy. Low angle, the page fills the frame.',
  show:'studyRoom deskUnit chair0 p_teacher',people:{teacher:{...writePose,R:[.098,1.1,.29],L:[-.132,1.02,.29],head:[.12,0],lean:.15}},sheet:{write:1},sheetAt:[-.02,1.12,-.18],sheetRot:[-.35,0,0],sheetScale:1.3,light:study,cam:[[.2,1.12,1.0],[-.02,1.08,-.18],36]},
 {id:'08',sec:2.6,at:[.6,2.2],voice:'पर तुम्हारा दोस्त रात को वो copy देख गया।',caption:'Par dost ne raat ko|copy *dekh gaya*',move:'Same desk at night, lamp off. A friend leans over the page with his phone; the flash fires and freezes the page. Handheld creep from the door.',
  show:'studyRoom deskUnit chair0 p_friend',people:{friend:{x:.05,z:-.5,yaw:0,lean:.55,head:[.7,0],shawl:false,R:[-.02,1.08,.62],L:[.28,.8,.55],palm:[0,-1,.2],curl:.2}},sheet:{write:1},phone:{at:[.03,1.08,.2],rot:[-PI/2,0,0],n:3,glow:.7,time:'02:40'},light:{env:.14,hemi:.6,moon:.7,key:0,lamp:0},cam:[[.55,1.48,1.3],[-.02,1.0,.02],42]},
 {id:'09',sec:2.0,at:[.4,1.7],voice:'',caption:'Ek photo, aur *poora paper bahar*!',move:'A dark hostel room at night: five students, five phones, every screen showing the same page. Red threads jump from phone to phone as the forwards climb.',
  show:'leakRoom',light:{env:.22,hemi:.62,key:0},bg:0x07090f,cam:[[0,1.2,-38.3],[0,1.06,-40.4],48],
  tags:[['FORWARDED 12×','#ff5b3d',[-1.5,1.5,-40.4],1],['FORWARDED 48×','#ff5b3d',[1.45,1.55,-39.5],1],['1.2k SHARES','#ffb13b',[0,1.75,-40.9],1]]},
 {id:'10',sec:3.2,at:[.5,2.6],voice:'तो एक नहीं, कई teachers अलग-अलग paper बनाते हैं,',caption:'To ek nahi, *kai teachers*',move:'Wide crane across three desks in one room. Three teachers, three sheets, three coloured folders. Each page has different questions.',
  show:'studyRoom deskUnit rowDesks chair0 p_teacher p_teacher2 p_teacher3',people:{teacher:writePose,teacher2:{...writePose,x:-.78,z:-1.18,R:[-.2,.8,.6]},teacher3:{...writePose,x:.78,z:-1.18,R:[-.2,.8,.6]}},sheet:{write:.6},light:study,cam:[[.35,2.5,2.75],[0,.88,-.55],52]},
 {id:'11',sec:2.6,at:[.4,2.2],voice:'और उनमें से सिर्फ़ एक select होता है।',caption:'Unme se *sirf ek* select hota hai',move:'Top-down: three folders on the desk. A hand takes the middle one without opening it; the other two slide to the backup drawer.',
  show:'studyRoom deskUnit chair0 p_teacher pick',people:{teacher:{...writePose,R:[0,.9,.6],head:[.45,0]}},sheet:{write:1},light:study,cam:[[-.02,1.95,.62],[0,.8,.03],42]},
 {id:'12',sec:2.0,at:[.5,1.7],voice:'पर किसी ने question दो बार लिख दिया,',caption:'Ek question *do baar*!',move:'Macro down the page. Two red circles snap around the same question appearing twice.',
  show:'studyRoom deskUnit p_mod',people:{mod:{...markPose,R:[-.25,.8,.5]}},sheet:{write:1,marks:{circles:[0]}},light:study,cam:[[-.3,1.3,.75],[-.08,.78,.12],34]},
 {id:'13',sec:2.0,at:[.4,1.7],voice:'और किसी ने syllabus से बाहर का पूछ लिया!',caption:'Aur *syllabus se bahar*!',move:'Whip from the syllabus card ("sequel not included") to Q3, and a red stamp slams across it.',
  show:'studyRoom deskUnit p_mod',people:{mod:{...markPose,R:[-.25,.8,.5]}},sheet:{write:1,marks:{circles:[0,6]},stamp:1},light:study,tags:[['SYLLABUS: HERA PHERI 2000','#ffb13b',[.4,.8,.2],1]],cam:[[.1,1.3,.55],[-.02,.78,.05],34]},
 {id:'14',sec:1.8,at:[.3,1.5],voice:'तो एक moderator हर question check करता है।',caption:'To ek *moderator* check karta hai',move:'New character: the moderator, glasses on, red pen. Camera slides in from behind his shoulder to the page.',
  show:'studyRoom deskUnit chair0 p_mod',people:{mod:markPose},sheet:{write:1},redpen:[-.085,.78,.027],light:study,cam:[[-.42,1.44,.3],[-.05,.82,.06],40]},
 {id:'15',sec:2.4,at:[.6,1.9],voice:'Correct है? Syllabus में है?',caption:'*Correct* hai?|*Syllabus* mein hai?',move:'Lateral dolly along the page: green ticks appear where he solves Q1 and Q2 in the margin; Q3 gets a red cross.',
  show:'studyRoom deskUnit p_mod',people:{mod:{...markPose,R:[-.2,.8,.62]}},sheet:{write:1,marks:{tick:[0]}},redpen:[-.1,.78,.03],light:study,cam:[[.35,1.3,.55],[-.05,.78,.08],34]},
 {id:'16',sec:1.8,at:[.5,1.5],voice:'Repeat तो नहीं?',caption:'*Repeat* to nahi?',move:'Push into Q7: the repeated line is struck through and a new question is written in red.',
  show:'studyRoom deskUnit p_mod',people:{mod:{...markPose,R:[-.2,.8,.7]}},sheet:{write:1,marks:{tick:[0,1,3,4,5],cross:[2],strike:[6],replace:''}},redpen:[-.08,.78,.16],light:study,cam:[[.08,1.22,.7],[-.08,.78,.15],32]},
 {id:'17',sec:2.4,at:[.5,2.0],voice:'अब printing।',caption:'Ab *printing*',move:'The press hall. Rollers turn, sheets with the questions run down the belt. Camera tracks along the machine.',
  show:'press p_worker',people:{worker:workerStand},press:{roll:6,sheets:.25,stack:.3},light:press,cam:[[1.7,1.8,2.5],[.0,1.0,-.7],48]},
 {id:'18',sec:2.6,at:[.5,1.8,2.4],voice:'Press में कोई photo खींच ले तो?',caption:'Press mein koi *photo* khainch le to?',move:'A worker raises a phone toward the fresh sheets. Red NO PHONE sign; the phone goes into a locker. Quick handheld push.',
  show:'press p_worker',people:{worker:{...workerStand,R:[-.05,1.25,.3],head:[.1,0]}},phone:{at:[.9,1.23,-.5],rot:[-.3,.3,0],n:2,glow:.5},press:{roll:6,sheets:.5,stack:.5},light:press,tags:[['LOCKED AWAY','#8dff9d',[-2.8,1.2,-.3],0]],cam:[[-.15,1.5,.95],[1.05,1.12,-.4],42]},
 {id:'19',sec:2.6,at:[.4,2.2],voice:'इसलिए printing एक secure जगह होती है, जहाँ phone अंदर नहीं जाते,',caption:'Secure jagah, jahan|*phone andar* nahi jaate',move:'Camera starts at the door: AUTHORISED ONLY board, CCTV, phone lockers. It pushes through the door into the press hall.',
  show:'press p_worker',people:{worker:workerStand},press:{roll:6,sheets:.6,stack:.5},light:press,cam:[[-1.2,1.45,-.3],[-2.85,1.2,-.3],48]},
 {id:'20',sec:2.6,at:[.5,1.8,2.4],voice:'और print होते ही packet seal हो जाता है।',caption:'Aur print hote hi|packet *seal* ho jata hai',move:'Packing table: the counted stack slides into the packet, the flap closes and the red seal strip is pressed on, with a QR label. Orbit around the table.',
  show:'press p_worker',people:{worker:{x:1.6,z:1.5,yaw:PI,lean:.35,head:[.5,0],shawl:false,R:[-.12,.85,.42],L:[.12,.85,.42],palm:[0,-1,.3],curl:.3}},press:{roll:6,sheets:.7,stack:.9},packPacket:1,sealOn:0,light:press,cam:[[2.3,1.52,1.7],[1.72,.84,.98],40]},
 {id:'21',sec:2.0,at:[.5,1.6],voice:'पर रास्ते में किसी ने खोल लिया तो?',caption:'Par raaste mein *khol* liya to?',move:'Inside a dark van. A torch beam finds the steel trunk full of sealed packets; a gloved hand reaches in. Handheld.',
  show:'van',hand:0,light:{...vanL,torch:5},bg:0x0a1220,cam:[[-.62,1.2,.8],[.12,.3,-.3],52]},
 {id:'22',sec:2.4,at:[.4,1.5,2.1],voice:'इसलिए seal पर number होता है,',caption:'Isliye seal par *number* hota hai',move:'Bank strong room, early morning. The principal photographs the sealed packet with the tracking app before signing the register. Flash, then the upload tag.',
  show:'bank p_principal',people:{principal:{x:-.6,z:.55,yaw:PI,lean:.35,head:[.55,0],shawl:false,R:[.0,.98,.5],L:[.24,1.0,.5],palm:[0,-1,.2],curl:.2}},phone:{at:[-.72,1.0,-.02],rot:[-PI/2,0,0],n:2,glow:.5,time:'06:12'},light:bank,tags:[['SEAL No. 4471','#8dff9d',[-.62,.84,.02],0]],cam:[[-.4,1.78,-.6],[-.72,.93,.1],48]},
 {id:'23',sec:2.2,at:[.4,1.8],voice:'और packet एक locked room में रखा जाता है।',caption:'Aur packet *locked room* mein',move:'Dolly along the steel racks: rows of sealed packets, then the steel cupboard shuts and locks.',
  show:'bank',almirah:0,light:bank,cam:[[.4,1.25,.5],[.6,.9,-1.0],40]},
 {id:'24',sec:1.6,at:[.4,1.3],voice:'खुला तो तुरंत पता चल जाएगा।',caption:'*Khula* to turant pata!',move:'Macro on the seal strip: it starts to peel and the strip tears. Red flash: anyone can see it was opened.',
  show:'bank counter',peel:0,light:bank,cam:[[-.6,1.0,.2],[-.75,.8,-.05],28]},
 {id:'25',sec:2.8,at:[.4,2.4],voice:'और centre पर,',caption:'Aur centre par,',move:'Exam hall, 10:10. Rows of students from behind. The invigilator at the front holds the sealed packet; two student witnesses stand beside him. Long push-in.',
  show:'hall p_invig',people:{invig:{x:0,z:-4.0,yaw:0,lean:.1,head:[.3,0],shawl:false,L:[.12,.92,.3],R:[-.12,.92,.3],palm:[0,-.6,1],curl:.4}},hallPacket:1,light:{...hallL,keyAt:[-.5,2.85,-.35]},keyAt:[-.5,2.85,-.35],cam:[[1.35,1.5,-.15],[-.15,1.15,-2.6],46],bg:0x74b4e2},
 {id:'26',sec:2.0,at:[.4,1.6],voice:'seal बच्चों के सामने ही टूटती है।',caption:'Seal bachchon ke *saamne*|hi tootti hai',move:'Over the student\'s shoulder: the sealed set lands on his desk and he tears the seal with his thumb. Close on the strip splitting.',
  show:'hall p_student p_friend',people:{student:hallSit,friend:friendSit},sets:1,setSeal:1,setDrop:0,sealCut:0,light:{...hallL,keyAt:[-.5,2.85,-.35]},keyAt:[-.5,2.85,-.35],bg:0x74b4e2,cam:[[-.62,1.6,-.42],[-.33,.78,-1.45],44]},
 {id:'27',sec:2.4,at:[.5,2.0],voice:'पर बच्चे आपस में देखकर लिख लें तो?',caption:'Par bachche aapas mein *dekh* lein to?',move:'From the side: he leans toward his neighbour\'s page. The neighbour covers it with his arm. Slow dolly in.',
  show:'hall p_student p_friend',people:{student:{...hallSit},friend:{...friendSit}},sets:1,light:{...hallL,keyAt:[-.5,2.85,-.35]},keyAt:[-.5,2.85,-.35],bg:0x74b4e2,cam:[[-.95,1.5,-3.35],[.4,1.0,-1.15],52]},
 {id:'28',sec:2.6,at:[.5,2.1],voice:'अब काम आती है तुम्हारी पहली problem: कई sets!',caption:'Tab kaam aate hain *kai sets*!',move:'Top-down over the two desks. Left page: SET A. Right page: SET B. Same questions, different order, a few swapped. Labels flash on each page.',
  show:'hall seats',sets:1,light:{...hallL,keyAt:[-.5,2.85,-.35]},keyAt:[-.5,2.85,-.35],bg:0x74b4e2,tags:[['SET A','#ffb13b',[-.33,.76,-1.45],0],['SET B','#7fc4ff',[.33,.76,-1.45],0]],cam:[[0,2.55,-1.05],[0,.75,-1.5],46]},
 {id:'29',sec:2.2,at:[.5,1.8],voice:'Side-by-side बैठे बच्चों को अलग-अलग set मिलते हैं।',caption:'Paas wale ka *set alag*!',move:'Close on his face: eyes on the neighbour\'s page, back to his own. The questions do not match.',
  show:'hall p_student p_friend',people:{student:{...hallSit},friend:{...friendSit}},sets:1,light:{...hallL,keyAt:[-.5,2.85,-.35]},keyAt:[-.5,2.85,-.35],bg:0x74b4e2,cam:[[-.02,1.26,-2.6],[-.33,1.1,-1.12],36]},
 {id:'30',sec:2.4,at:[.6,2.0],voice:'जिसने secret बचाया था, वही अब copying भी रोकता है!',caption:'Jo secret *bachaya*,|wahi *copying* bhi roke!',move:'Three sets, A, B and C, fan out like cards against a dark background. Small orbit.',
  show:'fan',fanK:0,light:{env:.45,hemi:1.1,key:2.2},cam:[[.3,1.2,.85],[0,1.1,0],36]},
 {id:'31',sec:2.8,at:[.6,2.4],voice:'और वो दोस्त? "ये तो sir ने पढ़ाया ही नहीं था!"',caption:'Aur *wo* dost?',note:'"ये तो sir ने पढ़ाया ही नहीं था!"',noteK:0,move:'The friend who "saw" the paper stares at SET B, then at us, puzzled. Speech bubble. Hold.',
  show:'hall p_friend seats',people:{friend:{...friendSit,head:[.5,.35],R:[-.08,.8,.42],L:[.18,.79,.4]}},sets:1,light:{...hallL,keyAt:[-.5,2.85,-.35]},keyAt:[-.5,2.85,-.35],bg:0x74b4e2,cam:[[.6,1.26,-2.5],[.33,1.1,-1.12],36]},
 {id:'32',sec:1.4,at:[.3,1.1],voice:'',caption:'',move:'Cut back to the night and the glowing phone: the same first frame, so the reel loops.',
  show:'bedroom p_student',people:{student:inBed},phone:{at:[-.7,1.04,-.86],rot:[-1,0,0],n:6,glow:.6},light:night,cam:[[-1.6,1.45,.95],[-.72,1.25,-1.15],46]},
];

// ---------- On-screen graphics in the heater style: contrast tags, headline cards, leader-line labels ----------
const GFX={
 '01':{lampAt:[.46,.8,-1.6],tags:[['NEW MESSAGE','#ffb13b',[-.7,1.06,-.86],1]]},
 '03':{lampAt:[.46,.8,-1.6]},
 '05':{tags:[['10 QUESTIONS','#d6f25a',[.3,1.0,.1],1]]},
 '08':{tags:[['02:40 AM','#8fc7ff',[.03,1.09,.2],1]]},
 '09':{tone:'danger'},
 '10':{tags:[['3 TEACHERS · 3 PAPERS','#7fc4ff',[0,1.45,-1.2],1]]},
 '11':{tags:[['SIRF EK','#d6f25a',[.3,.98,.05],1]]},
 '12':{tags:[['DO BAAR','#ff5b3d',[.32,.82,.1],1]]},
 '14':{tags:[['MODERATOR','#7fc4ff',[-.05,1.24,.2],1]]},
 '15':{label:['RED PEN',[-.145,.78,.03]]},
 '16':{tags:[['REPLACED','#8dff9d',[-.03,.79,.16],1]]},
 '17':{big:['PRESS','Secure jagah','#d6f25a',128]},
 '18':{tone:'danger'},
 '19':{tags:[['CCTV','#8fc4ff',[-2.85,2.7,-2.3],1]]},
 '20':{tags:[['SEALED','#8dff9d',[1.8,.8,1.0],0]],label:['QR SEAL',[1.72,.84,.98]]},
 '21':{label:['STEEL TRUNK',[0,.3,-.1]]},
 '22':{label:['REGISTER',[-.3,.79,-.1]]},
 '23':{label:['STRONG ROOM',[.6,.9,-1.0]],tags:[['LOCKED','#ff5b3d',[1.3,.9,-1.0],1]]},
 '24':{tone:'danger',light:{...bank,key:.55,room:2.2}},
 '25':{},
 '26':{tags:[['SEAL TOOTI','#ffd23b',[-.33,.79,-1.45],1]]},
 '27':{tags:[['COPYING?','#ffb13b',[.12,1.0,-1.2],1]]},
 '28':{big:['SET A ≠ SET B','Order alag, questions same','#7fc4ff',92]},
 '30':{big:['A · B · C','Secret = kai sets','#ffb13b',132]},
 '32':{lampAt:[.46,.8,-1.6]},
};
for(const [id,g] of Object.entries(GFX)){const s=shots.find(x=>x.id===id);if(!s)throw Error('GFX '+id);
 if(g.tags)s.tags=[...(s.tags??[]),...g.tags];const {tags,...rest}=g;Object.assign(s,rest)}

{let t=0;for(const s of shots){s.start=Math.round(t*FPS)/FPS;t+=s.sec}}
export const duration=shots.reduce((a,s)=>a+s.sec,0);
