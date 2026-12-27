import {House,iron as dark,ivory as white,gold,seq} from './parade.js';
import {frame} from './pilot.js';
import {marks} from './marks1210.js';
const cache=new Map(),stone='#e8d6ba',shade='#918276',green='#436658',tile='#235c4c',red='#aa5440',clay='#dda859',wood='#473331',roof='#55535a';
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
 const mat=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.085,roughness:.92,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:lit?.89:.18});
 img.onload=()=>{tex.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
 img.src='data:image/svg+xml;base64,'+data;cache.set(id,mat)}
 const geo=new T.PlaneGeometry(w,w*ratio);
 const plane=new T.Mesh(geo,cache.get(id));plane.name='mark1210-'+id;plane.position.set(x,y,z);f.root.add(plane);return plane}
 function tube(x,y,z,r,h,c,t=r,n=16){f.add(new T.CylinderGeometry(t,r,h,n).translate(x,y+h/2,z),c)}
 const wall=s.wall,cream='#fff0d6',copper='#853c31',both=[-1,1],wine='#803639',blue='#243d92',metal='#536578';
 const band=(y,h,c,d=.2)=>b(X,y,W+(s.key==='mira25'?(.225+d)*.47:0),h,c,.218,d);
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
 const olive='#838237',bronze='#a59b50';
 function plaque(id,x,y,w,z=.24){
 if(small)return;
 if(id!=='21'&&id!=='25')b(x,y-w*marks[id][0]/2,w,w*marks[id][0],dark,z,.049);
 sign(id,x,y,z+.055,w)}
 function canopy(x,y,c){
 for(let k of both){
 bar([x,y+.39,.25],[x,y+.39,1.42],.06,c);
 bar([x+k*.93,y,.25],[x+k*.93,y,1.42],.06,c);
 bar([x+k*.86,y-.74,.28],[x+k*.86,y,1.23],.043,c);
 f.profile([[x,y+.4],[x+k*.98,y],[x+k*.98,y+.092],[x,y+.492]],.21,1.25,c);
 for(let j=0;j<3;j++)f.loop(x+k*(.157+j*.23),y+.149-j*.058,.123-j*.02,.118-j*.023,.025,c===dark?c:bronze,1.395,.041)}
 f.loop(x,y-.04,.095,.15,.024,c,1.39,.046)}
 function mint(){
 let d=W/14;
 cornice(H);band(4.44,.15,cream,.32);band(4.74,.095,white);band(5.31,.1,white);
 for(let i=0;i<14;i++){
 const x=(i+.5)*d,bal=[3,8,12].includes(i),door=[0,3,5,8,11,13].includes(i);
 if(i===4){
 win(x,.042,2.035,4.14,dark,false,.465,null,7);
 for(let k of both)for(let y of [1.15,2.32])f.loop(x+k*.44,y,.377,.51,.035,dark,.24,.051);
 f.profile([[x-.09,4.05],[x+.09,4.05],[x+.175,4.42],[x-.175,4.42]],.23,.19,cream)
 }else{
 let c=i<4?wood:door?olive:white;
 win(x,door?.17:.78,door?1.27:1.55,door?3.77:3.19,c,door);
 if(door&&i>1){
 for(let k of both){b(x+k*.288,.32,.49,2.52,c,.153,.045);
 for(let y of [.42,1.24]){b(x+k*.288,y,.433,y<1?.73:1.48,i===3?'#744631':'#a09c4f',.201,.024);
 b(x+k*.288,y+.061,.331,y<1?.612:1.36,c,.226,.025)}}
 if(i!==8&&i!==3)canopy(x,4.105,dark)}
 if(!door)b(x,0,d,.61,stone,.215,.08)
 }
 win(x,bal?4.7:5.54,1.3,bal?4.01:3.17,white,false,0,cream);
 if(!bal){b(x,4.91,d-.19,.28,white);f.disc(x,5.05,.11,.11,wall,.34,.031);
 for(let k of both)b(x+k*.515,4.97,.56,.16,wall,.34,.03)}
 for(let j=-2;j<=2;j++)b(x+j*.267,8.73,.254,.413-.068*Math.abs(j),cream,.239,.21);
 for(let j=0;j<7;j++)b(i*d+.04,5.53+j*.568,.335,.415,white,.22,.134);
 if(bal){
 balcony(x,4.62,2.02,dark,1.24,1.09);
 for(let k of both){b(x+k*.784,4.03,.22,.48,white,.25,.49);rod(x,9.54,x+k*1.07,8.95,.49,.108,white)}
 f.profile([[x-1,8.96],[x,9.49],[x+1,8.96]],.23,.2,cream);
 b(x,H,2.05,.46,wall,-.14,.48);b(x,H+.28,1.05,.63,white,-.16,.62);b(x,H+.89,1.17,.094,shade,-.21,.684);
 for(let k of both)b(x+k*.883,H,.31,.632,white,-.14,.49);
 seq(7,j=>b(x+(j-3)*.214,H+.2,.121,.18,white,.34,.114))}
 }
 plaque('21',.285,3.35,.335);plaque('blue',5*d+.08,3.16,.258);
 for(let x of [.012,6*d,W-.061])f.pipe(x,H-.1)
 }
 function pathe(){
 const d=W/12;
 // Thin raised brick courses on the spandrels and piers.
 for(let i=0;i<12;i++){
 let u=d*(i+.5);
 for(let y of [4.1,4.36,5.0,9.28,9.48,9.68]){
 if(y===5&&i>=3&&i<=5)continue;
 b(u,y,d,.019,'#954833',.221,.015);
 for(let j=0;j<4;j++)b(i*d+.16+j*d/4+(y===4.1||y===9.48?.23:0),y,.015,.17,copper,.224,.014)
 }
 if(i!==11)for(let j=0;j<34;j++){
 let y=.52+j*.253;
 if(i>0)b(i*d,y,i>2&&i<7?.27:.45,.022,'#98402e',.224,.022)
 }
 }
 for(let i of [3,5]){
 const x=d*(i+.5);for(let k of both){b(x+k*.31,.26,.577,.82,olive,.174,.031);b(x+k*.31,.339,.448,.62,'#929348',.206,.014)}
 }
 for(let k of both)for(let j=0;j<5;j++){
 const x=d*11+k*.91;f.loop(x,.53+j*.692,.251,.27,.029,bronze,.347,.035)
 }
 band(0,.41,stone);band(4.58,.133,copper);band(4.76,.115,wall,.23);cornice(H,copper);band(H-.13,.155,green,.48);
 for(let i=0;i<12;i++){
 let x=d*(i+.5),door=[3,5,9].includes(i);
 if(i===11)continue;
 if(i===10){
 x=11*d;win(x,.075,3.81,3.96,dark,false,.49,null,10);
 for(let k of both){
 b(x+k*.925,.16,1.84,.045,bronze,.26,.06);
 for(let h of [1.18,2.82]){f.loop(x+k*.91,h,.805,.793,.045,olive,.26,.045);
 for(let l of both)rod(x+k*.91+l*.82,h-.757,x+k*.91-l*.82,h+.757,.31,.029,bronze)}}
 }else{
 win(x,door?.15:.85,door?1.44:1.34,door?3.61:2.99,olive,door,.325,copper);
 if(!door){b(x,1.94,1.31,.061,olive,.091,.092);b(x,.19,1.56,.19,shade,.22,.43)}
 if(i===3||i===5)canopy(x,4.095,green);
 f.loop(x,4.23,.16,.16,.05,copper,.23,.093)}
 }
 for(let i=0;i<12;i++){
 let x=d*(i+.5);
 if(i>=3&&i<=5){
 const w=d-.345;
 holes.push([[x-w/2,5.02],[x+w/2,5.02],[x+w/2,9.16],[x-w/2,9.16]]);
 b(x,5.01,w,4.17,'#542c25',-1,.095);b(x,5.05,w,.065,stone,-.905,1.19);
 b(x,5.41,1.14,2.93,olive,-.89,.1);b(x,5.49,.997,2.73,metal,-.78,.04);
 b(x,5.48,.06,2.82,olive,-.74,.09);
 for(let k of both)b(x+k*w/2,5.04,.082,4.15,copper,-.96,1.17);
 seq(10,j=>b(x+(j-4.5)*.178,5.1,.035,.92,olive,.096,.06));b(x,6.01,w,.07,bronze,.09,.072)
 }else{
 win(x,5.52,1.31,3.26,olive,false,.654,copper);
 b(x,6.63,1.29,.058,olive,.095,.079);
 for(let j=0;j<=10;j++){let a=Math.PI*j/10;rod(x+.72*Math.cos(a),8.126+.72*Math.sin(a),x+.85*Math.cos(a),8.126+.85*Math.sin(a),.34,.039,wall)}
 if(i>0)f.loop(i*d,8.73,.166,.166,.05,copper,.237,.105)}
 }
 for(let i of [3,6,9])f.pipe(d*i,H-.11);
 b(4.5*d,H,3*d,.415,wall,-.33,.68);b(4.5*d,H+.31,4,.46,wall,-.31,.68);b(4.5*d,H+.71,4.25,.126,copper,-.35,.83);
 plaque('pathe',4*d,2.78,.575,.26)
 }
 function corner(){
 const bend=part>0&&part<6,entry=part===3;
 const n=bend?1:part?6:5,d=W/n;
 cornice(H);band(13.71,.19,stone,.37);band(13.92,.1,white);band(4.02,.13,stone);
 for(let i=0;i<n;i++){
 let x=(i+.5)*d,bal=!bend&&i===(part?0:3);
 if(entry||!bend){
 win(x,entry?.14:.74,entry?1.66:1.46,entry?3.51:2.88,white,entry);
 if(!entry)b(x,.14,1.79,.258,'#473738',.227,.39);
 }else b(x,0,d,.71,'#493739',.217,.076)
 if(!entry)b(x,0,d+.1,.695,'#473539',.221,.084);
 for(let j=0;j<3;j++){
 let y=4.23+3.19*j,w=bend?d-.16:1.59;
 win(x,y+(bal?0:.46),w,bal?2.75:2.29,white,false,0,null,entry?3:1);
 b(x,y+2.797,w+.116,.066,shade,.233,.15);
 if(bal)balcony(x,y,2.37,'#443838',1.33,.905);
 if(!bal&&j>0)b(x,y-.21,w,.54,cream,.22,.04)
 }
 if(!bend){pil(i*d+.11,4.142,9.58,cream,.486);
 b(x,14.07,d-.19,.38,cream,.218,.048)}
 }
 if(!part)plaque('25',3*d,3.36,.891);
 if(part===2){plaque('min',X,2.82,.764);plaque('ir',X,2.014,.764)}
 if(part===4){plaque('com',X,2.82,.764);plaque('nog',X,2.014,.764);b(X,1.232,.373,.368,shade,.224,.056)}
 }
 if(small){
 if(s.key==='mira25'&&part&&part<6){b(X,0,W,H,wall,0,.235);seq(3,i=>b(X,4.69+3.19*i,W-.16,2.29,metal,.236,.065));cornice(H)}
 else if(s.key==='mira25'){b(X,0,W,H,wall,0,.221);seq(4,j=>seq(5,i=>b((i+.5)*W/5,1+j*3.19,1.46,2.32,metal,.225,.07)));cornice(H)}
 else f.distant(0,W,H,wall,s.key==='mira23'?12:14,s.key==='mira23'?copper:white);
 }else{
 if(s.key==='mint-entrances')mint();else if(s.key==='mira23')pathe();else corner();
 f.panel(0,W,0,H,wall,holes)}
 return f.finish()
}
// Follow the revised shopfront beyond the old footprint, including the rounded return.
export function physics(world,S,s){
 for(const edge of [s.edge,...(s.extra||[])]){
 const a=frame(edge),[x,z]=a.at(a.width/2,.055),half=-Math.atan2(a.dz,a.dx)/2;
 world.createCollider(S.cuboid(a.width/2,.93,.173).setTranslation(x,.93,z).setRotation({x:0,y:Math.sin(half),z:0,w:Math.cos(half)}))
 }
}
