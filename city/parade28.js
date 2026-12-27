import {House,cream,iron,seq,attach} from './parade.js';
import {shopFront,sideStreet} from './parade26.js';
import {cornerBay} from './corner26.js';
import art from './outlines-26.js';

const buff='#e7c68f', sun='#f7dca5', sandstone='#cfac7c',chalk='#fff0cc', sash='#642f23',base='#a58c77';
class AvenueHouse extends House{
 steps(x,w,h,n){
  if(w<2.8)return super.steps(x,w,h,n);
 this.b(x,.039,5.36,.137,cream,.133,1.204);
 this.b(x,.177,4.932,.123,sandstone,.133,.963);
 this.b(x,.301,4.648,.144,cream,.133,.712);
 this.b(x,.447,4.302,.136,sun,.133,.486);
 }
}
function disk(f,x){
 const y=9.95;
 f.profile([[x-2.03,9.12],[x+2.03,9.12],...seq(33,i=>[x+2.03*Math.cos(i*Math.PI/32),y+1.79*Math.sin(i*Math.PI/32)])],-.415,.776,buff);
 for(const [w,r,t,c,z] of [[4.01,1.76,.097,iron,.37],[3.72,1.615,.152,chalk,.38],[3.44,1.47,.091,sandstone,.399],[3.15,1.307,.136,sun,.385]])
  f.arch(x,y,w,r,t,c,z,.152);
 const cy=9.892;
 f.disc(x,cy,1.095,1.037,sandstone,.373,.069);
 f.loop(x,cy,1.126,1.071,.074,chalk,.441,.093);
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,dx=Math.sin(a),dy=Math.cos(a);
  f.rod(x+dx*.487,cy+dy*.463,x+dx*1.061,cy+dy*1.015,.501,.103,sun)
 }
 f.disc(x,cy,.531,.512,sun,.447,.148);f.loop(x,cy,.526,.511,.083,chalk,.596,.062);
 f.disc(x,cy,.407,.392,buff,.597,.034);
 for(let i=0;i<13;i++){
  const a=i*Math.PI/12;f.b(x+Math.cos(a)*1.198,cy+Math.sin(a)*1.144-.049,.108,.122,chalk,.379,.135)
 }
}
function historic(f,w,small){
 const X=p=>w*p/836,x=X(439);
 if(small){
  f.distant(0,w,10.05,buff,13,sun,sash);disk(f,x);
  for(const p of [229,687])f.balcony(X(p),4.97,4.52,base);
  return
 }
 const holes=[];
 const windows=[72,138,202,265,331,540,595,655,717,782];
 for(const p of windows){
  const u=X(p),bal=[202,265,655,717].includes(p),y=bal?4.98:5.86;
  const b=p===540||p===655||p===717?1.103:1.276;
  holes.push(f.opening(u,1.399,b,2.526,0,{sash,trim:sun,split:.714,bars:1,rim:.077}));
  holes.push(f.opening(u,y,b,8.29-y,0,{sash,trim:sun,split:(7.482-y)/(8.29-y),rim:.087}));
  for(const low of (bal?[1.02]:[1.02,5.376])){
   f.b(u,low,b,.293,sandstone,.223,.084);
   for(let j=0;j<7;j++)f.b(u+(j-3)*b/7,low,b*.074,.29,sun,.305,.066)
  }
  for(const k of [-1,0,1]){
   const v=u+k*.513;
   f.profile([[v-.149,4.017],[v+.149,4.017],[v+.223,4.453],[v-.223,4.453]],.238,.154,k?sun:chalk)
  }
 }
 for(const p of [404,439,475]){
  holes.push(f.opening(X(p),5.87,.701,2.432,0,{sash,trim:sun,rim:.08,bars:0,split:.682}))
 }
 holes.push(f.opening(x,.578,2.892,3.407,0,{door:true,dark:true,bars:1,sash,trim:sun,rim:.089,split:.772}));
 f.panel(0,w,.016,10.023,buff,holes);
 f.base(0,x-1.567,.774,base);f.base(x+1.567,w,.774,base);
 for(const p of [28,105,170,233,298,376,501,566,624,686,749,815]){
  const u=X(p),b=p===376||p===501?.623:.438;
  for(let i=0;i<7;i++)f.b(u,.809+i*.454,b,.437,i%2?sun:buff,.219,.129);
  f.b(u,5.008,b,3.521,sun,.218,.14);
  f.b(u,5.414,b*.59,2.325,buff,.356,.025);
  for(const y of [5.06,7.925,8.287,8.531]) f.b(u,y,b+.114,.139,chalk,.259,.203);
 }
 for(const p of [28,172,286,375,503,624,711,814]){
  const u=X(p);
  f.b(u,8.613,.48,1.117,sun,.213,.254);
  for(const y of [8.605,9.476]) f.b(u,y,.626,.144,chalk,.267,.273);
 }
 for(let u=.252;u<w-.17;u+=.226)f.b(u,4.574,.121,.131,sun,.222,.242);
 for(const p of [228,683]) {
  const u=X(p);
  for(const j of [-2,-1,0,1,2])f.b(u+j*.392,4.139,.249,.411,sun,.234,.191);
 }
 f.band(0,w,4.711,[[.104,.198,sandstone],[.105,.311,sun],[.138,.444,chalk],[.076,.221,buff]]);
 f.band(0,w,8.61,[[.096,.244,sun],[.091,.331,chalk]]);
 for(const [l,r] of [[0,X(363)],[X(513),w]]){
  f.band(l,r,9.612,[[.12,.197,sun],[.111,.342,cream],[.161,.453,sun],[.093,.501,iron]]);
  for(let u=l+.19;u<r;u+=.219)f.b(u,9.491,.112,.129,chalk,.234,.207);
  for(const y of [10.127,10.697])f.bar([l,y,.083],[r,y,.083],.05,iron);
  for(let u=l+.109;u<r;u+=.212)f.rod(u,10.127,u,10.695,.082,.022);
 }
 for(const [l,r] of [[44,158],[297,359],[519,613],[721,800]]){
  const n=Math.round((r-l)/14),b=X(r-l)/n;
  for(let i=0;i<n;i++){
   const u=X(l)+(i+.5)*b;
   f.b(u,8.867,b-.035,.292,'#966f46',.22,.039);
   f.disc(u,9.162,b*.437,.145,'#966f46',.219,.043);
   f.arch(u,9.153,b-.062,.159,.059,sun,.268,.127);
   f.b(u-b*.5,8.81,.062,.358,chalk,.237,.136);
  }
 }
 for(const p of [46,229,687,813]){
  const u=X(p),b=p===229||p===687?1.619:.994;
  f.b(u,9.933,b,.941,buff,-.269,.619);
  f.band(u-b*.55,u+b*.55,10.733,[[.09,.235,chalk],[.081,.299,iron]]);
 }
 for(const p of [229,687]){
  const u=X(p);
  f.balcony(u,4.991,4.379,'#9b7863');
  for(let i=-1.5;i<2;i++){
   f.b(u+i*.423,8.965,.357,.333,sun,.222,.098);
   f.b(u+i*.423,9.04,.197,.181,sandstone,.318,.044)
  }
 }
 disk(f,x);
 f.arch(x,5.235,3.858,.519,.136,sun,.268,.141);
 f.arch(x,5.235,4.161,.664,.058,iron,.291,.125);
 f.b(x,5.226,.587,.688,chalk,.237,.187);
 for(let i=-3;i<=3;i++)f.b(x+.421*i,4.027,.307,.536-Math.abs(i)*.041,sun,.224,.169);
 f.plate('28',X(29),3.327,.683,'#6f2330',.41);
 f.drain(.114,9.829,'#665b53')
}
export function create(T,s,L,m,small){
 const f=new AvenueHouse(T,L.edge,s.key,m,small,art);
 const side=new House(T,L.sides[0],'mira26-side',m,small,art);
 const split=f.w*836/1914;
 historic(f,split,small);shopFront(f,split);
 sideStreet(side);cornerBay(side,s.radius);
 attach(f,side);
 return f.finish()
}
