import {House as SignHouse} from './parade.js';
import cartMarks from './type125.js';
import { addMira46Mark } from './mira46.js';
import { vanPhrase, vanPhraseAspect } from './mira46-lettering.js';
import { Facade } from './pilot.js';
import { awning, iron } from './relief.js';
import { lettering, oval } from './signs.js';
import { addPetrovskyMark } from './petrovsky-marks.js';

const windowInk='#384b56', tire='#2d2b2c', rubber='#45423d', linen='#dfd8c2';
const milk='#f0e2c9', chrome='#b7b4a9', darkWood='#5f4031', walnut='#342a25';
import { vehicles } from './street/vendors.js';
export { vehicles };
const lengths={vw:4.48,green:5.06,vintage:3.60,cart:2.16};
const depths={vw:1.75,green:2.03,vintage:1.49,cart:1.02};
export const vehicleSize = spec => [lengths[spec.kind],depths[spec.kind]];

function cylinder(f,u,y,z,r,length,color,segments=16) {
  f.add(new f.T.CylinderGeometry(r,r,length,segments).rotateX(Math.PI/2).translate(u,y,z),color,'metal');
}

function wheels(f,d,axles,r,hub,spokes=false,clearance=.03) {
  for(const x of axles) for(const side of [-1,1]) {
    const z=side*d*.44;
    cylinder(f,x,r+clearance,z,r,.176,tire);
    cylinder(f,x,r+clearance,z+side*.096,r*.74,.051,rubber);
    cylinder(f,x,r+clearance,z+side*.127,r*(spokes?.72:.55),.046,hub);
    if(spokes) for(let j=0;j<10;j++) {
      const t=j*Math.PI/5;
      f.bar([x,r+clearance,z+side*.155],[x+Math.cos(t)*r*.62,r+clearance+Math.sin(t)*r*.62,z+side*.155],.022,'#795d33',6);
    }
    cylinder(f,x,r+clearance,z+side*.158,r*.26,.044,chrome,10);
  }
}

function ledge(f,cx,cy,w,d) {
  f.block(cx,cy,w,.047,.30,'#ae805e',d-.104,.009);
  for(const [row,y] of [cy+.23,cy+.57].entries()) {
    f.block(cx,y,w,.044,.18,darkWood,d-.145);
    for(let i=0;i<Math.floor(w/.165);i++) {
      const xx=cx-w*.46+i*.165;
      f.bar([xx,y+.044,d-.035],[xx,y+.164+(i%3)*.035,d-.035],.063,[milk,'#8a6743','#78856c','#c48652','#bdb6a0'][(i*3+row)%5],7);
      f.bar([xx,y+.150+(i%3)*.035,d-.035],[xx,y+.199+(i%3)*.035,d-.035],.040,'#e1d4b8',6);
    }
  }
}

