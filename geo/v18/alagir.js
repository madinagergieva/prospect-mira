// Existing scene Alagirskaya-v13.0.1, original nine-storey panels and balcony items.
// Only the building is attached to this local group. Terrain supports the base.
import * as T from '../../assets/three-B0k_xZFU.js'
const V=T.pt
export function building(scene){
let seed=584;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)],pi=Math.PI;
let batch=[[],[],[]],obj=new T.U();
function box(x,y,z,w,h,d,c,t=0,a=0,b=0,k=0){obj.position.set(x,y,z);obj.rotation.set(b,a,k);obj.scale.set(w,h,d);obj.updateMatrix();batch[t].push([obj.matrix.clone(),new T._('#'+c)])}
function model(geo,col,x,y,z,rx=0,rz=0){
 let m=new T.z(geo,new T.H({color:'#'+col,roughness:.72,side:2}));m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=m.receiveShadow=true;scene.add(m);return m
}
function laundry(x,y,s){
 const height=u=>y-.25-.102*(1-u*u/2.56),D=10.4*s;
 for(let a of [-1,1]){box(x+a*1.6,y-.25,s*10.08,.04,.05,.79,'514455');box(x+a*1.6,y-.16,D,.04,.2,.04,'514455')}
 for(let i=0;i<32;i++){let u=-1.55+i*.1;box(x+u,height(u),D,.104,.012,.012,'342e42',0,0,0,.08*u)}
 function item(u,w,h,type,c,trim){
 let points=[],norms=[],colors=[],idx=[],N=32
 function P(i,j){
 let a=i/N,b=j/N,t=a*2-1;
 let X=u+t*w/2+.065*b*b+.015*Math.sin(b*5+u)*b;
 let Y=height(X)-h*b+.022*b*Math.sin(a*8+u)+.013*b*Math.sin(a*17);
 let Z=D+s*(.038+.016*Math.sin(a*17+2*b+u)*(.55+b)+.007*Math.cos(a*34)+.088*b*b);
 return [x+X,Y,Z]}
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
 let t=Math.abs(i-15.5)/16,k=c
 if(type=='tee'){
 if(t>.635&&(j>11||j<(t-.62)*18)||t<.24&&j<3-t*11)continue
 if(t<.28&&j<4-t*10||j>29||t>.84)k=trim
 if(j>11&&j<25&&j%5<2)k=trim
 }else if(type=='pants'){
 if(j>9&&t<(j-9)*.01)continue
 if(j<2||j>29||t>.94)k=trim
 }else if(type=='sock'){if(i>19&&j<22)continue;if(j<4||j>27||i>24)k=trim}
 else if(j==4||j==6||j==27||j==29)k=trim
 let l=points.length/3,cl=new T._('#'+k)
 for(let [I,J] of [[i,j],[i+1,j],[i+1,j+1],[i,j+1]]){points.push(...P(I,J));let normal=new V(...P(I+1,J)).sub(new V(...P(I-1,J))).cross(new V(...P(I,J-1)).sub(new V(...P(I,J+1)))).normalize().multiplyScalar(-1);norms.push(...normal.toArray());let shade=.78+.235*Math.cos(I*.53+J*.06+u)+.078*Math.sin(I*1.07);colors.push(cl.r*shade,cl.g*shade,cl.b*shade)}
 idx.push(l,l+1,l+2,l,l+2,l+3)}
 let geo=new T.f();geo.setAttribute('position',new T.d(new Float32Array(points),3));geo.setAttribute('color',new T.d(new Float32Array(colors),3));geo.setIndex(idx);geo.setAttribute('normal',new T.d(new Float32Array(norms),3));let m=model(geo,'ffffff',0,0,0);m.material.vertexColors=true;m.receiveShadow=false;m.material.onBeforeCompile=sh=>sh.vertexShader=sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,0.,1.);')
 for(let a of type=='sock'?[-1]:[-1,1]){let dx=u+a*w*(type=='tee'?.23:.36);box(x+dx,height(dx)+.012,D+s*.044,.031,.116,.045,a>0?'efac59':'9c5744',0,0,0,a*.12)}
 }
 item(-1.23,.49,.79,'towel','fff4d9','c48374')
 item(-.51,.85,.66,'tee','fff7e6','4e8091')
 item(.28,.48,.87,'pants','53618c','313757')
 item(.76,.19,.38,'sock','ede9d8','b54846');item(.98,.19,.37,'sock','ede9d8','b54846')
 item(1.33,.36,.63,'towel','df7b67','ffcf96')
}

