import {three as T} from './city/three.js';
import {bone,make} from './heroine.js';
import {B as Flat} from './assets/three-B0k_xZFU.js';
import {feedAt} from './pigeons.js';
const {sin,cos,abs,min,max,PI,hypot}=Math, sat=x=>min(1,max(0,x)),smooth=x=>sat(x)**2*(3-2*sat(x));
const mix=(a,b,u)=>a+(b-a)*u;
const pulse=(t,a,b,d=.35)=>smooth((t-a)/d)*smooth((b-t)/d);
const labels=['Бабушка с покупками','Дедушка с тростью','Мальчик с самолётиком','Фотограф','Студент','Мужчина с кофе'];
const tempo=[.88,.75,2.38,1.15,1.82,1.07], dwell=[6,6.8,5.1,5,3.8,6.7];
const walks=[[-502,-495.6,-1.34,.73,1],[-491.82,-480,1.24,.32,-1],[-506,-494.6,1.29,.49,1],[-490.7,-483,-1.35,.54,-1],[-481.6,-466,-1.3,.28,-1],[-478.5,-465,1.29,.36,-1]];
export function populate(data,center){
 const routes=data.routes.slice(),actors=data.actors.map(x=>({...x}));
 const original=actors.length;
 for(const [lo,hi,num] of [[-1097,-884,10],[-844,-662,9],[-600,-531,3],[-463,-386,3],[-355,-61,14]]){
  for(let n=0;n<num;n++){
   const j=actors.length,id='citizen'+j,z=lo+(hi-lo)*(n+.5)/num,a=max(lo,z-24),b=min(hi,z+24),lane=(n%2?1:-1)*(.86+.26*(n%3));
   routes.push({points:Array.from({length:10},(_,k)=>{let v=a+(b-a)*k/9;return [center(v)+lane,.11,v]}),id,closed:false,laneClearance:.02});
   actors.push({id,route:id,kind:'pedestrian',speed:1,seed:100+j,fraction:(z-a)/(b-a),direction:n%2?1:-1})
  }
 }
 for(const route of data.footpaths){
  routes.push(route);
  for(let i=0;i<route.count;i++){
    const seed=213+actors.length;
    actors.push({kind:'pedestrian',route:route.id,id:'side-'+seed,seed,sidewalk:true,
      fraction:(i+.45+.23*sin(seed*4.86))/route.count,direction:1,speed:1.24+.148*sin(seed*2.15)})
  }
 }
 const extra=actors.length-original;
 walks.forEach(([a,b,lane,fraction,direction],id)=>{
  const points=Array.from({length:21},(_,j)=>{const z=a+(b-a)*j/20;return [center(z)+lane,.11,z]});
  routes.push({points,id:'pathe-'+id,closed:false,laneClearance:.005});
  actors.push({id:'resident-'+id,route:'pathe-'+id,kind:'pedestrian',speed:tempo[id],seed:80+id,fraction,direction,featured:true,style:id});
 });
 for(const a of actors)if(a.kind==='pedestrian'&&!a.featured){
  a.style=(a.seed+3)%6;if(!a.sidewalk)a.speed=tempo[a.style]
 }
 return {...data,actors,routes,settings:{...data.settings,budgets:{...data.settings.budgets,maxPedestrians:data.settings.budgets.maxPedestrians+6+extra}}}
}
export function residentStep(n,dt){
 if(n.spec.kind!=='pedestrian')return false;
 const j=n.spec.style;
 n.motion.dwell=dwell[j];
 n.age=(n.age||0)+dt;
 if(n.spec.featured)return false;
 const close=Math.abs(n.pose.z+503.5)<2.95;
 if(close&&n.concert&&!n.attended){n.pause=3.55;n.attended=true}
 if(!close)n.attended=false;
 n.timer=(n.timer??(3+n.spec.seed%8))-dt;
 if(n.timer<=0){n.timer=12+j*.74;n.pause=dwell[j]}
 n.pause=max(0,(n.pause||0)-dt);
 return n.pause>0
}
const dark=0x332332,leather=0x663431,cream=0xffe6bc,amber=0xf5ab39,white=0xfff3d9,blue=0x285069,teal=0x1c98a3,silver=0xccb6be;
const skin=[0xffb583,0xf5a166,0xffac69,0xfbb076,0xdc895a,0xe68c55],coat=[0x902448,0x53502b,0xffab16,0x365482,0x153853,0xc35323],trouser=[0x451c36,0x5d3633,0x415a83,0x4b2840,0x273148,0x393348];
const sizes=[.95,1.11,.72,1.04,1.12,1.13], sides=[-1,1];
const draft=new T.Vector3(),down=new T.Vector3(0,-1,0);
function aim(node,x,y,z,len){
 draft.set(x,y,z);node.scale.y=draft.length()/len;node.quaternion.setFromUnitVectors(down,draft.normalize())
}
const library=[];
function template(i){
 const root=new T.Group();
 const obj=(name,p,x=0,y=0,z=0)=>{const node=bone(p,x,y,z);node.name=name;return node};
 const body=obj('body',root,0,.73),head=obj('head',body,0,.69),ch=coat[i],face=skin[i],tr=trouser[i],w=[.356,.295,.324,.285,.28,.362][i],sleeve=[ch,ch,ch,ch,cream,0x485072][i];
 make(body,(e,b,c)=>{
  c(ch,0,.347,0,w*.84,w,.646,.83);
  e(ch,0,.552,0,w*.94,.151,w*.73);
  c(cream,0,.63,0,.189,.19,.15,.96);
  if(i===0||i===3){
   c(i?0xad4134:tr,0,-.071,0,.27,.424,.376,.86);
   if(i===3)for(let k=0;k<14;k++){const a=2*PI*k/14;e(0xbf5037,.342*sin(a),-.09,.294*cos(a),.046,.18,.046,.265*sin(a),-.23*cos(a))}
   else c(ch,0,.086,0,.347,.393,.32,.88);
  }
  if(i===0){e(amber,-.104,.51,.256,.068,.078,.028);e(teal,-.104,.51,.28,.05,.058,.02)}
  if(i===1||i===3||i===5){
   b(i===5?0x394467:cream,0,.374,w*.81,.162,.52,.039);
   for(const s of sides)b(i===1?leather:ch,s*.116,.518,w*.735,.064,.238,.058,-s*.33);
  }
  if(i===1)for(const s of sides)b(0x696139,s*.191,.14,.192,.13,.118,.074);
  if(i===2||i===4){
   e(i===4?cream:amber,0,.629,-.108,.332,.122,.258);
   e(i===2?blue:cream,0,.389,-.257,.247,.245,.129);
   for(const s of sides)b(i===4?cream:0xc27511,s*.192,.157,.188,.132,.113,.067);
  }
  if(i===4)b(leather,0,.37,w*.85,.071,.86,.06,-.66);
  if(i===5){
   for(let j=0;j<4;j++)c(0xd05d25,0,.109+j*.141,0,w*(.975-.036*j),w*(1.025-.036*j),.123,.832);
   for(let j=0;j<6;j++)b(0x8183a0,0,.12+j*.083,.272,.135,.021,.054);
   b(0xa6a0ad,0,.346,.305,.019,.488,.018)
  }else if(i!==3)for(let j=0;j<3;j++)e(i===1?dark:amber,.004,.124+j*.15,w*.84,.027,.027,.024);
  if([0,2,3].includes(i))for(const s of sides)if(i!==0||s===1)e(i===0?cream:i===2?blue:leather,s*.211,.506,.128,.035,.198,.124,-s*.14);
 });
 make(head,(e,b,c)=>{
  const h=i<2?silver:i===2?0x6a2c20:dark;
  e(h,0,.393,-.052,.431,.407,.372);
  e(face,0,.336,.067,.398,.366,.36);
  for(const s of sides){
   e(face,s*.379,.31,.069,.081,.099,.063);
   e(dark,s*.15,.333,.405,.036,.068,.022);
   e(white,s*.147,.358,.426,.012,.014,.006);
   e(i===1?white:dark,s*.154,.461,.383,.082,.021,.02,-s*.17);
   e(0xf27855,s*.226,.24,.359,.055,.022,.017,0,0,s*.49);
   e(0x762c2b,s*.038,.196,.413,.046,.013,.012,s*.25);
   if(i===0||i===3)e(amber,s*.416,.213,.16,.04,.055,.036);
  }
  if(i!==1){
   for(let k=-4;k<=4;k++){
    const a=k*.379;
    e(h,.346*sin(a),.564+.102*cos(a)+.045*sin(k*7.7),.289*cos(a),.142,.132,.135);
    if(i===0||i===3||i===2){
     const u=i===3?.46:.369;e(i===0?0xc0adbd:h,u*sin(a),.304+.065*cos(a*6),-.287*cos(a),.157,.195,.179);
     if(i===3)e(0x522232,u*sin(a)*1.12,.132+.05*sin(k*4),-.324*cos(a),.154,.148,.144)
    }
   }
  }
  if(i===0){
   e(silver,0,.671,-.337,.241,.234,.241);
   for(const s of sides)for(let j=0;j<18;j++){const a=j*PI/9;e(dark,s*.16+.121*sin(a),.322+.119*cos(a),.439,.027,.027,.018)}
   b(dark,0,.34,.444,.087,.033,.026)
  }
  if(i===1){
   e(0x553229,0,.586,.04,.462,.124,.456);e(0x815337,0,.667,-.043,.493,.182,.43,.075);
   e(0x40252a,0,.564,.34,.39,.042,.217);
   for(const s of sides){e(white,s*.088,.204,.432,.115,.056,.049,-s*.25);e(silver,s*.372,.434,.068,.083,.162,.147)}
   e(face,0,.274,.434,.068,.061,.048)
  }
  if(i===4){
   for(let j=-9;j<=9;j++){let a=j*.171;e(teal,.459*sin(a),.377+.459*cos(a),0,.05,.056,.064)}
   for(const s of sides){e(blue,s*.438,.338,.028,.102,.164,.149);e(amber,s*.512,.338,.028,.043,.115,.107);e(teal,s*.541,.338,.028,.039,.088,.084)}
  }
  if(i===5){
   e(dark,0,.124,.13,.369,.171,.281);for(const s of sides){e(dark,s*.262,.205,.251,.094,.116,.088);e(dark,s*.075,.225,.408,.092,.032,.039,-s*.21)}
   e(cream,0,.176,.413,.078,.022,.015)
  }
 });
 for(const s of sides){
  const upper=obj('arm'+s,body),lower=obj('elbow'+s,body),hand=obj('hand'+s,body);
  make(upper,(e,b,c)=>{e(sleeve,0,0,0,.103,.112,.111);c(sleeve,0,-.152,0,.104,.096,.3);e(sleeve,0,-.298,0,.094,.096,.095)},.006);
  make(lower,(e,b,c)=>{c(i===5?face:sleeve,0,-.143,0,.095,.082,.286);c(i===5?0x787896:i===4?blue:ch,0,i===5?-.05:-.241,0,.102,.107,.079)},.006);
  make(hand,e=>{e(face,0,0,0,.087,.096,.083);e(face,-s*.055,.034,.05,.039,.048,.045)},.006);
  const thigh=obj('leg'+s,root),shin=obj('shin'+s,root),foot=obj('foot'+s,root);
  make(thigh,(e,b,c)=>{c(tr,0,-.15,0,.12,.099,.301);e(tr,0,-.3,0,.104,.092,.103)},.007);
  make(shin,(e,b,c)=>{c(tr,0,-.15,0,.104,.085,.303);c(i===2||i===4?0x7787a7:tr,0,-.25,0,.103,.109,.068)},.006);
  make(foot,(e,b,c)=>{e(i===2||i===4?white:leather,0,-.028,.051,.121,.113,.188);e(i===2?amber:0x3e2530,0,-.102,.058,.128,.042,.193)},.009);
 }
 const prop=obj('prop',body),extra=obj('extra',body);
 if(i===0||i===3||i===4)make(prop,(e,b,c)=>{
  const dye=i===4?0x995227:cream;
  b(dye,0,0,0,.201,.329,.36);b(dye,0,.2,0,.048,.33,.275);
  if(i===0){e(0xd58a37,0,.25,-.06,.067,.24,.067,0,-.24);for(let j=0;j<4;j++)e(0x719131,.04,.189,.091,.065,.132,.044,j*.41,0,j)}
  if(i===4){b(0xc87b42,0,.095,0,.222,.17,.383);b(amber,-.117,.02,0,.03,.075,.074)}
  else for(let j=0;j<4;j++)b(0xbb5739,.107,0,(j-1.5)*.068,.022,.03,.11,0,j%2?.62:-.62)
 });
 if(i===0)for(let j=0;j<7;j++)make(obj('crumb'+j,root),e=>e(amber,0,0,0,.026,.024,.027),0);
 if(i===1)make(prop,(e,b,c)=>{c(leather,0,-.45,0,.028,.033,.91);e(0x985032,0,0,0,.05,.05,.107);c(dark,0,-.887,0,.041,.045,.054)});
 if(i===2)make(prop,(e,b)=>{
  for(const s of sides)b(0x62dae1,.07*s,0,0,.18,.029,.33,s*.3,0,-s*.32);
  b(0x2989ae,0,-.04,.04,.028,.1,.42)
 },.005);
 if(i===3)make(extra,(e,b,c)=>{b(dark,0,0,0,.37,.239,.168);b(silver,0,.107,0,.356,.049,.169);e(0x191927,0,0,.118,.113,.106,.114);e(teal,0,0,.209,.071,.068,.034);b(white,.123,.114,.091,.064,.042,.02)});
 if(i===5){
  make(prop,(e,b,c)=>{c(0xbc6731,0,0,0,.093,.069,.229);c(white,0,.122,0,.105,.104,.044);c(cream,0,0,0,.09,.08,.066)});
  make(extra,(e,b)=>{b(dark,0,0,0,.06,.24,.131);b(blue,-.032,0,0,.01,.211,.116)});
  make(obj('watch',body),(e,b)=>{b(dark,0,0,0,.159,.158,.085);e(white,0,.074,0,.052,.025,.052)})
 }
 const shade=new T.Mesh(new T.PlaneGeometry(.76,.52),new Flat({color:0x433045,transparent:true,opacity:.2,depthWrite:false}));
 shade.rotation.x=-PI/2;shade.position.y=.019;root.add(shade);
 return root
}
function create(parent,i){
 library[i]??=template(i);
 const root=library[i].clone(),m={root};
 root.traverse(o=>{if(o.name)m[o.name]=o});parent.add(root);
 return m
}
export function resident(parent,n,u,visible,third,walk,sceneTime){
 const i=n.spec.style;
 if(!visible){if(n.rig)n.rig.root.visible=false;return}
 const rig=n.rig??=create(parent,i),{body,head,root,prop,extra}=rig;
 const scale=sizes[i]*(third?1:.74),t=n.age||0,wait=n.spec.featured?n.motion.waiting:n.pause||0;
 const rest=wait>0?dwell[i]-wait:-10,action=n.motion.direction===1;
 const step=n.stride,cycle=[1.03,1.08,1.32,1.28,1.59,1.31][i]*(third?1:.79);
 const phase=2*PI*walk/cycle,sw=sin(phase)*step,beat=sin(phase*2),mus=i===4?sin(t*7):0;
 const feed=i===0&&!action?pulse(rest,.55,5.65):0,glasses=i===0&&action?pulse(rest,.5,2.7):0;
 const sit=i===1&&action&&n.spec.featured?pulse(rest,.72,6.12,.73):0;
 const wave=i===1&&!sit?pulse(rest,1.6,4.52):0;
 const leap=i===2?pulse(rest,.48,1.48,.5):0,throwing=i===2?pulse(rest,1.21,2.5):0;
 const shot=i===3?pulse(rest,1.47,4.18):0,look=i===3?pulse(rest,.2,4.6):0;
 const sip=i===5?pulse(rest,.29,2.56,.53):0,check=i===5?pulse(rest,2.58,4.01):0,call=i===5?pulse(rest,4.05,6.49):0;
 const pose=pulse(rest,0,dwell[i],.69);
 root.visible=true;
 const angle=u.yaw,turn=a=>Math.atan2(sin(a-angle),cos(a-angle));
 root.rotation.y=angle+(sit?turn(-1.69)*sit:look?turn(1.47)*look:feed?turn(2.44)*feed:wave?-.66*wave:0);
 root.scale.setScalar(scale);
 root.position.set(u.x+1.40*sit,max(.105,u.y),u.z);
 const hop=.41*leap,rock=[.041,.029,.103,.057,.063,.039][i]*step;
 const y=.735-rock*abs(sin(phase))+.014*sin(t*2.9)+hop+.033*mus;
 body.position.set(.03*sw,mix(y,.475/scale+.09,sit),0);
 body.rotation.set([.098,.124,.18,.022,.126,-.035][i]*step+.21*feed+.09*check+.21*throwing,.126*sw-.14*wave+.124*mus,-.039*sw+.062*mus+.077*leap);
 head.rotation.set(.033*beat*step-.4*look+.21*feed-.19*sip+.029*call+.084*mus-.27*throwing,-.094*sw+.17*sin(t*1.52)+wave*.43+glasses*.15+.188*look,-.12*call+.087*mus);
 const w=[.31,.26,.27,.249,.24,.31][i];
 for(const s of sides){
  const leg=rig['leg'+s],shin=rig['shin'+s],foot=rig['foot'+s];
  const f=s*sw,high=max(0,s*cos(phase))*step;
  const z=mix(f*cycle*.224/scale+.13*s*leap,.313,sit);
  const drop=mix(body.position.y-.146-high*high*[.075,.079,.208,.126,.133,.093][i]-hop-leap*.125,body.position.y-.147,sit);
  const flex=Math.acos(sat(hypot(drop,z)/.6)),a=-Math.atan2(z,drop)-flex;
  leg.position.set(s*.139,body.position.y,0);leg.rotation.x=a;
  shin.position.set(s*.139,body.position.y-.30*cos(a),-.3*sin(a));
  shin.rotation.x=a+2*flex;
  foot.position.set(s*.139,shin.position.y-.30*cos(shin.rotation.x),shin.position.z-.30*sin(shin.rotation.x));
  foot.rotation.x=high*.32+.31*leap;
  const arm=rig['arm'+s],elbow=rig['elbow'+s],hand=rig['hand'+s];
  const x=s*w;
  let hx=x+s*.109,hy=.058+.088*abs(f),hz=.065-f*[.154,.17,.35,.21,.24,.193][i];
  const reach=(k,X,Y,Z)=>{hx=mix(hx,X,k);hy=mix(hy,Y,k);hz=mix(hz,Z,k)};
  if(i===0){
   if(s===1)reach(1,.388,.369,.247);
   else{reach(glasses,-.23,1.021,.46);reach(feed,-.237,.318+.152*sin(5*rest),.37+.24*cos(5*rest))}
  }
  if(i===1){
   if(s===-1)reach(1,-.42,.206+(high*.08),.234-f*.236);
   else{reach(1,.128,.201,-.354);reach(wave,.596,.873,.275+.123*sin(rest*10))}
  }
  if(i===2){
   reach(leap,s*.606,.584,.162);
   if(s<0){reach(1,-.437,.512+.09*sw,.347);reach(throwing,-.322,.78,.529)}
  }
  if(i===3)reach(1,s*.203,.391+.625*shot,.416+.146*shot);
  if(i===4){
   reach(.74,x+s*.04,.178,.233-f*.208);if(s>0)reach(pulse(rest,.35,3.54),.5,1.036,.1)
  }
  if(i===5){
   if(s===-1){reach(1,-.329,.38,.36);reach(sip,-.096,.771,.522)}
   else{reach(check,.072,.44,.434);reach(call,.48,.965,.16)}
  }
  const ex=(x+hx)*.5+s*(.058+.104*max(glasses,wave,shot,call,sip)),ey=(.55+hy)/2-.088,ez=hz*.45-.125+.219*max(glasses,wave,shot,call,sip);
  arm.position.set(x,.546,0);aim(arm,ex-x,ey-.546,ez,.30);
  elbow.position.set(ex,ey,ez);aim(elbow,hx-ex,hy-ey,hz-ez,.30);
  hand.position.set(hx,hy,hz)
 }
 const left=rig['hand-1'].position,right=rig.hand1.position;
 if(i===0||i===3||i===4){
  prop.position.set(i===4?-.371:.413,.16+.03*beat*step,-.023+.083*sw);prop.rotation.x=.145*sw
 }
 if(i===0){
  for(let j=0;j<7;j++){
   const o=rig['crumb'+j],q=(rest*.8+j/7)%1;
   o.visible=feed>.3;
   o.position.set(-.246+.34*sin(j*14)*q,1.1*(1-q)+.30*sin(PI*q),.43+q*(1.16+j*.07))
  }
  if(feed>.3)feedAt(root.position.x+sin(root.rotation.y)*1.6,root.position.z+cos(root.rotation.y)*1.6)
 }
 if(i===1){
  prop.position.copy(left);
  const world=body.localToWorld(left.clone());root.worldToLocal(world);
  const target=new T.Vector3(world.x,.013+.079*max(0,-cos(phase))*step,world.z+.086);
  body.worldToLocal(root.localToWorld(target));target.sub(left);
  aim(prop,target.x,target.y,target.z,.91)
 }
 if(i===2){
  prop.position.copy(left);prop.position.y+=.105;
  const q=sat((rest-1.65)/3.18);
  prop.position.add(new T.Vector3(-1.1*sin(PI*q)**2,1.18*sin(PI*q),2.15*sin(PI*2*q)));
  prop.rotation.set(-.28+.47*q,2*PI*q,.18+.37*sin(PI*2*q))
 }
 if(i===3){
  extra.position.set(0,.393+.626*shot,.432+.175*shot);extra.rotation.x=-.29*shot;
  extra.scale.setScalar(1+.066*pulse(rest,2.7,2.96,.1))
 }
 if(i===5){
  prop.position.copy(left);prop.position.y+=.048;prop.rotation.x=.71*sip;
  extra.visible=call>.08;extra.position.copy(right);extra.position.y+=.094;
  rig.watch.position.copy(right).lerp(rig.elbow1.position,.33)
 }
}
export function inspectResident(k,r,idx){
 const n=k.simulation.actors.find(x=>x.spec.featured&&x.spec.style===idx);
 if(!n?.rig?.root.visible)return false;
 const o=n.rig.root,h=o.scale.y,c=r.camera;
 const a=o.rotation.y+.53;
 c.near=.13;c.updateProjectionMatrix();
 c.position.set(o.position.x+sin(a)*3.49*h,o.position.y+1.59*h,o.position.z+cos(a)*3.49*h);
 c.lookAt(o.position.x,o.position.y+1.128*h,o.position.z);c.updateMatrixWorld();return true
}
export {labels}
