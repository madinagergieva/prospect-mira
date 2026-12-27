import {make,smallThree,attach,seq,aperture,ledge,fence,shutter,hood,shopGlass,plinth,mark,chalk,stone,rail,cream,sash} from './shops-common.js';
const sand='#f8d999',sun='#f3cc82',bone='#fff0d9',grey='#536273',dark='#34323b',mocha='#563633',buff='#e4ae69';
function band(f,y,c,d=.24){
 f.b(f.w/2,y,f.w+.038,.141,c,.184,d);
 f.b(f.w/2,y-.054,f.w+.015,.061,cream,.184,d*.68)
}
function cap(f){
 band(f,5.095,chalk,.301);band(f,11.774,bone);band(f,12.137,chalk,.382);
 f.b(f.w/2,12.28,f.w+.061,.123,'#685050',-.153,.746);
 f.b(f.w/2,11.885,f.w,.251,chalk,.195,.234)
}
function column(f,u,w=.59){
 f.b(u,5.221,w,7.143,bone,.219,.138);
 f.b(u,11.692,w+.174,.189,chalk,.208,.204);
 f.b(u,12.269,w+.1,.361,chalk,.039,.398);
 f.b(u,12.578,w+.183,.094,cream,.03,.466);
 f.b(u,12.649,w+.211,.042,rail,.041,.488)
}
function windowPair(f,holes,x,b=1.307,bal=false,side=false){
 for(const j of [0,1]){
  const y=5.948+3.156*j,base=bal?y-.561:y,h=1.921+y-base,w=bal?b*.933:b;
  holes.push(f.opening(x,base,w,h,0,{sash:side?chalk:'#9e9b90',trim:side?'#ecd4ac':'#f9e5bf',rim:.063,split:1-.538/h,bars:1}));
  f.b(x,y+1.946,w+.224,.059,'#b4946c',.217,.104);
  f.b(x,base-.123,w+.211,.079,bone,.215,.222);
  if(!bal)continue;
  const span=side?2.871:2.503;
  f.b(x,base-.278,span,.208,bone,.142,1.033);
  f.b(x,base-.102,span+.073,.101,chalk,.203,1.039);
  f.b(x,base-.035,span+.055,.041,dark,.24,1.004);
  fence(f,x,base,span-.081,1.173,.96,1);
  if(j===1)hood(f,x,y+2.146,span+.035,'#5d4945',.19,1.311)
 }
}
function upstairs(f,mid){
 const holes=[];
 for(const [l,r,stripe] of [[.18,mid-.247,false],[mid+.194,f.w-.68,true]]){
  const step=(r-l)/10;
  for(let i=0;i<10;i++){
   const x=l+step*(i+.5);
   windowPair(f,holes,x,1.302,stripe?(i===3||i===9):(i===2||i===7));
   if(stripe&&i>0&&i!==5){
    f.b(l+i*step,5.222,.389,6.522,bone,.217,.078);
    for(const y of [5.291,8.118])f.b(x,y,step-.498,.054,cream,.21,.091)
   }
  }
  column(f,l+step*5,.45)
 }
 for(const x of [.199,mid,f.w-.289])column(f,x,x===mid?.537:.505);
 f.panel(-.01,f.w+.042,5.128,12.285,sand,holes)
}
function sport(f,r){
 const holes=[],left=r*.666,w=4.208,x=left+w/2;
 const step=left/5;
 for(let i=0;i<5;i++){
  const u=(i+.5)*step;
  shopGlass(f,holes,u,1.001,step*.688,3.122,false);
  f.b(u,.937,step*.688+.175,.066,'#aca59c',.212,.139)
 }
 const end=(left+w+r)/2;
 shopGlass(f,holes,end,1.003,(r-left-w)*.65,3.122,false);
 f.b(end,.935,(r-left-w)*.65+.169,.078,chalk,.219,.14);
 shopGlass(f,holes,x,.388,2.411,3.381,'#32343b',true);
 f.panel(.002,r,.009,5.138,'#7f8994',holes);
 plinth(f,0,r,.876,[[x,2.411]],'#423e3e');
 f.b(r/2,4.104,r,.876,dark,.214,.319);
 f.b(r/2,4.193,r,.713,grey,.511,.071);
 f.b(x,3.866,w+.102,1.133,'#435162',.228,.434);
 for(const d of [-1,1])f.b(x+d*(w/2+.011),.033,.237,4.942,grey,.213,.419);
 mark(f,6,x,4.428,3.542,.683,'#fffdf7');
 mark(f,7,end,4.511,2.204,.594,'#383740');
 f.b(r/2,4.933,r,.093,rail,.244,.443)
}
function man(f,l){
 const end=f.w-4.137,x=(end+f.w)/2-.206;
 const w=end-l,holes=[];
 f.panel(l,end,.01,5.128,'#54392b',[]);
 f.b(l+w/2,4.815,w,.443,'#bc753d',.136,.343);
 f.b(l+w/2,4.714,w,.104,'#865332',.246,.342);
 f.b(l+w/2,4.658,w,.053,'#503a32',.221,.362);
 const piers=[0,.289,.565,.678,.991];
 for(const p of piers){
  const u=l+w*p+.026;
  f.b(u,.048,.985,4.597,'#543731',.219,.179);
  for(let i=0;i<7;i++)f.b(u,.337+i*.618,.911,.537,buff,.364,.152);
  f.b(u,.036,1.018,.244,mocha,.233,.296)
 }
 for(let i=0;i<4;i++){
  const a=l+w*piers[i],b=l+w*piers[i+1],u=(a+b)/2,sw=b-a-.931;
  if(i===2){shutter(f,u,.055,sw,3.873,'#614a40','#392824');continue}
  shutter(f,u,.361,sw,3.61,'#594641',mocha);
  f.b(u,3.961,sw+.113,.654,'#ecd19a',.258,.253);
  mark(f,8,u,4.289,sw*.841,.53,'#221b19');
  f.b(u,.026,sw,.279,'#8e735a',.222,.258)
 }
 shopGlass(f,holes,x,.394,2.056,3.064,'#624237',true);
 f.panel(end,f.w+.048,.015,5.128,'#dd9b52',holes);
 plinth(f,end,f.w,.681,[[x,2.056]],'#82634b');
 f.b(x,3.527,3.378,1.103,'#65382c',.219,.508);
 f.b(x,4.579,3.599,.622,'#d58d44',.226,.77);
 f.b(x,4.565,3.691,.089,'#f3bf80',.339,.722);
 mark(f,9,x,4.046,1.967,.741,'#fff3da');
 f.b(f.w-.22,.74,.535,4.251,chalk,.186,.281);
 f.b(f.w-.22,4.843,.668,.223,bone,.177,.405)
}
function gate(f){
 const x=f.w/2,holes=[];
 windowPair(f,holes,x,1.582,false,true);
 shopGlass(f,holes,x,.122,2.141,3.747,'#b1987c',true);
 for(let i=-5;i<=5;i++)f.b(x+i*.177,.193,.026,3.594,'#a79179',.212,.036);
 f.b(x,3.218,2.041,.039,'#ae9983',.21,.051);
 f.panel(-.038,f.w+.038,.01,12.311,bone,holes);
 plinth(f,0,f.w,.783,[[x,2.141]]);
 hood(f,x,4.007,2.641,'#674d41',.418,1.09);
 cap(f);
 f.b(x,12.207,2.538,.951,cream,.021,.411);
 f.b(x,12.45,1.792,.432,sun,.431,.039);
 f.b(x,13.119,2.728,.166,bone,-.059,.589);
 f.b(x,13.284,2.876,.068,'#81524a',-.083,.646)
}
function vine(f,x){
 const herb=['#39551b','#587525','#628826','#7e942c','#2b431c','#9ba834'];
 const rand=k=>(Math.sin(k*272.17+26)*56981.17)%1;
 for(const d of [-1,1])f.b(x+d*1.229,.045,.58,4.203,'#354818',.218,.371);
 f.b(x,4.008,2.941,.74,'#425918',.213,.388);
 for(let i=0;i<220;i++){
  const u=i<166?(i%2?1:-1)*1.233+rand(i)*.27:rand(i)*1.468;
  const y=i<166?.197+4.254*(i%83)/82:4.396+rand(i)*.313;
  f.add(new f.T.CylinderGeometry(.063,.169,.308,5).rotateX(.3+rand(i+165)).rotateZ(rand(i+65)*1.371).translate(x+u,y,.637+rand(i+28)*.115),herb[i%6])
 }
 f.add(new f.T.BoxGeometry(1.982,.105,.94).rotateX(.279).translate(x,3.915,.728),'#3b541f');
 f.b(x,3.626,1.988,.159,'#314914',1.112,.119)
}
function returnWall(f){
 const w=f.w,holes=[],step=w/6;
 for(let i=0;i<6;i++){
  windowPair(f,holes,step*(i+.5),2.057,i===2,true);
  f.b(i*step,5.209,.481,6.512,bone,.188,.164)
 }
 f.panel(-.041,w+.024,5.129,12.302,sand,holes);
 const arch=w*.887,door=w*.448,v=w*.676;
 const apertures=[];
 shopGlass(f,apertures,door,.349,1.589,3.224,'#553f37',true,0,true);
 hood(f,door,3.778,2.504,'#d6b38a',.351,1.046);
 shopGlass(f,apertures,v,.133,1.741,3.321,'#e1cfb8',true,0,true);
 vine(f,v);
 const a=4.906;
 apertures.push(aperture(arch,.048,a,4.302,.577));
 f.profile(aperture(arch,.048,a,4.302,.577),.061,.093,'#393b44');
 f.b(arch,.063,.043,4.279,'#242228',.154,.039);
 f.arch(arch,3.773,a,.577,.324,chalk,.213,.24);
 f.arch(arch,3.773,a+.648,.901,.051,cream,.244,.259);
 for(const d of [-1,1]){
  const u=arch+d*(a/2+.15);
  f.b(u,.077,.3,3.731,chalk,.207,.185);
  f.b(u,3.708,.407,.151,ivoryTone,.21,.263)
 }
 f.profile([[arch-.327,4.287],[arch+.327,4.287],[arch+.475,4.909],[arch-.475,4.909]],.203,.35,chalk);
 mark(f,10,arch,4.59,.465,.576,'#2d2627');
 const x=w*.531;
 shopGlass(f,apertures,x,2.811,1.18,1.093,chalk);
 for(const d of [-1,1])for(let i=-1;i<=1;i++){
  const span=.504-.188*Math.abs(i);
  f.rod(x+i*.181-span,3.358+d*(i*.181+span),x+i*.181+span,3.358+d*(i*.181-span),.22,.025,cream)
 }
 f.panel(-.041,w+.011,.018,5.132,sun,apertures);
 for(const u of [.081*w,.274*w])shutter(f,u,1.177,3.122,3.012,'#d0bfad',bone);
 plinth(f,0,w,.803,[[door,1.589],[v,1.741],[arch,a]],'#80766e');
 for(const u of [w*.588,w*.763])f.b(u,.805,.436,4.239,bone,.205,.152);
 f.b(w*.175,3.171,.798,1.027,'#574939',.213,.124);
 f.disc(w*.175,3.814,.122,.177,'#c19d70',.337,.028);
 f.disc(w*.175,3.566,.236,.093,'#c19d70',.337,.028);
 cap(f)
}
const ivoryTone='#f2dcbc';
export function create(T,s,L,m,small){
 const f=make(T,s.edge,s.key,m,small),g=make(T,L.sides[0],'corner39',m,small),h=make(T,L.sides[1],'lane16',m,small);
 const mid=f.w*.476;
 if(small){for(const a of [f,g,h])smallThree(a)}
 else{upstairs(f,mid);sport(f,mid);man(f,mid);cap(f);gate(g);returnWall(h)}
 attach(f,g);attach(f,h);return f.finish()
}
