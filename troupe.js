import {three as T} from './city/three.js';
import {bone,make} from './heroine.js';
import {puppy} from './pigeons.js';
const {sin,cos,PI,hypot,abs,min,max}=Math,V=(...a)=>new T.Vector3(...a),sides=[-1,1],up=V(0,1,0);
const clamp=x=>max(0,min(1,x)),S=x=>clamp(x)**2*(3-2*clamp(x)),P=(x,a,b,d=.48)=>S((x-a)/d)*S((b-x)/d);
const hair=0x39212c,skin=0xffac76,ivory=0xffebcc,ink=0x272038,orange=0xe18122,red=0xc53129,sea=0x188c94,wood=0x72332b;
function piece(o,x,y,z,f,line=.008){const g=bone(o,x,y,z);make(g,f,line);return g}
function rod(o,col,r){return piece(o,0,0,0,(e,b,c)=>{c(col,0,.5,0,r,r,1);e(col,0,0,0,r,r,r)},.004)}
function join(g,a,b){let v=b.clone().sub(a);g.position.copy(a);g.scale.y=v.length();g.quaternion.setFromUnitVectors(up,v.normalize())}
function person(o,i,custom){
 const r=bone(o),color=custom?.coat??[0x932039,sea,0xb95221,0xc08cd4,0x535e35,0x8866cb][i],pants=custom?.pants??[0x532c30,0x406591,0x3e2732,0x522341,0xbc8253,ink][i],shoe=[wood,red,hair,0xffac15,ivory,sea][i],w=[.328,.28,.272,.31,.29,.302][i],h=custom?.hair??(i===4?0x90361f:hair);
 r.scale.setScalar([1.13,.822,1.14,.616,1,1.097][i]);
 const body=piece(r,0,.73,0,(e,b,c)=>{
 c(color,0,.32,0,w*.85,w,.62,.8);e(color,0,.54,0,w,.146,.208);
 if(i===2||i===4){c(color,0,.034,0,.245,.386,.524,.82);c(wood,0,.29,0,.281,.284,.078,.833);b(orange,0,.29,.24,.093,.062,.025)}
 if(custom)return;
 if(i===0){b(ivory,0,.44,.228,.17,.46,.038);for(let s of sides)b(wood,s*.204,.444,.187,.055,.412,.066,-.18*s)}
 if(i===1){c(pants,0,.103,0,.284,.305,.282,.83);b(pants,0,.347,.217,.365,.261,.052);for(let s of sides){b(pants,s*.138,.524,.207,.064,.272,.065,-s*.2);e(orange,s*.15,.444,.25,.026,.026,.02)}}
 if(i===2){e(sea,0,.624,0,.34,.12,.305);b(sea,.12,.46,.252,.12,.38,.07,.29);e(wood,-.31,.1,-.06,.144,.171,.194)}
 if(i===3)for(let k=0;k<4;k++)e(color,0,.071+k*.145,0,.32-k*.008,.109,.27);
 if(i===4)for(let k=0;k<10;k++)e([sea,orange,ivory][k%3],.22*sin(k*5),-.106+k*.043,.267,.025,.039,.017,k);
 if(i===5){e(color,0,.586,-.19,.338,.2,.238);for(let s of sides)b(ivory,s*.11,.43,.224,.255,.079,.04,s*.47);b(ink,0,.351,.255,.067,.75,.062,-.79);e(ink,-.124,.237,.273,.207,.122,.072,.46)}
 });
 const head=piece(body,0,.676,0,(e,b,c)=>{
 e(h,0,.393,-.061,.446,.423,.389);e(skin,0,.339,.067,.4,.36,.359);
 for(let s of sides){
 e(skin,s*.38,.307,.054,.084,.093,.063);e(ink,s*.15,.343,.403,.04,.063,.024);e(ivory,s*.145,.369,.426,.012,.014,.006);e(h,s*.153,.455,.379,.076,.022,.021,-s*.13);e(0xf37856,s*.22,.239,.36,.062,.022,.018,0,0,.44*s);e(wood,s*.033,.198,.411,.043,.013,.012,s*.24);
 if(custom)continue;
 if(!i){e(h,s*.098,.241,.439,.126,.05,.054,s*.22);e(0x9b8390,s*.377,.469,.074,.089,.148,.118)}
 if(i===3)e(h,s*.351,.72,-.063,.207,.199,.221);
 if(i===4)e(h,s*.388,.302,-.063,.145,.264,.245);
 }
 for(let j=-4;j<=4;j++){let a=j*.39;e(h,.344*sin(a),.588+.094*cos(a)+.045*sin(j*4),.266*cos(a),.131,.154,.139)}
 if(!custom&&i===4){e(0x97702e,0,.733,-.012,.478,.217,.45,.136);e(0x79511e,0,.628,.284,.371,.052,.281)}
 });
 const locks=[];
 if(!custom&&(i===1||i===2))for(let s of i===1?sides:[0])locks.push(piece(head,s*.392,i===1?.313:.746,i===1?-.112:-.328,e=>{
 for(let j=0;j<5;j++){let a=s?.078:.157;e(h,s*.036*j,-j*.121,-.037*j,a,a+.045,a)}
 if(s)e(red,.142*s,-.477,-.149,.104,.046,.078)
 }));
 const limbs=sides.map(s=>{
 let sleeve=custom?.sleeve??(i?color:ivory);
 let upper=rod(body,sleeve,.106),lower=rod(body,sleeve,.093);
 if(!custom&&(i===1||i===5))for(let g of [upper,lower])make(g,(e,b,c)=>c(ivory,0,.57,0,.109,.109,.235),0);
 return {s,upper,lower,palm:piece(body,0,0,0,e=>e(skin,0,0,0,.093,.097,.092)),thigh:rod(r,pants,.118),shin:rod(r,pants,.101),foot:piece(r,0,0,0,(e,b,c)=>{e(shoe,0,0,.059,.127,.121,.198);e(i===2?ink:ivory,0,-.091,.058,.132,.041,.203);if(i===3)c(shoe,0,.115,0,.135,.117,.231)})}
 });
 return {r,body,head,limbs,locks,w}
}
function move(a,x,z,yaw,phase,walk,bend,hop,tilt,look){
 const {r,body,head,limbs,locks}=a;
 r.position.set(x,.12+hop,z);r.rotation.y=yaw;
 const y=.717-.042*abs(sin(phase))*walk-.367*bend;
 body.position.y=y;body.rotation.set(tilt,.094*sin(phase)*walk,.022*sin(phase*2)*walk);
 head.rotation.set(look*.26-.51*tilt,.119*sin(phase*.5),.041*sin(phase));locks.forEach(g=>g.rotation.x=.242*sin(phase+.54)*walk+.3);
 limbs.forEach(({s,thigh,shin,foot})=>{
 let rise=max(0,s*cos(phase))*walk,dz=s*sin(phase)*walk*.246;
 let hip=V(.144*s,y,0),toe=V(.15*s,.134+rise*.139,dz),knee=hip.clone().lerp(toe,.5);
 knee.z+=Math.sqrt(max(.002,.3**2-hip.distanceToSquared(toe)/4));
 join(thigh,hip,knee);join(shin,knee,toe);foot.position.copy(toe);foot.rotation.x=.29*rise;
 });
}
function hand(a,s,v){
 let {upper,lower,palm}=a.limbs[+(s>0)],p=V(s*a.w,.535,0),q=p.clone().lerp(v,.5),b=Math.sqrt(max(.001,.303**2-p.distanceToSquared(v)/4));
 q.add(V(.46*s,-.88,-.24).normalize().multiplyScalar(b));join(upper,p,q);join(lower,q,v);palm.position.copy(v)
}
function dog(o){
 let r=bone(o),fur=0xde7020;
 let body=piece(r,0,.322,0,(e,b,c)=>{e(fur,0,0,0,.221,.208,.377);e(ivory,0,-.049,.183,.212,.211,.203);c(red,0,.117,.216,.198,.2,.066);e(orange,0,.094,.418,.044,.044,.035)});
 let head=piece(body,0,.153,.243,(e,b)=>{
 e(fur,0,.107,.04,.248,.225,.229);e(ivory,0,.051,.172,.205,.135,.143);e(ivory,0,.17,.238,.052,.147,.036);e(ink,0,.089,.307,.063,.046,.042);e(0xff6863,0,-.032,.294,.041,.065,.016);
 for(let s of sides){e(ink,s*.113,.15,.237,.031,.039,.023);e(fur,s*.174,.284,0,.092,.17,.071,-s*.389);e(0xff967e,s*.18,.312,.051,.051,.101,.027,-s*.389)}
 });
 let tail=piece(body,0,.039,-.307,e=>{e(fur,0,.035,-.112,.065,.074,.153,0,.42);e(ivory,0,.097,-.219,.071,.069,.086)});
 let paws=Array.from({length:4},(_,j)=>piece(body,j%2?.13:-.13,-.048,j<2?.21:-.219,e=>{e(fur,0,-.095,0,.072,.133,.079);e(ivory,0,-.196,.021,.082,.075,.105)}));
 return {r,head,tail,body,paws}
}
let cast;
function build(scene){
 const group=bone(scene),people=Array.from({length:6},(_,i)=>person(group,i)),corgi=dog(group);
 const bell=piece(people[0].body,0,.359,.443,(e,b)=>{
 for(let j=-5;j<=5;j++){b(wood,j*.049,0,0,.051,.365,.238);b(orange,j*.049,0,0,.021,.394,.26)}
 });
 const keys=sides.map(s=>piece(people[0].body,0,.359,.443,(e,b)=>{
 b(0x85202e,0,0,0,.189,.456,.293);
 for(let i=-2;i<=2;i++)for(let j of sides)e(ivory,j*.035,.066*i,.151,.018,.018,.012)
 }));
 const bunny=piece(people[3].body,.013,.29,.401,e=>{
 e(ivory,0,0,0,.178,.225,.154);e(ivory,0,.223,0,.194,.163,.147);
 for(let s of sides){e(ivory,.155*s,.321,0,.068,.186,.084,-.64*s);e(ink,.072*s,.245,.144,.016,.018,.012);e(ivory,s*.093,-.159,.086,.073,.107,.079)}
 });
 const pad=piece(people[4].body,0,.34,.45,(e,b)=>{b(wood,0,0,0,.465,.038,.443);b(ivory,0,.024,0,.444,.034,.428);for(let j=-4;j<=4;j++)b(ink,.045*j,0,.207,.016,.083,.05)});
 const page=piece(pad,0,.044,.208,(e,b)=>b(ivory,0,0,-.209,.43,.009,.418));
 piece(people[4].limbs[1].palm,0,0,0,(e,b)=>b(orange,0,.015,0,.029,.339,.028,-.48));
 return {group,people,corgi,bell,keys,pad,page,bunny,rope:Array.from({length:9},()=>rod(group,red,.015))}
}
let track;
function tune(C,t,level){
 const ctx=C.context;if(!ctx||!C.mixer)return;
 if(!track){
 const g=ctx.createGain();g.gain.value=0;g.connect(C.mixer.master);
 const buf=ctx.createBuffer(1,16*ctx.sampleRate,ctx.sampleRate),arr=buf.getChannelData(0);
 const notes=[0,3,5,7,8,7,5,3,2,5,7,8,10,8,7,5,3,7,10,12,10,8,7,5,3,2,0,2,3,2,0,-5];
 for(let i=0;i<arr.length;i++){
 const u=i/ctx.sampleRate*4,k=Math.floor(u)%32,v=u%1,f=220*2**(notes[k]/12),a=v*PI*f/2;
 arr[i]=.085*min(1,v*16,(1-v)*9)*(.7*sin(a)+.46*sin(a*1.009)+.36*sin(2*a)+.17*sin(3*a)+.34*sin(v*PI*[110,165,110,165][k%4]/2))
 }
 const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(g);src.start(0,t%16);track={g,src,start:ctx.currentTime-t}
 }
 track.g.gain.setTargetAtTime(level,ctx.currentTime,.075);
 return ctx.currentTime-track.start
}
const focus=(group,o)=>group.worldToLocal(o.localToWorld(V()));
export function street(we,k,r,p,C,view,active){
 const t=k.simulation.time,center=we.district.promenade.center(-514),dist=hypot(p.x-center,p.z+514);
 const live=k.simulation.enabled&&dist<40;
 if(!live){if(cast)cast.group.visible=false;if(track)track.g.gain.setTargetAtTime(0,C.context.currentTime,.05);return false}
 const {group,people,corgi:d,bell,keys,pad,page,bunny,rope}=cast??=build(we.scene);
 group.visible=true;group.position.set(center,0,-514);group.rotation.y=1.464;
 const [m,g,a,b,h,f]=people,local=group.worldToLocal(V(p.x,0,p.z));
 const q=t%16,dir=sin(q*PI/8),play=P(q,1,13,.4),beat=(tune(C,t,active?play*(view===6?1:clamp(1-hypot(local.x+8,local.z)/11)):0)??t)*4*PI;
 const bow=P(q,13,15.85,1.1),reach=P(q,0,15.99,2.48),dance=P(q,2.45,13),march=abs(dir)*2*(1-P(q,1,15,1.66));
 move(m,-8.66-.62*reach,.034,.47-.94*march*Math.sign(dir),6*t,march,0,0,.51*bow+.022*sin(beat),bow);
 m.limbs[1].foot.position.y+=play*.087*max(0,sin(beat));
 bell.scale.x=.65+.35*play*(1+sin(beat/2));
 sides.forEach((s,j)=>{let x=s*(.084+bell.scale.x*.255);keys[j].position.x=x;hand(m,s,V(x+s*.092,.347+.039*sin(beat*2),.462))});
 move(g,-5.27-2.27*reach+.144*dance*sin(beat*.5),.03,-.74-1.42*march*Math.sign(dir),beat*.5,march,0,.087*dance*max(0,sin(beat)),.04,0);
 g.body.rotation.z=.137*dance*sin(beat*.5);
 g.limbs.forEach(({s,foot},j)=>{foot.position.y+=.21*dance*max(0,s*sin(beat*.5));foot.position.z+=.242*dance*max(0,s*sin(beat*.5));hand(g,s,V(s*(.087+.242*(1-cos(beat))*.5),.426+.13*dance,.445))});
 const together=P(q,.12,15.95,3.8),u=P(q,1.8,14.4,2.8),pull=P(q,6,9),show=P(q,9,12),scarf=P(q,2,4.6),bend=P(q,6.6,9.7,.76),step=clamp(1.7*abs(dir))*(1-P(q,1.7,14.3,1.97)),x=-4.06+2.35*together+.118*pull;
 move(a,x,.25,.19+.54*step*Math.sign(dir),t*5.4,step,0,0,.336*bend,1);
 a.head.rotation.y=.56+.11*sin(t);
 move(b,x+1.046+.115*pull,.31,.22+.44*show+.55*step*Math.sign(dir),t*9,step,0,.083*step*abs(sin(t*4.5)),.09*pull,-1);
 b.head.rotation.y=-.58+1.34*max(show,pull);
 const grip=V(x+.582+.088*pull,.951+.068*sin(t*4)+.092*pull,.534);
 for(let [actor,s] of [[a,1],[b,-1]])hand(actor,s,actor.body.worldToLocal(group.localToWorld(grip.clone())));
 hand(a,-1,V(-.342+.223*scarf,.082+.516*scarf,.119+.201*scarf+.165*step*sin(t*5.4)));
 bunny.rotation.z=.13*sin(t*4);bunny.position.y=.26+.045*sin(t*4);
 hand(b,1,V(.178+.431*show,.292+.246*show+.054*sin(t*4),.502-.147*show));
 const dogWalk=P(q,1.75,4.6,.89)+P(q,11.6,14.45,.89),pet=P(q,4.65,7.44,.69),chase=P(q,9,11.87,1.14),dx=.674+2.23*(1-u)+.812*chase,dz=.597+.705*chase;
 const near=hypot(local.x-dx,local.z-dz)<3.15;
 d.r.position.set(dx,.121,dz);d.r.rotation.y=.49+.64*chase-1.94*dogWalk*Math.sign(dir);
 d.head.rotation.set(-.251*max(pet,near?1:0),.373*sin(t*3),.19*sin(t*2));
 d.tail.rotation.y=(near||pet?.95:.36)*sin(t*16);
 d.body.position.y=.322+.042*abs(sin(t*9))*max(chase,dogWalk);
 d.paws.forEach((paw,j)=>paw.rotation.x=(j===0||j===3?1:-1)*sin(t*10)*.62*max(dogWalk,chase));
 puppy(d.r.getWorldPosition(V()),chase>.11);
 move(f,1.748+2.23*(1-u)+.23*chase,.022,-.5-1.1*dogWalk*Math.sign(dir),t*6.28,dogWalk,pet,0,.495*pet+.14*chase,1);
 hand(f,1,V(.31,.062,.141+.18*dogWalk*sin(t*6.28)));
 const palm=V(-.407,.113,.335),touch=f.body.worldToLocal(d.head.localToWorld(V(0,.388,.014+.089*sin(t*8))));
 hand(f,-1,palm.lerp(touch,pet));
 const start=focus(group,f.limbs[0].palm),end=group.worldToLocal(d.body.localToWorld(V(0,.171,.12)));let prev=start;
 rope.forEach((seg,j)=>{let v=(j+1)/9,point=start.clone().lerp(end,v);point.y-=sin(v*PI)*(.199-.157*chase);join(seg,prev,point);prev=point});
 const sketch=P(q,4.3,12.7),flip=P(q,1,2.58,.65),scan=P(q,0,4,.86);
 move(h,.44+.744*(1-together),-1.42,-.23+.72*scan,t*5.92,step,sketch,0,.217*sketch,.78);
 h.head.rotation.y=.39*sin(t*1.52);h.head.rotation.x=.14+.26*sin(t*2.35)-.54*scan;
 pad.rotation.x=-.44;page.rotation.x=flip*2.84;
 hand(h,-1,V(-.226,.297,.423));hand(h,1,V(.11+.076*sin(t*8),.518+.03*sin(t*12)+.14*flip,.458+.065*sin(t*4)));
 if(view>=6){
 const c=r.camera,target=view===6?V((-9.28+g.r.position.x)/2,1,-.28):view===7?V(x+.624,.973,.35):V(dx*.68+.481,1.038,-.11);
 const cam=target.clone().add(V(view===8?-1.85:.23,view===8?1.73:1.03,view===8?4.36:4.15));
 c.position.copy(group.localToWorld(cam));c.lookAt(group.localToWorld(target));c.near=view===8?1.82:.52;c.updateProjectionMatrix();c.updateMatrixWorld()
 }
 return true
}

export {piece,rod,join,person,move,hand,V,P,S,clamp,sides,focus};export function second(){return cast}