const dark='493d59',light='fff0cf',panels=['ecd1b6','e4c3ae','ecd0bd','dfbfaf','eac6aa'],glass=['505275','665a73','708198','8294a0','efaa6e','47435e'],clay=['bf715f','ca8064','da9270','b8695d'];
box(0,14.4,0,67.45,28.8,16.9,'956960');box(0,28.85,0,67.9,.34,17.55,dark);box(0,29.03,0,67.7,.1,17.4,'987878');
for(let s of [-1,1]){
 const f=(x,y,z,w,h,d,c)=>box(x,y,s*(8.45+z),w,h,d,c)
 f(0,.4,.15,67.7,.8,.42,'766271');f(0,29.12,.1,67.8,.46,.25,'edb995');
 for(let i=0;i<20;i++){
 let x=(i-9.5)*3.38,bal=[2,5,6,11,15,16].includes(i),entry=[1,8,17].includes(i);
 for(let j=0;j<9;j++){
 let y=j*3.2+1.83;
 f(x,j*3.2+1.61,.045,3.32,3.14,.135,pick(panels));
 if(entry&&!j){
 f(x,1.4,.16,2.1,2.75,.24,dark);f(x,1.38,.29,1.82,2.45,.06,'547477');f(x,1.77,.35,1.45,.96,.08,'384259');f(x,1.42,.4,.075,2.45,.08,'d39270');f(x,2.9,.96,3,.19,2.2,'a26355');f(x,2.79,1,1,.08,.23,'ffdb87');
 for(let n=0;n<3;n++)f(x,.19+n*.1,1.13-n*.17,2.7,.15,2.25-n*.34,'dabfa8');continue}
 let balcony=bal&&j, z=balcony?1.26:.19, width=balcony?3.21:1.75,n=balcony?4:2;
 if(balcony){let co=pick(clay);f(x,y-.22,.68,3.32,2.68,1.21,co);f(x,y+.94,.7,3.38,.14,1.44,'985848');f(x,y-1.32,.68,3.36,.15,1.43,'865354');f(x,y+.2,.71,3.34,1.16,.83,pick(glass));for(let l=-1;l<=1;l++)f(x+l*.9,y-1,1.31,.04,.57,.07,'f0ad84')}
 f(x,y+.09,z,width+.18,1.82,.12,'8b635e');f(x,y+.09,z+.055,width,1.68,.09,rand()<.8?light:'835348');
 for(let l=0;l<n;l++){let xx=x+width*((l+.5)/n-.5);f(xx,y+.1,z+.11,width/n-.09,1.48,.06,pick(glass));if(rand()<.48)f(xx-.16,y+.11,z+.15,.27,1.44,.04,pick(panels))}
 f(x,y-.77,z+.1,width+.25,.09,.28,balcony?'ecac86':'fae1bf');
 if(!balcony&&j&&rand()<.115){f(x+.85,y-1.16,.42,.76,.49,.42,'eddcca');f(x+.73,y-1.16,.64,.34,.34,.05,'807780')}
 if(balcony){let old=rand()<.13;if(old)for(let k=0;k<8;k++)rand();if((i===11&&j===2)||(old&&j%2))laundry(x,y,s)}
 }}
 for(let i=0;i<5;i++)for(let j=0;j<9;j++){let z=(i-2)*3.4,y=j*3.2+1.6;box(s*33.76,y,z,.2,3.14,3.34,pick(panels));if(i==1||i==3){box(s*33.88,y,z,.15,1.77,1.46,light);box(s*33.98,y,z,.1,1.6,1.29,pick(glass));box(s*34.05,y,z,.06,1.6,.09,light)}}
}
for(let x of [-26,-7,22]){box(x,30,0,5,2.2,4,'c69782');box(x,31.2,0,5.5,.22,4.4,dark);box(x+.8,32,1,.08,4,.08,dark);box(x+.8,33.6,1,2,.06,.06,dark)}
for(let i=0;i<16;i++)box(rand()*64-32,29.6,rand()*12-6,1.45,1.2,.95,'af8473');

box(0,-.7,0,67.63,1.42,17.1,'766271')
for(let s of [-1,1])for(let [x,gap]of [[-28.73,.14],[-5.07,.42],[25.35,.86]]){
 const k=Math.ceil(gap/.155)
 box(x,-gap*.5+.06,s*9.58,2.7,gap+.12,2.25,'99838a')
 for(let j=1;j<=k;j++)box(x,.08-(j/k*gap)/2,s*(10.61+j*.26),2.7,.1+j/k*gap,.28,'dabfa8')
}
for(let [i,list] of batch.entries()){
if(!list.length)continue;let mat=new T.H({roughness:1});
 let mesh=new T.A(i==1?new T.at(.5,9,7):new T.u(),mat,list.length);list.forEach(([m,c],n)=>{mesh.setMatrixAt(n,m);mesh.setColorAt(n,c)});mesh.castShadow=i!=2;mesh.receiveShadow=true;scene.add(mesh)}
}
