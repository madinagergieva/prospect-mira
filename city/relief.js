import { aperture } from './pilot.js';
import { oval } from './signs.js';

export const roof = '#424755', iron = '#373838', base = '#aca090';
export const warmGlass = '#586979';
export const pocket = (f,o) => aperture(o.u,o.y,o.w,o.h,o.arch);
const shade = (f,color,scale) => f.T.Color ? new f.T.Color(color).multiplyScalar(scale) : color;

export function glazed(f,o,{trim,frame='#63574d',light=warmGlass,plain=false,store=false}={}) {
  const {u,y,w,h,arch}=o;
  const outer=pocket(f,o);
  const sash=aperture(u,y+.064,w-.127,h-.128,arch?Math.max(.09,arch-.05):0);
  if(trim) {
    if(arch) f.profile(aperture(u,y-.10,w+.24,h+.22,arch+.12),.217,.122,trim,[outer],.011);
    else {
      for(const delta of [-1,1]) f.block(u+delta*(w+.10)/2,y,.102,h,.13,trim,.217);
      f.block(u,y+h,w+.26,.12,.171,trim,.216,plain?0:.012);
    }
    f.block(u,y-.123,w+.32,.105,.28,trim,.218,plain?0:.011);
    if(!plain) f.block(u,y+h+.09,.19,.175,.094,trim,.30,.011);
  }
  f.profile(outer,.008,.072,frame,[sash]);
  f.profile(sash,.022,.014,light,[],0,'glass');
  f.block(u,y+h*.68,w-.06,.049,.048,frame,.067);
  f.block(u,y+.059,.055,h*(arch?.63:.94),.055,frame,.055);
  if(store) f.block(u,y+.06,w-.12,.13,.06,frame,.053);
}

export function doors(f,o,trim,color) {
  const {u,y,w,h,arch}=o;
  if(color) {
    f.profile(pocket(f,o),.013,.11,color);
    for(const delta of [-.25,.25]) for(const band of [.15,.47,.74]) {
      f.block(u+w*delta,y+h*band,w*.34,h*.16,.028,trim,.123,.007);
    }
  } else glazed(f,o,{trim,frame:'#51403a',store:true,plain:true});
  for(const delta of [-.09,.09]) f.block(u+delta,y+.72,.027,.29,.040,'#d0a570',.132,.005,'metal');
  f.block(u,.02,w+.42,.085,.52,base,.12,.011);
  f.block(u,.105,w+.23,Math.max(.033,y-.105),.33,base,.12,.009);
  if(arch&&color) f.profile(aperture(u,y-.05,w+.185,h+.18,arch+.085),.220,.13,trim,[pocket(f,o)],.008);
}

export function portal(f,o,trim) {
  const {u,y,w,h,arch}=o;
  f.profile(aperture(u,y-.055,w+.27,h+.24,arch+.145),.20,.22,trim,[pocket(f,o)],.015);
  f.profile(pocket(f,o),-.72,.025,'#2a2a27');
  for(let n=1;n<10;n++) f.block(u-w/2+n*w/10,y+.05,.031,h-arch-.1,.036,iron,-.29,0,'metal');
  f.block(u,y+(h-arch)*.72,w,.047,.03,iron,-.29,0,'metal');
  f.block(u,y+.12,w,.041,.03,iron,-.29,0,'metal');
}

export function pilaster(f,u,y,h,w,trim,kind) {
  if(kind==='column') {
    f.bar([u,y+.18,.54],[u,y+h-.23,.54],w,trim,12);
    f.block(u,y,w+.19,.18,w+.16,trim,.17,.011);
    f.block(u,y+h-.24,w+.22,.24,w+.20,trim,.18,.012);
  } else {
    const d=kind==='fin'?.66:.15;
    f.block(u,y,w,h,d,trim,.20);
    f.block(u,y,w+.11,.13,d+.075,trim,.203);
    f.block(u,y+h-.12,w+.15,.12,d+.098,trim,.203);
  }
}

export function balcony(f,u,y,width,trim,depth=.88,rounded=false) {
  const left=u-width/2, right=u+width/2, front=.21+depth;
  f.block(u,y-.18,width,.18,depth,trim,.22,.022);
  const posts=Math.max(4,Math.min(17,Math.round(width/.24)));
  const profile=Array.from({length:posts+1},(_,i)=>{
    const t=i/posts;
    return [left+t*width,front-(rounded?.23*Math.pow((t-.5)*2,2):0)];
  });
  const color='#4b4844';
  for(let i=0;i<profile.length;i++) {
    const [x,z]=profile[i];
    f.block(x,y+.012,.023,.68,.028,color,z,0,'metal');
    if(i===profile.length-1) continue;
    const [xx,zz]=profile[i+1];
    if(rounded) f.bar([x,y+.64,z],[xx,y+.64,zz],.044,color,5);
    if(i%2===0&&width<5) f.profile([[x+.03,y+.32],[x+.105,y+.48],[x+.18,y+.32],[x+.105,y+.20]],z-.012,.028,color,[[[x+.065,y+.32],[x+.105,y+.41],[x+.145,y+.32],[x+.105,y+.245]]],0,'metal');
  }
  if(!rounded) f.block(u,y+.65,width,.045,.045,color,front,0,'metal');
  f.block(u,y+.08,width,.037,.038,color,front-.022,0,'metal');
  for(const [x,z] of [profile[0],profile.at(-1)]) {
    f.block(x,y+.65,.047,.039,z-.24,color,.24,0,'metal');
    f.block(x,y+.11,.041,.035,z-.24,color,.24,0,'metal');
    f.block(x,y+.018,.035,.68,.040,color,.245,0,'metal');
  }
  for(const x of [u-width*.34,u+width*.34]) {
    f.profile([[x-.11,y-.55],[x+.13,y-.55],[x+.13,y-.15],[x-.13,y-.15]],.225,depth*.53,trim,[],.017);
  }
}

