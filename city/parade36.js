import {House,cream,iron,ivory,gold,seq,slate,wood} from './parade.js';
import art from './outlines-36.js';
const pink='#f5c3b4',stone='#ad9580',honey='#ffc354',charcoal='#56525a';
function stripe(f,x,y,b){
 const T=f.T,n=Math.ceil(b/.16)|1,a=b/n;
 for(let i=0;i<n;i++){
  const u=x-b/2+a*i,c=i%2?'#f7b264':'#ffe6af';
  const p=new T.Shape();p.moveTo(-.22,y+.85);p.quadraticCurveTo(-1.09,y+.85,-1.09,y+.18);
  p.lineTo(-1.09,y);p.lineTo(-.22,y);p.closePath();
  f.add(new T.ExtrudeGeometry(p,{bevelEnabled:false,depth:a,curveSegments:7}).rotateY(Math.PI/2).translate(u,0,0),c);
  f.disc(u+a/2,y+.007,a/2,.081,c,1.052,.038)
 }
 for(const v of [x-b/2+.055,x+b/2-.055])f.bar([v,y-.51,.224],[v,y,1],.042,wood)
}
function light(f,x,y,z){
 f.b(x,y-.19,.06,.24,iron,z-.2,.221);
 f.profile([[x-.09,y-.12],[x+.09,y-.12],[x+.136,y+.14],[x-.136,y+.14]],z,.145,'#ffb75a',[],0,'lit');
 f.profile([[x-.178,y+.14],[x+.178,y+.14],[x,y+.293]],z-.034,.221,iron);
 for(const k of [-1,1])f.rod(x+k*.09,y-.135,x+k*.14,y+.14,z+.15,.024);
 f.b(x,y-.153,.206,.043,iron,z-.02,.19)
}
function barber(f,r){
 const holes=[],c=r/2;
 for(let i=0;i<4;i++){
  const x=r*(i+.54)/4;
  holes.push(f.opening(x,5.04,1.174,1.73,0,{split:0,rim:.069}));
  if(i<3)f.b(x+r/8,4.96,.565,1.88,'#dc9985',.219,.154,.018);
  f.b(x,4.04,1.41,.4,'#e4a089',.216,.124,.012);
  f.b(x,4.88,1.21,.085,'#dc9985',.228,.124);
 }
 for(let i=1;i<4;i++)f.b(i*r/4+.095,4.04,.331,.41,'#df9f8c',.216,.133,.012);
 const b=c-1.94;
 for(const k of [-1,1]){
  const x=c+k*2.83;
  holes.push(f.opening(x,1.21,b,2.035,0,{split:0,bars:0,rim:.083}));
  f.b(x,3.319,b+.31,.215,'#eee0d5',.22,.336,.014);
  const rows=k<0?[['hair',2.45,.931],['style',2.19,1.1],['beard',1.958,.695]]:[['male',2.39,.924],['cut',2.11,.833]];
  for(const [name,y,w] of rows)f.text(name,x,y,w,.199,honey,.065,.017,0,0,'lit');
  f.text('phone',x+.152,1.595,1.32,.233,honey,.067,.017,0,0,'lit');
  f.loop(x-.697,1.592,.146,.146,.013,honey,.076,.02,'lit');
  f.stroke([[-.055,.084],[-.074,.042],[.045,-.067],[.082,-.034]].map(([u,v])=>[x-.697+u,1.59+v]),.104,.036,honey);
  light(f,c+k*.991,2.934,.415);
 }
 holes.push(f.opening(c,.422,1.016,2.84,0,{door:true,bars:0,split:.84,rim:.058}));
 f.b(c,3.318,1.33,.217,ivory,.23,.334);
 f.base(0,c-.56,1.076,stone);f.base(c+.56,r,1.076,stone);
 for(let i=0;i<2;i++){
  f.loop(c-.116+i*.232,2.15,.036,.037,.009,ivory,.072);
  f.rod(c-.116+i*.232,2.18,c+.126-i*.252,2.302,.083,.012,ivory);
  f.disc(c-.068+i*.136,2.377,.08,.037,cream,.077)
 }
 f.panel(0,r,.015,8.48,pink,holes);
 // Projecting, two-tone cast sign, attached to masonry above the window.
 for(const h of [3.625,4.051])f.b(.558,h,.758,.063,iron,.224,.474);
 f.b(.233,3.46,.079,.76,iron,.22,.52);
 f.disc(1.088,3.84,.76,.76,iron,.544,.248);
 f.disc(1.088,3.84,.713,.713,'#ffefdf',.789,.018);
 f.loop(1.088,3.84,.694,.694,.013,iron,.81,.011);
 f.text('barber',1.088,3.84,1.307,1.324,'#201e23',.815,.019);
}
function planter(f,x,y,z){
 f.b(x,y,1.39,.156,wood,z,.246);
 f.b(x,y+.13,1.476,.046,gold,z,.29);
 for(let i=0;i<6;i++){
  let u=x+(i-2.5)*.216,h=y+.215+.085*Math.cos(i*4+x);
  f.disc(u,h,.15,.11,'#677531',z+.043,.152);
  if(!f.small)f.disc(u-.03,h+.061,.059,.054,i%2?honey:'#ca4325',z+.177,.088)
 }
 for(let a of [-.462,0,.462])f.loop(x+a,y+.128,.23,.103,.02,cream,z+.285,.023);
}
function garden(f,x){
 // Cream iron bench, laid out clear of the entrance.
 const z=.981,y=.481;
 for(const k of [-1,1]){
  const u=x+k*.62;
  for(let d of [z,z+.398])f.rod(u,y,u+.046*k,.056,d,.05,ivory);
  f.rod(u,y,u,y+.221,z,.044,ivory);
  f.bar([u,y+.213,z],[u,y+.213,z+.386],.056,ivory);
  f.rod(u,y,u,y+.22,z+.386,.049,ivory);
 }
 f.b(x,y-.049,1.36,.063,ivory,z-.041,.487,.012);f.arch(x,y+.152,1.21,.373,.046,ivory,z,.049);
 for(let j=-2;j<=2;j++)f.loop(x+j*.219,y+.177,.138,.152,.021,ivory,z+.029,.023);
 for(let j=0;j<2;j++){
  const p=x-.922-j*.38;
  f.b(p,0,.565,.288,'#90603a',.547,.643,.009);
  for(let a of [.04,.238])f.b(p,a,.56,.035,wood,1.191,.026);
  if(j===0)planter(f,p-.15,.285,.755)
 }
 if(!f.small)for(let [u,r,col] of [[-1.651,.19,'#e9550b'],[-1.39,.151,'#ffa313'],[-1.092,.13,'#c95312'],[-.86,.099,honey]]){
  for(let j=0;j<7;j++){
   const a=j*6.283/7;
   f.add(fruit(f.T).scale(r*.56,r*.812,r*.56).translate(x+u+Math.sin(a)*r*.57,r*.86,1.45+Math.cos(a)*r*.57),col)
  }
  f.rod(x+u,r*1.5,x+u+.03,r*1.98,1.45,.041,'#647323')
 }
 light(f,x-.44,.231,1.57)
}
function market(f,l){
 const w=f.w-l,c=l+w*.819,holes=[];
 for(let i=0;i<4;i++){
  const x=l+w*(i+.57)/4;
  holes.push(f.opening(x,5.062,1.37,1.899,0,{split:0,rim:.107}));
  planter(f,x,5.012,.253);
  if(i<3)f.b(x+w/8,4.96,.612,2.079,'#e5beb0',.209,.109);
  f.b(x,4.088,1.805,.383,'#e7bfae',.212,.077);
  if(i<3)f.b(x-1.046,4.37,.182,.098,slate,.24,.221)
 }
 const a=l+.137*w,g=l+w*.424;
 f.b(a,.428,1.49,2.772,'#846e64',.227,.045);f.b(a,.52,1.31,2.592,'#a18c81',.273,.04);
 stripe(f,a,3.095,2.01);f.steps(a,1.56,.418);
 f.b(g,.047,3.65,3.761,charcoal,.216,.127);
 f.b(g,.131,3.518,3.553,'#29262b',.34,.04);
 for(const k of [-1,1]){
  const u=g+k*.888;
  f.b(u,.201,1.718,2.735,'#736d73',.389,.031);
  f.b(u,2.516,1.714,.054,charcoal,.424,.04);
  if(!f.small)for(let j=0;j<7;j++)for(let v=0;v<2;v++)f.loop(u+(j-3)*.233,3.141+v*.338,.121,.185,.014,'#ad9884',.404,.028);
 }
 f.b(g-.461,.201,.836,2.312,'#282429',.42,.022);
 f.b(g+.826,2.589,.766,.286,'#a83225',.422,.038);
 f.rod(g-.961,1.06,g-.961,1.31,.506,.039,cream);
 let window=c-.918,door=c+.922;
 holes.push(f.opening(window,.695,1.73,2.33,0,{sash:wood,trim:wood,bars:1,rim:.055,split:0}));
 holes.push(f.opening(door,.439,1.188,2.59,0,{door:true,sash:wood,trim:wood,bars:0,rim:.055,split:0}));
 f.panel(l,f.w,.011,8.48,'#f6d8c8',holes);
 f.base(l,a-.75,.712,stone);f.base(a+.75,g-1.84,.712,stone);f.base(g+1.84,door-.64,.598,stone);f.base(door+.64,f.w,.66,stone);
 for(const [x,b,y] of [[window,1.73,.695],[door,1.18,.439]]){
  for(let j=0;j<5;j++){
    f.b(x,y+.34+j*.395,b-.116,.047,wood,.064,.053);
    if(!f.small&&x===window)for(let i=0;i<8;i++){
     const p=x+(i-3.5)*.19,t=y+.39+j*.395;
     f.b(p,t,.148,.198+.069*Math.sin(i+j*7),['#bd4821','#df871f','#93522b','#f5cd79','#9d603e'][(i+j*3)%5],.055,.04);
     f.b(p,t+.061,.107,.041,'#ffcf84',.096,.011)
    }
  }
  f.b(x+.109,1.847,.346,.229,'#9b1f26',.178,.026);
  f.text('5%',x+.109,1.96,.254,.146,ivory,.205,.02)
 }
 f.b(c+.174,2.418,.269,.211,'#7f241f',.223,.042);f.text('36',c+.174,2.527,.193,.123,ivory,.269);
 stripe(f,c,3.104,3.995);
 f.text('church',c-.191,4.294,2.926,.539,'#334517',.293,.086,.009);
 f.text('church',c-.207,4.335,2.926,.539,'#8dc600',.382,.069,.006);
 if(!f.small){
  function leaves(x,y,i){
    for(let j=0;j<3;j++){
     let a=3*i+j*2;
     f.add(new f.T.CylinderGeometry(.02,1,1.42,4).scale(.062,.134,.053).rotateZ(a).translate(x+.066*Math.sin(a),y+.066*Math.cos(a),.438+.062*Math.cos(i+j)),['#a3240a','#df530e','#fc8809','#c53905'][(i+j)%4])
    }
  }
  for(let i=0;i<=38;i++)leaves(c+(i-19)*.099,2.99,i);
  for(let k of [-1,1])for(let i=0;i<23;i++)leaves(c+k*1.88,2.89-i*.111,i)
  garden(f,c-.411)
 }
}
export function create(T,s,L,m,small){
 const f=new House(T,L.edge,s.key,m,small,art),w=f.w,r=.46*w;
 if(small){
  f.distant(0,r,8.52,pink,4);f.distant(r,w,8.52,'#f6d8c8',4);
  f.b(r+(w-r)*.424,0,3.65,3.81,charcoal,.18,.2);
  f.b(r+(w-r)*.819,3.094,3.992,.85,'#ffc079',.23,.86);
  f.disc(1.088,3.84,.76,.76,ivory,.544,.248);
  return f.finish()
 }
 barber(f,r);market(f,r);
 f.band(0,w,7.383,[[.076,.221,cream],[.135,.3,'#e3b9a5'],[.057,.35,cream]]);
 for(let i=0;i<8;i++)f.b(w*(i+.5)/8,7.872,w/10,.276,i<4?'#de9d89':'#e7bfae',.209,.109);
 f.band(0,w,8.317,[[.08,.234,cream],[.112,.3,ivory],[.065,.307,wood]]);
 for(const x of [.089,r,w-.095])f.drain(x,7.481,'#ae9380');
 return f.finish()
}
function fruit(T){
 const g=new T.CylinderGeometry(1,1,2,7,6,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const r=Math.sqrt(Math.max(.0001,1-p.getY(i)**2));
  p.setXYZ(i,p.getX(i)*r,p.getY(i),p.getZ(i)*r)
 }
 g.computeVertexNormals();return g
}
