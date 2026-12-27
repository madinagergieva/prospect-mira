import {cream,ivory,iron,gold,slate,seq} from './parade.js';
import {frontage,base,limestone,pewter,russet} from './lane.js';
import art from './outlines-42.js';
const terra='#d48463',apricot='#f0b76b';
function crown(f,x,b){
 const r=1.169,y=9.926;
 f.b(x,9.246,b,.738,apricot,-.493,.814);
 f.b(x,9.468,b-.268,.281,cream,.298,.092);
 f.b(x,9.517,b-.435,.186,apricot,.389,.038);
 const arc=seq(31,i=>[x+r*Math.cos(i*Math.PI/30),y+r*Math.sin(i*Math.PI/30)]);
 f.profile([[x-r,9.363],[x+r,9.363],...arc],-.511,.952,'#f9d496');
 f.arch(x,y,2*r,r,.173,russet,-.535,1.067);
 f.arch(x,y,2*r-.31,r-.155,.144,ivory,.388,.134);
 for(const k of [-1,1]){
  const u=x+k*(b/4+r/2);
  f.b(u,y-.044,b/2-r+.22,.187,russet,-.468,1.037);
  f.b(u,y-.126,b/2-r+.221,.082,ivory,.198,.32);
  f.b(u,y-.386,b/2-r-.049,.246,cream,.23,.162);
  f.b(x+k*(r-.076),9.445,.153,.497,cream,.422,.104)
 }
 f.disc(x,9.779,.512,.51,cream,.433,.09);
 f.disc(x,9.779,.409,.412,terra,.529,.022);
 f.loop(x,9.779,.374,.375,.047,ivory,.554,.044);
}
function pediment(f,x){
 const path=[[x-1.11,8.314],[x,8.779],[x+1.11,8.314]];
 f.profile(path,.274,.189,apricot);
 f.stroke(path,.519,.102,ivory);
 f.stroke([[x-.786,8.31],[x,8.638],[x+.786,8.31]],.483,.075,cream);
 f.b(x,8.22,2.211,.107,ivory,.312,.238)
}
function front(f,s){
 const w=f.w, X=p=>(p-1034)*w/790;
 const bal=X(1141);
 const wings=[X(1141),X(1716)];
 for(const u of wings)crown(f,u,5.208);
 if(f.small){
  f.distant(0,w,s.h,s.wall,12);f.balcony(bal,4.633,2.613);
  return
 }
 const holes=[];
 for(const p of [1085,1141,1198,1280,1340,1400,1460,1520,1580,1658,1716,1772]){
  const x=X(p),mid=p>1247&&p<1613,lo=p===1141?4.637:5.437,b=mid?1.041:.964;
  holes.push(f.window(x,lo,b,7.626-lo,(7.018-lo)/(7.626-lo)));
  if(p!==1141)f.plaque(x,4.776,b+.174,.456);
  if(mid){
   f.profile([[x-.441,7.732],[x+.441,7.732],[x+.631,8.154],[x-.631,8.154]],.226,.146,limestone);
   f.profile([[x-.112,7.676],[x+.112,7.676],[x+.186,8.216],[x-.186,8.216]],.31,.158,ivory);
   f.plaque(x,8.34,.919,.314);
  }else{
   f.b(x,7.739,b+.174,.123,ivory,.235,.188);
   f.plaque(x,7.968,b+.036,.272)
  }
 }
 for(const u of wings){
  f.b(u,8.227,4.737,.113,limestone,.212,.226);pediment(f,u);
  for(const k of [-1.5,-.5,.5,1.5]){
   const x=u+1.493*k;
   f.b(x,5.226,.286,2.812,ivory,.221,.142);
   f.b(x,7.465,.372,.197,limestone,.237,.152);
   f.b(x,7.696,.447,.116,terra,.239,.226);
   for(let j of [-1,1])f.b(x+j*.086,7.278,.068,.186,cream,.346,.052);
   f.b(x,8.382,.171,.282,cream,.202,.139)
  }
 }
 for(let i=0;i<5;i++){
  const x=X(1310+i*60);
  for(let j=0;j<3;j++)f.b(x,5.479+j*.872,.349,.441,cream,.219,.139);
  f.b(x,8.334,.19,.346,ivory,.218,.14)
 }
 const red=X(1201);
 for(const [p,b] of [[1085,.945],[1141,.986],[1291,1.451],[1387,1.451],[1481,1.451],[1576,1.451],[1657,1.003],[1722,1.362]]){
  const u=X(p);
  holes.push(f.window(u,1.194,b,2.494,.746,p===1085?0:1))
 }
 f.panel(0,w,.013,9.323,s.wall,holes);
 f.base(0,red-.662,.925,base);f.base(red+.662,w,.925,base);
 // Recessed horizontal joints on solid masonry only.
 const piers=[[1035,1064],[1106,1119],[1163,1175],[1227,1258],[1324,1354],[1420,1448],[1514,1543],[1609,1634],[1749,1823]];
 for(let j=0;j<7;j++)for(const [a,b] of piers)f.b(X((a+b)/2),1.173+j*.398,X(b)-X(a),.018,'#dca15b',.22,.009);
 f.redDoor(red,1.249,.368,3.717);
 for(const p of [1300,1390,1481,1574])f.cellar(X(p),1.571);
 f.lines(russet);
 f.band(0,w,4.563,[[.146,.318,terra],[.071,.201,ivory]]);
 f.band(.21,w-.22,8.109,[[.102,.198,ivory]]);
 for(let x=X(1254);x<w-.162;x+=.322)f.b(x,4.065,.134,.172,cream,.21,.157);
 f.balcony(bal,4.631,2.632,cream);
 f.address('42',X(1785),3.397);
 for(const x of [.101,X(1246),X(1617)])f.drain(x,9.396,pewter)
}
function side(f,s){
 const T=f.T,x=f.w/2;
 const holes=[f.window(x,4.671,1.137,2.867,.786)];
 f.panel(0,f.w,.015,9.327,s.wall,holes);
 f.lines(russet);
 f.balcony(x,4.628,2.651);
 f.redDoor(x,1.126,.486,3.493);
 // Broad half-round stepped entrance and ribs under the projecting balcony.
 for(const [y,h,r] of [[.031,.14,1.94],[.17,.155,1.789],[.324,.16,1.645]]){
  f.add(new T.CylinderGeometry(r,r,h,28,1,false,-Math.PI/2,Math.PI).translate(x,y+h/2,.654),cream);
  f.b(x,y,f.w,h,limestone,.197,.457)
 }
 for(const k of [-1,1]){
  const u=x+k*1.418;
  f.rod(u,.457,u,3.674,1.405,.074);
  f.bar([x+k*.966,.514,.38],[u,.514,1.409],.049,iron);
  for(const y of [.5,1.494])f.bar([x+k*.967,y,.38],[u,y,1.407],.053,iron);
  for(let j=1;j<6;j++){
   const v=x+k*(.966+.452*j/6),z=.38+1.027*j/6;
   f.rod(v,.51,v,1.51,z,.029)
  }
 }
 const can='#423e41';
 f.b(x,3.324,3.294,.579,can,.203,1.566);
 f.b(x,3.894,3.41,.084,'#67564f',.186,1.675);
 f.text('СИГУЛ',x,3.614,2.031,.374,ivory,1.774,.041,.002);
 for(let i=0;i<8;i++){
  const r=t=>1.658*Math.cos(t*Math.PI/16),y=t=>3.964+.477*Math.sin(t*Math.PI/16);
  f.add(new T.CylinderGeometry(r(i+1),r(i),y(i+1)-y(i),32,1,false,-Math.PI/2,Math.PI).translate(x,(y(i)+y(i+1))/2,.214),slate,'metal')
 }
 if(!f.small)for(let k=-3;k<=3;k++){
  const a=k*Math.PI/8;
  const p=j=>[x+1.677*Math.sin(a)*Math.cos(j*Math.PI/16),3.975+.482*Math.sin(j*Math.PI/16),.213+1.677*Math.cos(a)*Math.cos(j*Math.PI/16)];
  for(let j=0;j<7;j++)f.bar(p(j),p(j+1),.027,pewter,6)
 }
}
export function rightWing(T,s,L,m,small){return frontage(T,s,L,m,small,art,front,side)}