export function awning(f,x,y,w,color,stripe,shape='flat',d=.92,origin=.26) {
  const stepCount=stripe?Math.min(19,Math.ceil(w/.18)):1;
  for(let i=0;i<stepCount;i++) {
    const a=x-w/2+w*i/stepCount,b=x-w/2+w*(i+1)/stepCount;
    const c=i%2?stripe:color;
    const surf=new f.T.BoxGeometry(b-a+.002,.034,Math.hypot(d,.34)).rotateX(Math.atan2(.34,d))
      .translate((a+b)/2,y+.18,origin+d/2);
    f.add(surf,c);
    f.block((a+b)/2,y-.09,b-a+.002,shape==='half'?.155:.13,.035,c,origin+d,.008);
  }
  f.bar([x-w/2,y-.077,origin],[x-w/2,y-.02,origin+d-.01],.043,iron,6);
  f.bar([x+w/2,y-.077,origin],[x+w/2,y-.02,origin+d-.01],.043,iron,6);
  if(shape==='half') {
    const arch=aperture(x,y-.05,w,.44,.43).slice(2);
    f.profile([[x-w/2,y-.05],[x+w/2,y-.05],...arch],origin+d-.03,.04,color,[],.016);
  }
}

export function courses(f,openings,y0,y1,color,brick=false,bands=false) {
  const step=brick?.29:.47;
  for(let row=0,y=y0;y<y1-.069;y=y0+(++row)*step) {
    const cuts=openings.filter(o=>o.y+.005<y+(bands?.265:.044)&&o.y+o.h>y)
      .map(o=>[o.u-o.w/2-.022,o.u+o.w/2+.022]).sort((a,b)=>a[0]-b[0]);
    let cursor=0;
    for(const [a,b] of [...cuts,[f.w,f.w]]) {
      if(a>cursor+.018) f.block((cursor+a)/2,y,a-cursor,brick?.021:bands?.263:.043,brick?.014:.023,shade(f,color,brick?.73:bands?.97:.79),.221);
      if(brick&&a-cursor>.31) {
        const length=.77, first=Math.ceil((cursor+.10+(row%2)*.385)/length);
        for(let x=first*length-(row%2)*.385;x<a-.09;x+=length) {
          f.block(x,y+.02,.014,Math.min(step-.026,y1-y-.021),.014,shade(f,color,.81),.221);
        }
      }
      cursor=Math.max(cursor,b);
    }
  }
}

export function pediment(f,u,y,width,height,wall,trim,kind='curve') {
  const w=width/2;
  const crown=kind==='triangle' ? [[u+w,y],[u,y+height],[u-w,y]] :
    [[u+w,y],[u+w*.79,y+height*.48],[u+w*.36,y+height*.69],[u+w*.20,y+height],[u-w*.20,y+height],[u-w*.36,y+height*.69],[u-w*.79,y+height*.48],[u-w,y]];
  f.profile([[u-w,y-.12],[u+w,y-.12],...crown],.06,.31,wall,[],.018);
  for(let n=1;n<crown.length;n++) f.bar([...crown[n-1],.38],[...crown[n],.38],.101,trim,6);
  f.block(u,y-.11,width+.19,.133,.497,trim,.095,.013);
  if(width>1.8) {
    const r=Math.min(.29,height*.23);
    f.profile(oval(u,y+height*.35,r*1.24,r),.383,.057,trim,[oval(u,y+height*.35,r*.90,r*.72)],.008);
    f.profile(oval(u,y+height*.35,r*.88,r*.7),.38,.026,'#706e62');
  }
}

export function plinth(f,openings,top,color) {
  let x=0;
  for(const [a,b] of [...openings.filter(o=>o.y<top).map(o=>[o.u-o.w/2,o.u+o.w/2]),[f.w,f.w]]) {
    if(a-x>0) {
      f.block((a+x)/2,.02,a-x,top,.111,color,.211);
      f.block((a+x)/2,top,a-x,.074,.185,color,.218,.008);
    }
    x=b;
  }
}
