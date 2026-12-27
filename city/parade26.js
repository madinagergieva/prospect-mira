import {cream,ivory,iron} from './parade.js';
import {aperture} from './pilot.js';
const blush='#f9dece',rose='#efa899',sand='#e2ab94',clay='#ad695d',base='#af9485',sash='#67342a',roof='#65383b',wine='#9d2540',red='#ce312c';

function crown(f,l,r,y=8.982){
 f.band(l,r,y,[[.064,.176,sand],[.102,.241,blush],[.101,.343,cream],[.094,.414,roof]]);
 f.add(new f.T.BoxGeometry(r-l,.083,1.278).rotateX(.176).translate((r+l)/2,y+.46,-.021),roof,'metal');
 if(!f.small)for(let x=l+.24;x<r;x+=.642)f.bar([x,y+.39,.591],[x,y+.606,-.626],.024,iron,5)
}
function door(f,holes,x,y,b,h,arch,col,trim,steps=0){
 const loop=aperture(x,y,b,h,arch);
 holes.push(loop);
 f.profile(aperture(x,y-.018,b+.206,h+.13,arch+.073),.211,.117,trim,[loop]);
 f.profile(loop,.046,.091,col);
 if(b>1.46)f.b(x,y,.031,h-arch,'#421e20',.137,.022);
 f.b(x,y+h-arch-.055,b-.024,.053,'#431f23',.134,.034);
 if(y<1&&steps){
  const u=x-(b>1.46?.125:b*.311);
  f.rod(u,y+.983,u,y+1.224,.229,.026,'#ba8542');
  for(const v of [.983,1.224])f.bar([u,y+v,.123],[u,y+v,.23],.023,iron)
 }
 if(steps)f.steps(x,b+.238,y,steps)
}
function head(f,x,b,y,c=sand){
 f.band(x-b/2-.224,x+b/2+.224,y,[[.078,.19,c],[.063,.239,cream],[.074,.301,c]]);
}
function stripe(f,x,y,b,tall=true){
 const T=f.T,n=tall?33:11,a=b/n;
 for(let i=0;i<n;i++){
  const u=x-b/2+a*i,c=i%2?ivory:red;
  if(!tall){
   const h=.577*Math.sqrt(Math.max(0,1-((i+.5)/n*2-1)**2));
   f.b(u+a/2,y,a,h,c,.154,.043)
  }else{
   const p=new T.Shape();p.moveTo(-.22,y+1.013);p.quadraticCurveTo(-1.217,y+.973,-1.217,y+.197);
   p.lineTo(-1.217,y);p.lineTo(-.22,y);p.closePath();
   f.add(new T.ExtrudeGeometry(p,{bevelEnabled:false,depth:a,curveSegments:7}).rotateY(Math.PI/2).translate(u,0,0),c);
   f.disc(u+a/2,y+.008,a*.497,.086,c,1.174,.043)
  }
 }
 if(tall)for(const v of [x-b/2+.168,x+b/2-.168])f.bar([v,y-.3,.239],[v,y+.021,1.183],.037,iron);
}
function arcade(f,l,r){
 const w=r-l,holes=[],x=(l+r)/2;
 const bays=[l+.178*w,x,r-.178*w];
 for(const u of bays){
  const mid=u===x, b=mid?1.629:1.381;
  holes.push(f.opening(u,1.132,b,2.921,.619,{sash:clay,trim:sand,split:.774,bars:0,rim:.082}));
  stripe(f,u,3.456,b-.099,false);
  const y=mid?4.978:5.817;
  holes.push(f.opening(u,y,1.141,8.018-y,0,{sash,trim:sand,rim:.086,split:(7.261-y)/(8.018-y)}));
  if(!mid){
   f.arch(u,8.12,1.384,.665,.073,clay,.227,.089);
   for(let j=0;j<7;j++)f.b(u,8.133+j*.081,1.303*Math.sqrt(1-(j/7)**2),.061,ivory,.219,.069);
   f.b(u,8.131,.047,.542,sand,.281,.057);
   f.profile([[u-1.465,9.129],[u,9.765],[u+1.465,9.129]],.223,.188,cream);
   for(const k of [-1,1])f.rod(u,9.755,u+k*1.448,9.129,.443,.113,sand);
   f.b(u,9.058,2.918,.108,ivory,.222,.298)
  }
 }
 f.panel(l,r,.014,9.971,blush,holes);f.base(l,r,.937,base);
 for(const u of [l+.212,l+w*.326,r-w*.326,r-.206]){
  f.b(u,.937,.22,3.758,sand,.219,.088);
  f.b(u,4.943,.172,4.001,cream,.219,.097)
 }
 f.band(l,r,9.901,[[.111,.243,cream],[.156,.392,blush],[.071,.451,roof]]);
 for(let j=0;j<=32;j++)f.rod(l+.244+j*(w-.488)/32,10.231,l+.244+j*(w-.488)/32,10.638,.188,.024);
 for(const v of [10.242,10.611])f.rod(l+.158,v,r-.158,v,.188,.045);
 for(const u of [l+.408,x,r-.412]){
  f.b(u,10.128,.766,.674,cream,-.142,.497);
  f.b(u,10.766,.878,.088,roof,-.152,.604)
 }
 f.balcony(x,4.976,2.923,cream);
 const triangle=[[x-1.5,8.184],[x,8.92],[x+1.5,8.184]];
 f.profile(triangle,.165,1.224,'#675248');
 f.stroke(triangle,1.417,.084,iron);
 f.b(x,8.128,3.055,.084,iron,.188,1.266);
 for(const k of [-1,1])f.rod(x+k*1.281,4.982,x+k*1.281,8.157,1.228,.054);
}
export function shopFront(f,l){
 const w=f.w, X=p=>l+(p-836)*(w-l)/1078,a=X(1186),b=X(1471);
 if(f.small){
  f.distant(l,a,9.32,rose,4);f.distant(a,b,10.152,blush,3);
  f.distant(b,w,9.32,blush,5);
  for(const p of [1577,1825])f.b(X(p),3.431,5.51,1.014,red,.202,1.02);
  return
 }
 const left=[],right=[];
 for(const p of [889,982,1048,1141,1510,1600,1695,1772,1858]){
  const u=X(p),mini=p<1186;
  (mini?left:right).push(f.opening(u,5.833,1.256,2.196,0,{sash,trim:mini?cream:sand,rim:.09,split:.69}));
  head(f,u,1.256,8.095,mini?cream:sand);
  if(mini)f.b(u,5.398,1.178,.223,blush,.221,.065)
 }
 door(f,left,X(886),.057,2.193,4.039,.931,'#51282a',clay);
 door(f,left,X(1034),.422,1.105,3.212,.082,sash,cream,3);
 door(f,left,X(1154),.073,1.105,3.592,.477,'#572928',cream);
 for(const p of [971,1094])left.push(f.opening(X(p),1.054,1.695,2.644,.135,{sash,trim:cream,bars:0,split:.741,rim:.079}));
 f.panel(l,a,.017,9.329,rose,left);
 for(const [u,v] of [[836,847],[925,1013],[1054,1133],[1174,1186]])f.base(X(u),X(v),.909,base);
 crown(f,l,a);
 // Letter faces, basket and wheels share one coordinate system.
 for(const [k,c] of [['мини маркет','#ffc10d'],['корзина','#d81326'],['колёса',ivory]])
  f.text(k,X(1026),4.292,5.764,.757,c,.221,.112,0,0,'sign');
 arcade(f,a,b);
 for(const p of [1521,1695,1778,1864]){
  const slim=p===1695;
  right.push(f.opening(X(p),1.091,slim?1.179:1.702,slim?2.798:2.377,slim?.101:0,{sash,trim:sand,bars:0,split:slim?.749:0,rim:.079}))
 }
 door(f,right,X(1610),.59,1.891,2.878,0,sash,sand,4);
 f.panel(b,w+.021,.014,9.317,blush,right);
 f.base(b,X(1610)-1.026,.939,base);f.base(X(1610)+1.026,w,.939,base);
 crown(f,b,w);
 f.band(l,w,4.745,[[.063,.193,sand],[.121,.288,cream],[.061,.326,blush]]);
 for(const [p,id,c] of [[1577,'SANDWICH STREET','#00613c'],[1824,'OLDSCHOOL BURGERS','#ab1123']]){
  stripe(f,X(p),3.444,5.52);
  f.text(id,X(p),5.335,5.494,.574,c,.243,.088)
 }

 for(const p of [840,1187,1469])f.drain(X(p),9.274,p===840?'#68534f':'#a97b6d');
 for(const p of [1705,1898]){
  f.b(X(p),9.217,.62,.932,blush,-1.611,.739);
  f.b(X(p),10.086,.735,.131,sand,-1.662,.841)
 }
}
function claret(f,u,w){
 const h=3.159;
 // Scalloped top, seam and brass piping sit above and below the lettering.
 f.profile(aperture(u,h,w,.941,.389),.197,.847,wine);
 f.arch(u,h+.562,w-.051,.354,.024,'#ca5666',1.045,.019);
 f.b(u,h-.022,w+.041,.047,'#dda969',1.012,.059);
 f.b(u,h+.548,w,.025,'#b34a57',1.042,.022);
}
function planter(f,x){
 f.b(x,1.003,1.49,.222,'#9b2b25',.226,.369);
 for(let i=-1;i<2;i++)f.b(x+i*.473,1.039,.392,.136,'#412b24',.594,.023);
 for(let j=0;j<2;j++)for(let i=-4;i<=4;i++){
  const y=1.27+.144*j+.054*Math.sin(x*5+i*4+j);
  f.disc(x+i*.166,y,.115,.141,['#3d5733','#55723d','#293e28'][(i+j+6)%3],.411-.113*j,.146);
 }
}
export function sideStreet(f){
 const w=f.w, X=p=>(p-157)*w/(1909-157);
 if(f.small){f.distant(0,w,9.32,blush,13);for(const p of [967,1128,1285,1419])f.b(X(p),3.17,2,.872,wine,.22,.85);return}
 const holes=[];
 for(const p of [426,558,691,822,950,1080,1211,1342,1457,1586,1705,1826]){
  const u=X(p);
  holes.push(f.opening(u,5.532,1.177,2.407,0,{sash:ivory,trim:sand,split:.734,rim:.121}));
  head(f,u,1.276,8.055);
 }
 const club=X(222);
 door(f,holes,club,5.025,1.228,2.865,0,'#5b2b21',sand);
 // Recessed vault with flanking metal balustrades, set below the club sign.
 const b=2.506;
 f.b(club,.063,b,2.307,'#b49a7e',.214,.062);
 for(let i=0;i<3;i++)f.b(club,.042+i*.05,b-.06,.05,base,1.058+i*.092,.102);
 f.b(club,.102,b-.093,2.167,'#e4c4a4',.274,.053);
 f.b(club,1.17,b,.074,cream,.295,.178);
 f.profile(aperture(club,.079,b-.185,.369,.295),.332,.042,'#211f25');
 for(const k of [-1,1]){
  const u=club+k*1.468;
  f.b(u,.011,.526,.952,base,.217,1.135);
  f.b(u,.938,.57,.079,cream,.197,1.23);
  for(const q of [-1,0,1])f.rod(u+q*.17,1.018,u+q*.17,1.643,1.24,.043);
  f.b(u,1.639,.472,.046,iron,1.182,.096);
  f.b(u,.444,.535,.038,sand,.217,1.143);
  f.bar([u-k*.221,.942,1.308],[u-k*.352,.075,.476],.058,iron)
 }
 f.text('ИГРОВОЙ КЛУБ',club,3.091,2.619,.396,'#771330',.222,.086,0,0,'lit');
 for(const [p,d] of [[431,1.67],[622,3.009]]){
  const u=X(p);
  f.profile(aperture(u,.873,d+.307,3.206,.273),.218,.135,sand);
  f.profile(aperture(u,.929,d,2.965,.217),.357,.032,'#8c7064');
  f.b(u,.942,d-.064,2.734,'#b69f90',.39,.036);
  for(let i=0;i<35;i++)f.b(u,1.007+.069*i,d-.064,.056,'#dbccc3',.427,.036);
  f.b(u,3.419,d,.277,'#ead2bf',.412,.121)
 }
 door(f,holes,X(829),.138,1.495,3.644,.212,'#62212b',wine,1);
 for(const p of [967,1128,1285,1419]){
  const u=X(p),entry=p===1128;
  holes.push(f.opening(u,entry?.344:.995,entry?2.394:1.721,entry?2.855:2.224,0,{bars:0,split:0,sash:entry?cream:sand,trim:sand,rim:.076,sill:!entry}));
  claret(f,u,entry?2.814:2.007);
  if(entry){
   f.steps(u,2.347,.344,2);
   for(const k of [-1,1]){
    f.b(u+k*.616,.395,.092,2.756,cream,.082,.107);
    if(k===1){
     f.rod(u+.479,1.325,u+.479,1.636,.238,.035,cream);
     for(const y of [1.325,1.636])f.bar([u+.479,y,.067],[u+.479,y,.245],.035,cream)
    }
    const v=u+k*1.533;f.b(v,2.367,.128,.344,iron,.221,.153);
    f.b(v,2.381,.119,.306,'#ffe49e',.374,.029,0,'lit')
   }
   f.text('Ильич',u,3.463,1.475,.405,ivory,1.045,.032,0,0,'lit');
  }else planter(f,u);
 }
 for(const p of [1580,1703,1827])holes.push(f.opening(X(p),.99,1.324,2.734,.185,{bars:0,split:.801,sash:ivory,trim:cream,rim:.083}));
 const cross=X(1703);
 for(const [b,h] of [[.85,.259],[.268,.834]])f.b(cross,4.245-h/2,b,h,'#087a28',.22,b>h?.129:.132,0,'lit');
 f.panel(0,w,.011,9.328,blush,holes);
 for(const [u,v] of [[325,781],[877,1052],[1203,1909]])f.base(X(u),X(v),.867,base);
 f.band(0,w,4.745,[[.063,.193,sand],[.121,.288,cream],[.061,.326,blush]]);
 f.drain(X(1508),9.233,'#b48e79');crown(f,0,w);
}
