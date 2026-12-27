import {three as T} from './city/three.js';
import {piece,rod,join,person,move,hand,V,P,S,clamp,sides,focus,second} from './troupe.js';
import {bone,make} from './heroine.js';
import cards from './tour.js';
import {sweep} from './pigeons.js';
const {sin,cos,hypot,PI,min,max,abs}=Math,W=0xffecd0,B=0x292338,R=0xc42e32,Y=0xffb327,L=0x7d3920,A=0x236b78,M=0x87d9b6,pink=0xf67791,gray=0xc5acaa;
const colors=[0xa72b2c,0xdc8922,M,0xff6713,0x354996,0xac69ad,0x4c6038],hues=[B,0x675050,B,gray,B,0xd4bec1,0x582728];
const palette=[0x006969,0xb5472b,0x586094,0x7c294d,0x467248,0xce7d22,0x437aa1,0x805592,0xb14352,0x445583,0x228982,0xb06342];
function model(o,i,n=-1){
 const casual=n>=0,c=casual?palette[n%12]:colors[i],h=casual?[B,0x833722,0x482223,gray,0x653326][n%5]:hues[i];
 const a=person(o,[5,0,0,0,2,4,5][i],{coat:c,hair:h,pants:[0x344c6c,0x513334,B,0x434227,0x273666,0x493349,0xad6d3c][i],sleeve:casual?c:[c,0x6799ba,pink,0x4c552c,c,W,c][i]});
 a.r.scale.setScalar(casual?.81+.075*(n%5):[1.04,1.08,.96,1.01,1.09,.92,1.14][i]);
 make(a.head,(e,b,k)=>{
 if(i===0){e(casual?W:Y,0,.704,-.09,.485,.308,.461);k(casual?W:Y,0,.604,-.062,.479,.48,.126,.92)}
 if(i===1){e(casual?B:0x214154,0,.753,-.05,.486,.201,.449,.25);e(h,0,.051,.244,.191,.103,.155)}
 if(i===1||i===3)for(let s of sides)e(h,.104*s,.216,.429,.123,.052,.04,s*.23);
 if(i===2||i===4||i===5)for(let j=-4;j<=4;j++)e(h,.409*sin(j*.41),.288,-.304*cos(j*.41),.13,.205,.152);
 if(i===4)e(h,0,.378,-.505,.201,.388,.192,-.22);
 if(i===2&&!casual){k(W,0,.805,-.04,.385,.342,.233,.76);k(pink,0,.861,-.04,.386,.385,.043,.762)}
 if(i===3){k(B,0,.727,0,.477,.432,.207,.89);e(B,0,.627,.372,.374,.043,.216);b(Y,0,.73,.422,.103,.068,.043)}
 if(i===5||casual&&n%4===0)for(let s of sides){for(let j=0;j<16;j++)e(i===5?R:B,.156*s+.125*cos(j*PI/8),.335+.121*sin(j*PI/8),.449,.027,.026,.014);b(B,0,.343,.45,.074,.024,.022)}
 });
 make(a.body,(e,b,k)=>{
 if(i===4||i===2)k(c,0,.059,0,.25,.382,.445,.823);
 for(let s of sides){
 if(i===0){for(let j=-1;j<2;j++)b(B,.119*s,.318+j*.162,.227,.217,.024,.019);b(B,.164*s,.324,.213,.032,.577,.024)}
 if(i===3&&!casual){b(W,s*.176,.331,.236,.057,.514,.041);k(W,0,.183,0,.336,.336,.047,.836)}
 if(i===4)for(let j=0;j<3;j++)e(Y,.105*s,.144+j*.116,.238,.022,.022,.022);
 }
 if(i===1&&!casual)for(let j=0;j<9;j++)e([R,A,W][j%3],.19*sin(j*14),.101+.038*j,.248,.021,.028,.021);
 if(i===2&&!casual){k(L,0,.268,.277,.057,.005,.111);e(pink,0,.346,.28,.066,.059,.044)}
 if(i===4||casual&&n%3===0){e(n%2===0?W:Y,0,.586,0,.318,.106,.298);b(n%2===0?W:Y,-.227,.374,-.217,.118,.414,.082,.24)}
 if(i===4&&!casual){b(W,0,.395,.262,.148,.096,.018);b(L,-.25,.312,.176,.052,.651,.044,-.199);b(L,-.343,.073,.021,.181,.22,.266)}
 if(i===6||casual&&n%3===1){e(i===6?0xb74a26:L,0,.339,-.294,.317,.36,.19);b(L,0,.296,-.443,.41,.224,.103);for(let s of sides)b(L,s*.201,.373,.172,.051,.443,.045)}
 if(i===5||casual&&n%3===2){b(B,0,.334,.244,.055,.781,.049,-.76);e(L,.234,.11,.203,.182,.119,.096)}
 });
 return a
}
const templates=new Map();
export function pedestrian(o,n,u,visible,third,d,t,range){
 if(!visible){if(n.look12)n.look12.r.visible=false;return}
 const j=n.spec.seed%21;
 if(!n.look12){
 if(!templates.has(j))templates.set(j,model(new T.Group(),j%7,j));
 const src=templates.get(j),obj=src.r.clone(),mapping=new Map(),layers=[];
 function link(a,b){mapping.set(a,b);if(b.isMesh&&b.parent.isMesh)layers.push(b);a.children.forEach((v,i)=>link(v,b.children[i]))}link(src.r,obj);
 n.look12={...src,r:obj,body:mapping.get(src.body),head:mapping.get(src.head),limbs:src.limbs.map(l=>Object.fromEntries(Object.entries(l).map(([k,x])=>[k,mapping.get(x)??x]))),layers};
 o.add(obj)
 }
 const a=n.look12;a.r.visible=true;a.r.scale.setScalar(templates.get(j).r.scale.y*(third?1:.76));
 a.layers.forEach(l=>l.visible=range<30);
 const speed=n.stride,ph=d*PI*(1.38+.104*(j%5)),pause=1-speed;
 move(a,u.x,u.z,u.yaw,ph,speed,0,0,speed*.053+.024*sin(t*2+j),pause*sin(t+j));
 if(n.concert&&n.attended&&n.pause>0){
 const delta=Math.atan2(n.concert.x-u.x,-503.5-u.z)-u.yaw;
 a.r.rotation.y+=Math.atan2(sin(delta),cos(delta))*P(n.pause,0,3.55,.55)
 }
 a.r.position.y=Math.max(.083,u.y);a.head.rotation.y+=.36*pause*sin(t+j);
 for(let s of sides)hand(a,s,V(s*.36,.037+.045*sin(t+j),-.312*s*speed*sin(ph)+.044))
}
function cone(o,winter=false){
 return piece(o,0,0,0,(e,b,c)=>{if(winter){c(R,0,.067,0,.096,.069,.217);c(W,0,.178,0,.108,.107,.041);return}
 c(0xd28031,0,.041,0,.093,.017,.24);e(W,0,.185,0,.114,.098,.107);e(pink,0,.286,0,.099,.094,.1)})
}
function umbrella(o,size,col){
 const g=piece(o,0,0,0,(e,b,c)=>{c(B,0,.55,0,.017,.018,1.1);for(let j=0;j<12;j++){let v=j*PI/6;e(j%2?W:col,.36*sin(v),1.04,.36*cos(v),.19,.068,.42,0,.23,v)}e(col,0,1.19,0,.088,.09,.088)});
 g.scale.setScalar(size);return g
}
function stand(o,x,z){
 let r=bone(o,x,.123,z);
 piece(r,0,0,0,(e,b,c)=>{
 b(M,0,.573,0,1.475,.644,.708);b(W,0,.91,0,1.57,.087,.79);b(pink,0,.748,.365,1.447,.066,.031);
 for(let s of sides){e(B,s*.518,.242,.357,.248,.247,.061);e(W,s*.518,.242,.409,.178,.177,.03);e(pink,s*.518,.242,.445,.063,.063,.028)}
 c(L,0,.449,.393,.101,.012,.191);e(W,0,.581,.4,.122,.11,.054);e(pink,0,.69,.403,.108,.083,.05)
 });
 umbrella(r,1.58,pink).position.set(.653,.928,-.328);return r
}
function painting(o){
 let pad=bone(o,.674,1.237,.058);
 piece(pad,0,0,0,(e,b)=>{for(let s of sides)b(L,.263*s,-.389,0,.056,1.49,.065,s*.21);b(L,0,-.644,0,.746,.079,.065);b(L,0,0,.024,.902,1.106,.054);b(W,0,0,.06,.838,1.034,.036)});
 const steps=[];
 for(let j=0;j<8;j++)steps.push(piece(pad,0,0,.084+j*.005,(e,b)=>{
 if(!j)b(0x89bdeb,0,.191,0,.772,.554,.01);
 if(j===1){e(W,-.136,.334,0,.153,.047,.009);e(W,-.194,.367,0,.071,.036,.01)}
 if(j===2)for(let s of sides)b(0x8074a1,.118*s,.042,0,.333,.33,.014,.225*s);
 if(j===3)b(0x808749,0,-.208,0,.771,.509,.014);
 if(j===4)for(let s of sides)e(0x507349,.27*s,-.104,0,.11,.192,.014);
 if(j===5)b(R,0,-.23,0,.354,.305,.012);
 if(j===6){b(W,0,-.112,0,.348,.037,.017);b(W,0,-.233,0,.35,.035,.017);for(let s of sides)b(B,s*.078,-.169,.007,.128,.071,.012)}
 if(j===7){e(Y,0,-.3,.018,.036,.036,.02);for(let s of sides)b(L,.139*s,-.423,0,.03,.107,.016,.43*s)}
 },0));
 const portrait=piece(pad,0,0,.158,(e,b,c)=>{b(0xfde5be,0,0,0,.788,.975,.013);e(R,0,-.328,.021,.272,.144,.024);e(B,0,.034,.035,.29,.298,.026);e(0xffad74,0,.019,.066,.213,.232,.021);for(let s of sides)e(B,.086*s,.047,.101,.024,.045,.009);e(R,0,.25,.107,.278,.117,.027,.235);e(Y,.14,.275,.14,.038,.036,.011)});
 return {pad,steps,portrait}
}
function create(scene){
 let g=bone(scene),sites=[-503.5,-521,-509.4,-517.25,-497].map(z=>bone(g,0,0,z)),[music,paint,ice,clean,tour]=sites;
 const actors=Array.from({length:7},(_,i)=>model(sites[min(i,4)],i));
 const [m,h,v,d,l,f,k]=actors;
 const guitar=piece(m.body,0,.332,.409,(e,b)=>{
 e(0xc16b1f,-.243,0,0,.304,.307,.106);e(0xe89532,.045,0,0,.234,.247,.103);e(B,-.093,0,.109,.094,.094,.018);b(L,.438,0,0,.804,.108,.101);b(0x5f3225,.851,0,0,.203,.165,.105);
 for(let j=-2;j<=2;j++)b(W,.204,j*.017,.133,1.166,.007,.009)
 },.004);guitar.rotation.z=.335;
 const caseG=piece(m.body,0,.336,-.291,(e,b)=>{e(B,0,0,0,.32,.493,.152);b(B,0,.644,0,.166,.773,.141)});
 const mouth=piece(m.head,0,.179,.419,e=>e(B,0,0,0,.055,.05,.015));
 const coin=piece(music,0,0,0,e=>e(Y,0,0,0,.091,.092,.03));
 piece(music,-.88,.18,.79,(e,b,c)=>{c(L,0,0,0,.224,.185,.126);c(B,0,.072,0,.194,.194,.017)});
 const canvas=painting(paint);
 const palette=piece(h.limbs[0].palm,0,0,.066,e=>{e(0xe0ab64,0,0,0,.244,.081,.196);[R,Y,A,W].forEach((c,j)=>e(c,.12*cos(j*1.6),.07,.098*sin(j*1.6),.032,.021,.04))});
 const brush=rod(h.body,L,.019);
 const cart=stand(ice,0,-.381),snack=cone(v.limbs[1].palm),cup=cone(v.limbs[1].palm,true);
 const lid=piece(cart,0,.978,-.342,(e,b)=>b(A,0,0,.343,1.414,.058,.694));
 const broom=rod(clean,L,.032),straw=piece(clean,0,0,0,(e,b,c)=>{c(Y,0,.189,0,.056,.273,.39);c(R,0,.328,0,.099,.104,.074)}),blade=piece(clean,0,.2,0,(e,b)=>b(A,0,.172,0,.677,.332,.084));
 const leaves=Array.from({length:25},(_,j)=>piece(clean,0,0,0,e=>e([0xdb631c,Y,0xaa4324][j%3],0,0,0,.097,.022,.053,j*.37),0));
 const flag=piece(l.limbs[0].palm,0,0,0,(e,b,c)=>{c(L,0,.458,0,.018,.018,1.375);for(let j=0;j<13;j++)b(R,-j*.033,.976,0,.036,.314-j*.022,.024)},.002);
 const camera=piece(f.body,0,0,0,(e,b)=>{b(B,0,0,0,.374,.239,.138);e(A,0,0,.074,.105,.106,.077)});
 const map=piece(k.body,0,0,0,(e,b)=>{for(let s of sides){b(W,.135*s,0,0,.283,.329,.021,0,0,s*.188);b(A,.118*s,0,.023,.067,.259,.014,s*.41)}});
 const rain=[l,f,k].map((a,j)=>umbrella(a.r,1.03,[Y,0xad6098,A][j]));
 return {g,sites,actors,guitar,caseG,mouth,coin,canvas,brush,cart,snack,cup,lid,broom,straw,blade,leaves,flag,camera,map,rain}
}

