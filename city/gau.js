import {exposedPaving} from './environment/weather.js';
// Горский ГАУ. Local X follows Kirova Street. Positive Z faces the avenue.
import {House} from './parade.js';
import {frame} from './pilot.js';
import marks from './gau-marks.js';
const wall='#f9f4e9',white='#fffcf6',linen='#e7dccc',joint='#b6a797',
 stone='#e9cfaf',sand='#d6b090',trim='#e1ddd5',steel='#69666a',roof='#353541',
 charcoal='#393739',black='#302d31',teal='#007766',glass='#465567';
const levels=[9.68,13.28,16.88,20.48];
const steps=8,deck=1.511,rise=(deck-.033)/steps,run=.37,landing=3.38,stairsWidth=18.07;
const front=landing+steps*run,railOffset=6.47,portal=8.91;
const side=[-1,1];
// The game already owns the granite map. Studio mode has its own continuous floor.
let paving;
export function useCampusPaving(T,map){paving=new T.MeshStandardMaterial({map,roughness:.96});exposedPaving(paving)}
function apron(f,s){
 if(!paving)return;
 const axis=frame(s.edge),w=f.w,g=new f.T.PlaneGeometry(w,1).rotateX(-Math.PI/2);
 const p=g.attributes.position;
 for(let k=0;k<p.count;k++){
  const u=p.getX(k)+w/2;
  const v=p.getZ(k)>.01?30.18-.026*u:.02;
  const [x,z]=axis.at(u,v+.024);
  p.setXYZ(k,u,.055,v);
  g.attributes.uv.setXY(k,x/8,z/8)
 }
 const surface=new f.T.Mesh(g,paving);
 surface.name='gau-forecourt';surface.receiveShadow=true;f.root.add(surface)
}
const palette=new WeakMap();
function campusMaterials(T,m){
 if(!palette.has(m)){
  const glass=new T.MeshStandardMaterial({color:'#3e5474',roughness:1,metalness:0,envMapIntensity:0,emissive:'#0e1821'});
  // Low fill for the shaded entrance, separate from the self-lit sconces.
  function fill(r,g,b){
   const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
   mat.onBeforeCompile=p=>p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float afterDark=0.0;
    #if NUM_HEMI_LIGHTS > 0
      afterDark=1.0-smoothstep(0.18,0.65,hemisphereLights[0].skyColor.b);
    #endif
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(${r},${g},${b})*(1.0+afterDark*${r>.2?'3.65':'1.4'});
   `);
   mat.customProgramCacheKey=()=>[r,g,b].join('/');
   return mat
  }
  palette.set(m,{...m,glass,stone:fill(.009,.013,.024),sign:fill(.31,.41,.42)})
 }
 return palette.get(m)
}
function glazing(f,x,y,w,h,z){
 f.b(x,y,w,h,glass,z,.047,0,'glass')
}
// The podium, rear and ends enclose the original map footprint. Only the front has projecting fins.
function shell(f){
 const T=f.T,w=f.w,c=w/2,d=18.55;
 f.b(c,.005,w,26.584,wall,-d,d-.119);
 f.b(c,26.58,w+.104,.157,roof,-d-.073,d+.864);
 f.b(c,26.737,w+.063,.049,steel,-d-.035,d+.771);
 f.b(c,0,w+.047,1.015,charcoal,-d-.052,d+.161);
 for(const sign of side){
  const u=c+sign*(c-.504);
  f.b(u,.993,1.026,25.884,sand,-.311,1.408);
  f.b(u,26.862,1.147,.122,roof,-.356,1.558);
  f.b(u,.023,1.073,.999,charcoal,-.154,1.273);
  if(!f.small){
   for(let j=0;j<21;j++)f.b(u,1.024+j*1.225,1.015,1.21,j%2?'#e4be93':'#e9c69e',1.084,.055);
   f.b(u-sign*.455,1.027,.073,25.84,'#e4be99',1.116,.069)
  }
  for(const z of [-d+.38,-.58])f.b(u+sign*.45,1.008,.158,25.573,stone,z-.467,.851);
  for(const y of [6.542,8.024,24.246])f.b(u+sign*.478,y,.14,.133,linen,-d,d-.24);
  for(let k=0;k<5;k++){
   const z=-d+2.727+k*3.248;
   for(const y of [1.124,...levels]){
    const h=y<3?4.186:2.297,v=y<3?1.622:2.5;
    f.b(c+sign*c,y,.06,h,glass,z-v/2,v,0,'glass');
    if(f.small)continue;
    const a=c+sign*(c+.055);
    f.b(a,y,.105,h,trim,z-.05,.091);
    f.b(a,y+h-.537,.112,.063,trim,z-v/2,v);
    f.b(a,y-.089,.202,.094,linen,z-v/2-.057,v+.114);
    for(const dir of side)f.b(a,y,.143,h,white,z+dir*(v/2)-.041,.083)
   }
  }
 }
 for(let i=0;i<18;i++){
  const u=1.09+(w-2.18)*(i+.5)/18;
  for(const y of [1.11,...levels,24.31]){
   const h=y<2?4.19:y>24?.626:2.262;
   glazing(f,u,y,2.214,h,-d-.064);
   if(!f.small){
    f.b(u,y,.091,h,white,-d-.122,.102);
    f.b(u,y-.085,2.385,.106,linen,-d-.151,.169);
    if(y<24)f.b(u,y+h-.571,2.235,.072,trim,-d-.103,.095)
   }
  }
 }
}
function offices(f){
 const w=f.w,margin=1.04,pitch=(w-2*margin)/18,c=w/2;
 // Set glazing back from the sill and jambs. No texture, reflection map or false interior.
 f.b(c,8.039,w-2.028,18.534,joint,-.197,.394);
 for(const [y,h] of [[8.111,1.566],[11.995,1.275],[15.595,1.275],[19.195,1.275],[22.795,1.507],[24.969,1.631]]){
  f.b(c,y,w-2.036,h,wall,.181,.552);
  if(!f.small){
   f.b(c,y,w-2.071,.056,linen,.691,.097);
   f.b(c,y+h-.048,w-2.075,.053,white,.705,.092)
  }
 }
 for(let i=0;i<18;i++){
  const x=margin+(i+.5)*pitch;
  for(const y of [...levels,24.31]){
   const tall=y<24,h=tall?2.301:.648;
   glazing(f,x,y,pitch-.027,h,.273);
   f.b(x,y,.084,h,trim,.308,.112);
   if(tall)f.b(x,y+1.754,pitch-.089,.062,trim,.318,.096);
   if(f.small)continue;
   for(const dir of side)f.b(x+dir*(pitch/2-.193),y,.065,h,trim,.319,.273);
   f.b(x,y,pitch-.171,.046,white,.289,.461);
   f.b(x,y+h-.048,pitch-.131,.052,trim,.312,.192)
  }
  if(!f.small){
   for(const y of [8.14,12.009,15.609,19.209,22.805])f.b(x,y,.046,y<9?1.523:y>22?1.473:1.248,white,.719,.049)
  }
 }
 for(let i=1;i<18;i++){
  const x=margin+i*pitch;
  f.b(x,7.982,.387,18.976,linen,.174,1.102);
  f.b(x,7.947,.335,19.056,white,1.247,.167,f.small?0:.013);
  if(!f.small){
   f.b(x,7.914,.351,.089,trim,.687,.707);
   f.b(x,26.983,.376,.052,white,.663,.752);
   f.b(x-.159,8.061,.029,18.842,'#f3eadc',1.409,.018)
  }
 }
 f.b(c,26.541,w-1.785,.083,steel,.453,.451);
 f.b(c,26.624,w-1.803,.125,roof,.512,.422);
}
function podium(f){
 const w=f.w,c=w/2;
 // A separate ribbon of transoms behind the portico.
 f.b(c,6.442,w-2,.243,stone,-.211,1.109);
 glazing(f,c,6.681,w-2.047,1.078,.306);
 f.b(c,7.781,w-2,.335,wall,-.193,.949);
 f.b(c,7.714,w-2,.104,trim,.347,.584);
 f.b(c,6.623,w-2,.111,linen,.315,.639);
 f.b(c,6.452,w-1.97,.127,'#f1dfca',.214,.818);
 for(let i=0;i<=34;i++)f.b(1.053+i*(w-2.106)/34,6.704,.083,1.058,trim,.351,.128);
 for(const dir of side){
  const span=c-portal,u=c+dir*(portal+span/2),start=dir<0?0:w-span;
  f.b(u,.011,span,1.072,charcoal,-.184,1.127);
  f.b(u,1.073,span,5.396,'#ceb89d',-.212,.421);
  const x0=2.083,pitch=3.352,win=1.675;
  let left=0;
  function panel(a,b,y,h,n){
   const x=dir<0?start+a:start+span-b,v=b-a;
   f.b(x+v/2,y,v,h,'#c7aa91',.194,.671);
   if(f.small)return;
   for(let j=0;j<n;j++){
    const hh=h/n,yy=y+j*hh;
    f.b(x+v/2,yy+.005,v-.012,hh-.014,[stone,'#efd9bf','#ebd3b6'][j%3],.85,.057)
   }
  }
  for(let i=0;i<5;i++){
   const t=x0+pitch*i,x=dir<0?t:w-t;
   panel(left,t-win/2,1.067,4.244,4);
   left=t+win/2;
   glazing(f,x,1.067,win,4.246,.396);
   f.b(x,4.478,win,.077,trim,.417,.095);
   f.b(x,1.532,win,.069,trim,.417,.088);
   if(!f.small){
    for(const k of side)f.b(x+k*(win*.5-.047),1.065,.082,4.261,trim,.422,.182);
    f.b(x,1.047,win+.072,.091,linen,.426,.563);
    f.b(x,5.219,win+.055,.087,trim,.338,.505);
    const j=dir<0?x+pitch/2:x-pitch/2;
    f.b(j,4.147,.314,.427,'#8e775f',.904,.13);
    f.b(j,4.187,.247,.342,'#ffe7b3',1.019,.063,0,'lit')
   }
  }
  panel(left,span,1.067,4.244,4);
  for(let i=0;i<10;i++){
   panel(i*span/10,(i+1)*span/10,5.31,1.167,1);
   if(!f.small)f.b(start+span*(i+.5)/10,.011,span/10-.014,1.041,i%2?'#393538':'#403c3d',.921,.049)
  }
 }
}
function doors(f){
 const c=f.w/2;
 f.b(c,.008,2*portal,6.527,'#a48e7a',-.187,.227);
 for(let i=0;i<3;i++){
  const u=c+(i-1)*2.921,b=deck;
  f.b(u,b,2.833,3.682,trim,.035,.149);
  glazing(f,u,b+.082,2.681,3.507,.174);
  for(const k of [-1,0,1])f.b(u+k*1.254,b,.087,2.997,white,.219,.091);
  f.b(u,b+2.944,2.726,.119,white,.215,.126);
  if(!f.small){
   for(const k of side){
    f.b(u+k*.616,b+.053,1.173,.636,trim,.207,.082);
    f.b(u+k*.616,b+.087,1.026,.524,linen,.282,.045);
    f.b(u+k*.616,b+.654,1.146,.092,white,.236,.097);
    f.rod(u+k*.123,b+1.013,u+k*.123,b+1.574,.425,.048,steel);
    for(const dy of [1.035,1.546])f.bar([u+k*.125,b+dy,.259],[u+k*.125,b+dy,.428],.042,steel,6)
   }
  }
 }
 for(const d of side){
  const u=c+d*(portal+4.348)/2;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   f.b(u+(i-1.5)*1.141,deck+j*1.191,1.129,1.178,j?'#d9c4af':'#9a8d84',.022,.106)
  }
  f.b(c+d*8.789,deck,.387,4.902,stone,.084,2.858);
  f.b(c+d*8.241,deck,1.061,4.855,linen,1.21,1.832);
  f.b(c+d*8.241,deck,1.084,1.207,'#9b8c81',1.202,1.856);
  f.b(c+d*8.241,deck+1.193,1.098,.058,'#c7b5a2',1.187,1.901)
 }
 for(let i=0;i<3;i++)f.b(c+(i-1)*2.92,5.206,2.912,1.143,'#deccba',.019,.13);
 // Flat return, recessed downlights and the uninterrupted front for the original lettering.
 f.b(c,6.284,21.885,2.136,'#ddc5ad',.042,3.763);
 f.b(c,6.321,21.922,2.035,'#c9b29f',3.792,.049);
 for(let i=0;i<20;i++)f.b(c+1.096*(i-9.5),6.342,1.09,2.008,i%4===0?'#f3e5d3':'#f6eadb',3.827,.054);
 f.b(c,8.35,22.058,.114,steel,.168,3.79);
 f.b(c,6.27,21.941,.091,linen,3.657,.248);
 if(!f.small){
  for(let i=-3;i<=3;i++){
   const x=c+i*2.166;
   f.b(x,6.233,.346,.076,steel,3.133,.309);
   f.b(x,6.224,.261,.027,'#ffe3ae',3.158,.23,0,'lit')
  }
 }
 f.text('full',c,7.339,18.792,1.687,teal,3.875,.133);
}
function stair(f){
 const c=f.w/2;
 f.b(c,.003,stairsWidth,deck-.003,'#8e7c6f',.024,landing-.024);
 for(let i=0;i<steps;i++){
  const z=landing+i*run,y=deck-i*rise;
  f.b(c,.004,stairsWidth,y-.004,'#73665f',z,run+.002);
  if(!f.small){
   f.b(c,y-.05,stairsWidth+.023,.051,'#b29e8c',z+.019,run-.004);
   for(let j=-5;j<=5;j++)f.b(c+j*1.609,y-.021,.011,.024,'#615653',z+.016,run-.003)
  }
 }
 for(const dir of side){
  const u=c+dir*railOffset;
  const a=[u,deck+1.124,landing+.236],b=[u,.998,front-.115];
  f.bar(a,b,.079,black,9);
  f.bar([u,.993,front-.12],[u,1,front+.261],.077,black,9);
  f.bar([u,deck+1.124,landing-.427],a,.08,black,9);
  for(const k of [0,.5,1]){
   const z=a[2]+(b[2]-a[2])*k,y=a[1]+(b[1]-a[1])*k;
   f.bar([u,y-1.178,z],[u,y,z],.066,black,8)
  }
  f.bar([u,.028,front+.232],[u,1,front+.232],.068,black,8);
  f.bar([u,deck,landing-.391],[u,deck+1.119,landing-.391],.066,black,8)
 }
}
// A double-sided tri-colour with the same wave along every shared band edge.
function flag(f){
 const x=f.w/2-.414,z=3.271;
 f.bar([x,8.404,z],[x,11.081,z],.065,steel,9);
 f.bar([x,11.022,z],[x,11.15,z],.097,'#daac58',8);
 f.b(x,8.45,.215,.112,steel,z-.109,.209);
 const point=(t,v)=>[x+.026+t*1.652,10.971-.726*t+.055*Math.sin(t*5.7)-v*.351,
  z+t*.067+.147*Math.sin(t*7.7+v*.097)*Math.min(t*5,1)];
 const colors=['#fffaf6','#1857b1','#dc282d'],n=f.small?4:20;
 for(let j=0;j<3;j++){
  const p=[];
  for(let i=0;i<n;i++){
   const a=point(i/n,j),b=point(i/n,j+1),c=point((i+1)/n,j+1),d=point((i+1)/n,j);
   p.push(...a,...b,...c,...a,...c,...d,...c,...b,...a,...d,...c,...a)
  }
  const geo=new f.T.BufferGeometry();
  geo.setAttribute('position',new f.T.BufferAttribute(new Float32Array(p),3));
  geo.computeVertexNormals();f.add(geo,colors[j])
 }
}
function crown(f){
 const u=f.w*.799,diam=4.096,x=f.w*.633,w=11.976;
 const y=26.784,base=28.016,z=.211;
 f.text('seal',x,y+diam*.5-.024,diam,diam,'#827f7b',z,.071);
 f.text('letters',u,base+.5*w/marks.letters[0]-.019,w,0,'#006446',z,.186);
 for(const d of side){
  f.b(x+d*.557,y,.147,.147,steel,-.33,.68);
  f.bar([x+d*.557,y+.039,-.754],[x+d*.557,y+.113,z+.02],.068,steel,6)
 }
 f.b(u,base-.075,w+.164,.077,steel,.149,.198);
 f.b(u,y,w+.157,.049,steel,.083,.192);
 for(let i=0;i<=6;i++){
  const v=u-w*.5+w*i/6;
  f.b(v,y,.066,base-y,steel,z-.044,.078);
  f.bar([v,y,-.934],[v,base-.044,z],.054,steel,7);
  if(!f.small){
   f.b(v,y,.175,.057,steel,-1.035,1.356);
   for(const d of side)f.rod(v,base-.026,v+.53*d,y+.016,z+.034,.05,steel)
  }
 }
}
export function create(T,s,L,m,small){
 const f=new House(T,s.edge,s.key,m,small,marks);
 f.materials=campusMaterials(T,f.materials);
 apron(f,s);shell(f);offices(f);podium(f);doors(f);stair(f);flag(f);crown(f);
 // Distant lettering keeps its exact shape. Omit the invisible sides and back.
 if(small){
  const b=f.batches.get('sign');
  let n=0;
  for(let i=0;i<b.normal.length;i+=9)if(b.normal[i+2]>.99){
   for(const a of [b.normal,b.position,b.color])a.copyWithin(n,i,i+9);
   n+=9
  }
  for(const a of [b.normal,b.position,b.color])a.length=n
 }
 return f.finish()
}
// The existing district collider forms the back wall of the recessed entrance.
export function addPhysics(world,shape,s){
 const axis=frame(s.edge),c=axis.width/2,theta=Math.atan2(-axis.dz,axis.dx);
 const block=(u,l,r,w,h,y=0)=>{
  const [x,z]=axis.at(u,(l+r)/2+.024);
  world.createCollider(shape.cuboid(w/2,h/2,(r-l)/2).setTranslation(x,y+h/2,z)
    .setRotation({x:0,y:Math.sin(theta/2),z:0,w:Math.cos(theta/2)}))
 };
 block(c,.015,landing,stairsWidth,deck);
 block(c,0,.323,portal*2,6.28);
 for(let i=0;i<steps;i++)block(c,landing+i*run,landing+(i+1)*run,stairsWidth,deck-i*rise);
 for(const d of side){
  block(c+d*(portal+c)/2,0,.942,c-portal,6.47);
  block(c+d*8.31,.528,3.053,1.204,6.47);
  block(c+d*railOffset,landing-.396,front+.237,.093,2.573)
 }
}
