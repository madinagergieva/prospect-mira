// Street elevations, frames 34–39. Shop signs use local vector outlines and redrawn SVG plates.
import {House,iron} from './parade.js';
import {aperture} from './pilot.js';
import {art,marks} from './art24.js';
const milk='#fff2d6',white='#fffaea',teal='#217974',gold='#de993e',honey='#ffcc69',oak='#432f30',bronze='#925438',rail='#426463',gray='#908577';
const cache=new Map();
function label(f,id,x,y,w,h,z,turn=0){
 if(f.small)return;
 const T=f.T;
 if(!cache.has(id)){
  const img=new Image(),map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
  img.src=art[id];
  cache.set(id,new T.MeshStandardMaterial({map,roughness:.83,emissive:'#ffffff',emissiveMap:map,emissiveIntensity:id==='street'?.14:.32,alphaTest:.49,side:2}))
 }
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),cache.get(id));
 mesh.name='vector-'+id;mesh.position.set(x,y,z);mesh.rotation.y=turn;mesh.layers.enable(5);f.root.add(mesh)
}
function column(f,x,y,z,h,r,c,t=r){
 f.add(new f.T.CylinderGeometry(t,r,h,f.small?8:16).translate(x,y+h/2,z),c)
}
function planter(f,x,z,w){
 f.b(x,.035,w,.55,gray,z-.28,.56,.052);
 for(let i=0;i<3;i++){
  const u=x+(i-1)*w*.26;
  for(let j=0;j<3;j++)column(f,u,.55+j*.156,z,.174,[.171,.227,.211][j],['#446043','#718e4f','#8ba057'][j],[.229,.213,.087][j])
 }
}
function balcony(f,x,y,w,classic=false){
 const z=classic?1.98:1.55,c=classic?milk:rail;
 f.b(x,y-.259,w+.18,.245,milk,.136,z,.033);
 f.b(x,y-.062,w+.27,.075,white,.138,z+.056,.017);
 for(let i=0;i<Math.ceil(w/1.26);i++)f.b(x-w/2+(i+.5)*w/Math.ceil(w/1.26),y-.448,.138,.199,milk,.212,z-.24,.022);
 if(f.small){f.b(x,y,w,.66,c,z,.071);return}
 for(const h of [.12,.79,.981]){
  f.rod(x-w/2,y+h,x+w/2,y+h,z,classic?.098:.049,c);
  for(const d of [-1,1])f.bar([x+d*w/2,y+h,.29],[x+d*w/2,y+h,z],.05,c)
 }
 const n=Math.ceil(w/.249);
 for(let i=0;i<=n;i++){
  const u=x-w/2+i*w/n;
  f.rod(u,y,u,y+.97,z,classic?.111:.033,c);
  if(classic)f.disc(u,y+.617,.048,.048,gold,z+.051,.024);
  else if(i%5===0&&i<n-4)f.stroke([[u,y+.159],[u+w/n*2.5,y+.693],[u+5*w/n,y+.16]],z+.016,.034,rail)
 }
 for(const d of [-1,1])for(let i=.4;i<z;i+=.24)f.rod(x+d*w/2,y,x+d*w/2,y+.97,i,.035,c)
}
function roof(f,H,w,c){
 for(const d of [-1,1]){
  const panel=(x,t,h,y,col)=>f.add(new f.T.BoxGeometry(t,h,5.32).rotateX(d*.193).translate(x,y,-5.22+d*2.61),col);
  panel(w/2,w-.024,.125,H+.578,c);
  if(!f.small)for(let x=.45;x<w;x+=.82)panel(x,.039,.046,H+.661,'#90a4a0')
 }
 f.b(w/2,H+1.046,w,.155,c,-5.35,.27,.023);
 for(const u of [.012,w-.114]){
  const g=new f.T.Shape();g.moveTo(0,H);g.lineTo(10.44,H);g.lineTo(5.22,H+1.106);g.closePath();
  f.add(new f.T.ExtrudeGeometry(g,{depth:.101,bevelEnabled:false}).rotateY(Math.PI/2).translate(u,0,0),milk)
 }
}
function museum(f,s,win,band){
 const W=f.w,H=s.h,X=2.051,p=(W-3.98)/4;
 roof(f,H,W,'#427c78');
 band(.04,.565,'#c4b498');band(4.683,.165,gold);band(5.45,.142,white);band(5.618,.122,teal);band(10.12,.166,milk);
 band(10.337,.189,teal,.354);band(10.531,.199,milk,.446);
 win(X,.219,2.526,4.056,white,3,0,.68,true);
 win(X,5.96,2.36,3.126,milk,2,.61);
 balcony(f,X,5.92,3.46,true);
 const ped=aperture(X,9.34,3.126,3.811,1.598);
 f.profile(ped,-.231,.58,s.wall,[],.022);
 f.stroke(ped.slice(2),.408,.176,milk);
 f.disc(X,12.436,.236,.234,teal,.369);
 f.disc(X,11.132,.83,.68,milk,.352,.09);
 f.disc(X,11.132,.609,.438,teal,.448);
 f.b(X,10.72,.065,.84,milk,.496,.047);
 for(const d of [-1,1]){
  const u=X+1.65*d;
  column(f,u,.08,1.52,5.29,.346,milk,.286);
  for(const h of [.16,.42,.71,4.79,5.24])column(f,u,h,1.52,.111,.366,gold);
  column(f,u,5.31,1.52,.343,.383,milk,.548);
  f.b(u,5.65,1.101,.259,white,.221,1.774,.041)
 }
 label(f,'street',.364,3.422,.536,.761,.409);
 label(f,'plaque',.362,2.439,.494,.748,.416);
 f.b(2.83,4.432,1.021,.739,'#c58947',1.835,.084,.021);
 label(f,'museum',2.83,4.8,1.018,.727,1.968);
 for(const x of [2.47,3.19])f.rod(x,5.197,x,5.701,1.868,.034,oak);
 for(let i=0;i<4;i++){
  const x=3.814+p*(i+.5);
  win(x,.723,p-.52,3.857,white,3,0,.609);
  for(let j=-1;j<=1;j++){
   const u=x+j*p*.289;
   win(u,5.942,p*.219,2.893,milk,1,.161,.78);
   f.b(u,9.129,p*.258,.711,milk,.225,.093,.017);
   if(!f.small){
    f.disc(u,9.49,.161,.173,gold,.354);
    for(const d of [-1,1]){
     f.loop(u+d*.314,9.526,.217,.138,.047,gold,.356);
     f.rod(u,9.31,u+d*.523,9.706,.401,.049,gold);
     f.b(u+d*p*.126,5.87,.043,3.119,honey,.305,.092);
     f.b(u+d*p*.126,8.729,.201,.172,gold,.32,.113,.009)
    }
   }
  }
  for(const d of [-1,0,1])f.b(x+d*p*.31,4.966,.131,.243,gold,.22,.077,.014)
 }
 for(let i=0;i<=4;i++){
  const x=3.814+i*p;
  column(f,x,.036,.471,4.505,.294,milk,.252);
  for(const y of [.15,.335,3.964,4.19,4.321])column(f,x,y,.471,.067,.304,gold);
  f.b(x,4.482,.677,.616,gold,.258,.482,.048);
  f.disc(x,4.803,.176,.232,honey,.743,.094);
  for(const d of [-1,1])f.loop(x+d*.219,4.944,.115,.126,.046,honey,.753);
  f.b(x,5.078,.822,.145,milk,.237,.62,.021);
  column(f,x,5.224,.62,.383,.145,gold,.221);column(f,x,5.607,.62,.129,.211,honey,.124);
  f.b(x,5.805,.378,4.292,milk,.221,.179,.016);
  if(!f.small)for(let j=0;j<9;j++)f.b(x,5.957+j*.431,.376,.039,gold,.398,.028);
  f.b(x,H,.46,i%2?1.27:.924,milk,-.14,.624,.038);
  f.disc(x,H+(i%2?1.25:.906),.222,.222,i%2?gold:milk,.127,.352)
 }
 if(!f.small){
  for(let x=4.09;x<W-.51;x+=.394)f.rod(x,H+.056,x,H+.695,.209,.029,milk);
  f.rod(3.969,H+.686,W-.317,H+.686,.21,.057,milk);
  for(let x=5.8;x<W-1.11;x+=2.23){
   f.b(x,.071,.139,1.26,white,1.061,.144,.012);
   for(let j=0;j<3;j++)f.b(x+.041,.389+.289*j,2.151,.141,milk,1.208,.058,.012);
  }
  label(f,'garden',6.751,1.061,1.459,.297,1.279)
 }
}
function canopy(f,x,w){
 const color='#834338',welt='#f3cca1';
 for(const [u,t] of [[x-w*.298,w*.404],[x,w*.192],[x+w*.298,w*.404]]){
  const z=u===x?1.652:1.723;
  f.add(new f.T.BoxGeometry(t,.137,1.778).rotateX(.522).translate(u,4.206,1.007),color);
  f.b(u,3.126,t,.721,color,z,.119,.022);
  for(const v of [3.139,3.802])f.b(u,v,t,.033,welt,z+.136,.019);
  for(let j=0;j<Math.ceil(t/.41);j++){
   const step=t/Math.ceil(t/.41);
   f.disc(u-t/2+(j+.5)*step,3.116,step/2,.132,color,z,.124)
  }
  label(f,u===x?'nameFull':u<x?'phrase':'slogan',u,3.486,t*.937,.446,z+.177);
 }
}
function summit(f,s,win,band){
 const W=f.w,H=s.h,X=W/2,A=W*.185,B=W-A;
 roof(f,H,W,'#637d8c');
 band(.04,.449,gray);band(12.968,.151,milk);band(13.187,.187,milk,.255);band(13.41,.271,white,.367);
 for(const d of [-1,1]){
  const x=X+d*W*.315;
  for(let j=-2;j<=2;j++){
   const u=x+j*2.044;
   for(const y of [5.928,9.529]){
    const tall=y>9&&j!==0;
    win(u,tall?9.116:y,j===0?1.293:1.079,tall?3.134:2.694,oak,0,0,.65);
    f.b(u,y-.153,1.469,.104,white,.218,.204,.014)
   }
  }
  for(const side of [-1,1]){
   const u=x+side*2.892;
   balcony(f,u,9.102,side===d?2.36:3.661);
   f.b(u+side*1.592,8.183,.769,1.348,milk,.218,.58,.032)
  }
  for(const offset of [-5.324,5.324])f.b(x+offset,.092,.402,13.518,milk,.215,.225,.019);
  f.b(x,H-.138,2.486,.652,milk,-.12,.677,.019);
  f.b(x,H+.497,2.622,.096,rail,-.161,.741,.012)
 }
 for(const y of [5.055,9.105]){
  win(X,y,4.306,3.252,oak,3,0,.732);
  for(const d of [-1,1])win(X+2.996*d,y,1.206,3.252,oak,0);
  balcony(f,X,y,7.877);
 }
 const top=aperture(X,12.163,8.236,1.67,1.502).slice(2);
 f.stroke(top,.449,.404,milk);f.stroke(top.map(([u,y])=>[u,y+.25]),.337,.182,white);
 f.b(X,13.451,8.387,.658,milk,-.178,.492);
 for(const d of [-1,1]){
  f.b(X+d*3.93,5.185,.49,9.29,milk,.224,.479,.021);
  f.b(X+d*2.011,13.814,1.701,.78,milk,-.123,.526,.02);
  f.b(X+d*2.011,14.558,1.748,.128,rail,-.139,.596,.018)
 }
 win(X,.193,7.142,4.352,oak,5,0,.631);
 for(const x of [A,B]){
  for(const d of [-1,1])win(x+d*2.966,.485,3.726,3.895,oak,2,0,.493);
  win(x,.16,2.03,4.217,oak,1,0,.496,true)
 }
 f.b(A,4.647,10.43,1.022,milk,.227,.098,.021);
 f.b(B,4.439,10.43,1.098,'#cee0d5',.227,.129,.024);
 canopy(f,A,10.612);
 if(!f.small){
  f.text('summit',A,5.117,7.236,1.161,bronze,.353,.142,.005,0,'sign');
  f.text('coffee',B,5.003,5.733,.653,white,.41,.109,.004,0,'lit');
  const line=pts=>f.stroke(pts.map(([u,v])=>[A+7.236*(u/1080-.5),5.117+1.161*(.5-v/200)]),.512,.057,oak);
  line([[15,151],[139,14],[192,83],[143,144],[126,147],[108,135],[107,114],[116,97],[69,152]]);
  line([[152,106],[131,80],[184,16],[302,152]]);
  line([[171,126],[189,145],[205,147],[219,135],[219,114],[208,97],[257,151]]);
  for(const [u,v] of [[-2.96,3.359],[3.02,3.359],[-4.205,1.53]])label(f,'window',B+u,v,.984,.52,.189);
  label(f,'hours',B+.493,1.62,.347,.464,.212);
  label(f,'time',A+.433,1.766,.393,.662,.221);
  label(f,'number',A+4.124,2.755,.713,.264,.204);
  for(const u of [A-4.187,A-1.741,A+2.124,X-2.58,X+2.479,B-3.749,B-1.916,B+2.156,B+3.94])planter(f,u,.911,u>B-5?1.41:.699);
  for(let i=0;i<4;i++)f.b(A+3.671,.468+i*.14,1.854,.097,'#a35937',i===0? .623:.457,i===0?.479:.073,.012);
  for(const d of [-1,1])f.b(A+3.671+d*.717,.046,.078,.422,iron,.788,.081);
  for(const u of [.315,W-.318])f.pipe(u,H)
 }
}
export function create(T,s,item,m,small=false){
 const f=new House(T,item.edge,s.key,m,small,marks),holes=[];
 function win(x,y,w,h,sash,bars,a=0,split=.7,door=false){
  if(small){f.b(x,y,w,h,gray,.225,.033,0,'glass');return}
  holes.push(f.opening(x,y,w,h,a,{sash,bars,split,trim:null,sill:false,door}));
 }
 const band=(y,h,c,d=.189)=>f.b(f.w/2,y,f.w,h,c,.218,d,.015);
 (s.key==='turquoise-ensemble'?museum:summit)(f,s,win,band);
 if(small)f.b(f.w/2,0,f.w,s.h,s.wall,-.008,.228);
 else f.panel(0,f.w,0,s.h,s.wall,holes);
 return f.finish()
}