function vw(f,s,L,d) {
  const coffee=s.id==='mayakovskogo-coffee';
  const box=s.kind==='green', top=box?coffee?2.45:2.54:2.14, cab=L*(box?.742:.736), zend=d/2;
  const r=box?.40:.344, axles=[.95,L-.95];
  // The cut-outs reach the lower body edge and leave wheel clearance.
  const notch=x=>Array.from({length:15},(_,i)=>{
    const a=Math.PI*(1-i/14);
    return [x+.465*Math.cos(a),.434+.443*Math.sin(a)];
  });
  const wheelEdge=coffee?axles.flatMap(notch):[];
  const shell=[[.10,.434],...wheelEdge,[L-.075,.434],[L-.012,.61],[L-.011,1.08],[L-.13,1.45],[L-.53,top-.14],[L-.74,top-.047],[.28,top-.047],[.12,top-.20],[.059,1.50],[.038,.67]];
  const edge=coffee?.85:L*.24;
  const service=[[edge,.89],[cab-.13,.89],[cab-.13,top-.23],[edge,top-.23]];
  const sideWindow=[[cab+.04,1.24],[L-.194,1.24],[L-.58,top-.19],[cab+.04,top-.19]];
  const rearEnd=coffee?.63:L*.209;
  const rearWindow=[[.16,1.30],[rearEnd,1.30],[rearEnd,top-.22],[.20,top-.22]];
  f.profile(shell,-zend,.17,s.body,[sideWindow,rearWindow],.045);
  f.profile(shell,zend-.12,.105,s.body,[service,sideWindow,rearWindow],.037);
  f.profile(sideWindow,zend-.114,.022,windowInk,[],.019,'glass');
  f.profile(rearWindow,zend-.114,.018,windowInk,[],.017,'glass');
  f.profile(sideWindow,-zend+.11,.022,windowInk,[],.019,'glass');
  f.profile(rearWindow,-zend+.11,.018,windowInk,[],.017,'glass');
  f.profile(service,zend-.44,.055,walnut);
  if(coffee) {
    f.block(L*.50,.51,L-.39,.36,d-.48,'#3e4231',-zend+.235,.017);
    f.block(.149,.506,.19,1.561,d-.024,s.body,-zend+.012,.021);
    f.block(.170,1.421,.032,.556,d*.64,windowInk,-zend*.64,.013,'glass');
    f.block(L-.042,.450,.172,.143,d+.095,rubber,-zend-.045,.021);
    f.block(.122,.452,.201,.137,d+.079,rubber,-zend-.040,.019);
  } else f.block(L*.50,.47,L-.19,.49,d-.10,s.body,-zend+.052,.035);
  if(!box) f.block(L*.50,.427,L-.22,.155,d-.04,s.roof,-zend+.017,.037);
  const canopy=[[.105,top-.182],[L-.47,top-.182],[L-.66,top-.002],[L-.81,top+.051],[.36,top+.051],[.195,top-.013]];
  f.profile(canopy,-zend+.022,d-.044,s.roof,[],.042);
  const windshield=new f.T.BoxGeometry(d*.82,box?.72:.66,.053)
    .rotateX(-(box?.56:.70)).rotateY(Math.PI/2)
    .translate(L-.339,top-(box?.56:.49),0);
  f.add(windshield,windowInk,'glass');
  if(!coffee) f.block(L-.18,.51,.28,.16,d+.098,linen,-zend-.049,.037);
  for(const z of [-zend*.66,zend*.66]) {
    f.block(L-.063,.79,.05,.22,.21,'#eee0bd',z-.105,.018);
    f.block(.020,.65,.056,.16,.135,'#a6463e',z-.062,.01);
  }
  f.block(L-.052,.86,.032,.205,d*.65,'#47423e',-zend*.65,.014);
  f.block(L-.013,.90,.029,.105,.25,chrome,-.125,.011);
  for(const x of [cab+.14,L-.48]) f.block(x,1.136,.16,.038,.045,rubber,zend+.015,.006);
  const cx=(edge+cab-.13)/2, w=cab-.13-edge;
  if(coffee) greenCoffeeCounter(f,s,L,zend,top,cab);
  else {
    ledge(f,cx,1.05,w,zend);
    f.block(L*.345,.89,L*.225,.62,.066,box?darkWood:s.body,zend-.007,.021);
    awning(f,cx,top+.05,w+.63,s.awning,s.stripe,'flat',.57,zend);
  }
  const signZ=zend+.025;
  if(s.valance) {
    lettering(f,s.valance,cx,top+.02,w+.52,.124,'#48403c',{z:1.457,spacing:.26,depth:.016});
    lettering(f,s.name,cx,top+.062,w+.08,.31,'#fff2dc',{z:zend-.19,spacing:.08});
  } else if(s.name) {
    const x=box?L*.352:L*.343,y=box?1.56:1.69;
    f.block(x,y-.07,1.14,.36,.078,box?darkWood:'#403a29',signZ-.016,.018);
    for(const [i,line] of s.name.split('\n').entries()) {
      lettering(f,line,x,y-i*.135,.99,.144,'#fff0d6',{z:signZ+.063,face:box?'sans':'serif'});
    }
    if(box) for(const [i,c] of ['#ad654b','#d8b452','#749bb7','#e8caa5'].entries()) {
      f.block(x-.30+i*.168,1.40,.095,.105,.049,c,signZ+.04,.009);
    }
  }
  wheels(f,d,axles,r,s.hub,false,coffee?.005:.03);
}

