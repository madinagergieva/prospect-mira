// Low standing-seam hips, generated in the same coordinate system as the facade.
// Limits are measured along the street. Keep towers and courtyard voids clear.
import {Facade} from './pilot.js';
import {inFootprint} from './layout.js';
const slate='#596578',sage='#54756a',clay='#985141',iron='#464858';
const designs={
 'red-arch-house':[clay,10.5,1.52], 'mvd-old':[slate,9,1.26],
 'museum-mansion':[sage,12,1.96], 'museum-stone':[slate,11.5,1.44],
 letual:[iron,11,1.91], 'pharmacy-17':[clay,10,1.58],
 imperial:[slate,13,1.86], 'mint-entrances':[sage,12.4,1.72],
 mira23:[clay,10.6,1.42], mira45:[slate,9,1.19],mira47:[clay,9,1.22],
 mira43:[iron,11,1.63]
};
export function profileRoof(T,s,axis,polygons,m){
 const d=designs[s.key];if(!d)return;
 const [color,maxDepth,rise]=d,w=axis.width,y=s.h+.095;
 const f=new Facade(T,axis,'roof1211-'+s.key,m);
 const inside=(x,z)=>inFootprint(...axis.at(x,-z),polygons,0);
 let depth=maxDepth,lo=.14,hi=w-.14;
 while(depth>5){
 let a=.14,b=w-.14;
 const safe=x=>[.19,depth*.34,depth*.67,depth].every(z=>inside(x,z));
 while(a<b&&!safe(a))a+=.18;
 while(b>a&&!safe(b))b-=.18;
 let ok=b-a>w*.74;
 for(let u=a;ok&&u<=b;u+=.34)ok=safe(u);
 if(ok){lo=a;hi=b;break}
 depth-=.5
 }
 if(depth<=5)return;
 const line=(a,b,t,c)=>f.bar(a,b,t,c,6);
 function hip(l,r){
 const v=depth/2,cut=Math.min((r-l)*.27,depth*.33),peak=y+rise;
 const A=[l,y,-.09],B=[r,y,-.09],C=[r,y,-depth],D=[l,y,-depth],
 E=[l+cut,peak,-v],F=[r-cut,peak,-v];
 const p=[A,B,F,A,F,E,B,C,F,C,D,E,C,E,F,D,A,E];
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(p.flat()),3));
 g.computeVertexNormals();f.add(g,color);
 for(const [a,b] of [[A,E],[D,E],[B,F],[C,F],[E,F],[A,B],[B,C],[C,D],[D,A]])line(a,b,.115,iron);
 for(let x=l+.58;x<r-.09;x+=.64){
 const k=Math.min(1,(x-l)/cut,(r-x)/cut);
 for(const z of [.09,depth])line([x,y+.01,-z],[x,y+rise*k+.01,-z+(z-v)*k],.031,iron)
 }
 if(r-l>9)for(let x of [l+(r-l)*.29,r-(r-l)*.29]){
 const z=-depth*.69;
 f.block(x,y,.62,rise+.23,.75,s.wall,z);
 f.block(x,peak+.19,.76,.125,.88,s.trim,z-.06);
 f.block(x,peak+.31,.8,.067,.92,iron,z-.08)}
 }
 if(s.key==='imperial'){hip(lo,w/2-5.17);hip(w/2+5.17,hi)}
 else hip(lo,hi);
 return f.finish()
}

// For late or flat-roofed blocks follow the actual outer edge, including curved returns.
export function flatRoof(T,f,s,axis,polygons){
 if(!['mira25','dom-byta','mira8','muztorg'].includes(s.key))return;
 const y=s.h+.066;
 for(const [ring] of polygons)for(let i=1;i<ring.length;i++){
 const [x,z]=ring[i-1],[u,v]=ring[i],len=Math.hypot(u-x,v-z);
 if(len<.08)continue;
 for(let [dy,h,d,c] of [[.094,.195,.18,s.trim],[.208,.058,.235,slate]]){
 f.add(new T.BoxGeometry(len+.08,h,d).rotateY(-Math.atan2(v-z,u-x)).translate((x+u)/2,y+dy,(z+v)/2),c)}
 }
 const a=new Facade(T,axis,'parapet1211-'+s.key,f.materials);
 const count=Math.max(1,Math.floor(axis.width/9));
 for(let j=0;j<count;j++){
 let x=axis.width*(j+.5)/count;
 if(![-1.28,1.28].every(k=>[4.2,6.6].every(z=>inFootprint(...axis.at(x+k,-z),polygons,0))))continue;
 a.block(x,y-.01,2.4,.28,2.22,slate,-6.55);
 a.block(x,y+.27,2.5,.087,2.3,'#939aa0',-6.59);
 for(let k of [-1,0,1])a.block(x+k*.773,y+.354,.7,.035,2.06,'#526976',-6.47);
 }
 f.root.add(a.finish())
}
