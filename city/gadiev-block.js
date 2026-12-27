// The two houses share a party wall. Keep the two street corners fixed and
// divide the continuous frontage in the proportions of the supplied elevation.
import {House,attach,iron,slate} from './parade.js';
import {aperture,frame} from './pilot.js';
import {statue,protect} from './gadiev.js';
export const joint=[-128.68,-952.8],inner=[-146.743,-950.438];
const pearl='#e5d7c6',milk='#fff4e1',cream='#f8e6ce',sage='#b7b982',pink='#f1b6a3',
  sand='#f8e0c3',walnut='#643722',bronze='#482e24',peach='#d9907b',shadow='#b89d80';
const artwork=new Map();
function sign(f,id,x,y,w,z,h){
 if(f.small)return;
 const T=f.T;
 if(!artwork.has(id)){
  const img=new Image(),map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const mat=new T.MeshStandardMaterial({map,roughness:.72,alphaTest:.32,emissiveMap:map,emissive:id===7?'#bdb9b4':id<10?'#89847b':'#49433f'});
  img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
  img.src=new URL('../textures/gadiev/'+id+'.png',import.meta.url).href;
  artwork.set(id,mat)
 }
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),artwork.get(id));
 mesh.position.set(x,y,z);mesh.name='gadiev-artwork-'+id;mesh.castShadow=true;f.root.add(mesh)
}
function bands(f,rows,l=-.09,r=f.w+.09){
 for(const [y,h,d,c] of rows)f.b((l+r)/2,y,r-l,h,c,.17,d)
}
function cornice(f,white,corner){
 const H=white?10.96:10.69;
 bands(f,[[4.18,.09,.16,cream],[4.92,.17,.24,milk],[5.09,.075,.29,shadow],[5.165,.12,.27,milk],
  ...(corner?[]:[[5.87,.095,.21,milk]]),[H-1,.12,.16,cream],[H-.84,.1,.23,milk],[H-.5,.14,.26,milk],[H-.36,.16,.34,cream],[H-.2,.105,.45,milk],[H-.095,.12,.48,white?slate:'#763831']],-.19,f.w+.19);
 if(white&&!f.small)for(let i=0,n=Math.round(f.w/.26);i<n;i++)f.b((i+.5)*f.w/n,H-.67,.135,.17,milk,.214,.147);
 for(const x of [0,f.w])f.b(x,0,.22,H-.51,white?cream:sand,.025,.26)
}
function pediment(f,x,y,w,h){
 const shape=[[x-w/2,y],[x,y+h],[x+w/2,y]];
 f.profile(shape,.22,.21,milk);
 f.profile([[x-w*.35,y+.051],[x,y+h*.68],[x+w*.35,y+.051]],.43,.017,shadow);
 f.b(x,y-.07,w,.103,milk,.22,.29);
 f.stroke(shape,.47,.074,milk)
}
function hood(f,x,y,w,d,label=false,metal=false){
 const n=metal?1:9;
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),c=metal?slate:j%2?'#fff5cf':'#ffbf13';
  let Y=y,Z=.21;
  for(let i=1;i<=6;i++){
   const a=i*Math.PI/12,q=y-.39*(1-Math.cos(a)),p=.21+d*Math.sin(a);
   f.add(new f.T.BoxGeometry(w/n+.002,.043,Math.hypot(p-Z,q-Y)+.015).rotateX(Math.atan2(Y-q,p-Z)).translate(u,(Y+q)/2,(Z+p)/2),c);
   Y=q;Z=p
  }
  if(!metal){
   const t=label?.415:.13;
   f.b(u,Y-t,w/n+.002,t+.01,c,Z-.023,.05);
   f.disc(u,Y-t,w/n/2,.081,c,Z-.022,.049)
  }
 }
 if(label)sign(f,5,x,y-.58,w*.85,.26+d,.234);
 for(const s of [-1,1]){
  const u=x+s*(w/2-.052);
  f.bar([u,y-1.08,.232],[u,y-.39,d+.18],.044,metal?iron:'#ae772b',7)
 }
}
function solid(f,x,y,z,rx,ry,rz,c,tilt=0,spin=0){
 const g=new f.T.BufferGeometry(),p=[];
 for(let j=0;j<6;j++)for(let i=0;i<9;i++){
  const v=(u,k)=>{let a=u*Math.PI*2/9,b=(k/6-.5)*Math.PI;return [rx*Math.sin(a)*Math.cos(b),ry*Math.sin(b),rz*Math.cos(a)*Math.cos(b)]};
  p.push(...v(i,j),...v(i+1,j),...v(i+1,j+1),...v(i,j),...v(i+1,j+1),...v(i,j+1))
 }
 g.setAttribute('position',new f.T.BufferAttribute(new Float32Array(p),3));g.computeVertexNormals();
 f.add(g.rotateZ(tilt).rotateY(spin).translate(x,y,z),c)
}
function niche(f,x,holes){
 const shape=aperture(x,1.14,1.15,2.52,.55);holes.push(shape);
 f.profile(aperture(x,1.08,1.32,2.69,.55),-.25,.239,'#928557');
 f.profile(aperture(x,1.095,1.25,2.63,.60),.205,.054,'#dcd2a2',[shape]);
 f.b(x,1.1,1.12,.08,cream,-.23,.54);
 // Draped stone torso, pedestal and shallow bow-shaped grille.
 f.b(x,1.24,.39,.45,pearl,-.145,.305);
 solid(f,x,1.81,.03,.225,.33,.15,milk);
 solid(f,x,2.11,.05,.22,.34,.15,cream,-.08);
 solid(f,x,2.39,.05,.30,.23,.17,milk);
 solid(f,x,2.60,.05,.095,.145,.09,pearl);
 for(const s of [-1,1]){
  solid(f,x+s*.255,2.36,.05,.092,.166,.101,milk,s*.34);
  solid(f,x+s*.118,1.604,.04,.109,.212,.126,milk,s*.09)
 }
 for(let i=0;i<4;i++)solid(f,x,1.84+i*.12,.174,.213,.042,.04,milk,-.36+i*.05);
 for(let i=-2;i<=2;i++)f.rod(x+i*.217,1.23,x+i*.217,1.95,.42-i*i*.028,.032);
 for(let i=-4;i<4;i++){
  const pt=j=>[x+j*.117,1.59+j*j*.014,.42-j*j*.007];
  f.bar(pt(i),pt(i+1),.033,iron,6)
 }
}
function relief(f,x,w,center,corner=false){
 f.b(x,8.48,w+.28,.134,milk,.211,.185);
 f.b(x,8.63,w+.132,.526,'#c7af93',.22,.07);
 for(const s of [-1,1]){
  f.b(x+s*(w/2+.102),8.56,.082,.66,milk,.215,.165);
  for(let j=0;j<3;j++)solid(f,x+s*(.114+.13*j),8.91+.039*j,.316,.067,.135,.048,milk,s*(.42+.34*j));
  if(!corner)f.stroke([[x+s*.441,5.34],[x+s*.224,5.757],[x,5.34]],.346,.067,milk)
 }
 f.disc(x,8.895,.108,.11,milk,.31,.078);
 f.b(x,9.17,w+.375,.127,milk,.214,.236);
 if(center)pediment(f,x,9.33,w+.697,.409)
}
function limoncello(f,side){
 const n=side?6:12,step=(f.w-.78)/n,a=[],b=[];
 for(let i=0;i<n;i++){
  const x=.39+step*(i+.5),w=side?1.19:1.04;
  b.push(f.opening(x,6.031,w,side?2.387:2.368,0,{sash:milk,rim:.084,split:.714}));
  if(side){
   pediment(f,x,9.13,1.72,.408);
   f.b(x,8.57,1.30,.43,milk);f.b(x,8.615,.94,.33,pearl,.304,.081);
   f.b(x,5.31,1.26,.481,cream);f.b(x,5.377,1.074,.34,pearl,.32,.053)
  }else relief(f,x,w,i%3===1);
  if(!side&&i%3===1)niche(f,x,a);
  else if(side&&i===0){
   a.push(f.opening(x,.102,1.224,2.98,0,{sash:cream,split:0,bars:0,rim:.08}));
   f.b(x,.12,1.095,1.18,cream,.081,.069);f.b(x,.26,.803,.86,pearl,.142,.046);
   f.add(new f.T.BoxGeometry(1.76,.083,.9).rotateX(.27).translate(x,3.54,.627),slate)
  }else{
   a.push(f.opening(x,.76,side?1.485:1.291,3.09,0,{sash:bronze,trim:false,split:0,bars:0}));
   hood(f,x,4.041,side?1.797:1.496,side?.89:.59,side)
  }
  if(!side){
   f.b(x,4.36,step-.22,.445,cream);f.b(x,4.427,step-.36,.31,pearl,.307,.045)
  }
 }
 for(let i=0;i<=n;i++){
  const x=.39+i*step;
  f.b(x,5.26,.242,4.55,milk,.22,.16);
  for(const y of [5.29,5.81,8.39,9.16,9.62])f.b(x,y,.347,.136,milk,.262,.194);
  if(!side&&i%3===0)for(let j=0;j<9;j++)f.b(x,5.88+j*.382,.356,.342,pearl,.258,.141)
 }
 f.panel(-.025,f.w+.025,0,4.99,sage,a);f.panel(-.025,f.w+.025,4.99,10.96,pearl,b);
 f.base(side?1.991:0,f.w,.714,'#a8947e');
 if(side)f.base(0,.762,.714,'#a8947e');
 bands(f,[[.687,.072,.149,cream]],side?2.05:0,f.w);
 if(side)sign(f,12,f.w-1.616,5.567,1.39,.441,.674);
 else sign(f,10,.39+step*.5,4.596,1.198,.476,.612)
}
function planter(f,x,z,tree){
 const terra=tree?'#c16b3f':milk;
 for(const [y,t,b,h] of [[.28,.302,.227,.48],[.54,.339,.339,.091],[.603,.29,.29,.04]])
  f.add(new f.T.CylinderGeometry(t,b,h,14).translate(x,y,z),terra);
 if(tree)for(let j=0;j<6;j++)f.add(new f.T.CylinderGeometry(.161-j*.031,.415-j*.046,.595,11).translate(x,.856+.235*j,z),['#3a5522','#53702a','#598128'][j%3])
}
function corner45(f){
 const x=f.w/2;
 const a=f.opening(x,.327,1.725,3.124,0,{sash:bronze,bars:0,split:0,trim:walnut,door:true});
 const b=f.opening(x,5.206,1.718,3.203,0,{sash:milk,trim:milk,split:.743});
 f.panel(-.08,f.w+.08,0,10.96,pearl,[a,b]);
 for(const s of [-1,1]){
  const u=x+s*(x-.315);
  for(let j=0;j<23;j++)f.b(u,.09+j*.418,.585,.384,j<10?shadow:cream,.212,.176);
  f.b(x+1.301*s,.1,.24,3.98,bronze,.212,.255);
  planter(f,x+s*1.651,.967,true)
 }
 f.b(x,3.582,2.935,.652,'#3b271f',.211,.288);
 for(const y of [3.51,4.234])f.b(x,y,3.071,.083,walnut,.257,.351);
 sign(f,6,x,3.91,2.512,.529,.456);
 for(let i=0;i<53;i++){
  const u=i<20?-1.021:i<33?(i-26)*.163:1.021,y=i<20?.449+i*.155:i<33?3.415:.449+(52-i)*.155;
  for(let j=0;j<2;j++)solid(f,x+u+(j-.5)*.167,y,.407,.084,.162,.083,i%3===0?'#84a72c':'#42712a',j?.64:-.64);
  if(i%3!==1)solid(f,x+u+.075*Math.sin(i*15),y,.509,.087,.122,.083,i%2?'#ffcd08':'#ffe333',Math.sin(i))
 }
 f.b(x,4.94,3.63,.213,cream,.19,1.073);
 for(const y of [4.886,5.117])f.b(x,y,3.726,.066,shadow,.19,1.115);
 f.ironwork(x,5.17,3.444,iron,1.235,1.166);
 relief(f,x,1.7,false,true);
 for(const s of [-1,1])f.b(x+1.364*s,5.222,.305,4.35,milk,.24,.167);
 f.b(x,10.96,3.396,.222,cream,.015,.529);
 const arch=aperture(x,11.128,1.051,1.053,.52);
 f.profile(aperture(x,11.128,2.136,1.34,.07),-.026,.465,pearl,[arch]);
 f.arch(x,11.66,1.051,.52,.138,milk,.43,.115);
 for(const s of [-1,1]){
  f.b(x+s*.835,11.102,.314,1.316,milk,.27,.273);
  for(const y of [11.168,11.942,12.285])f.b(x+s*.835,y,.461,.125,cream,.292,.336)
 }
 pediment(f,x,12.469,2.638,.386)
}
function parapet(f,x,w){
 const profile=k=>[[x-w/2+k,10.631],[x-w/2+k,11.09-k],[x-w*.19+k,11.09-k],[x-w*.19+k,11.352-k],[x+w*.19-k,11.352-k],[x+w*.19-k,11.09-k],[x+w/2-k,11.09-k],[x+w/2-k,10.631]];
 f.profile(profile(0),.005,.34,milk);f.profile(profile(.126),.342,.038,peach);
 f.stroke(profile(0).slice(1,-1),.406,.105,milk)
}
function april(f,side){
 // The deep rear section on Nikitina continues as the courtyard wing.
 const W=side?18.45:f.w,n=side?6:8,step=(W-1.11)/n,lo=[],hi=[];
 for(let i=0;i<n;i++){
  const x=.555+step*(i+.5),light=side?i<2:i===7;
  hi.push(f.opening(x,6.061,side?1.504:1.311,2.654,.16,{sash:light?milk:bronze,trim:milk,rim:.098,split:.707}));
  f.b(x,5.419,step*.628,.286,cream,.216,.081)
 }
 for(let i=0;i<=n;i+=2){
  const u=.555+step*i;
  f.b(u,5.25,.394,4.393,cream,.212,.156);
  for(const y of [5.305,5.921,9.359])f.b(u,y,.531,.161,milk,.218,.221);
  f.b(u,.414,.373,4.473,sand,.221,.095);
  if(i===2||i===n-2)parapet(f,u+(i===2?-1:1)*step,step*1.49)
 }
 f.panel(-.054,W+.012,4.983,10.69,pink,hi);
 for(let i=0;i<4;i++){
  const x=side?[2.942,7.621,10.81,15.55][i]:.555+step*(1+2*i);
  const door=!side&&i%2===0,y=door?.216:.546,w=side?[3.481,2.051,2.051,3.481][i]:step*1.62;
  lo.push(f.opening(x,y,w,4.049-y,0,{sash:walnut,trim:false,split:side?.76:.812,bars:side?0:2,door:false}));
  if(door){
   f.b(x,2.591,w-.09,.093,walnut,.094,.084);
   f.b(x,y,w-.11,.113,walnut,.102,.056);
   f.rod(x+w*.126,.987,x+w*.126,1.466,.204,.044,'#c7a364');
   f.b(x,.036,w+.348,.18,cream,.015,.698,.01);
   if(!i)for(const d of [-1,1])planter(f,x+d*(w/2-.133),.743,false)
  }else{
   f.base(x-w/2,x+w/2,.477,'#bfac9a');f.b(x,.449,w+.099,.094,cream,.169,.158)
  }
  if(!side)for(const d of [-1,1])f.b(x+d*w/6,3.199,.068,.8,walnut,.095,.075);
  if(side?i===0:i!==1){
   const id=side?8:[7,0,8,9][i],width=id===7?2.36:id===8?2.086:2.859;
   // Recessed fascia with the original transparent sign above each shop.
   f.b(x,4.273,w+.112,.601,id===7?'#b2987d':'#c8af97',.221,.042);
   sign(f,id,x,4.559,width,.329,id===7?.413:id===8?.456:.577)
  }
 }
 f.panel(-.045,W+.024,0,4.983,sand,lo);
 for(let i=0;i<5;i++){
  let x=side?[.55,5.532,9.196,12.85,17.92][i]:.555+step*i*2;
  f.b(x,0,side?1.062:step*.375,.441,'#bbaa99',.212,.064)
 }
 sign(f,side?13:11,W-(side?.545:.531),side?3.322:3.458,side?1.008:.821,.409,side?.362:.425);
 if(side){
  f.drain(.141,10.708,walnut);
  const extra=[],r=f.w-W;
  for(let i=0;i<5;i++){
   const x=W+r*(i+.5)/5;
   for(const y of [1.124,6.081])extra.push(f.opening(x,y,1.266,2.461,.12,{sash:milk,rim:.083}));
  }
  f.panel(W,f.w+.024,0,10.69,cream,extra);f.base(W,f.w,.588,'#ad9c8b');
  f.drain(W+.152,10.71,walnut)
 }else for(const x of [.093,W*.5,W-.092])f.drain(x,10.689,walnut)
}
function corner47(f){
 const x=f.w/2;
 const a=f.opening(x,1.18,2.132,2.841,0,{sash:walnut,split:.769,bars:0}),
 b=f.opening(x,5.192,1.41,3.291,.167,{sash:milk,split:.719});
 f.panel(-.055,f.w+.055,0,10.69,cream,[a,b]);f.base(0,f.w,.437,shadow);
 f.b(x,5,2.923,.181,milk,.125,1.056);
 for(const h of [5.18,6.24])f.b(x,h,2.73,.053,iron,1.118,.07);
 for(let i=-6;i<=6;i++)if(i)f.b(x+i*.225,5.18,.032,1.064,iron,1.13,.041);
 f.loop(x,5.71,.161,.399,.025,iron,1.143,.044,'metal');
 f.add(new f.T.BoxGeometry(3,.076,1.194).rotateX(.209).translate(x,8.898,.723),slate);
 hood(f,x,4.578,3.017,1.106,false,true);
 for(const s of [-1,1]){
  const u=x+s*1.347;
  f.b(u,5.171,.053,3.614,iron,1.135,.059);
  for(const y of [5.213,6.24])f.b(u,y,.046,.054,iron,.215,.956);
  f.b(u,.03,.325,1.059,cream,.216,.441);
  f.add(new f.T.BoxGeometry(.334,.677,1.122).rotateX(.387).translate(u,.529,1.112),cream);
  f.b(u,.025,.342,.601,cream,1.494,.18);
  f.add(new f.T.BoxGeometry(.359,.084,1.216).rotateX(.387).translate(u,.876,1.114),milk)
 }
 for(let j=0;j<4;j++)f.b(x,.035,2.397,.156+j*.164,'#ad9b89',.183,1.37-j*.311)
}
export function create(T,s,L,m,small){
 const white=s.key==='mira45',build=(e,k)=>new House(T,e,k,m,small);
 const f=build(s.edge,s.key),corner=build(L.sides[0],s.key+'-corner'),g=build(L.sides[1],s.key+'-side');
 if(small){
  f.distant(0,f.w,s.h,s.wall,s.bays);g.distant(0,g.w,s.h,s.wall,white?6:11);
  corner.distant(0,corner.w,s.h,cream,1);
  if(white)corner.b(corner.w/2,s.h,2.16,1.41,milk)
 }else{
  if(white){limoncello(f,false);limoncello(g,true);corner45(corner)}
  else{
   april(f,false);april(g,true);corner47(corner);
   const monument=statue(T);f.root.updateMatrixWorld(true);
   monument.applyMatrix4(f.root.matrixWorld.clone().invert());f.root.add(monument)
  }
  for(const a of [f,corner,g])cornice(a,white,a===corner)
 }
 attach(f,corner);attach(f,g);return f.finish()
}
export function addPhysics(world,shape,s){
 const corner=frame(s.wrappedEdges[0]);
 function block(a,u,d,w,l){
  const [x,z]=a.at(u,d),rot=Math.atan2(a.nx,a.nz);
  world.createCollider(shape.cuboid(w/2,.57,l/2).setTranslation(x,.57,z).setRotation({x:0,y:Math.sin(rot/2),z:0,w:Math.cos(rot/2)}))
 }
 if(s.key==='mira45')for(const s of [-1,1])block(corner,corner.width/2+s*1.651,.967,.571,.559);
 else{
  block(corner,corner.width/2,.90,3.01,1.52);
  const a=frame(s.edge);
  for(const s of [-1,1])block(a,.555+(a.width-1.11)/8*(1+s*.81)-s*.133,.743,.51,.51);
  protect(world,shape)
 }
}