function greenCoffeeCounter(f,s,L,z,top,cab) {
  const x=.86, end=cab-.125, counterRight=2.57, counter=(x+counterRight)/2;
  const wood='#9c6336', woodShadow='#563b2b', dark='#343331';
  f.block(counter,.53,counterRight-x,.592,.073,woodShadow,z-.051,.012);
  const slats=['#a36b3d',wood,'#a16a38'];
  for(let u=x+.04,i=0;u<counterRight-.02;u+=.072,i++) f.block(u,.557,.055,.552,.024,slats[i%3],z+.027,.004);
  f.block(counter,1.12,counterRight-x+.093,.064,.303,'#a37451',z-.186,.010);
  for(const u of [x+.015,1.67,counterRight-.018]) f.block(u,1.176,.063,.982,.082,wood,z-.016,.008);
  f.block(counter,2.127,counterRight-x,.097,.083,wood,z-.027,.008);
  for(const u of [1.01,1.16,1.73,2.33]) {
    const h=.12+(u%1)*.11;
    f.add(new f.T.CylinderGeometry(.042,.035,h,10).translate(u,1.185+h/2,z-.027),'#d0b38b');
  }
  f.block(1.95,1.25,.62,.32,.28,'#4d4a44',z-.335,.026);
  f.block(1.95,1.43,.59,.117,.020,'#b1a08a',z-.054,.008);
  for(const u of [1.76,1.95,2.14]) f.block(u,1.407,.025,.054,.099,'#3c352e',z-.039,.006);
  f.block(counter,.889,1.609,.040,.026,dark,z+.043,.004,'metal');
  addMira46Mark(f,'vanCoffee',counter,.914,.807,z+.056,dark,{depth:.028,bevel:.010});
  addMira46Mark(f,'vanCoffee',counter,.914,.807,z+.090,'#f8e9d8',{depth:.034,bevel:.003});
  const phraseWidth=1.55, phraseYScale=.356/vanPhraseAspect;
  const place=ring=>ring.map(([u,y])=>[counter+u*phraseWidth,.551+y*phraseYScale]);
  for(const [color,[outer,...holes]] of vanPhrase) {
    const path=place(outer), cutouts=holes.map(place);
    f.profile(path,z+.066,.023,'#42403b',cutouts,.012,'sign');
    f.profile(path,z+.095,.019,color,cutouts,.003,'sign');
  }
  const fridge=(counterRight+end)/2, span=end-counterRight;
  f.block(fridge,.56,span,1.63,.053,dark,z-.330,.012);
  for(let row=0;row<5;row++) {
    const y=.70+row*.270;
    f.block(fridge,y,span-.085,.037,.295,'#746a54',z-.296);
    for(let i=0;i<7;i++) {
      const u=counterRight+.084+i*(span-.165)/6;
      const color=['#b69858','#8c9456','#826147','#6d8350'][((i+row*2)%4)];
      f.bar([u,y+.041,z-.084],[u,y+.154,z-.084],.042,color,7);
      f.bar([u,y+.13,z-.084],[u,y+.185,z-.084],.025,'#b4a874',6);
    }
  }
  for(const u of [counterRight,end]) f.block(u,.555,.057,1.635,.06,'#60605a',z-.026,.006);
  f.block(fridge,.569,span,.043,.045,'#777366',z-.015);
  f.block(fridge,2.148,span,.048,.045,'#777366',z-.015);
  f.block(counterRight-.040,.67,.242,.92,.035,'#b8b395',z+.019,.006);
  f.block(counterRight-.04,.715,.195,.814,.023,'#62685a',z+.054,.004);
  for(let i=0;i<6;i++) f.block(counterRight-.04,.769+i*.105,.126,.018,.012,'#aa9c74',z+.073);

  const flapLeft=.70,flapRight=end+.24,d=.52, y=top-.205, strips=28;
  for(let i=0;i<strips;i++) {
    const w=(flapRight-flapLeft)/strips, u=flapLeft+(i+.5)*w;
    const c=i%2?s.stripe:s.awning, a=u-w/2,b=u+w/2;
    f.add(new f.T.BoxGeometry(w+.002,.032,Math.hypot(d,.143)).rotateX(Math.atan2(.143,d))
      .translate(u,y+.106,z+d*.50),c);
    f.profile([[a,y-.028],[u,y-.063],[b,y-.028],[b,y+.095],[a,y+.095]],z+d-.025,.054,c,[],.003);
  }
  for(const u of [flapLeft+.05,flapRight-.07]) f.bar([u,y-.36,z],[u,y+.025,z+d],.033,dark,7);

  for(const u of [-.126,.666]) deckChair(f,u,z+.405);
  f.add(new f.T.CylinderGeometry(.156,.120,.42,12).translate(2.28,.222,z+.582),'#594338');
  f.add(new f.T.CylinderGeometry(.161,.155,.037,12).translate(2.28,.444,z+.582),'#48382e');
  f.bar([L-.55,1.445,z-.011],[L-.422,1.463,z+.162],.038,dark,7);
  f.block(L-.40,1.42,.101,.161,.065,dark,z+.127,.012);
}

