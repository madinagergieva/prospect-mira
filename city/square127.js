import {House,attach,iron as I,ivory as C,wood as B,slate as S} from './parade.js';
import {ornament,flag} from './reliefs127.js';
const cream='#f9ebce',g='#d59c48',pale='#ded0b8',red='#813e37',stone='#92877e',metal='#493f3b',roof='#50584e',ice='#89aeba',glass=new WeakMap();
function wall(T,s,edge,m,small,part=false){
 const f=new House(T,edge,s.key+(part?'-return':''),m,small,{}),b=f.b.bind(f),D=f.disc.bind(f),W=f.w,x=W/2,H=s.h,holes=[];
 if(!glass.has(m)){const a=f.materials.glass.clone();a.color.set(ice);a.emissive.set('#1a2e3b');glass.set(m,a)}
 f.materials={...f.materials,glass:glass.get(m)};
 function cyl(u,y,z,r,h,c,t=r,n=12){f.add(new T.CylinderGeometry(t,r,h,n).translate(u,y+h/2,z),c)}
 function line(y,h,c,d=.24){b(x,y,W,h,c,.21,d)}
 function win(u,y,w,h,frame=C,bars=false){
 if(small){b(u,y,w,h,frame,.222,.064);b(u,y+.098,w-.19,h-.196,ice,.287,.032,0,'glass');return}
 holes.push(f.opening(u,y,w,h,0,{sash:frame,trim:null,split:.743}));
 b(u,y-.095,w+.18,.105,pale,.178,.225);
 if(bars){for(let j=-3;j<=3;j++)b(u+j*w/8,y,.025,h,I,.229,.034);for(let t of [.163,.71])b(u,y+h*t,w,.03,I,.234,.043)}
 }
 function plaque(u,y,z,c,w=.78,h=.49){
 b(u,y-h/2,w,h,g,z,.051,.011);b(u,y-h/2+.033,w-.066,h-.066,c,z+.061,.023);
 if(!small){for(let a of [-1,1])for(let k of [-1,1])D(u+a*(w*.5-.061),y+k*(h*.5-.061),.017,.017,g,z+.09,.018);
 ornament(f,u,y+.069,z+.093,.115,'eagle')}
 }
 function door(u,y,w,h,c,z,oak=false){
 b(u,y,w,h,I,z,.122);b(u,y+.053,w-.14,h-.113,c,z+.129,.069);
 for(const side of [-1,1]){
 let a=u+side*w*.236;
 for(let i=0;i<(oak?4:2);i++){
 const hh=(h-.794)/(oak?4:2);
 b(a,y+.182+i*hh,w*.332,hh-.11,oak?'#563722':'#32282a',z+.21,.043,.017);
 if(!oak)b(a,y+.229+i*hh,w*.332-.09,hh-.211,c,z+.261,.027)}
 f.rod(u+side*.093,y+.96,u+side*.093,y+1.412,z+.312,.052,g)}
 b(u,y+h-.541,w-.273,.38,S,z+.213,.042)
 }
 function flags(){
 flag(f,x-4.1,H+.42,-.57,['#ffffff','#1250b0','#d43632']);flag(f,x+2.03,H+.42,-.57,['#ffffff','#d43632','#ffbe1b'])
 }
 function academy(){
 const stone='#beb4a5',n=part?3:23,t=W/n;
 line(0,2.13,'#685f56',.10);line(2.12,.235,pale,.408);
 if(!small)for(let j=0;j<5;j++)for(let u=0;u<W;){
 const w=Math.min(W-u,u===0&&j%2?.588:1.174);b(u+w/2,j*.412+.037,w-.024,.388,j%2?'#8a8076':'#95897c',.327,.095+.036*Math.cos(u*8));u+=w}
 for(let i=0;i<n;i++){
 let u=t*(i+.5),tower=!part&&(i>=3&&i<=5||i>=17&&i<=19);
 for(let j=0;j<4;j++)win(u,2.87+j*3.93,Math.min(t*.665,2.48),2.29,C,j===0);
 if(!tower){
 for(let a of [i,i+1])if(a===i||a===n||a===3||a===17){
 const v=Math.max(.381,Math.min(W-.381,t*a));
 b(v,2.31,.809,15.92,cream,.22,.587);b(v,2.34,1.014,.389,pale,.241,.668);
 b(v,17.549,.935,.58,pale,.225,.626);b(v,18.112,1.055,.213,cream,.218,.76)}
 b(u,19.22,.526,.445,'#544d48',.254,.075)}
 }
 line(18.31,.28,stone,.68);line(H-.174,.239,pale,.452);
 if(!part)for(let i of [4.5,18.5]){
 const u=t*i;
 for(const a of [-1,1])b(u+a*(1.5*t-.443),2.347,.889,16.164,stone,.228,.709);
 b(u,18.056,3*t,3.567,stone,-.15,1.17);b(u,21.492,3*t+.368,.268,pale,-.37,1.56);
 b(u,20.45,3*t,1.012,stone,-5.7,5.62);b(u,21.45,3*t+.21,.165,pale,-5.783,5.69);
 for(let j=0;j<4;j++)b(u,2.46+j*3.93,3*t,.262,stone,.218,.225)}
 }
 function administration(){
 line(0,.97,pale);line(17.37,.46,pale,.694);line(17.845,.219,cream,.851);
 b(x,17.99,W,H-17.99,'#d7cbbb',.217,.113);line(H-.078,.211,pale,.399);
 const t=W/19;
 for(let i=0;i<19;i++){
 let u=(i+.5)*t;
 for(let j=0;j<4;j++)if(j||Math.abs(i-9)>1)win(u,1.288+j*4.087,2.128,2.887,B,j===0);
 if(i>=3&&i<=15){b(u,18.16,1.632,1.472,B,.343,.066);b(u,18.251,1.47,1.24,ice,.41,.031,0,'glass');b(u,18.25,.064,1.24,B,.45,.028)}
 if(i>=3&&i<=16){
 b(t*i,.97,.855,16.452,'#a3988a',.221,.447);
 b(t*i,16.61,1.071,.73,cream,.265,.538);b(t*i,17.214,1.308,.178,pale,.235,.73)}
 }
 for(let a of [-1,1]){
 let u=x+a*(x-1.5*t);
 b(u,.08,t*3+.4,.851,pale,.211,2.22);
 b(u,17.63,3*t+.86,2.647,'#c7b9a4',.16,2.543);b(u,17.306,3*t+.989,.405,pale,.18,2.832);b(u,20.261,3*t+.95,.227,cream,.141,2.852);
 for(let j=0;j<4;j++){
 const v=u+(j-1.5)*(t-.369);
 cyl(v,.838,1.492,.856,16.438,'#cec0ac',.748,20);
 for(let h of [.913,1.19,16.297,17.012])cyl(v,h,1.492,.969,.228,cream,.992,18);
 cyl(v,16.483,1.492,.808,.538,pale,.971,16);b(v,17.17,2.014,.234,C,.489,2.01)}
 }
 if(!small)for(let i=.234;i<W;i+=.617)b(i,17.087,.243,.26,pale,.62,.33);
 b(x,20.428,15,.659,pale,-.93,1.338);flags();
 ornament(f,x,19.189,.468,.729,'eagle');
 for(let j=-1;j<=1;j++){
 const u=x+j*t;
 b(u,.156,3.985,4.114,'#c4bcb5',.24,.592);
 door(u,.315,2.815,3.694,'#bd7134',.848,true);
 b(u,4.23,3.957,.238,cream,.217,.866);
 b(u,4.438,2.299,.689,pale,.252,.675);
 D(u,4.694,.724,.656,cream,.887,.075);
 ornament(f,u,4.836,1.012,.439,j?'star':'tools');
 b(u,9.258,2.99,.233,cream,.19,1.184);b(u,10.278,2.921,.167,cream,1.124,.252);
 for(let k=-4;k<=4;k++){cyl(u+k*.306,9.436,1.24,.093,.911,pale,.071,8);cyl(u+k*.306,9.716,1.24,.131,.246,cream,.087,8)}
 for(let a of [-1,1])b(u+a*.93,8.871,.284,.43,pale,.21,.867);
 ornament(f,u,12.962,.481,1.319,j+1)
 }
 for(let j=-1.5;j<=1.5;j++)plaque(x+j*t,3.404,1.018,cream,.991,.698);
 f.steps(x,13.3,.32,2);
 for(let a of [-1,1]){
 for(let v of [6.8,14.2]){
 b(x+a*20,v===6.8?.08:.09,22.4,.603,'#67852e',v,.759,.093);
 for(let u of [9.18,30.77]){
 const q=x+a*u;
 cyl(q,.11,v+.34,.86,1.31,'#587a28',.741,10);
 cyl(q,1.42,v+.34,.749,1.22,'#7c9b36',.227,10);
 cyl(q,2.638,v+.34,.23,.153,'#98af48',.071,10)
 }}
 for(let u of [9.18,30.77])b(x+a*u,.068,.736,.583,'#718c38',7.46,6.83,.078)
 }
 }
 function court(){
 const n=23,t=W/n;
 line(0,1.033,stone);line(4.723,.241,pale);line(5.017,.134,C,.344);line(8.835,.239,pale,.439);line(9.095,.171,C,.529);
 for(let i=0;i<n;i++){
 let u=t*(i+.5);win(u,5.808,1.737,2.52);
 if(i===10||i===19){
 door(u,.634,2.368,3.664,I,.219);f.steps(u,3.199,.638,4);
 if(i===10){
 b(u,4.192,5.19,.224,I,.184,1.861);plaque(u+1.694,3.059,.334,'#9f742f',.807,.663);
 for(let a of [-1,1])f.bar([u+a*1.532,1.433,.346],[u+a*1.532,.95,1.189],.067,S)}
 }else win(u,1.463,1.734,2.692,C,true);
 if(i%5===0)f.drain(u-t*.46,9.192,'#787269');
 if(!small) for(let j=0;j<7;j++)for(let a of [-1,1])b(u+a*1.677,1.356+j*.456,.856,.028,'#dfcdb9',.22,.024)
 }
 f.balcony(W-t/2,5.452,2.94,pale);
 const A=Math.atan2(2.78,3.535),h=Math.hypot(2.78,3.535);
 function tilt(u,v,w,l,d,c,k=.0,back=false){
 const a=back?-A:A;
 f.add(new T.BoxGeometry(w,l,d).rotateX(-a).translate(u,H+v*Math.cos(a)+k*Math.sin(a), (back?-16.18:.348)-v*Math.sin(a)+k*Math.cos(a)),c)}
 for(let rear of [false,true]){
 tilt(x,h/2,W+.183,h,.154,roof,0,rear);
 for(let i=0;i<Math.floor(W);i++)tilt(i+.25,h/2,.055,h,.057,'#7f7964',.092,rear);
 for(let i=0;i<12;i++){
 let u=(i+.5)*W/12;
 tilt(u,2.12,1.92,2.397,.182,'#383932',.151,rear);
 tilt(u,2.12,1.678,2.127,.084,ice,.285,rear)}
 }
 b(x,H+3.46,W,.181,roof,-13.477,11.132);
 const gable=new T.Shape();gable.moveTo(-.343,0);gable.lineTo(2.432,3.538);gable.lineTo(13.404,3.538);gable.lineTo(16.171,0);gable.closePath();
 for(let u of [.012,W-.153])f.add(new T.ExtrudeGeometry(gable,{depth:.14,bevelEnabled:false}).rotateY(Math.PI/2).translate(u,H,0),roof)
 }
 function east(){
 const t=W/23;
 line(0,.662,'#3f383a');line(4.242,.266,C);line(19.012,.507,pale,.639);line(19.582,.128,C,.731);line(H-.118,.192,C,.36);
 for(let i=0;i<23;i++){
 let u=t*(i+.5);
 for(let j=0;j<5;j++){
 if(j<2&&Math.abs(i-11)<2)continue;
 win(u,1.12+j*3.832,1.904,2.459,C,!j);
 }
 b(t*i+.119,4.509,.732,14.611,cream,.221,.319);
 if(i>=5&&i<=17&&Math.abs(i-11)>1){
 for(let a of [-1,1])b(u+1.39*a,.118,.757,4.353,red,.218,.221);
 b(u,3.616,t,.854,red,.218,.219);b(u,.685,t,.395,red,.218,.219)}
 }
 b(x,20.428,15,.659,pale,-.93,1.338);flags();
 b(x,0,3*t,8.569,red,.175,1.066);
 b(x,8.48,3*t+.359,.237,I,.187,1.273);
 for(let j=-1;j<=1;j++){
 let u=x+t*j;
 b(u,4.708,2.306,2.902,I,1.22,.187);
 b(u,4.819,1.862,2.531,ice,1.412,.096,0,'glass');b(u,4.83,.078,2.49,C,1.51,.062);b(u,6.661,1.861,.072,C,1.51,.063);
 door(u,.289,2.58,3.201,'#4e3435',1.251);
 }
 b(x,3.763,t*3+.765,.702,'#29272b',1.116,2.784);
 for(let a of [-1,1]){
 b(x+5.109*a,.12,.527,3.709,red,2.98,.593);plaque(x+t*.5*a,2.071,1.332,'#8e1c2a',.817,.614)}
 f.steps(x,11.27,.297,2);
 ornament(f,x,7.954,1.562,.595,'eagle');
 // Small cast figure above the entry
 const c='#805435',coat='#624231';
 b(x,4.46,1.713,.173,I,2.446,1.289);b(x,4.607,1.355,.335,red,2.572,.961);
 for(let a of [-1,1]){
 f.bar([x+a*.164,4.899,3],[x+a*.153,5.916,3.008],.186,c);
 f.bar([x+a*.271,6.264,3],[x+a*.437,5.834,3.12],.154,c);
 f.bar([x+a*.437,5.834,3.12],[x+a*.422,5.975+a*.238,3.373],.13,c);
 cyl(x+a*.427,5.89+a*.238,3.381,.092,.146,c)}
 cyl(x,5.354,3,.422,.585,coat,.243);cyl(x,5.893,3,.249,.519,c,.358);
 cyl(x,6.402,3,.124,.171,c);cyl(x,6.522,3,.163,.311,c,.19);
 cyl(x,6.771,3,.211,.14,coat,.139);
 cyl(x,5.848,3,.271,.075,coat);cyl(x,6.343,3,.204,.085,coat,.169);
 for(let a of [-1,1]){
 b(x+a*.167,4.935,.175,.1,coat,2.89,.336);
 f.bar([x+a*.247,6.322,3.193],[x+a*.05,6.06,3.317],.049,coat);
 for(let i=0;i<5;i++)f.bar([x+a*(.086+i*.034),6.12,3.309-i*.015],[x+a*(.086+i*.034),6.244,3.309-i*.015],.022,'#bf8952');
 D(x+a*.064,6.679,.024,.014,coat,3.172,.019)}
 cyl(x,6.595,3.179,.036,.091,c,.009);cyl(x,6.759,3,.224,.036,coat);
 f.rod(x,5.47,x,6.387,3.365,.037,g)
 }
 if(s.key==='mvd-academy')academy();else if(s.key==='justice')court();else if(s.key==='government')administration();else east();
 f.panel(0,W,0,H,s.wall,holes);
 return f
}
export function create(T,s,item,m,small=false){
 const f=wall(T,s,item.edge,m,small);
 if(s.key==='mvd-academy')for(let e of item.sides)attach(f,wall(T,s,e,m,small,true));
 const group=f.finish();
 group.traverse(o=>{if(o.name.endsWith('-sign'))o.castShadow=o.receiveShadow=false});
 return group
}
