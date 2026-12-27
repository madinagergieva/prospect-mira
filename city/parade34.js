import {House,cream,iron,ivory,gold,seq,wood} from './parade.js';
import art from './outlines-34.js';
const blue='#9ebed6',pale='#e9e3dd',white='#fff4e8',roof='#852b39',base='#908a91';
function rosette(f,x,y,b){
 f.disc(x,y,b,b,white,.257,.107);f.disc(x,y,b*.78,b*.78,'#cebbb1',.366,.026);
 if(!f.small)for(let j=0;j<7;j++){
  const a=j*6.283/7;
  f.disc(x+b*.5*Math.cos(a),y+b*.5*Math.sin(a),b*.245,b*.245,white,.396,.028)
 }
 f.disc(x,y,.043,.043,cream,.389,.044)
}
function diamond(f,x,y,r,c=white,z=.34){
 f.stroke([[x,y+r],[x+r,y],[x,y-r],[x-r,y],[x,y+r]],z,.037,c)
}
function peak(f,x,y,w,h,top){
 const b=top?.86:.558;
 const points=[[x-w/2,y],[x-b,y+h],[x+b,y+h],[x+w/2,y]];
 f.profile(points,-.35,.61,blue);
 f.stroke(points,.327,.218,pale);
 f.stroke(points.map(([u,v])=>[u,v+.147]),.367,.093,roof);
 f.stroke(points.map(([u,v])=>[u,v-.163]),.323,.066,white);
 f.b(x,y-.07,b*1.65,h+.131,pale,.251,.129);
 if(top){
  const shield=[[0,-.483],[-.345,-.316],[-.442,-.074],[-.354,.225],[-.404,.379],[.404,.379],[.354,.225],[.442,-.074],[.345,-.316]];
  const path=shield.map(([u,v])=>[x+u,y+.076+v]);
  f.profile(path,.382,.123,white,[],.022);
  for(let i=-2;i<3;i++)f.b(x+.286*i,y-.656,.139,.148,white,.259,.164)
 }
}
function upper(f,holes,x,y,last,bal){
 const b=last?1.32:1.415,h=last?1.601:2.122,ext=bal?.411:0;
 holes.push(f.opening(x,y-ext,b,h+ext,b/2,{sash:cream,trim:white,split:(h+ext-b/2)/(h+ext),rim:.128,sill:!bal}));
 f.arch(x,y+h-b/2,b+.26,b/2+.127,.065,pale,.322);
 f.arch(x,y+h-b/2,b+.373,b/2+.188,.047,white,.31,.095);
 for(const k of [-1,1])f.b(x+k*(b/2+.097),y+h-b/2-.055,.335,.078,white,.295,.168);
 f.profile([[x-.09,y+h-.032],[x+.09,y+h-.032],[x+.155,y+h+.277],[x-.155,y+h+.277]],.308,.155,white);
}
function seat(f,x){
 for(const k of [-1,1]){
  const u=x+k*.91;
  for(let v of [.648,1.093])f.rod(u+k*.052,.04,u,.5,v,.054);
  f.rod(u,.418,u,.723,.649,.048);f.bar([u,.713,.63],[u,.642,1.073],.049,iron);
  f.rod(u,.642,u,.38,1.073,.04);
 }
 for(let i=0;i<5;i++)f.b(x,.424,2.095,.055,wood,.628+i*.094,.083);
 for(let h of [.48,.598])f.b(x,h,2,.046,iron,.603,.054);
 f.arch(x,.918,1.873,.164,.042,iron,.612,.048);
 for(let j=-4;j<=4;j++){
  const u=x+j*.221;
  if(j%3)f.b(u,.62,.021,.43-.081*(j/4)**2,iron,.619,.033);
  else f.loop(u,.794,.092,.183,.022,iron,.628)
 }
}
export function create(T,s,L,m,small){
 const f=new House(T,L.edge,s.key,m,small,art),w=f.w,c=w/2,b=w/11,l=c-2.85*b,r=w-l,holes=[];
 if(small){
  f.distant(0,w,8.52,blue,11);
  f.b(c,8.42,r-l,2.788,blue,-7.2,7.44);f.b(c,11.19,r-l,.128,roof,-7.32,7.74);
  for(let i=-2;i<=2;i++){f.b(c+i*b,8.47,1.52,1.694,pale,.203,.07);f.b(c+i*b,8.51,1.32,1.53,'#8c9fae',.27,.064,0,'glass')}
  peak(f,c,11.306,7.981,.79,true);
  f.balcony(c,4.608,3.42);f.balcony(c+b*4.21+.387,4.608,3.695);
  return f.finish()
 }
 const main=[-5.09,-4.21,-3.33,-2,-1,0,1,2,3.33,4.21,5.09].map(k=>c+k*b);
 for(const [i,x] of main.entries()){
  const entry=i===5||i===8,bal=i===5||i===9;
  const w0=i===8?1.52:1.367,y0=i===8?.143:entry?.461:.798;
  holes.push(f.opening(x,y0,w0,3.319-y0,0,{sash:i===8?wood:ivory,door:entry,split:entry?.771:.738,dark:i===8,bars:entry&&i!==5?1:0,trim:pale,rim:.121}));
  f.b(x,3.419,w0+.424,.074,white,.236,.214);
  f.b(x,3.49,w0+.498,.048,pale,.222,.241);
  if(i===8)for(const k of [-1,1])for(let j=0;j<4;j++){
   let u=x+k*.338,v=.864+j*.352;
   f.profile([[u-.271,v],[u,v+.176],[u+.271,v],[u,v-.176]],.163,.031,'#ae8b53')
  }
  upper(f,holes,x,5.067,false,bal);
  if(!bal){
   f.b(x,4.432,1.613,.526,'#97afbf',.226,.022);
   f.b(x,4.454,1.551,.481,blue,.25,.016);
   rosette(f,x,4.689,.199)
  }
  if(i>2&&i<8){
   upper(f,holes,x,8.472,true,false);
   f.b(x,10.48,1.943,.068,pale,.22,.141);
   f.b(x,10.814,1.943,.054,pale,.22,.134);
   for(let j=-2;j<=2;j++)f.loop(x+j*.327,10.671,.159,.124,.027,ivory,.259)
  }
  if(i<10){
   const u=(main[i+1]+x)/2;
   f.b(u,5.01,.54,1.59,white,.212,.074);
   f.b(u,5.093,.486,1.428,blue,.292,.034);
   for(let v of [5.343,6.273])diamond(f,u,v,.111);
   for(let k of [-1,1]){
    f.rod(u,6.269,u+k*.226,6.493,.35,.031,white);
    f.rod(u,5.331,u+k*.246,5.087,.35,.031,white);
   }
   f.b(u,6.58,.672,.092,pale,.224,.183);
   if(i>=3&&i<=6){
    f.b(u,8.508,.526,2.302,pale,.215,.126);
    f.b(u,8.592,.396,1.512,blue,.336,.026);
    diamond(f,u,8.879,.132,white,.378);
    f.b(u,10.439,.742,.373,white,.243,.132);
    f.b(u,10.519,.25,.228,blue,.373,.027)
   }
  }
 }
 f.panel(0,w,.021,8.391,blue,holes.filter(p=>p[0][1]<8.391));
 f.panel(l,r,8.391,11.19,blue,holes.filter(p=>p[0][1]>8.391));
 f.b(c,8.364,r-l,2.814,blue,-7.2,6.841);f.b(c,11.174,r-l,.091,roof,-7.32,7.284);
 f.b(c,8.38,w,.167,roof,-1.16,1.161);
 f.band(0,w,4.173,[[.064,.235,pale],[.12,.34,white],[.047,.405,cream]]);
 f.band(0,w,7.994,[[.084,.229,white],[.131,.341,cream],[.122,.41,white]]);
 for(const [a,d] of [[0,l],[r,w]])f.b((a+d)/2,8.332,d-a,.189,roof,.145,.427);
 f.band(l,r,10.914,[[.102,.282,pale],[.101,.379,white],[.139,.437,cream],[.063,.465,roof]]);
 for(let i=3;i<8;i++)f.arch(main[i],7.552,2.358,.312,.056,ivory,.224,.126);
 for(const i of [1,9])peak(f,main[i],8.426,3.471,.538,false);
 peak(f,c,11.306,7.981,.79,true);
 for(const k of [-1,1]){
  const u=c+2.578*k*b;
  f.b(u,.017,.879,10.876,pale,.205,.135);
  for(let i=0;i<16;i++)f.b(u,.093+i*.401,.913,.366,i<2?base:white,.335,.084);
  for(const a of [4.1,6.37,7.89,10.68])f.band(u-.54,u+.54,a,[[.061,.322,pale],[.157,.421,white]]);
  f.b(u,8.681,.527,1.881,blue,.339,.029);rosette(f,u,9.578,.242);
  f.drain(c+k*2.85*b,11.311,roof);f.drain(c+k*(c-.095),8.51,roof)
 }
 for(let i=0;i<11;i++){
  const x=main[i];
  for(let j=0;j<5;j++)for(let k of [-1,1]){
   const span=i<3||i>7?b*.88:b,u=x+k*(span/4+.405);
   f.b(u,.731+j*.409,span/2-.812,.377,'#e1dbd5',.212,.061)
  }
 }
 f.base(0,c-.732,.681,base);f.base(c+.732,main[8]-.82,.681,base);f.base(main[8]+.82,w,.681,base);
 f.balcony(c,4.608,3.42);f.balcony(main[9]+.387,4.608,3.695);
 const title='art',length=10.318;
 f.text(title,c+.019,3.825,length,.415,'#392c2b',.225,.106,.011);
 f.text(title,c,3.861,length,.415,white,.335,.046);
 for(const x of [c-b/2,main[8]-1.113]){
  f.b(x,1.989,.837,.334,wood,.288,.084,.013);
  for(let i=0;i<3;i++)f.b(x,2.069+i*.089,.531,.017,gold,.378,.02)
 }
 f.plate('34',r-.156,2.682,.6,'#822534',.59);
 if(!small)seat(f,c+3.962);return f.finish()
}