function deckChair(f,x,z) {
  const wood='#574235', cushions=['#e9d1b3','#c37c70'];
  for(const t of [-.283,.283]) {
    f.block(x+t,.04,.063,.64,.071,wood,z,.008);
    f.block(x+t,.04,.063,.58,.071,wood,z+.585,.008);
    f.block(x+t,.593,.081,.071,.693,wood,z-.019,.010);
    f.block(x+t,.325,.075,.069,.657,wood,z-.011,.008);
  }
  f.block(x,.30,.582,.068,.071,wood,z+.554,.006);
  f.block(x,.37,.500,.09,.540,cushions[0],z+.067,.016);
  for(let j=0;j<10;j++) {
    const u=x-.224+j*.0495,c=cushions[j%2];
    f.block(u,.463,.048,.016,.521,c,z+.075,.004);
    f.add(new f.T.BoxGeometry(.049,.500,.089).rotateX(-.15).translate(u,.683,z+.059),c);
  }
}

function petrovskyVan(f,s,L,d) {
  const half=d/2, shell='#e5a331', amber='#bc7d21', rubber='#403932', gold='#d09843';
  const axles=[.94,L-.86], radius=.338, cap=2.16, sideline=half+.003;
  const wheelNotch=x=>Array.from({length:13},(_,i)=>{
    const a=Math.PI*(1-i/12);
    return [x+.399*Math.cos(a),.358+.393*Math.sin(a)];
  });
  const wheelBody=[
    [.059,.358],...wheelNotch(axles[0]),...wheelNotch(axles[1]),
    [L-.077,.358],[L-.032,.555],[L-.055,1.060],[L-.154,1.305],
    [L-.673,1.958],[L-.858,2.090],[.215,2.097],[.105,1.766],[.053,1.274],[.038,.678],
  ];
  const hatch={left:1.55,right:3.080,bottom:1.061,top:1.892};
  const hatchShape=[[hatch.left,hatch.bottom],[hatch.right,hatch.bottom],
    [hatch.right,hatch.top],[hatch.left,hatch.top]];
  const cabin=[[3.229,1.234],[L-.277,1.234],[L-.344,1.453],[L-.688,1.869],[3.229,1.869]];
  const rear=[[.183,1.243],[.516,1.243],[.516,1.871],[.282,1.871]];
  f.profile(wheelBody,half-.102,.101,shell,[hatchShape,cabin,rear],.026);
  f.profile(wheelBody,-half,.105,s.body,[cabin,rear],.026);
  for(const window of [cabin,rear]) {
    f.profile(window,half-.065,.035,windowInk,[],.009,'glass');
    f.profile(window,-half+.041,.020,windowInk,[],.009,'glass');
  }
  const screen=new f.T.BoxGeometry(d*.852,.857,.052).rotateX(-.682).rotateY(Math.PI/2)
    .translate(L-.407,1.625,0);
  f.add(screen,windowInk,'glass');
  for(const z of [-half+.13,half-.21]) {
    f.block(L-.12,.787,.068,.131,.239,'#e9d8b8',z-.077,.012);
    f.block(.070,.723,.062,.141,.135,'#a75a43',z-.004,.013);
  }
  f.block(L-.145,.964,.079,.081,d*.69,'#514734',-d*.345,.005);
  f.block(.132,.454,.187,.134,d+.09,rubber,-half-.045,.019);
  f.block(L-.104,.440,.179,.134,d+.084,rubber,-half-.042,.017);
  f.block(L*.527,.388,2.04,.162,d-.187,amber,-half+.095,.017);
  f.block(L*.52,.603,1.992,.050,.044,amber,half-.015,.004);
  for(const at of [.622,3.126]) f.block(at,.733,.024,1.166,.021,amber,half+.010,.004);
  for(const at of [1.32,3.393]) f.block(at,1.017,.161,.027,.042,rubber,half+.037,.006);
  f.bar([L-.41,1.337,half],[L-.312,1.533,half+.117],.033,rubber,7);
  f.block(L-.293,1.491,.095,.123,.062,rubber,half+.113,.009);

  f.profile(hatchShape,half-.38,.059,'#514032');
  f.block((hatch.left+hatch.right)/2,hatch.bottom-.013,hatch.right-hatch.left+.066,.067,.37,'#996543',half-.23,.009);
  for(const u of [hatch.left+.015,hatch.right-.015]) f.block(u,hatch.bottom,.049,.838,.08,amber,half-.068,.006);
  const menuW=.87, menuX=1.018;
  f.block(menuX,1.225,menuW,.621,.043,'#765c42',half+.007,.011);
  f.block(menuX,1.274,menuW-.085,.537,.022,'#e5d0ae',half+.051,.008);
  for(let i=0;i<5;i++) {
    for(const [x,w] of [[-.23,.153],[.020,(i%3)*.035+.103],[.268,.065]]) {
      f.block(menuX+x,1.342+i*.091,w,.012,.008,'#807058',half+.074);
    }
  }

  f.block(2.506,1.144,.624,.369,.27,'#494741',half-.273,.036);
  f.block(2.506,1.311,.548,.135,.039,'#b1a99a',half-.018,.015);
  f.block(2.506,1.157,.485,.053,.052,'#333133',half-.001,.007);
  for(const u of [2.335,2.493,2.643]) {
    f.block(u,1.357,.037,.039,.026,'#4c4540',half+.007,.008);
    f.bar([u,1.289,half+.032],[u,1.33,half+.033],.027,chrome,7);
    f.bar([u+.01,1.286,half+.037],[u+.073,1.286,half+.038],.024,'#5d5750',7);
  }
  for(const [u,height] of [[1.765,.18],[1.895,.13],[2.780,.126],[2.953,.092]]) {
    f.add(new f.T.CylinderGeometry(.039,.032,height,11).translate(u,1.129+height/2,half+.019),'#dfcdb0');
    f.block(u,1.112+height,.075,.014,.075,'#e7d4b8',half-.021,.006);
  }
  f.bar([2.84,1.875,half-.117],[2.84,1.822,half-.117],.031,'#6e563e',7);
  f.add(new f.T.CylinderGeometry(.037,.045,.054,12).translate(2.84,1.792,half-.117),'#f4cb83');

  const roof=[[.143,1.988],[L-.594,1.988],[L-.741,2.125],[L-.934,cap],[.305,cap],[.203,2.104]];
  f.profile(roof,-half-.025,d+.051,s.roof,[],.021);
  const flapLeft=.218,flapRight=3.741,flapWidth=flapRight-flapLeft;
  const out=half+.613, awning=flapWidth/2+flapLeft;
  const slope=Math.atan2(.188,.636);
  f.add(new f.T.BoxGeometry(flapWidth,.047,Math.hypot(.188,.636)).rotateX(slope)
    .translate(awning,2.064,half+.313),s.roof);
  f.block(awning,1.867,flapWidth,.193,.054,'#ead7b9',out-.023,.014);
  for(const x of [flapLeft+.13,flapRight-.13]) f.bar([x,1.51,half],[x,1.897,out-.078],.029,rubber,8);
  addPetrovskyMark(f,'coffeeCanopy',awning,1.912,flapWidth*.648,out+.038,'#3c2b21',{depth:.009,bevel:.0012,aspect:.073});
  const roofWord=2.10;
  for(const u of [roofWord-.44,roofWord+.44]) {
    f.bar([u,cap-.015,.261],[u,cap+.148,.261],.038,rubber,8);
  }
  addPetrovskyMark(f,'coffee',roofWord,cap+.107,1.151,.247,'#3a2a23',{depth:.054,bevel:.016,aspect:.250});
  addPetrovskyMark(f,'coffee',roofWord,cap+.121,1.091,.304,'#fff0cf',{depth:.027,bevel:.004,aspect:.245});
  wheels(f,d,axles,radius,gold,false,.003);
}

