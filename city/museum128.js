import {House,iron as dark,ivory as white,gold,seq} from './parade.js';
import {frame} from './pilot.js';
import {marks} from './marks128.js';
const cache=new Map(),stone='#e8d6ba',shade='#918276',green='#436658',tile='#235c4c',red='#aa5440',clay='#dda859',wood='#473331',roof='#55535a';
export function physics(world,S,s){
 const axis=frame(s.edge),a=-Math.atan2(axis.dz,axis.dx)/2;
 function solid(u,w,z,d){const [x,v]=axis.at(u,z);world.createCollider(S.cuboid(w/2,.72,d/2).setTranslation(x,.72,v).setRotation({x:0,y:Math.sin(a),z:0,w:Math.cos(a)}))}
 if(s.key==='park128')for(let k of [-1,1]){solid(axis.width/2+k*10.15,16,.22,.59)}
 if(s.key==='museum-brick'){solid(9,10.6,1.05,1.62);solid(17.25,2.4,.51,1.45)}
 if(s.key==='museum-stone')for(let a of [-1,1])solid(axis.width/2+a*4.65,.18,2.25,.18)
}
export function create(T,s,item,m,small=false){
 const f=new House(T,item.edge,s.key,m,small,{}),b=f.b.bind(f),bar=f.bar.bind(f),rod=f.rod.bind(f),W=f.w,X=W/2,H=s.h,holes=[];
 function sign(id,x,y,z,w,lit=false){
 if(small)return;
 const [ratio,data]=marks[id];
 if(!cache.has(id)){
 const img=new Image(),tex=new T.CanvasTexture(img);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=16;
 const mat=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.085,roughness:.92,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:lit?.89:.29});
 img.onload=()=>{tex.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
 img.src='data:image/svg+xml;base64,'+data;cache.set(id,mat)}
 const geo=new T.PlaneGeometry(w,w*ratio,id==='cafe'?32:1);
 if(id==='cafe'){
 const attr=geo.attributes.position;
 for(let i=0;i<attr.count;i++){
 const a=attr.getX(i)/1.51;
 attr.setXYZ(i,1.51*Math.sin(a),attr.getY(i),1.51*(Math.cos(a)-1))
 }
 geo.computeVertexNormals()}
 const plane=new T.Mesh(geo,cache.get(id));plane.name='mark128-'+id;plane.position.set(x,y,z);f.root.add(plane)}
 function tube(x,y,z,r,h,c,t=r,n=16){f.add(new T.CylinderGeometry(t,r,h,n).translate(x,y+h/2,z),c)}
 function ball(x,y,z,r,c){for(let i=0;i<6;i++){let a=i*Math.PI/6; tube(x,y-r*Math.cos(a),z,r*Math.sin(a),r*(Math.cos(a)-Math.cos(a+Math.PI/6)),c,r*Math.sin(a+Math.PI/6),10)}}
 function win(x,y,w,h,c,door=false){
 if(small){b(x,y,w,h,c,.218,.04);b(x,y+.075,w-.15,h-.15,'#96acb9',.26,.025,0,'glass');return}
 holes.push(f.opening(x,y,w,h,0,{sash:c,trim:null,split:.75,door}));
 if(door){for(let a of [-1,1])rod(x+a*.113,y+1,x+a*.113,y+1.53,.252,.038,gold);b(x,y,w,.18,c,.161,.08)}
 else b(x,y-.092,w+.15,.09,shade,.21,.205)}
 function garden(x,z){tube(x,.09,z,.26,.56,wood,.37);tube(x,.61,z,.38,.07,gold);tube(x,.67,z,.035,.68,wood);ball(x,1.38,z,.43,'#629043');ball(x-.12,1.59,z,.276,'#89ac47')}
 function fence(x,y,z,w,h,c,n){
 for(let dy of [0,h])b(x,y+dy,w,.059,c,z,.066);
 for(let i=0;i<=n;i++){let u=x-w/2+w*i/n;b(u,y,.035,h,c,z,.038);if(!small&&i%2===0)tube(u,y+h+.05,z,.07,.155,c,.003,5)}}
 function park(){
 // Retain a clear walk from the boulevard through the two pavilions.
 b(X,.006,36.64,.073,'#c9b29b',-.56,7.88);
 b(X,.01,4.35,.067,'#c9b29b',-5.3,5.47);
 for(let k of [-1,1])for(let i=0;i<4;i++)b(X+k*10,.081+i*.001,16,.014,stone,.95+i*1.69,.062);
 
 for(const k of [-1,1]){
 const at=d=>X+k*d;
 b(at(3.92),.04,3.8,.56,shade,-3.15,3.62);
 b(at(3.92),.58,3.94,.13,stone,-3.21,3.77);
 b(at(3.92),.7,3.76,3.19,white,-3.08,3.45);
 for(let j=0;j<3;j++){
 let u=at(2.69+1.15*j),h=[9.48,7.23,5.48][j];
 b(u,2.75,1.28,h-2.75,white,-2.81,3.23);b(u,h-.18,1.38,.21,stone,-2.86,3.39);
 b(u,3.55,.91,h-3.49,white,.41,.14);
 if(!small)for(let l=-3;l<=3;l++)b(u+l*.124,3.71,.078,h-3.87,white,.55,.067);
 b(u,h-.73,.29,.88,stone,.59,.22);tube(u,h+.11,.705,.128,.16,dark);ball(u,h+.5,.71,.302,'#ffecaa')}
 const arch=(w)=>[[at(2.23),.88],[at(2.23),.88+w],...seq(17,i=>[at(2.23+w*Math.sin(i*Math.PI/32)),.88+w*Math.cos(i*Math.PI/32)])];
 for(let [w,z,c] of [[2.81,.43,stone],[2.68,.56,white],[2.56,.68,dark],[2.44,.74,'#2b3541']])f.profile(arch(w),z,.09,c);
 sign(k<0?'donuts':'plov',at(3.235),1.81,.855,k<0?1.78:1.75,true);
 sign('year',at(k<0?5.255:2.99),k<0?1.17:4.03,.664,.674);
 b(at(12),0,12.78,.52,'#b3a797',-.52,.81);b(at(12),.51,12.88,.124,white,-.57,.96);
 fence(at(8),.64,-.03,4.78,2.75,dark,23);fence(at(16.74),.64,-.03,3.38,2.75,dark,16);
 b(at(12.72),.6,4.92,5.02,stone,-.46,.75);b(at(12.72),5.58,5.08,.14,white,-.51,.88);
 for(let i of [-1,1]){b(at(12.72+i*2.18),1.45,.34,4.51,stone,.26,.28);b(at(12.72+i*2.18),5.87,.47,.16,white,.21,.39)}
 if(k<0){sign('verse',at(12.72),3.88,.315,3.44);b(at(12.72),1.58,1.23,.69,gold,.3,.06)}
 else{
 sign('park',at(12.72),2.56,.32,3.84);
 const head=(p,z,c)=>f.profile(p.map(([a,v])=>[at(12.72)+a,4.41+v]),z,.09,c)
 head([[-.59,.23],[-.47,.56],[-.23,.75],[.23,.72],[.48,.57],[.63,.32],[.56,-.1],[.39,-.33],[.56,-.51],[-.28,-.85],[-.3,-.56],[-.54,-.54],[-.64,-.24],[-.59,-.12],[-.78,-.05],[-.61,.14]],.3,'#80503b');
 head([[-.55,.39],[-.29,.73],[.22,.69],[.54,.48],[.61,.14],[.42,-.19],[.12,-.14],[.04,.24],[-.33,.4]],.402,'#573a30');
 head([[-.61,-.19],[-.38,-.09],[.13,.14],[.25,-.2],[-.19,-.52],[-.47,-.67],[-.63,-.43]],.408,'#684130');
 f.disc(at(12.72)+.11,4.45,.098,.143,'#ad7653',.51,.05);
 f.disc(at(12.72)-.437,4.50,.055,.033,'#291c1b',.504,.035);
 rod(at(12.72)-.66,4.224,at(12.72)-.37,4.25,.542,.031,'#c68b5c');
 for(let i=0;i<5;i++){
 let u=at(12.72)-.45+i*.115;
 rod(u,4.07+i*.052,u+.046,3.83+i*.078,.541,.026,'#926040')}
 rod(at(12.72)-.56,4.57,at(12.72)-.32,4.59,.51,.055,wood);
 for(let i=0;i<4;i++)rod(at(12.72)-.29,5.04-i*.07,at(12.72)+.36,4.88-i*.092,.515,.027,'#986447')}
 for(let j=0;j<3;j++){let u=at(16.9+.54*j);b(u,.62,.56,2.84+j*.52,white,-.43,.93);b(u,3.45+j*.52,.6,.11,stone,-.48,1.02)}
 }
 }
 function cafe(){
 // Continuous low podium on the mapped outline. The two galleries share a wall.
 const axis=frame(item.edge),local=([x,z])=>[(x-axis.a[0])*axis.dx+(z-axis.a[1])*axis.dz,(x-axis.a[0])*axis.nx+(z-axis.a[1])*axis.nz-.024];
 const slab=(points,y,h,c)=>{
 const sh=new T.Shape();points.forEach(([u,v],i)=>sh[i?'lineTo':'moveTo'](u,-v));
 f.add(new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,y,0),c)};
 const ring=item.polygons[0][0].map(local);
 slab(ring,0,4.24,red);slab(ring,4.24,.15,roof);
 const end=ring.findIndex(p=>Math.abs(p[0]-52.25)<.2&&Math.abs(p[1])<.5);
 const wing=[[W,-.2],...ring.slice(end,end+3),[W,-26]];
 slab(wing,4.24,9.68,stone);slab(wing,13.92,.17,roof);
 const wall=[[0,.05],[18.54,.05],[18.54,H-.19],[0,4.5]];
 f.profile(wall,-10,10.25,red);
 f.profile([[0,4.41],[18.54,H-.28],[18.54,H+.03],[0,4.72]],-10.18,10.62,roof);
 if(!small){
 for(let j=1;j<66;j++){let v=.21*j,l=Math.max(.02,(v-4.39)*1.99);if(l<18.22)b((l+18.28)/2,v,18.28-l,.015,'#8f4637',.251,.009)}
 for(let i=0;i<200;i++){let x=.3+(i*3.767)%16,y=.21*(1+((i*37)%57));if(y<4.2+x*.5)b(x,y,.398,.186,i%2?'#b45b43':'#a14c3a',.25,.006)}
 }
 for(let i=0;i<3;i++){
 let u=9.76+i*1.65;b(u,6,.83,1.66,wood,.26,.09);b(u,6.09,.67,1.48,'#93b7c8',.36,.06,0,'glass');b(u,5.91,1,.1,stone,.27,.25)}
 const u=17.33;
 tube(u,.07,-.29,1.47,13.74,red,1.47,42);tube(u,13.81,-.29,1.55,.24,roof,1.55,42);
 for(let i=0;i<11;i++){let h=1.19;b(15.91,.37+i*h,.8,h,dark,.31,.52);b(15.91,.43+i*h,.68,h-.12,'#8babbe',.831,.028,0,'glass')}
 sign('cafe',17.33,3.98,1.22,1.97,true);
 b(W-.94,0,1.88,9.74,dark,-2.14,2.48);
 for(let j=0;j<4;j++)for(let k of [-1,1])b(W-.94+k*.45,.2+j*2.35,.824,2.24,'#8baabc',.349,.05,0,'glass')
 b(W-.94,3.08,2.06,.14,roof,.36,1.17);b(W-.94,.09,2,.19,shade,.39,.61);
 for(let i=0;i<3;i++){
 let v=5.52+i*3.41;
 b(v,.12,3.39,3.43,dark,.266,.08);
 for(let k of [-1,1])b(v+k*.81,.32,1.54,3.06,'#96acb9',.36,.08,0,'glass')
 let aw=new T.BoxGeometry(3.35,.13,1.75).rotateX(.29).translate(v,3.41,1.13);f.add(aw,roof);
 b(v,3.06,3.35,.19,dark,1.94,.09);
 if(!small){tube(v,.1,1.19,.084,.81,dark);tube(v,.88,1.19,.53,.085,wood);
 for(let k of [-1,1]){b(v+k*.85,.48,.41,.09,wood,1.19,.42);b(v+k*.85,.56,.4,.45,wood,1.19,.06);for(let r of [1.21,1.56])tube(v+k*.85,.06,r,.044,.46,dark)}}}
 for(let i=0;i<4;i++){let x=3.82+i*3.41;garden(x,1.86);tube(x,.09,1.95,.042,4.82,dark)}
 if(!small)for(let i=0;i<3;i++)for(let j=0;j<9;j++){
 const point=t=>[3.82+i*3.41+t*3.41,4.85-Math.sin(Math.PI*t)*.46,1.95],p=point(j/9);
 bar(p,point((j+1)/9),.022,dark,5);if(j%2)f.disc(p[0],p[1]-.06,.063,.078,'#ffcb64',1.97,.062,'lit')}
 }
 function museum(){
 const d=W/12;
 for(let j=0;j<12;j++){let x=(j+.5)*d;
 for(let i=0;i<3;i++){let door=i===0&&(j===5||j===6);
 win(x,door?.41:[.96,5,8.94][i],1.61,door?3.77:i?2.77:3.22,wood,door)}
 if(j>0){b(j*d,.56,.6,11.67,stone,.219,.467);b(j*d,.56,.39,11.67,'#efdfc5',.67,.147)}
 if(j!==5&&j!==6)b(x,0,d,.61,roof,.22,.21)}
 b(X,12.12,W+.11,.22,white,.21,.69);
 if(!small)for(let i=0;i<136;i++)b((i+.5)*W/136,12.3,.14,1.69,'#ecdec8',.212,.079);
 b(X,H-.13,W+.2,.19,roof,.18,.4);
 b(X,4.42,9.88,.234,stone,.193,2.42);b(X,4.368,9.83,.061,shade,.21,2.35);
 for(let i=0;i<3;i++)b(X,.053+i*.12,9.06-.22*i,.12,shade,.198,1.46-i*.238);
 for(let k of [-1,1]){tube(X+k*4.65,.075,2.25,.066,4.36,roof);
 let u=X+k*d;
 b(u,2.08,.56,.61,dark,.817,.063);sign(k>0?'ru':'os',u,2.39,.89,.546);
 b(u,1.44,.55,.57,dark,.819,.058);
 f.disc(u,1.76,.093,.113,gold,.891,.021);
 for(let i=0;i<3;i++)b(u,1.563+i*.032,.26,.011,stone,.893,.018)}
 sign('address',W-.262,2.24,.32,.388)
 }
 function mansion(){
 const d=W/8;
 b(X,0,W,.51,shade,.222,.098);
 for(let i=0;i<8;i++){
 const x=(i+.5)*d;
 win(x,i<6?.93:.22,i===7?2.21:i===6?1.12:1.75,i<6?3.12:3.92,green,i>=6);
 win(x,i===7?5.39:5.95,i===7?2.23:1.77,i===7?3.62:3.01,green);
 if(i<6){for(let k of [-1,1])b(x+k*1.17,.54,.56,4.09,red,.225,.045);
 b(x,.53,1.81,.39,red,.224,.042);b(x,4.06,1.81,.57,red,.225,.045)}
 if(i===2||i===3||i===7)b(x,9,1.79,.49,tile,.22,.083);
 if(!small)for(let k of [-1,1])for(let y of [i<6?1:1.13,6])b(x+k*.52,y,.043,2.95,green,.167,.064)}
 if(!small)for(let i=0;i<6;i++){
 const x=(i+.5)*d;
 for(let j=0;j<20;j++){
 const y=.54+j*.202;
 for(let k of [-1,1]){
 b(x+k*1.17,y,.552,.012,'#8e4232',.272,.007);
 b(x+k*(1.09+.13*(j%2)),y,.011,.197,'#934b35',.273,.007)}
 if(y<.9||y>4.06)b(x,y,1.78,.013,'#914531',.27,.009)
 }
 for(let j=0;j<14;j++)for(let k of [-1,1])b(x+k*1.16,6.06+j*.198,.54,.009,'#ce9e63',.22,.006)}
 for(let j of [0,2,4,6,7,8]){
 let u=j===0?.14:j===8?W-.14:j*d;
 b(u,.13,.36,10.7,'#e3b872',.256,.239);b(u,10.45,.54,.22,stone,.295,.33)
 if([2,4,7,8].includes(j))b(u+(j===2||j===7?.37:-.37),5.41,.295,4.14,tile,.22,.128)}
 for(let [y,h,c] of [[4.64,.11,green],[4.77,.16,stone],[9.67,.29,tile],[10.23,.23,stone],[10.92,.21,roof]])b(X,y,W,h,c,.21,.31)
 for(let [u,w] of [[3*d,5.94],[7.5*d,3.31]]){
 b(u,4.81,w,.26,stone,.22,1.45);fence(u,5.07,1.63,w,1.01,green,w>4?19:11);
 for(let k of [-1,1]){b(u+k*(w/2-.07),5,.14,1.1,stone,.21,1.48);b(u+k*(w/2-.31),10.48,.46,1.07,clay,.23,.43);b(u+k*(w/2-.31),11.51,.57,.11,stone,.23,.51)}
 if(!small)for(let v=u-w/2+.38;v<u+w/2-.15;v+=.62){
 f.loop(v,5.54,.274,.32,.039,green,1.689,.055);for(let k of [-1,1])f.loop(v+k*.117,5.69,.097,.138,.027,green,1.75,.028)}}
 const x=d*3;
 f.profile([[x-2.9,10.05],[x+2.9,10.05],...seq(25,i=>[x+2.9-i*5.8/24,10.95+.6*Math.sin(i*Math.PI/24)**2])],.534,.18,clay)
 for(let k of [-1,1]){
 f.stroke(seq(16,i=>[x+k*i*.19,11.02+.6*Math.sin((15-i)*Math.PI/30)**2]),.76,.137,stone);
 for(let i=0;i<3;i++){
 let u=x+k*(.35+i*.51);
 const r=.341-i*.057;
 f.stroke(seq(23,j=>{let a=j*.285,rad=r*(1-j/29);return [u+k*rad*Math.cos(a),10.57-i*.06+rad*Math.sin(a)]}),.785,.054,green);
 f.stroke([[u,10.29],[u+k*.18,10.11],[u+k*.12,9.99],[u,10.29]],.787,.042,green)}
 rod(x,10.13,x+k*1.87,10.38,.778,.057,green);
 b(d*7.5+k*.414,9.54,.47,.38,tile,.31,.09);garden(d*7.5+k*1.31,1.026)}
 f.disc(x,10.48,.114,.43,green,.783,.036);
 b(d*7.5,4.18,2.23,.58,tile,.23,.08)
 }
 if(s.key==='park128')park();
 else if(s.key==='museum-brick')cafe();
 else {if(s.key==='museum-stone')museum();else mansion();f.panel(0,W,0,H,s.wall,holes)}
 return f.finish()
}
