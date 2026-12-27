import {three as T} from './city/three.js';
import {at as Sphere,B as Flat,s as merge,A as Inst} from './assets/three-B0k_xZFU.js';
import {nearestBird} from './pigeons.js';
const {sin,cos,hypot,PI,abs,max,min}=Math, clamp=x=>max(0,min(1,x)), mix=(a,b,k)=>a+(b-a)*k;
const red=0xe63435,wine=0x932338,boot=0x512d33,hair=0x3e2230,chestnut=0x65303a,skin=0xffaf79,gold=0xffae22,cream=0xffdf8d;
const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
cloth.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.24;')};
const ink=new Flat({color:0x261423,side:1});
export function bone(parent,x=0,y=0,z=0){
 const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
}
// Merge the rigid pieces of each moving part, keeping joint origins local.
export function make(parent,draw,line=.012){
 const list=[];
 function add(c,g,x,y,z,rz=0,rx=0,ry=0){
  g.rotateZ(rz).rotateX(rx).rotateY(ry).translate(x,y,z);
  const a=new Float32Array(g.attributes.position.count*3),color=new T.Color(c);
  for(let i=0;i<a.length;i+=3)color.toArray(a,i);
  g.setAttribute('color',new T.BufferAttribute(a,3));list.push(g)
 }
 draw((c,x,y,z,w,h,d,...rot)=>add(c,new Sphere(1,14,10).scale(w,h,d),x,y,z,...rot),
 (c,x,y,z,w,h,d,...rot)=>add(c,new T.BoxGeometry(w,h,d),x,y,z,...rot),
 (c,x,y,z,top,base,h,depth=1,...rot)=>add(c,new T.CylinderGeometry(top,base,h,16).scale(1,1,depth),x,y,z,...rot));
 if(!list.length)return null;
 const geo=merge(list,false),m=new T.Mesh(geo,cloth);parent.add(m);m.castShadow=true;
 if(line){
  const g=geo.clone(),a=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<a.count;i++)a.setXYZ(i,a.getX(i)+line*n.getX(i),a.getY(i)+line*n.getY(i),a.getZ(i)+line*n.getZ(i));
  m.add(new T.Mesh(g,ink))
 }
 return m
}
const sides=[-1,1];
export function traveller(r){
 r.visitor.root.visible=false;
 const base=bone(r.avatar,0,.09),hip=bone(base,0,.735),body=bone(hip),head=bone(body,0,.71),hat=bone(head,0,.61),bag=bone(body,0,.53,-.267),hem=bone(body,0,.255);
 base.name='Мира • путешественница';
 make(body,(e,b,c)=>{
  c(red,0,.42,0,.26,.33,.51,.85);
  for(const s of sides){
   e(boot,s*.205,.492,.102,.042,.192,.13,0,-.17);
   b(0xa85932,s*.21,.48,.216,.062,.07,.03);
  }
  for(const y of [.286,.474]){
   b(boot,0,y,.252,.237,.05,.037);b(0xf9ac56,0,y,.277,.145,.05,.033)
  }
  e(0xe27715,0,.652,0,.34,.118,.322);
  e(gold,0,.707,.008,.355,.11,.332,.095);
  e(0xffbf37,-.235,.688,-.209,.134,.12,.12);
 });
 make(hem,(e,b,c)=>{
  c(red,0,-.137,0,.307,.428,.313,.82);
  c(wine,0,-.298,0,.427,.43,.037,.82);
  for(const s of sides)b(0xbd2736,s*.264,-.143,.211,.144,.069,.062,-s*.13,0,s*.54);
 });
 make(bag,(e,b)=>{
  b(0x592632,0,-.085,-.078,.424,.435,.194);
  b(0x9a4826,0,-.087,-.1,.38,.38,.19);
  b(0xc46732,0,.028,-.136,.416,.157,.16);
  b(0x552330,0,-.075,-.217,.09,.135,.03);
  b(0xffbf43,0,-.061,-.244,.086,.082,.026);
  b(0x843d25,.227,-.128,-.069,.107,.194,.113);
  b(0xfff1cf,.234,.042,-.13,.124,.23,.087,-.23);
  b(0x77bcd8,.248,.109,-.13,.059,.096,.097,-.23)
 });
 make(head,(e,b)=>{
  e(hair,0,.362,-.058,.48,.463,.423);
  e(skin,0,.328,.085,.401,.353,.375);
  for(const s of sides){
   e(0xfb8766,s*.234,.247,.387,.058,.027,.014,0,0,s*.53);
   e(hair,s*.397,.294,.118,.107,.248,.18,s*.22);
   e(chestnut,s*.433,.172,.074,.113,.124,.165);
   e(hair,s*.458,.113,-.035,.13,.115,.15);
   e(hair,s*.361,.112,.166,.092,.116,.119);
  }
  for(let i=-3;i<=3;i++){
   let a=i*.457;
   e(i%2?hair:0x552936,.423*sin(a),.173+.025*cos(i*4),-.353*cos(a)-.064,.148,.205,.152,.33*sin(i*3.7));
   e(hair,.427*sin(a+.11),.089,-.35*cos(a+.11)-.04,.114,.102,.135)
  }
  e(0x542431,-.184,.605,.298,.25,.115,.109,.42);
  e(hair,.214,.58,.297,.207,.098,.101,-.46);
  e(0x542431,.305,.524,.27,.11,.069,.111,-.67)
 },.015);
 const eyes=bone(head,0,.349,.427);
 make(eyes,(e,b)=>{
  for(const s of sides){
   e(0x311626,s*.151,0,0,.04,.074,.018,0,0,s*.33);
   e(0xffefbf,s*.15-.01,.031,.018,.012,.014,.006);
  }
 },0);
 make(head,(e,b)=>{
  for(const s of sides){
   e(hair,s*.151,.472,.397,.065,.016,.018,-s*.18,0,s*.34);
   e(0x682038,s*.036,.215,.451,.042,.016,.014,s*.31)
  }
  e(0xf99466,0,.296,.459,.018,.014,.012)
 },0);
 make(hat,(e,b,c)=>{
  e(wine,0,.011,-.014,.506,.128,.455,.095);
  e(0xf13636,.031,.11,-.03,.571,.214,.506,.131);
  e(0xb72331,.084,.318,-.042,.059,.047,.05,.12);
  for(let j=0;j<3;j++)e(j===1?cream:gold,-.359+.037*j,.059+j*.03,.371,.038,.078,.02,.4-j*.77,0,-.65)
 },.014);
 const scarf=[];let link=bone(body,-.23,.687,-.279);
 for(let j=0;j<7;j++){
  const seg=bone(link,0,0,j?-.103:0);scarf.push(seg);link=seg;
  make(seg,(e,b)=>{
   b(gold,0,0,-.052,.167,.051,.116);
   if(j===4||j===5)b(cream,0,0,-.064,.17,.054,.033);
   if(j===6)for(let k=-2;k<=2;k++)b(gold,k*.034,0,-.12,.024,.044,.058);
  },0)
 }
 const limbs=sides.map(s=>{
  const thigh=bone(hip,s*.139),shin=bone(thigh,0,-.298),foot=bone(shin,0,-.294);
  make(thigh,(e,b,c)=>{c(0x482337,0,-.147,0,.112,.087,.309);e(0x482337,0,-.29,0,.09,.09,.09)},.007);
  make(shin,(e,b,c)=>{c(0x542841,0,-.135,0,.09,.073,.27);c(boot,0,-.244,0,.108,.103,.15);c(0x9e5436,0,-.181,0,.112,.113,.053)},.008);
  make(foot,(e,b,c)=>{
   e(boot,0,-.041,.051,.119,.099,.179);
   e(0x9b5031,0,-.106,.054,.124,.044,.192);
   b(0xe69946,s*.104,.009,0,.022,.044,.069)
  });
  const upper=bone(body,s*.252,.565),lower=bone(upper,0,-.29),hand=bone(lower,0,-.266);
  make(upper,(e,b,c)=>{e(red,0,0,0,.105,.106,.117);c(red,0,-.137,0,.108,.1,.303);e(red,0,-.282,0,.103,.101,.101)},.009);
  make(lower,(e,b,c)=>{c(red,0,-.112,0,.098,.124,.237);c(wine,0,-.217,0,.125,.129,.058)},.009);
  make(hand,e=>{e(skin,0,-.052,0,.079,.105,.075);e(skin,-s*.047,-.044,.053,.041,.061,.042)},.009);
  if(s===1)r.snackJoint=hand;return {s,thigh,shin,foot,upper,lower}
 });
 const shade=new T.Mesh(new Sphere(1,18,6).scale(.48,.008,.324),new Flat({color:0x36243d,transparent:true,opacity:.36,depthWrite:false}));
 r.avatar.add(shade);
 animate(r,{base,hip,body,head,hat,eyes,bag,hem,limbs,scarf,shade})
}
function animate(r,{base,hip,body,head,hat,eyes,bag,hem,limbs,scarf,shade}){
 let time=0,phase=0,speed=0,lean=0,land=0,stop=0,air=0,idle=0,next=3,seq=0,test=0,act='',elapsed=5,manual=false,turn=0,look=0,tramWait=0,tail=0,wasUp=false;
 const actions=['beret','bag','look','stretch','warm','rain','tram','bird'];
 const fx=new Inst(new T.BoxGeometry(1,1,1),new Flat({toneMapped:false}),100),dust=[],dummy=new T.Group(),tint=new T.Color();
 fx.frustumCulled=false;fx.count=0;
 const down=new T.Vector3(0,-1,0),joint=new T.Vector3(),tip=new T.Vector3();
 function begin(name,preview=false){act=name;elapsed=0;manual=preview;next=idle+5.1}
 r.previewGesture=()=>begin(actions[test++%actions.length],true);
 r.animateHero=(dt,we)=>{
  if(!fx.parent)we.scene.add(fx);
  fx.visible=r.avatar.visible;
  if(!fx.visible){dust.length=0;return}
  const p=r.position,m=r.motion||{},vy=m.vy||0,weather=we.weather.mode,low=r.reducedMotion;
  const rate=k=>1-Math.exp(-dt*k),v=m.speed||0,up=!!m.up,run=clamp((v-4.1)/2.8),amp=clamp(v/3.3),yaw=r.avatar.rotation.y;
  const bird=nearestBird(p);
  const dist=o=>hypot(o.x-p.x,o.z-p.z);
  const tram=m.fleet?.filter(o=>o.car.root.visible&&o.motion.speed>.3).map(o=>o.car.root.position).sort((a,b)=>dist(a)-dist(b))[0];
  const bearing=o=>{const a=Math.atan2(o.x-p.x,o.z-p.z)-yaw;return Math.atan2(sin(a),cos(a))};
  const moving=v>.2||up||m.pre;
  time+=dt;elapsed+=dt;idle=moving?0:idle+dt;
  if(moving){next=3;elapsed=5;manual=false}
  if(!low&&!moving&&elapsed>2.65){
   if(tram&&dist(tram)<12&&time>tramWait){begin('tram');tramWait=time+9}
   else if(idle>next){
    const options=['beret','bag','look','stretch'];
    if(bird)options.unshift('bird');
    if(weather!=='clear')options.unshift(weather==='snow'?'warm':'rain');
    begin(options[seq++%options.length])
   }
  }
  const beat=clamp(elapsed/.4)*clamp((2.55-elapsed)/.44),a=beat*beat*(3-2*beat);
  const at=name=>act===name?a:0;
  const hold=at('beret'),lift=at('bag'),warm=at('warm'),shake=at('rain'),stretch=at('stretch'),gaze=at('look'),duck=at('bird'),watch=at('tram');
  const dir=watch*(manual||!tram?1.33*sin(1.7*elapsed-2):bearing(tram))+duck*(manual||!bird?-.39:bearing(bird))+gaze*.88*sin(elapsed*2);
  look=mix(look,Math.min(1.52,Math.max(-1.52,dir)),rate(7));
  let prev=speed;speed=mix(speed,v,rate(14));
  if(prev>3.15&&speed<=3.15&&v<2.7&&!up)stop=1;
  stop=max(0,stop-dt*3.1);
  let impact=wasUp&&!up;
  if(impact)land=1;
  wasUp=up;
  land=max(0,land-dt*3.8);air=mix(air,+up,rate(22));
  const prep=m.pre?sin((1-m.pre/9)*PI*.7):0;
  const bend=prep*.155+land*.175+duck*.345+stop*.067;
  const old=phase;
  phase+=dt*min(17,speed*(3.46-run*1.14))*(1-air);
  const step=Math.floor(phase/PI)!==Math.floor(old/PI);
  const sway=sin(phase),bounce=abs(sway),breath=sin(time*2.7)*(low?0:1);
  const delta=r.facing-yaw;
  turn=mix(turn,Math.atan2(sin(delta),cos(delta))*amp,rate(9));
  lean=mix(lean,amp*(.105+.14*run)-stop*.34+.32*duck+.2*warm+.14*prep-.16*stretch,rate(13));
  base.scale.set(1+.25*bend-.04*air,1-.34*bend+.065*air,1+.18*bend);
  base.position.y=.095+.016*air;
  hip.position.y=.726-bend+.009*breath+(.015-.071*bounce*bounce)*amp*(1-air)+.021*stretch;
  hip.rotation.y=-.14*sway*amp;
  body.rotation.set(lean,.29*sway*amp+look*.53+shake*.25*sin(elapsed*17),-.145*turn+.037*sway*amp);
  head.rotation.set(-.35*lean+.15*hold-.43*gaze+.44*duck+.21*warm+.075*shake*sin(elapsed*23),look*.63-.12*amp*sway,.235*hold+.07*warm+.085*shake*sin(elapsed*18));
  eyes.scale.y=1-.95*max(clamp(1-abs(time%3.81-2.12)*13),stretch,shake*.76);
  hat.rotation.z=-.064*hold*sin(elapsed*6)+.017*amp*sin(phase-.65);
  bag.position.y=.53+.113*lift*(.72+.28*sin(6*elapsed))+.052*amp*sin(phase*2-1.6)+.039*air;
  bag.rotation.x=.1*amp*sin(phase*2-.5)+.2*stop;
  hem.rotation.set(-lean-.16*run+.09*amp*sin(phase*2-.5),-.19*sway*amp,.09*turn);
  hem.scale.x=1+.14*air+.1*land;
  tail=mix(tail,amp*.58+run*.26+air*.45,rate(5));
  scarf.forEach((o,j)=>{
   const wave=low?0:sin(time*(3.5+amp*2.7)-j*.83);
   o.rotation.order='YXZ';
   o.rotation.set(j===0?-.24+tail*.47:.105*wave-.048*(1-amp),j===0?.85-tail*.5-turn*.21:.066*wave+.045*turn,j===0?.36:.07*wave);
  });
  shade.position.y=.134-(m.jumpHeight||0);
  shade.material.opacity=.36-.22*air;
  for(const {s,thigh,shin,foot,upper,lower} of limbs){
   const f=s*sway,flight=clamp(s*cos(phase)),k=amp*(1-air);
   const z=f*(.248+.118*run)*k+air*s*.24+stop*s*.18+duck*.13;
   const y=max(.14,hip.position.y-.147-flight*k*(.133+run*.12)-air*(s>0?.25:.14));
   const flex=Math.acos(clamp(hypot(y,z)/.592));
   thigh.rotation.x=-Math.atan2(z,y)-flex;
   shin.rotation.x=2*flex;
   foot.rotation.x=-thigh.rotation.x-shin.rotation.x+flight*k*.41+air*.45;
   let dx=s*.15,dy=-.54+.15*f*f*amp,dz=-f*k*(.31+.14*run)+air*s*.33;
   function reach(w,x,y,z){dx=mix(dx,x,w);dy=mix(dy,y,w);dz=mix(dz,z,w)}
   const adjust=s===-1?hold:0;
   upper.position.set(s*(.252+.064*adjust),.565+.146*adjust+.075*stretch,.111*adjust);
   upper.scale.setScalar(1+.12*adjust);
   reach(adjust,-.22,.612,.205);
   reach(lift,-s*.042,-.13+.075*sin(6*elapsed),.215);
   reach(stretch,s*.50,.49,-.085);
   reach(warm,-s*.178,.174+.024*sin(elapsed*16),.44);
   reach(shake,s*(.29+.08*cos(elapsed*20)),-.302+.145*sin(elapsed*19),.24);
   reach(duck,s===-1?-.056:.085,-.28,s===-1?.57:.27);
   reach(air,s*.29,-.15+air*s*.3,s*.32);
   if(s===1&&r.snacking){const lick=max(0,sin(time*3))**4;reach(1,-.152*lick,.012+.176*lick,.507)}
   tip.set(dx,dy,dz).clampLength(.13,.552);
   const length=tip.length();
   joint.set(s*.48,0,-1);
   if(dy>0)joint.set(s,-.7,.42);
   joint.addScaledVector(tip,-joint.dot(tip)/tip.lengthSq()).normalize().multiplyScalar(Math.sqrt(max(0,.29**2-(length/2)**2))).addScaledVector(tip,.5);
   upper.quaternion.setFromUnitVectors(down,joint.clone().normalize());
   tip.sub(joint).normalize().applyQuaternion(upper.quaternion.clone().invert());
   lower.quaternion.setFromUnitVectors(down,tip);
  }
  // World-space, bounded burst pool. Contact effects stay behind as the player moves.
  const spawn=(kind,n,height=0)=>{
   for(let j=0;j<n&&dust.length<96;j++){
    const u=Math.random(),v=Math.random(),q=u*6.28;
    const splash=kind==='rain',trail=kind==='speed',steam=kind==='breath',leaf=kind==='leaf';
    const side=(trail?Math.sign(u-.5)*.37:steam?0:.18*cos(q)),front=steam?.45:trail?-.21:.12*sin(q);
    dust.push({x:p.x+side*cos(yaw)+front*sin(yaw),y:p.y-.74+height+.052*v,z:p.z-side*sin(yaw)+front*cos(yaw),
     dx:trail?-sin(yaw)*2:cos(q)*.83,dy:steam?.51:splash?1.2+v:leaf?.97:.41+v*.45,dz:trail?-cos(yaw)*2:sin(q)*.83,
     t:0,d:trail?.15:steam?.65:splash?.32:.42,w:trail?.023:splash?.044:.047+v*.055,
     color:splash?0x87d9ff:leaf?0xe79237:kind==='snow'||steam?0xf6faff:0xf2d6ac,trail,steam,splash,leaf,yaw})
   }
  };
  if(!low){
   if((step&&v>1&&!up)||impact||stop>.92){
    spawn(weather,impact?10:4);
    if(weather==='clear'&&v>3)spawn('leaf',2)
   }
   if(run>.6&&!up&&step)spawn('speed',3,.37+Math.random()*.6);
   if(warm>.63&&sin(elapsed*8)>.55&&Math.random()<dt*18)spawn('breath',1,1.56);
   if(shake>.6&&Math.random()<dt*19)spawn('rain',2,.86);
  }
  let n=0;
  for(let j=dust.length-1;j>=0;j--){
   const f=dust[j];f.t+=dt;
   if(f.t>=f.d){dust.splice(j,1);continue}
   const l=f.t/f.d,w=f.w*(1-l)*(f.steam?1+4*l:1);
   dummy.position.set(f.x+f.t*f.dx*(f.steam?.23:1),f.y+f.t*f.dy-(f.splash?4.7:f.leaf?2:0)*f.t*f.t,f.z+f.t*f.dz*(f.steam?.23:1));
   dummy.rotation.set(f.leaf?8*l:0,f.yaw,f.leaf?5*l:0);dummy.scale.set(w,f.leaf?w*.36:w,f.trail?w*14:w);
   dummy.updateMatrix();fx.setMatrixAt(n,dummy.matrix);fx.setColorAt(n++,tint.set(f.color))
  }
  fx.count=n;fx.instanceMatrix.needsUpdate=true;if(n)fx.instanceColor.needsUpdate=true;
 }
}