function vintage(f,s,L,d) {
  const r=.365, edge=d/2, step=L*.27, top=2.15;
  f.profile([[.05,.43],[L-.09,.43],[L,.59],[L-.075,1.025],[step,1.025],[step-.105,.875],[.102,.875]],-edge,d,s.body,[],.038);
  f.block(L*.55,.36,L*.85,.11,d+.035,'#5b5140',-edge-.022,.022,'metal');
  const canopy=s.wrap==='floral'?'#272c28':'#262523';
  f.block((L+step)/2,1.045,L-step-.09,1.012,d-.17,canopy,-edge+.08,.039);
  f.block((L+step)/2,top-.132,L-step+.13,.116,d+.125,s.roof,-edge-.07,.035);
  const satin=s.wrap==='floral'?'#e1e3cc':'#e5c4aa';
  for(const z of [-edge-.013,edge]) {
    f.block((L+step)/2,.55,L-step-.07,.443,.023,satin,z,.013);
    for(const x of [step+.01,L*.62,L-.05]) f.block(x,1.01,.058,1.06,.051,s.roof,z,.006);
    for(let i=0;i<14;i++) {
      const x=step+.13+i*(L-step-.32)/13, y=.61+(i%4)*.078, radius=.047+(i%3)*.013;
      const paint=s.wrap==='floral'?['#586f46','#a5ab70','#d7bb51','#6a8360']:['#ac5259','#d28668','#beac50','#8d656e','#765f90'];
      f.profile(oval(x,y,radius*(i%2?.85:1.2),radius,8),z+.025,.009,paint[i%paint.length]);
      if(i%3===0) f.profile(oval(x,y,radius*.48,radius*.48,8),z+.036,.007,'#e9d2a4');
    }
  }
  f.block(.137,.63,.24,.483,.55,'#39382d',-.275,.035);
  for(const t of [-1,1]) cylinder(f,.26,.80,t*d*.386,.115,.045,'#e6d3a9',10);
  wheels(f,d,[.67,L-.57],r,s.hub,true);
}

