import {House,attach,iron} from './parade.js';
import {band,pane,limestone as cornice,white,pale,stone,modillion,fence,stairs} from './berry-common.js';
const pink='#f1b8a1',clay='#d39176',edge='#ffcdb3',copper='#ac7564',roof='#514948';
function gable(f,x,y,w,door){
 const k=door?'#ffe5ab':white,t=door?.77:.563;
 f.profile([[x-w/2,y],[x+w/2,y],[x,y+t]],.213,door?.739:.25,door?'#b88151':pale);
 f.b(x,y-.05,w,.098,k,.24,door?.758:.271);
 for(const d of [-1,1]){
  for(const [dy,c,size] of [[0,k,.11],[.107,door?'#a16a45':cornice,.057]]){
   f.add(new f.T.BoxGeometry(Math.hypot(w*.5,t)+.089,size,door?.879:.398).rotateZ(-d*Math.atan2(t,w/2)).translate(x+d*w*.25,y+dy+t/2,door?.631:.389),c)
  }
  if(door){
   const u=x+d*.967;
   f.b(u,y-1.11,.092,1.119,k,.248,.111);
   f.bar([u,y-1.14,.286],[u,y-.05,.956],.083,k);
   f.b(u,y-1.183,.173,.086,k,.21,.217)
  }else{
   f.b(x+d*.833,y-.714,.259,.712,white,.218,.193);
   f.b(x+d*.833,y-.536,.319,.121,cornice,.225,.264);
   f.rod(x+d*.752,y+.053,x,y+t-.155,.473,.073,white)
  }
 }
 if(door)f.loop(x,y+.306,.138,.237,.046,k,.958,.052);
 else{
  f.b(x,y-.577,1.76,.144,white,.216,.204);
  f.b(x,y-.186,1.776,.161,cornice,.237,.203)
 }
}
function attic(f,u,w,h,light=true){
 f.b(u,11.27,w,h,cornice,-1.621,1.792);
 f.b(u,11.27+h-.251,w+.101,.127,white,-1.68,1.947);
 f.b(u,11.27+h-.055,w+.168,.084,roof,-1.729,2.053);
 if(!light)return;
 f.b(u,11.503,w-.592,.784,'#9b816c',.161,.057);
 f.b(u,11.531,w-.697,.687,white,.213,.053);
 f.b(u,11.597,w-.826,.546,roof,.259,.026,0,'glass');
 for(const d of [-1,1])f.b(u+d*(w-.796)/6,11.589,.051,.568,white,.279,.055)
}
function face(f,type){
 const w=f.w,side=type===1,corner=type===2;
 if(f.small){f.distant(0,w,11.35,pink,[6,4,1][type]);return}
 const spaces=corner?[w/2]:side?[.154,.39,.61,.834].map(t=>w*t):[.101,.269,.436,.599,.762,.901].map(t=>t*w);
 const holes=[],W=corner?1.69:side?1.16:1.425;
 for(const [i,x] of spaces.entries()){
  if(i===4){
   holes.push(f.opening(x,.483,1.511,3.664,0,{door:false,sill:false,trim:false,sash:'#ffdf9f',split:.854}));
   for(const d of [-1,1]){
    let u=x+d*.356;
    f.b(u,.523,.648,1.08,'#f2c586',.095,.056);
    f.b(u,.665,.453,.828,'#ffdea4',.145,.052);
    f.b(u,1.596,.689,.107,'#ffe1a3',.119,.053);
    f.rod(x+d*.104,1.735,x+d*.104,2.06,.212,.033,'#835431')
   }
   stairs(f,x,2.025);gable(f,x,4.173,2.246,true);
  }else pane(f,holes,x,1.681,W,2.719,0,.739);
  pane(f,holes,x,6.763,W,2.387,0,.666);
  if(!side&&!corner&&(i===1||i===3))gable(f,x,9.852,2.082,false);
  else if(!side){
   f.profile([[x-.069,9.159],[x+.069,9.159],[x+.122,9.72],[x-.122,9.72]],.219,.034,edge)
  }
  if(i!==4){
   for(let j=-2;j<=2;j++){
    const u=x+j*W*.263;
    f.profile([[u-W*.128,4.408],[u+W*.128,4.408],[u+W*(j*.041+.144),4.979],[u+W*(j*.041-.144),4.979]],.215,.065,j===0?edge:'#e9a58e')
   }
  }
 }
 f.panel(-.071,w+.071,.012,11.35,pink,holes);
 if(side)for(const u of [.612,3.01,w-.49])f.drain(u,11.338,'#b3a5a1');
 if(!side&&!corner){
   for(let i=0;i<3;i++)f.b(.99+i*4.881,9.929,.175,.267,iron,.221,.143);
   attic(f,w/2,w-.038,.694,false)
 }
 if(side){
  for(const t of [.189,.588])attic(f,t*w,2.143,1.292);
  f.b(.596,11.32,.566,1.569,'#988776',-1.205,.616);
  for(let j=0;j<3;j++)f.b(.596,12.71+j*.126,.734,.068,roof,-1.289,.794)
 }
 if(corner)attic(f,w*.5,3.138,1.78);
 for(const [l,r] of side||corner?[[-.045,w+.045]]:[[-.046,spaces[4]-.77],[spaces[4]+.77,w+.04]]){
  const n=Math.ceil((r-l)/1.13);
  for(let i=0;i<n;i++)f.b(l+(i+.5)*(r-l)/n,.027,(r-l)/n-.012,.567,stone,.201,.102);
  f.b((l+r)/2,.594,r-l,.068,pale,.201,.13)
 }
 for(const [y,h,c,d] of [[5.083,.116,pale,.14],[5.192,.134,cornice,.204],[5.941,.11,cornice,.187],[6.049,.132,white,.259],[10.78,.086,copper,.147],[10.869,.094,edge,.205],[10.954,.119,clay,.272],[11.075,.131,copper,.361],[11.211,.126,edge,.426],[11.338,.065,roof,.459]])band(f,y,h,c,d,.201,corner?.206:.104);
 const a=[-.061,...spaces,w+.061];
 for(let i=1;i<a.length;i++){
  const l=i===1?a[0]:a[i-1]+(i===5?.79:W/2),r=i===a.length-1?w+.061:a[i]-(i===4?.79:W/2);
  for(let j=0;j<6;j++){
   f.b((l+r)*.5,1.643+j*.466,r-l,.433,pink,.217,.074);
   f.b((l+r)*.5,1.613+j*.466,r-l,.031,'#b57561',.222,.012)
  }
  if(!corner)modillion(f,(l+r)*.5,4.953,.389)
 }
 const n=Math.max(2,Math.round(w/2.053));
 for(let j=0;j<n;j++){
  const u=(j+.5)*w/n,t=w/n;
  f.b(u,5.322,t-.045,.614,cornice,.218,.047);
  for(let d of [-1,1])f.b(u+t*d*.211,5.412,t*.359,.424,'#f5decb',.26,.051);
  f.b(u,5.303,.094,.657,white,.261,.137);
  f.b(u-t*.5+.123,5.223,.281,.865,cornice,.227,.211);
  f.b(u-t*.5+.123,5.492,.106,.304,pale,.433,.026)
 }
 if(corner){
  const x=w*.5;
  f.b(x,5.409,3.852,.269,cornice,.131,1.298);
  f.b(x,5.671,3.983,.13,white,.102,1.399);
  for(const d of [-1,1]){
   const u=x+d*1.41;
   f.b(u,5.031,.259,.417,pale,.251,.511);
   f.bar([u,4.964,.387],[u,5.413,1.15],.179,cornice);
  }
  fence(f,x,5.795,3.746,iron,1.393,1.09)
 }
}
export function create(T,s,L,m,small){
 const f=new House(T,s.edge,s.key,m,small);face(f,0);
 L.sides.forEach((edge,i)=>{const a=new House(T,edge,'nikitina-'+i,m,small);face(a,i+1);attach(f,a)});
 return f.finish()
}
