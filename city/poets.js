import {seq,post,mark,stripe,glass,terra,ink,stone,rail} from './literary-common.js';
const blue='#244f79',night='#143251',rim='#325f86',gold='#eeb457',wood='#573935',metal='#30282a';
export function terrace(f){
 const w=f.w,x=w-1.621,lo=[];
 glass(f,lo,x,.68,1.54,3.407,wood,true,0,0,0);
 f.b(x,.794,1.308,3.181,wood,.064,.037);
 for(const u of [3.571,6.422])glass(f,lo,u,3.265,1.543,.603,ink,false,0,0,3);
 f.wall(-.022,w+.029,.01,5.495,terra,lo);
 f.drain(.169,11.06,'#473c3b');
 f.base(.01,w,.328,stone);
 const l=1.234,end=w-.113;
 stripe(f,l,end,4.542,.811,metal,1.395,.177);
 stripe(f,l-.06,end+.05,5.314,.141,ink,1.484,.167);
 stripe(f,l-.023,end+.023,4.441,.127,rail,1.434,.16);
 mark(f,8,2.218,4.972,1.228,1.59,'#ffc450');
 mark(f,7,5.867,4.95,4.416,1.592,'#ffc04a',.568);
 mark(f,11,.798,4.112,1.343,.662,ink);
 const barEnd=8.103;
 f.b((barEnd+l)/2,.046,barEnd-l,.466,stone,.207,1.567);
 f.b((barEnd+l)/2,.476,barEnd-l+.096,.132,'#dac7af',.192,1.652);
 for(let i=0;i<3;i++){
  const u=l+.403+i*3;
  f.b(u,.593,.414,1.379,metal,1.181,.419);
  f.b(u,1.91,.512,.125,ink,1.122,.527);
  post(f,u,2.008,2.474,1.355,.068,rail);
  if(i<2)f.ironwork(u+1.5,.639,2.647,rail,1.394,1.151)
 }
 for(let i=0;i<4;i++)f.b(x,.034+.162*i,2.114-.063*i,.169,'#ddc1a8',.134,1.177-.223*i);
 f.add(new f.T.BoxGeometry(2.136,.122,.957).rotateX(.134).translate(x,4.138,.65),wood);
 for(const d of [-1,1])f.bar([x+d*.874,3.467,.23],[x+d*.874,4.058,1.023],.067,metal);
 const r=w*.478;
 f.profile([[w/2-r,11.183],[w/2+r,11.183],[w/2,12.982]],-.25,.519,'#813640');
 for(let i=-43;i<=43;i++)f.b(w/2+i*r/44,11.225,.035,1.707*(1-Math.abs(i)/44),'#9d434b',.255,.067);
 f.stroke([[.076,11.252],[w/2,13.037],[w-.076,11.252]],.312,.122,'#6f242e');
 for(const d of [-1,1])f.add(new f.T.BoxGeometry(r*1.102,.089,22.932).rotateZ(-d*.334).translate(w/2+d*r*.5,12.096,-11.228),'#733138')
}
function cafeWindow(f,holes,x){
 const w=1.424;
 glass(f,holes,x,3.116,w,2.802,gold,false,.191,0,1);
 f.b(x,5.109,w,.056,gold,.113,.063);
 for(const d of [-1,1])f.rod(x,5.115,x+d*.398,5.76,.188,.048,gold);
 f.b(x,2.985,w+.234,.117,night,.219,.291);
 f.arch(x,5.987,1.905,.203,.096,gold,.239,.138);
 for(const d of [-1,1]){
  f.b(x+d*1.005,5.545,.108,.464,gold,.238,.145);
  f.b(x+d*1.094,5.506,.287,.079,gold,.236,.163);
  f.b(x+d*1.12,5.016,.083,.281,gold,.222,.145)
 }
}
function bush(f,x,y,z,r,h,c,count){
 for(let i=0;i<count;i++){
  const a=i*2.3999,t=(i+.5)/count,k=r*Math.sqrt(1-t),u=x+Math.sin(a)*k,b=z+Math.cos(a)*k;
  f.add(new f.T.CylinderGeometry(.026,r*.393,h*.217,5).rotateX(.22*Math.sin(a)).rotateZ(.217*Math.cos(a)).translate(u,y+t*h,b),c[i%c.length])
 }
}
export function poets(f){
 const w=f.w,holes=[],blueEnd=14.136;
 for(const x of [4.842,7.239,9.636])cafeWindow(f,holes,x);
 glass(f,holes,2.02,1.703,1.573,3.573,'#c7a770',true,0,0,0);
 glass(f,holes,4.662,.327,1.388,1.331,ink,false,.178,.59,3);
 for(let i=0;i<5;i++){
  const x=blueEnd+1.571+i*2.742;
  cafeWindow(f,holes,x);
  f.b(x,1.057,1.739,1.31,night,.226,.139);f.b(x,1.182,1.493,1.041,blue,.36,.069)
 }
 f.panel(-.026,w+.01,.011,7.983,blue,holes);
 for(const [y,h,c,d] of [[.084,.241,stone,.173],[6.508,.168,night,.226],[6.678,.073,rim,.273],[7.356,.167,night,.341],[7.514,.143,rim,.29],[7.87,.157,night,.403]])stripe(f,0,w,y,h,c,d);
 for(const x of [.194,blueEnd,w-.242]){
  f.b(x,.276,.373,7.648,rim,.22,.134);
  f.b(x,6.463,.575,.818,blue,.268,.206)
 }
 mark(f,9,7.014,6.99,6.234,.383,'#fff2dc',.568);
 f.disc(12.386,5.443,.699,.701,night,.286,.147);
 mark(f,10,12.386,5.563,1.262,.447,night);
 for(let i=-2;i<=2;i++)f.add(new f.T.BoxGeometry(.291,.47,.183).rotateZ(-i*.121).translate(12.386+i*.457,6.224-Math.abs(i)*.089,.318),rim);
 f.add(new f.T.BoxGeometry(w+.098,.111,2.034).rotateX(.33).translate(w/2,8.314,-.39),'#666573');
 for(let x=.112;x<w;x+=.247)f.bar([x,8.011,.591],[x,8.702,-1.366],.056,'#8e8990',6);
 f.b(w/2,8.236,w,.799,night,-1.437,.121);
 for(let i=0;i<5;i++)f.b(2,.051+i*.326,3.027-i*.086,.333,'#c97961',.212,1.759-i*.268);
 for(let i=0;i<5;i++)f.b(2,.33+i*.326,3.074-i*.086,.052,'#efae8b',1.927-i*.268,.097);
 f.b(2,5.429,3.16,.172,ink,.193,1.212);
 for(const d of [-1,1]){
  const u=2+d*1.243;
  f.bar([u,1.124,1.855],[u,2.767,.644],.061,gold);
  f.bar([u,.381,1.855],[u,1.124,1.855],.05,rail);
  f.bar([u,1.59,.644],[u,2.767,.644],.05,rail)
 }
 const reds=['#9d1029','#de2846','#a70730','#d31937','#70112f','#ed3151'];
 for(let i=0;i<284;i++){
  const x=i<134?.515+3.028*i/134:(i%2?.661:3.372)+.137*Math.cos(4.14*i),y=i<134?5.362:5.41-(i-134)*.0131*(i%2?1:.52);
  f.add(new f.T.CylinderGeometry(.026,.12,.199,5).rotateX(i*1.619).rotateZ(i*.687).translate(x+.086*Math.sin(i),y+.096*Math.cos(i*.418),1.389+.124*Math.sin(i*2.18)),reds[i%reds.length])
 }
 for(const [x,y,z] of [[2.892,1.67,.811],[3.151,.675,1.533]]){
  f.add(new f.T.CylinderGeometry(.197,.131,.349,12).translate(x,y+.168,z),'#bf5e2e');
  bush(f,x,y+.398,z,.154,.318,['#f6b72d','#949515','#808025'],26)
 }
 const l=5.923,r=13.367;
 f.profile([[l,.125],[r,.125],[r,3.826],[l,1.94]],.211,1.087,'#327773');
 f.b((l+r)/2,.143,r-l,.244,stone,.224,1.199);
 const y=x=>1.985+(x-l)*.25;
 for(let i=0;i<22;i++){
  const u=l+i*(r-l)/21;
  for(let j=0;j<3;j++)f.add(new f.T.BoxGeometry(.403,.081,.529).rotateX(.201).rotateZ(.246).translate(u,y(u)+.277-j*.102,.358+j*.465),['#235278','#35749e','#295f84'][(i+j)%3])
 }
 for(let i=0;i<8;i++){
  const u=l+.133+i*.991;
  f.stroke(seq(8,j=>[u+j*.137,y(u+j*.137)-.117-.103*Math.sin(j*Math.PI/7)]),1.398,.019,rail);
  f.disc(u+.469,y(u+.469)-.262,.077,.081,'#ffcb71',1.413,.066,'lit')
 }
 bush(f,13.432,.328,1.457,.473,4.139,['#657b16','#506a1a','#718823','#385419'],128);
 f.b(13.432,.043,1.128,.391,stone,.971,1.027)
}