function alanos(f,s,L,d) {
  const edge=d/2,r=.35;
  f.block(L/2,.35,L,.59,d,s.body,-edge,.034);
  const top=2.19, w=L+.12;
  f.block(L/2,.99,L,.99,.08,walnut,-edge+.08);
  for(const t of [.06,L-.06]) f.block(t,.92,.07,1.24,.07,s.roof,edge-.065,.009);
  ledge(f,L/2,.92,L-.16,edge-.05);
  f.block(L/2,top-.3,w,.249,d+.27,'#496368',-edge-.13,.022);
  if(s.id==='alanos'){
    f.marks=cartMarks;SignHouse.prototype.text.call(f,6,L*.51,top-.175,L*.547,.175,'#fff9ec',edge+.15,.019)
  }else lettering(f,'ALANOS',L*.455,top-.255,L*.72,.205,'#f3eee0',{z:edge+.149,spacing:.065});
  f.profile(oval(L*.88,top-.173,.105,.109),edge+.145,.046,'#7dbdb3',[],.007);
  f.profile(oval(L*.88,top-.173,.047,.052),edge+.194,.013,'#e4e6d4');
  wheels(f,d,[.62,L-.37],r,s.hub,true);
}

export function createVehicle(THREE,s,materials) {
  const [l,d]=vehicleSize(s);
  const axis={a:[s.x-l*s.dx/2,s.z-l*s.dz/2],dx:s.dx,dz:s.dz,nx:-s.dz,nz:s.dx,width:l};
  const f=new Facade(THREE,axis,'avenue-vehicle-'+s.id,materials);
  if(s.id==='petrovsky-coffee') petrovskyVan(f,s,l,d);
  else if(s.kind==='vw'||s.kind==='green') vw(f,s,l,d);
  if(s.kind==='vintage') vintage(f,s,l,d);
  if(s.kind==='cart') alanos(f,s,l,d);
  if(s.chairs) for(const x of [.63,2.52]) {
    const z=1.83;
    f.block(x,.43,.41,.067,.40,'#b49548',z,.016);
    for(const u of [x-.16,x+.16]) {
      f.bar([u,.03,z+.04],[u,.46,z+.35],.036,iron,6);
      f.bar([u,.03,z+.35],[u,.83,z+.025],.035,iron,6);
    }
    f.block(x,.68,.39,.153,.062,'#b49548',z,.016);
  }
  return f.finish();
}