const names=['Гитарист','Мастерская','Мороженое','Дворник','Экскурсия'],verbs=['оставить монетку','заказать портрет','купить мороженое','поднять ветер','присоединиться'];
let city,clock=0,which=-1,walk=null,stamps=names.map(()=>-100),hot=false,closed=false,rainy=false,tip,playing=false;
export function preview(v,say){
 let j=v<9?9:v===13?-1:v+1;
 say(j<0?'Прогулка':names[j-9]+' · Y — дальше');return j
}
function hint(text){
 if(!tip){tip=document.createElement('div');tip.style.cssText='position:fixed;left:50%;bottom:13%;transform:translateX(-50%);background:#241c31ec;color:#ffefcf;padding:10px 16px;font:600 clamp(12px,1.3vw,16px)/1.4 system-ui;max-width:92vw;width:max-content;text-align:center;border-radius:14px;box-shadow:0 2px 12px #29142240;z-index:45;pointer-events:none';document.body.append(tip)}
 tip.hidden=!text;if(tip.textContent!==text)tip.textContent=text
}
export function interact(say){
 if(walk!==null){walk=null;say('Экскурсия завершена');return}
 if(which<0||!playing){say('Подойди поближе или нажми Y у «Патэ»');return}
 if(closed&&[1,2].includes(which)){say('Уже закрыто · 1 — день');return}
 stamps[which]=clock;
 if(which===4)walk=clock;
 say(['Спасибо за монетку!','Смотри на холст!',hot?'Горячий напиток':'Мороженое получено','Порыв ветра','Иди за флажком'][which])
}
let sound;
function guitarAudio(C,t,level){
 let ctx=C.context;if(!ctx||!C.mixer)return;
 if(!sound){
 const out=ctx.createGain(),buf=ctx.createBuffer(1,ctx.sampleRate*8,ctx.sampleRate),arr=buf.getChannelData(0);
 for(let i=0;i<16;i++){
 let n=[0,7,12,15,7,10,14,17,5,12,15,19,7,14,11,7][i],w=2*PI*110*2**(n/12);
 for(let j=0;j<ctx.sampleRate*1.1;j++){let v=j/ctx.sampleRate;arr[(i*ctx.sampleRate/2+j)%arr.length]+=.105*min(1,v*110)*Math.exp(-4.3*v)*(sin(w*v)+.51*sin(2*w*v)+.26*sin(w*v*3))}
 }
 let src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(out);out.gain.value=0;out.connect(C.mixer.master);src.start(0,t%8);sound={out,start:ctx.currentTime-t}
 }
 sound.out.gain.setTargetAtTime(level,ctx.currentTime,.08);return ctx.currentTime-sound.start
}
function visit(city,t,weather,show){
 const [a,b,c]=city.actors.slice(4),site=city.sites[4],joined=walk!==null,elapsed=joined?t-walk:t%34;
 let route=joined?elapsed:elapsed%34,stop=route<11?0:route<39?1:2;
 const z=joined?-497+26*clamp((elapsed-11)/18)+34*clamp((elapsed-39)/24):-497+6*P(route,8,33,6);
 const moving=joined?(elapsed>11&&elapsed<29||elapsed>39&&elapsed<63):(route>8&&route<14||route>27&&route<33),dir=!joined&&route>=24?-1:1;
 site.position.z=z;
 let q=elapsed%10;
 const flag=P(q,0,4),point=P(q,3,7),turn=P(q,7,10),shoot=P(q,2,5.9),read=P(q,5,9),late=moving?P(q,1,6,2.4):0;
 for(let [i,u] of [a,b,c].entries()){
 let face=moving?-1.57*dir:i?-.37:.71;
 let phase=(i===2?7.45:6.25)*t+.83*i;
 move(u,(i-1)*1.48*dir+late*(i===2?.84:0),i===1?-.61:.24,face,phase,moving?1:0,0,0,.065*moving,-point);
 u.head.rotation.y=turn*(i?-.67:1.04)+sin(t*1.3)*.17;
 if(!moving&&i)u.head.rotation.x=-.41*point+.316*read;
 city.rain[i].visible=weather==='rain';city.rain[i].position.set(-.42,1.417,0)
 }
 hand(a,-1,V(-.404,.289+.317*flag,.195));city.flag.rotation.z=.112*sin(t*4);
 hand(a,1,V(.383+.398*point,.201+.728*point,.226+.208*point));
 city.camera.position.set(0,.325+.655*shoot,.401+.166*shoot);city.map.position.set(0,.24+.26*read,.433);city.map.rotation.x=-.29-.33*read;
 sides.forEach(s=>{hand(b,s,V(.178*s,city.camera.position.y,city.camera.position.z));hand(c,s,V(.246*s,city.map.position.y,.399))});
 if(joined){
 if(elapsed>75){walk=null;return 'Конец прогулки · У «Империала»'}
 let line=moving?'Идём к дому № '+cards[stop][0]+' · следуй за флажком':('Мира, '+cards[stop][0]+' · '+cards[stop][1]);
 return line+'   ·   F — выйти'
 }
 return ''
}
export function life(we,k,r,p,C,view,active,say){
 const t=clock=k.simulation.time,center=we.district.promenade.center,mode=we.mode,weather=we.weather.mode,near=hypot(center(-504)-p.x,-504-p.z),idx=view-9;
 const live=k.simulation.enabled&&(near<63||walk!==null||idx>=0||t-stamps[2]<13);
 playing=active;which=-1;
 for(const n of k.simulation.actors)if(n.spec.kind==='pedestrian'&&!n.spec.featured)n.concert=live&&we.weather.mode!=='rain'&&t%16<12?{x:center(-503.5)}:null;hot=weather==='snow';rainy=weather==='rain';closed=mode==='night';
 if(!live){if(city)city.g.visible=false;if(tip)tip.hidden=true;if(sound)sound.out.gain.setTargetAtTime(0,C.context.currentTime,.045);r.snacking=false;if(r.meal)r.meal.visible=false;return}
 const a=city??=create(we.scene),[m,h,v,d]=a.actors,[music,paint,ice,clean,tour]=a.sites;
 a.g.visible=true;
 const text=visit(a,t,weather,idx);
 let dd=3.63;
 a.sites.forEach((g,j)=>{
 g.position.x=center(g.position.z);g.rotation.y=1.464;
 let dist=hypot(g.position.x-p.x,g.position.z-p.z);
 if(dist<dd&&active&&view<0){dd=dist;which=j}
 g.visible=dist<54||idx===j||j===4&&walk!==null
 });
 if(idx>=0)which=idx;
 const q=t%16,beat=guitarAudio(C,t,active&&!rainy&&music.visible?(idx===0?1:clamp(1-hypot(p.x-music.position.x,p.z-music.position.z)/10))*(mode==='sunset'?1:.72)*P(q,1,13.3):0)??t;
 const play=rainy?0:P(q,1,13.3),tune=P(q,0,1.55,.3),bow=max(P(q,13,15.92,.94),P(t-stamps[0],.4,2.65,.66)),tap=sin(beat*4*PI),stride=P(q,0,1.1);
 move(m,.01+.26*tune,-.33,-.28-.23*play,t*6,stride,0,0,.743*bow,.4*tune);
 m.head.rotation.z=.12*play*sin(beat*PI);m.limbs[1].foot.position.y+=play*.091*max(0,tap);
 a.guitar.visible=!rainy;a.caseG.visible=rainy;a.mouth.visible=play>.3;a.mouth.scale.y=.61+.39*tap;
 hand(m,-1,rainy?V(-.341,.364,.26):V(-.145,.336+.114*tap*play,.559));
 hand(m,1,rainy?V(.34,.332,.15):V(.442+.336*tune,.53+.108*tune,.484));
 let toss=clamp((t-stamps[0])/.93);a.coin.visible=toss<1;a.coin.position.set(-.88*toss,1.1-.816*toss+.814*sin(PI*toss),2.52-1.73*toss);a.coin.rotation.y=14*toss;
 const art=a.canvas,back=P(q,10,15,1.69),mix=P(q,0,3),squint=P(q,3,5),portrait=t-stamps[1],pack=closed?1:1-S(q/1.26);
 art.pad.visible=!closed;h.r.visible=!closed;art.pad.scale.setScalar(1-.65*pack);art.pad.position.y=1.237-.716*pack;art.pad.rotation.z=.26*pack;
 art.portrait.visible=portrait>1&&portrait<12;art.portrait.scale.y=S((portrait-1)/2);
 art.steps.forEach((g,j)=>g.visible=!closed&&q>.9+j*1.27);
 move(h,-.359-.565*back,.268+.94*back,1.08+back*.772,t*6,abs(sin(back*PI)),0,0,.15*mix,-squint);
 h.head.scale.y=1-.046*squint;
 hand(h,-1,V(-.336,.29,.315));let brush=V(.25-.564*mix,.491+.126*sin(t*4)-mix*.085,.519);
 hand(h,1,brush);join(a.brush,brush,mix>.5?V(-.317,.37,.352):h.body.worldToLocal(paint.localToWorld(V(.722+.259*sin(t*3),1.275+.311*cos(t*2),.247))));
 const sale=t-stamps[2],serve=max(P(q,3.8,8.35),P(sale,0,2.5)),wave=P(q,11.67,15.76),wipe=P(q,8.56,11.69),scoop=P(q,.58,3.77);
 move(v,-.25+.46*wipe,-1.053,.188*sin(t),6*t,wipe*.52,0,0,.27*scoop+.15*wipe,.53);
 v.r.visible=!closed;a.lid.scale.z=closed?1:.27+.22*(1-scoop);a.snack.visible=!hot&&!closed;a.cup.visible=hot&&!closed;
 hand(v,1,V(.321,.311+.281*serve,.302+.371*serve));hand(v,-1,V(-.322+wipe*.384*sin(t*5)+.478*scoop,.178+.629*wave+.084*sin(t*8)*wave,.429+.199*wipe+.112*scoop));
 if(r.snackJoint){
 if(!r.meal){r.meal=bone(r.snackJoint);r.ice=cone(r.meal);r.cup=cone(r.meal,true)}
 r.snacking=sale<13&&sale>.52;r.meal.visible=r.snacking;r.ice.visible=!hot;r.cup.visible=hot;r.meal.scale.setScalar(1-.44*clamp(sale/13));r.meal.quaternion.copy(r.snackJoint.getWorldQuaternion(r.meal.quaternion.clone()).invert())
 }
 const dog=second()?.corgi,run=P(q,9,11.87,1.14);
 const wind=max(P(t-stamps[3],0,3,.6),P(q,9.43,13.79,.96)),rest=P(q,5.4,8.29),wipeB=P(q,6,7.77),shrug=P(q,11.61,14.4),swing=sin(t*3.55)*(1-rest)*(1-shrug),pace=.38*sin(t*1.46);
 move(d,.188+pace,-.454,-.32,4.41*t,.54*abs(cos(t*1.46)),0,0,.18+.205*rest+.14*shrug,.636-.98*shrug);
 const toe=V(-.415+.68*swing,.139,.719),top=V(.309+pace,1.745,.004);
 join(a.broom,toe,top);a.straw.visible=!hot;a.blade.visible=hot;
 for(let g of [a.straw,a.blade])g.position.copy(toe);
 sides.forEach(s=>{const target=d.body.worldToLocal(clean.localToWorld(toe.clone().lerp(top,s<0?.548:.736)));hand(d,s,target.lerp(V(s*.252,1.158,.44),s>0?wipeB:0).lerp(V(.626*s,.422,.302),shrug))});
 sweep(clean.localToWorld(toe.clone()));
 a.leaves.forEach((g,j)=>{g.visible=!hot;const k=j*2.39,scatter=max(wind,1-S(q/5));g.position.set(-.842+(.242+scatter*1.086)*cos(k),.126+.018*(j%3)+wind*abs(sin(k+t*3))*.714,1.018+(.232+.628*scatter)*sin(k));g.rotation.y=k+t*wind});
 const cast=second();
 // Procedural close-up actions use the same actors that walk the avenue.
 const boy=k.simulation.actors.find(e=>e.spec.featured&&e.spec.style===2);
 if(boy?.rig?.root.visible){
  const rig=boy.rig;
  if(!rig.scoop){rig.scoop=cone(rig.root);rig.drink=cone(rig.root,true)}
  const rush=closed||view===2?0:P(q,0,15.95,6.65),take=P(q,6.5,10.05);
  const target=ice.localToWorld(V(-1.095,.12,.537));
  rig.root.position.lerp(target,rush);
  rig.root.rotation.y+=rush*(2.35-rig.root.rotation.y);
  if(rush>.01){
    rig.body.position.y+=.083*abs(sin(t*11))*sin(PI*rush);
    for(let s of sides){let v=s*sin(t*11)*sin(PI*rush);rig['foot'+s].position.z+=v*.144;rig['leg'+s].rotation.x-=v*.297}
  }
  rig.scoop.visible=take>.2&&rush>.65&&!hot;rig.drink.visible=take>.2&&rush>.65&&hot;
  for(let o of [rig.scoop,rig.drink])o.position.copy(focus(rig.root,rig.hand1)).add(V(0,.093,.074));
 }
 if(cast?.group.visible&&dog){
   let dest=cast.group.worldToLocal(clean.localToWorld(V(-.842,.121,1.018)));
   dog.r.position.lerp(dest,run);
   const ropeEnd=cast.group.worldToLocal(dog.body.localToWorld(V(0,.171,.12))),origin=focus(cast.group,cast.people[5].limbs[0].palm);
   let pos=origin;cast.rope.forEach((g,j)=>{let k=(j+1)/9,pt=origin.clone().lerp(ropeEnd,k);pt.y-=.12*sin(PI*k);join(g,pos,pt);pos=pt});
 }
 if(cast?.group.visible){
 const [acc,girl,mom,kid,artist]=cast.people;
 if(mode==='sunset')acc.head.rotation.y+=.21*play;
 girl.head.rotation.y-=.427*play;
 const visit=closed||view===8?0:P(q,10.78,15.99,2.16);
 artist.r.position.x+=visit*5.16;artist.r.rotation.y+=1.4*visit;
 artist.r.position.z+=.724*visit;
 artist.r.position.y+=.05*sin(PI*visit)*abs(sin(t*10));
 artist.head.rotation.x-=.4*visit;
 if(!cast.kidCone){cast.kidCone=cone(kid.r);cast.kidDrink=cone(kid.r,true)}
 const buy=!closed&&view!==7?P(q,.02,6.27,2.11):0;
 const shift=buy*(3.65-abs(mom.r.position.x));for(let actor of [mom,kid]){actor.r.position.x-=shift;actor.r.position.z+=.612*buy;actor.r.rotation.y-=.52*buy}
 if(buy>0){
 const grip=V(mom.r.position.x+.592,.951,.45+buy*.623);
 for(let [actor,s] of [[mom,1],[kid,-1]])hand(actor,s,actor.body.worldToLocal(cast.group.localToWorld(grip.clone())));
 }
 const eat=!closed&&q>4.22&&q<8.61;
 cast.kidCone.visible=eat&&!hot;cast.kidDrink.visible=eat&&hot;
 for(let piece of [cast.kidCone,cast.kidDrink])piece.position.copy(focus(kid.r,kid.limbs[1].palm)).add(V(.076,.124,0));
 if(eat)cast.bunny.position.x=-.147;else cast.bunny.position.x=.013;
 if(!closed){mom.head.rotation.y-=.97*serve;kid.head.rotation.y-=.963*serve}
 }
 if(!closed&&which===1&&portrait>0&&portrait<12)names[1]="Твой портрет";else names[1]="Мастерская";
 let note=which<0?'':names[which]+'   ·   F — '+(hot&&which===2?'купить горячий напиток':verbs[which]);
 if(closed&&(which===1||which===2))note="Закрыто до утра · 1 — день";
 if(idx>=0){
 const o=a.sites[idx],c=r.camera;
 const offset=[-1.41,.29,.29,-.65,0][idx],dist=[4.64,4.24,4.71,4.61,5.17][idx];
 c.position.copy(o.localToWorld(V(offset+(idx===3?.24:idx===0?-.95:idx===2?-.67:.33),2.02,dist)));c.lookAt(o.localToWorld(V(offset,1.092,-.041)));c.near=dist-2.13;c.updateProjectionMatrix();c.updateMatrixWorld();note+='   ·   Y — дальше'
 }
 hint(active?(text||note):'')
}
