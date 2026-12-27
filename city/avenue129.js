import {House,iron as dark,ivory as white,gold,seq} from './parade.js';
import {frame} from './pilot.js';
import {marks} from './marks129.js';
const cache=new Map(),stone='#e8d6ba',shade='#918276',green='#436658',tile='#235c4c',red='#aa5440',clay='#dda859',wood='#473331',roof='#55535a';
export function physics(world,S,s){
 const axis=frame(s.edge),a=-Math.atan2(axis.dz,axis.dx)/2;
 function solid(u,w,z,d){const [x,v]=axis.at(u,z);world.createCollider(S.cuboid(w/2,.72,d/2).setTranslation(x,.72,v).setRotation({x:0,y:Math.sin(a),z:0,w:Math.cos(a)}))}
 if(s.key==='dom-byta')solid(axis.width/2,9,1.38,2.4)
 if(s.key==='imperial'||s.key==='pharmacy-17')for(let k of [-1,1])solid(s.key==='imperial'?axis.width/2+2.53*k:15.15+1.94*k,.23,1.84,.23)
}
export function create(T,s,item,m,small=false){
 const group=new T.Group();
 [item.edge,...(s.extra||[])].forEach((edge,i)=>group.add(face(T,s,{edge},m,small,i)));
 return group
}
function face(T,s,item,m,small,part){
 const f=new House(T,item.edge,s.key,m,small,{}),b=f.b.bind(f),bar=f.bar.bind(f),rod=f.rod.bind(f),W=f.w,X=W/2,H=s.h,holes=[];
 function sign(id,x,y,z,w,lit=false){
 if(small)return;
 const [ratio,data]=marks[id];
 if(!cache.has(id)){
 const img=new Image(),tex=new T.CanvasTexture(img);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=16;
 const mat=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.085,roughness:.92,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:lit?.48:.23});
 img.onload=()=>{tex.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
 img.src='data:image/svg+xml;base64,'+data;cache.set(id,mat)}
 const geo=new T.PlaneGeometry(w,w*ratio);
 const plane=new T.Mesh(geo,cache.get(id));plane.name='mark129-'+id;plane.position.set(x,y,z);f.root.add(plane);return plane}
 function tube(x,y,z,r,h,c,t=r,n=16){f.add(new T.CylinderGeometry(t,r,h,n).translate(x,y+h/2,z),c)}
 const wall=s.wall,cream='#fff0d6',copper='#853c31',both=[-1,1],wine='#803639',blue='#243d92',metal='#536578';
 const band=(y,h,c,d=.2)=>b(X,y,W,h,c,.218,d);
 function win(x,y,w,h,c=wood,door=false,a=0,trim=null,bars=1){
 holes.push(f.opening(x,y,w,h,a,{sash:c,door,trim,bars,split:.73}));
 if(!door)b(x,y-.105,w+.2,.107,c,.19,.207)
 }
 function balcony(x,y,w,c=dark,z=1.85,h=.99){
 b(x,y-.21,w+.22,.22,cream,.19,z,.018);b(x,y-.04,w+.25,.055,shade,.19,z+.05);
 for(let v of [0,.16,h-.14,h]){
 b(x,y+v,w,.045,c,z,.057);
 for(let k of both)b(x+k*w/2,y+v,.048,.045,c,.21,z-.16)}
 let n=Math.ceil(w/.6);
 for(let i=0;i<=n;i++){
 let u=x-w/2+i*w/n;b(u,y,.045,h,c,z,.044)
 if(i===n||small)continue;
 u+=.5*w/n;f.loop(u,y+h/2,.22,.31,.029,c,z,.034);
 for(let k of both)f.loop(u+k*.128,y+h/2,.082,.10,.024,c,z,.034);
 f.disc(u,y+h/2,.055,.086,c===dark?gold:c,z,.067)}
 }
 function cornice(y,c=cream){band(y-.51,.105,c,.21);band(y-.29,.2,c,.4);band(y-.08,.09,roof,.49);
 if(!small)seq(Math.floor(W/.39),i=>b(i*.39+.19,y-.43,.165,.163,c,.23,.26))}
 function pil(x,y,h,c,w=.39){
 b(x,y,w,h,c,.22,.16);for(let v of [y,y+h-.215])b(x,v,w+.15,.215,c,.23,.245);
 if(!small)b(x,y+.3,w*.47,h-.6,cream,.375,.039)}
 function ped(x,y,w,h,c){
 const p=[[x-w/2,y],[x-w/2,y+h*.51],[x,y+h],[x+w/2,y+h*.51],[x+w/2,y]];
 f.profile(p,-1.62,2.01,c);
 for(let k of both){rod(x,y+h,x+k*w/2,y+h*.51,.42,.18,cream);rod(x,y+h+.13,x+k*w/2,y+h*.51+.13,.45,.092,roof)}
 }
 function dome(x,y,r,z,c){
 for(let j=0;j<6;j++){let a=j*Math.PI/12,l=a+Math.PI/12;tube(x,y+r*.73*Math.sin(a),z,r*Math.cos(a),r*.73*(Math.sin(l)-Math.sin(a)),c,r*Math.cos(l),20)}
 if(!small)seq(14,i=>{let a=i*Math.PI/7;for(let j=0;j<5;j++){
 const pt=k=>[x+r*Math.cos(a)*Math.cos(k*.3),y+r*.73*Math.sin(k*.3),z+r*Math.sin(a)*Math.cos(k*.3)];bar(pt(j),pt(j+1),.039,cream,5)}})
 }
 function glass(){
 const n=part?18:14;
 for(let j=0;j<13;j++)b(X,.47+j*1.3,W,1.3,['#285577','#376b93','#5085ad','#73aada','#95c9ed'][Math.floor(j/3)],0,.17);
 for(let i=0;i<=n;i++){let x=i*W/n;b(x,.44,.068,17,metal,.17,.113);if(i%3===0)b(x+.145,.44,.042,17,metal,.17,.107)}
 for(let j=0;j<14;j++)b(X,.46+j*1.3,W,.051,metal,.17,.101);
 b(X,0,W,.48,shade,0,.36);band(H-.16,.16,metal);
 if(part)return;
 for(let j=0;j<5;j++)b(X,.115*j,9,.12,stone,0,3.2-.35*j);
 f.profile([[.03,0],[4.5,0],[4.5,.57]],.31,1.75,shade);
 b(X,.57,5,3.3,metal,.27,.15);
 seq(4,i=>{let x=X-1.8+1.2*i;b(x,.64,1.12,2.96,wood,.42,.08);b(x,.76,1,2.72,'#234055',.5,.02);b(x+.46,1.55,.032,.6,cream,.54,.07)});
 b(X,3.78,10.4,.85,'#b3b9c1',.15,3.55,.025);b(X,3.71,10.4,.09,metal,.17,3.55);
 seq(8,i=>b(X-4.55+i*1.3,3.8,.025,.78,shade,3.706,.02));
 for(let k of both)b(X+k*3.94,.53,.58,3.22,'#ac9783',1.81,.67)
 }
 function shop(){
 const corner=part===2,n=corner?3:part?8:5,d=W/n;
 band(0,.29,shade);band(5.01,.16,copper);cornice(H);
 for(let i=0;i<n;i++){
 let x=d*(i+.5),entry=corner&&i===1;
 win(x,entry?.23:.39,d*.74,entry?3.07:3.72,dark,entry,entry?0:.93,entry?copper:wall);
 win(x,5.63,d*.66,3.48,cream,false,0,copper,corner?1:2);
 pil(i*d+.13,5.19,4.61,wall,.29);
 if(entry)sign('letual',x,3.96,.437,2.7,true);
 else if(!part||corner||i>=6){
 let r=d*.402;
 f.profile([[x-r,3.13],...seq(25,j=>[x-r*Math.cos(j*Math.PI/24),3.29+.98*Math.sin(j*Math.PI/24)]),[x+r,3.13]],.31,.91,blue);
 b(x,3.25,2*r,.033,'#668bce',1.22,.025);sign('letual',x,3.63,1.248,r*1.27,true);
 if(!small)seq(10,j=>f.disc(x-r+(j+.5)*r*.2,3.15,r*.1,.096,blue,1.193,.046))
 }
 if(!small){for(let j=0;j<7;j++)b(i*d+.12,.41+j*.62,.44,.083,copper,.218,.088);
 if(i>0){for(let k of both)f.disc(i*d+.13+k*.097,8.52,.083,.194,white,.399,.034);
 rod(i*d+.13,8.43,i*d+.13,7.22,.4,.051,white)}}
 }
 if(corner){
 balcony(X,5.26,W-.1,white,1.64);
 for(let i=0;i<4;i++){let x=i*d;bar([x,3.73,.34],[x,5.04,1.66],.24,shade);b(x,4.86,.42,.18,stone,.27,1.55)}
 b(X,10.1,W,2.5,wall,-2,2.24);
 seq(3,i=>{let x=d*(i+.5);f.disc(x,12.41,d*.49,.99,wall,-.15,.49);f.disc(x,12.38,d*.413,.737,cream,.39,.085);
 b(x,11.65,d,.29,copper,.27,.2);seq(3,j=>b(x+(j-1)*.66,10.53,.47,1.03,metal,.25,.04));pil(i*d+.13,9.98,2.84,wall,.4)});
 tube(X,12.31,-3.22,3.65,1.22,copper);dome(X,13.53,3.65,-3.22,'#929cad');tube(X,16.10,-3.22,.88,.18,gold);
 seq(12,i=>tube(X+Math.cos(i*.524)*.8,16.27,-3.22+Math.sin(i*.524)*.8,.045,.36,gold))
 }
 if(part===1){dome(W-1.4,H,1.63,-1.1,'#929cad');balcony(6,5.27,4.23,cream,1.15)}
 if(!part){sign('15',d,3.36,.51,.51);ped(W-d/2,H-.09,d,1.58,wall)}
 }
 function pharmacy(){
 band(4.73,.19,cream);band(4.97,.057,white);cornice(H);
 for(let x of [.19,3.54,6.99,13.04,W-.2])pil(x,4.96,4.64,cream,.33);
 for(let x of [5.26,15.2]){
 ped(x,H-.1,3.92,1.71,wall);f.loop(x,H+.25,.714,.714,.21,cream,.4,.18);f.disc(x,H+.25,.504,.504,dark,.413,.023);
 b(x,H+1.04,.7,.81,cream,.27,.25);b(x,H+1.15,.42,.49,wall,.52,.025)}
 for(let [x,w] of [[1.87,1.42],[4.4,1.09],[6.05,1.09],[9.11,3.19],[11.98,1.31],[14.28,1.32],[16.19,1.29]]){
 win(x,5.75,w,3.32,cream,false,w<2?.214:0,cream,w>2?3:1);b(x,5.21,w,.24,cream)}
 win(1.86,.11,2.77,3.85,dark,false,.66,null,3);win(4.45,.21,1.25,3.21,wood,true);win(6.11,.63,1.16,2.79,white);
 sign('17',3.56,3.01,.36,.48);
 for(let x of [8.14,10.05,11.96,14.18,16.18]){
 let door=x===14.18;win(x,door?.19:.61,1.55,door?3.43:2.99,door?cream:dark,door);
 if(!small)seq(11,i=>{let u=x-.79+i*.158,h=.24+.71*Math.pow(Math.cos(i*.63),4);
 f.disc(u,3.64,.173,.123,i%2?'#507739':'#719441',.36,.127);
 for(let j=0;j<5;j++)f.disc(u+.034*Math.sin(j*3),3.61-h*j/5,.085-j*.011,h*.156,j%2?'#f0ad17':'#ffd444',.46,.128)})
 }
 sign('pharmacy',10.06,4.237,.36,5.73,true);
 balcony(15.15,5.03,4.24,dark,1.86,1.32);
 for(let k of both){tube(15.15+k*1.94,.04,1.84,.106,8.85,dark);tube(15.15+k*1.94,4.57,1.84,.16,.29,gold)}
 const arc=seq(19,i=>[15.15-2.27*Math.cos(i*Math.PI/18),8.83+1.04*Math.sin(i*Math.PI/18)]);
 f.profile([...arc,...arc.slice().reverse().map(([x,y])=>[x,y-.068])],.22,1.94,shade);
 for(let z of [.53,1.31,2.16])f.stroke(arc,z,.061,dark);
 for(let i of [0,4,9,14,18])bar([...arc[i],.22],[...arc[i],2.17],.049,dark);
 b(13.13,3.92,.17,.48,white,.24,1.42);
 if(!small){
 sign('cross',13.13,4.17,1.669,.411,true);
 for(let k of both)sign('side',13.13+k*.091,4.16,.95,1.39).rotation.y=k*Math.PI/2}
 }
 function hotel(){
 const step=W/17,ochre='#cb884f';
 cornice(H,stone);band(4.14,.11,ochre);band(4.93,.155,cream);band(9.31,.1,ochre);
 for(let i=0;i<17;i++){
 let x=step*(i+.5),end=i<2||i>14,door=i===8||i===1,gate=i===6,w=gate?1.98:1.28;
 win(x,door||gate?.15:.64,w,door||gate?3.73:3.24,gate?dark:wood,door,gate?.24:0,null,gate?6:1);
 win(x,5.64,1.35,3.14,wood,false,0,stone);
 for(let k of both){let a=(step-w)*.5;b(x+k*(step-a)/2,0,a,.58,shade,.211,.12);
 for(let j=0;j<5;j++)b(x+k*(step-a)/2,.81+j*.68,a,.245,wine,.212,.086)}
 b(x,3.84,.268,.268,cream,.23,.123);
 if(!small){
 b(x,5.21,1.27,.20,ochre,.224,.082);
 for(let k of both){rod(x,5.18,x+k*.54,5.37,.334,.061,cream);rod(x,8.98,x+k*.54,9.21,.346,.083,cream)}
 f.disc(x,9.06,.107,.146,white,.345,.051);f.disc(x,5.29,.129,.114,cream,.334,.04)}
 if(end||i>=6&&i<=10)pil(i*step+.035,5.13,4.21,ochre,.26)
 }
 for(let x of [step,W-step]){
 ped(x,H-.1,step*2,1.58,wall);
 seq(3,i=>b(x+(i-1)*.68,H+.04,.41,.72-Math.abs(i-1)*.14,metal,.397,.036))}
 b(X,9.93,step*5,3.21,wall,-5.95,6.19);
 b(X,12.95,step*5+.27,.22,cream,-6,6.51);
 seq(5,i=>{let x=X+(i-2)*step;b(x,10.35,1.49,2.33,cream,.234,.139);
 seq(3,j=>b(x+.46*(j-1),10.48,.395,2.05,wood,.373,.05));
 seq(3,j=>b(x+.46*(j-1),10.56,.31,1.88,metal,.424,.032));
 f.disc(x,12.81,.15,.13,cream,.39,.09)});
 tube(X,13.12,-2.61,2.56,.86,metal);dome(X,13.98,2.56,-2.61,'#888897');
 ped(X,12.86,4.05,1.07,wall);f.loop(X,13.39,.468,.468,.11,cream,.42,.1);f.disc(X,13.39,.291,.291,ochre,.49,.09);
 balcony(X,5.17,5.44,dark,1.87,1.25);balcony(X,10.28,2.75,dark,1.18,.92);
 for(let k of both){tube(X+k*2.53,0,1.84,.122,4.97,stone);for(let y of [.05,4.68])tube(X+k*2.53,y,1.84,.212,.29,cream)}
 b(X,3.92,.05,.97,dark,1.32,.05);tube(X,3.54,1.36,.126,.42,gold,.191,6);
 sign('restaurant',step*1.38,4.577,.386,5.65,true);sign('19',.305,3.25,.354,.443);
 sign('imperial',X+9.54,4.58,.386,3.49,true);sign('hotel',X,3.31,.257,1.19)
 }
 if(small&&s.key!=='dom-byta'){
 f.distant(0,W,H,wall,s.key==='imperial'?17:Math.round(W/3),cream,wood);
 if(s.key==='letual'){
 if(part===2){b(X,H,W,2.93,wall,-2,2.3);dome(X,13.53,3.65,-3.22,'#929cad');b(X,5,W,.2,cream,0,1.7)}
 if(part!==1)band(3.21,.69,blue,1.05)
 }else if(s.key==='imperial'){
 b(X,10,10.75,3.18,wall,-6,6.3);dome(X,13.16,2.56,-2.61,metal);
 for(let i=-2;i<=2;i++)b(X+i*2.15,10.4,1.33,2.4,metal,.32,.04);
 for(let x of [2.15,W-2.15])ped(x,H,4.3,1.55,wall)
 }else for(let x of [5.26,15.2])ped(x,H,3.92,1.71,wall);
 return f.finish()
 }
 if(s.key==='dom-byta')glass();
 else{
 if(s.key==='letual')shop();else if(s.key==='imperial')hotel();else pharmacy();
 f.panel(0,W,0,H,wall,holes)}
 return f.finish()
}
