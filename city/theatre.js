import {House,cream,ivory,iron,seq} from './parade.js';
import art from './theatre-art.js';
const coral='#ef8064',brick='#c3594c',orchid='#c1a5a6',tusk='#ffe5c0',buff='#d9ac8d',pine='#354637',edge='#23372e',wine='#792234',gilt='#efb966',ebony='#34242a';
function lyre(f,u,y){
 const c='#d99846';
 f.b(u,y,1.02,.14,edge,.15,.42);f.b(u,y+.14,.589,.112,gilt,.26,.17);
 for(const s of [-1,1]){
  f.stroke([[0,.22],[.219,.26],[.352,.36],[.388,.482],[.302,.66],[.266,.786],[.322,.896],[.4,.887]].map(([x,h])=>[u+s*x,y+h]),.391,.079,gilt);
  f.disc(u+.399*s,y+.875,.066,.067,c,.32,.123)
 }
 f.rod(u-.317,y+.739,u+.317,y+.739,.39,.046,edge);
 for(let j=-2;j<=2;j++)f.rod(u+j*.074,y+.26,u+j*.074,y+.851-.04*Math.abs(j),.38,.022,c)
}
function poster(f,x,masks){
 const c=masks?'#193149':'#681e33',z=.497;
 f.b(x,.68,1.588,2.253,ebony,.215,.121,.013);
 f.b(x,.74,1.492,2.146,gilt,.331,.044);
 f.b(x,.763,1.438,2.092,c,.376,.044);
 const line=(points,d=.022,col=gilt)=>f.stroke(points.map(([u,v])=>[x+u,v]),z,d,col);
 if(masks){
  for(const s of [-1,1]){
   const turn=-s*.23;
   const pt=(a,b)=>[x+s*.25+a*Math.cos(turn)-b*Math.sin(turn),1.983-s*.066+a*Math.sin(turn)+b*Math.cos(turn)];
   const path=[[-.214,.243],[0,.189],[.214,.243],[.199,-.044],[.148,-.24],[0,-.337],[-.148,-.24],[-.199,-.044]];
   f.profile(path.map(p=>pt(...p)),.422,.036,gilt);
   for(const dx of [-.091,.091])f.stroke([pt(dx-.047,.013),pt(dx,.052),pt(dx+.047,.009)],.473,.031,ebony);
   f.stroke([pt(-.089,-.144),pt(0,-.14+.059*s),pt(.089,-.144)],.478,.037,ebony)
  }
  for(let i=0;i<2;i++){
   line([[-.534,1.007+i*.254],[-.298,1.217+i*.156],[.084,1.36+i*.05],[.489,1.477]],.027);
   line([[-.488,2.381],[.045,2.486+i*.064],[.49,2.713+i*.06]],.024)
  }
 }else{
  for(const s of [-1,1])for(let j=0;j<3;j++)line([[s*(.272-j*.192),2.84],[s*(.383-j*.132),2.61],[s*.675,2.482-j*.14]]);
  line([[-.51,1.782],[0,2.024],[.51,1.782],[-.51,1.782]],.037);
  for(let i=-2;i<=2;i++)line([[i*.181,1.279],[i*.181,1.714]],.044);
  for(let h of [1.215,1.274,1.714])line([[-.49,h],[.49,h]],.031);
  line([[-.54,.972],[.02,1.125],[.566,1.164]],.055);
  f.disc(x,1.87,.036,.036,gilt,.452,.031)
 }
}
export function create(T,s,L,m,small){
 const f=new House(T,L.edge,s.key,m,small,art),w=f.w,c=w/2;

 const gable=(x,a,y,peak,tint)=>{
  f.profile([[x-a,y],[x+a,y],[x,peak]],-.141,.359,tint);
  for(const d of [-1,1])for(const [offset,k,col] of [[-.183,.101,buff],[-.097,.097,ivory],[0,.132,pine]]){
   const u=x+a*d;
   f.profile([[u,y+offset],[x,peak+offset],[x,peak+offset+k],[u,y+offset+k]],-.15,.711,col)
  }
 };
 const mid=4.56;
 for(const d of [-1,1]){
  const u=c+d*6.658;
  gable(u,2.057,9.344,10.37,orchid);
  f.b(u,9.951,1.012,.564,cream,.068,.377);
  lyre(f,u,10.496);
  const v=c+d*14.346;
  f.profile([[v-.39,8],[v+.39,8],...seq(17,j=>[v+.39*Math.cos(Math.PI*j/16),8.96+.666*Math.sin(Math.PI*j/16)])],-.72,1.03,coral);
  f.arch(v,8.96,.71,.659,.097,pine,.28,.123);
  f.b(v,7.944,.205,1.105,tusk,.231,.119);
  const u2=c+d*3.655;
  f.add(new T.CylinderGeometry(.253,.267,1.11,14).translate(u2,9.896,-.045),coral);
  for(const y of [10.31,10.474])f.add(new T.CylinderGeometry(.299,.3,.079,14).translate(u2,y,-.045),pine)
 }
 gable(c,4.563,9.413,10.717,coral);
 if(small){
  f.distant(0,w,8.27,coral,7);
  for(const d of [-1,1])f.b(c+d*6.63,8.11,4.369,1.32,orchid,-.011,.231);
  f.b(c,8.127,9.021,1.303,coral,-.015,.236);
  f.b(c,7.643,9.02,.577,edge,.249,.284);
  f.b(c,3.726,9.02,.192,tusk,.2,.924);
  return f.finish()
 }
 const upper=[],lower=[],towers=[[],[]];
 const cut=(u,y,width,h,k)=>[[u-width/2,y],[u+width/2,y],[u+width/2,y+h-k],[u+width/2-k,y+h],[u-width/2+k,y+h],[u-width/2,y+h-k]];
 function entry(u,door){
  const a=door?1.691:.971,h=door?2.85:1.801,y=door?.213:1.076,k=door?.321:.201;
  const hole=cut(u,y,a,h,k);
  f.profile(cut(u,y-.063,a+(door?.342:.163),h+(door?.266:.153),k+.093),.214,.157,cream,[hole]);
  f.profile(hole,.107,.075,ebony);
  f.profile(cut(u,y+.055,a-.115,h-.113,k-.017),.186,.02,'#403733',[],0,door?'stone':'glass');
  if(door){
   lower.push(hole);
   for(const t of [-1,1]){
    f.b(u+t*.401,.269,.732,2.224,'#2b2425',.206,.042);
    f.b(u+t*.401,.316,.628,2.118,'#453938',.244,.021);
    f.b(u+t*.086,1.136,.024,.271,'#92714a',.264,.043,0,'metal')
   }
   f.b(u,2.504,a-.086,.045,iron,.203,.06)
  }else f.b(u,y-.085,a+.164,.074,cream,.184,.242);
  return hole
 }
 function stones(x,y,w){
  for(let j=-2;j<=2;j++){
   const h=j?.386:.529,p=x+j*w*.189;
   f.profile([[p-w*.087,y],[p+w*.087,y],[p+w*.112+j*.033,y+h],[p-w*.103+j*.033,y+h]],.235,j?.181:.243,j?tusk:ivory)
  }
 }
 for(const j of [-1,0,1]){
  const u=c+j*2.99;
  entry(u,true);
  upper.push(f.opening(u,4.077,1.478,2.86,0,{trim:ivory,sash:cream,rim:.095,split:.768}));
  stones(u,7.043,1.66);
 }
 f.panel(c-mid,c+mid,.009,9.433,coral,[...lower,...upper]);
 for(const d of [-1,1]){
  const u=c+d*6.673,v=c+d*11.384;
  const holes=towers[(d+1)/2];
  holes.push(entry(u,false),f.opening(u,4.733,1.335,2.214,0,{sash:tusk,trim:tusk,split:.723}),
   f.opening(u,8.061,.893,1.054,0,{sash:tusk,trim:cream,bars:0,split:.679,rim:.076}));
  f.panel(Math.min(c+d*mid,c+d*8.89),Math.max(c+d*mid,c+d*8.89),.009,9.361,orchid,holes);
  const wid=f.opening(v,4.73,1.237,2.207,0,{trim:cream,sash:tusk,rim:.091,split:.719});
  const l=d<0?0:c+8.89,r=d<0?c-8.89:w;
  f.panel(l,r,.009,8.206,coral,[wid]);
  f.base(l,r,.503,'#ccab91');
  f.base(Math.min(c+d*mid,c+d*8.89),Math.max(c+d*mid,c+d*8.89),.494,'#c6a489');
  for(const [a,b] of [[l,v-.792],[v+.792,r]]) f.band(a,b,1.833,[[.067,.192,buff],[.108,.257,tusk],[.058,.298,pine]]);
  f.band(l,r,7.598,[[.122,.24,tusk],[.21,.317,buff],[.092,.405,edge],[.161,.461,pine]]);
  for(const x of [u,v])stones(x,7.018,1.458);
  stones(v,2.917,1.515);poster(f,v,d===-1);
  for(const q of [-1,1]){
   for(let i=0;i<9;i++)f.b(u+q*1.482,.506+i*.334,.716,.294,coral,.216,.116);
   const x=u+q*1.984;
   f.b(x,.511,.478,8.853,tusk,.213,.189);
   for(const [a,b] of [[.64,2.762],[4.189,4.567]])f.b(x,a,.194,b,orchid,.394,.024);
   f.b(x,9.056,.607,.18,cream,.214,.267);
   f.b(x,9.236,.701,.108,pine,.22,.292);
   f.b(x,9.341,.47,.29,pine,.075,.32);
   f.b(u+q*.88,4.121,.278,3.629,tusk,.21,.193);
   f.b(u+q*.88,7.515,.417,.213,ivory,.231,.214);
   for(let k=0;k<3;k++)f.b(v+q*(2.569-k%2*.179),.939+k*.312,k%2?1.056:.729,.269,cream,.211,.12)
  }
  f.b(u,7.776,2.48,.163,tusk,.231,.281);f.b(u,7.941,2.528,.081,pine,.246,.324);
  f.b(u,9.149,1.119,.165,tusk,.209,.165);
  f.b(c+d*14.411,.006,.49,7.921,coral,.209,.147);
  f.drain(c+d*9.104,8.106,pine);
  f.drain(c+d*4.631,8.162,pine);
  const j=c+d*1.494;
  f.b(j,.226,.561,3.497,cream,.218,.131);
  f.b(j,.329,.215,3.257,orchid,.349,.026);
  f.b(j,1.301,.841,1.35,ebony,.354,.14,.011);
  f.b(j,1.369,.748,1.231,wine,.496,.024);
  f.b(c+d*4.104,.191,.231,3.522,cream,.215,.179)
 }
 for(const [a,b] of [[0,c-mid],[c+mid,w]])f.band(a,b,3.634,[[.084,.173,buff],[.133,.262,tusk],[.053,.303,pine],[.081,.313,ivory]]);
 for(let i=0;i<2;i++)f.b(c,.021+i*.096,9.096-i*.157,.099,'#b19378',.107,.96-i*.39);
 f.b(c,3.708,9.11,.214,cream,.132,1.123);f.b(c,3.911,9.13,.081,tusk,.131,1.167);
 f.ironwork(c,4.003,8.942,edge,1.241,.93);
 // The clock sits on its own central pier in front of the lunettes.
 f.profile([[c-3.15,8.15],[c+3.15,8.15],...seq(35,j=>[c+3.15*Math.cos(j*Math.PI/34),8.302+1.921*Math.sin(j*Math.PI/34)])],.194,.098,tusk);
 f.arch(c,8.307,6.267,1.913,.123,cream,.27,.175);
 for(const d of [-1,1]){
  const path=seq(19,i=>{const a=(i/18)*Math.acos(.292);return [c+d*2.835*Math.cos(a),8.31+1.467*Math.sin(a)]});
  f.profile([...path,[c+d*.829,8.31]],.292,.054,iron,[],0,'glass');
  f.b(c+d*1.984,8.299,.073,1.073,tusk,.339,.073)
 }
 f.b(c,8.247,1.591,1.568,ivory,.29,.103);
 f.disc(c,9.012,.721,.721,ebony,.379,.077);
 f.loop(c,9.012,.713,.713,.032,gilt,.452,.021);
 f.disc(c,9.012,.679,.679,'#ffead0',.455,.029);
 f.text('dial',c,9.012,1.397,1.397,'#231f22',.487,.009);
 f.b(c,7.708,9.064,.549,edge,.22,.313);
 f.b(c,8.224,9.183,.093,pine,.211,.421);
 f.text('border',c,7.981,5.799,.466,ebony,.541,.054);
 f.text('title',c,7.981,5.799,.466,ivory,.599,.024,0,0,'lit');
 return f.finish()
}
