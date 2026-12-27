import {House,attach,iron as I,ivory as C,gold as G} from './parade.js';
import marks from './type126.js';
const terra='#d87654',red='#aa4835',pale='#f6debf',navy='#202a77',white='#fffdf6',wine='#782338',slate='#565361';
const glassCache=new WeakMap();
function tint(f){const base=f.materials.glass;if(!glassCache.has(base)){const g=base.clone();g.color.set("#89afc9");g.emissive.set("#263c51");glassCache.set(base,g)}f.materials={...f.materials,glass:glassCache.get(base)}}
const range=n=>Array.from({length:n},(_,i)=>i);
function shield(f,x,y,id){
 if(f.small)return;
 const z=.5;
 for(const [r,c,d] of [[1,I,0],[.94,pale,.045],[.9,wine,.065]]){
 f.disc(x,y-.05,.314*r,.37*r,c,z+d,.036);f.disc(x,y+.257,.136*r,.128*r,c,z+d,.035);
 f.b(x,y+.018,.644*r,.236*r,c,z+d,.043)}
 f.b(x,y+.025,.014,.222,pale,.61,.013);
 for(const a of [-1,1])f.text(id,x+a*.145,y+.14,.097,.138,C,.624,.012);
 f.text(7,x,y-.065,.342,.071,C,.61,.013);f.text(id,x,y-.241,.107,.144,C,.61,.013)
}
function brick(f){
 const W=f.w,b=f.b.bind(f),holes=[],pitch=(W-1)/7;
 f.base(0,W,.88,pale);
 for(const i of range(7)){
 const x=.5+pitch*(i+.5),end=i<2||i>4;
 holes.push(f.opening(x,1.98,1.59,3.54,.81,{trim:terra,rim:.13,split:.73,sash:white}));
 b(x,1.83,2,.119,red,.22,.29);b(x,1.94,1.95,.067,pale,.235,.25);
 b(x,1.029,2.14,.635,red);b(x,1.096,1.99,.48,terra,.328,.04);b(x,1.15,1.84,.37,f.small?red:f.color,.362,.044);
 if(end)b(x,.14,.67,.168,I,.27,.03);else for(const a of [-.16,.16])b(x+a,.23,.106,.14,I,.27,.03);
 if(f.small)continue;
 f.arch(x,4.71,1.86,.94,.181,red,.245,.102);
 f.arch(x,4.71,2.22,1.12,.068,terra,.342,.091);
 for(let j=0;j<13;j++){
 let t=j*Math.PI/13+.012,v=(j+1)*Math.PI/13-.012;
 const pt=(a,r)=>[x+r*Math.cos(a),4.71+r*Math.sin(a)];
 f.profile([pt(t,.942),pt(t,1.094),pt(v,1.094),pt(v,.942)],.343,.05,j%2?'#ca6445':terra)}
 for(let a of [-1,1])b(x+a*.995,1.99,.115,2.74,terra,.255,.117);
 if(end)b(x,5.98,2.35,.105,terra,.24,.14)
 }
 f.panel(0,W,0,7,f.color,holes);
 for(const y of [.86,1.73,6.11,6.56,6.72,6.92])b(W/2,y,W,y===6.72?.2:.097,y>6.7?pale:red,.207,y>6.5?.401:.172);
 if(!f.small)for(let x=.24;x<W;x+=.42)b(x,6.33,.217,.27,terra,.22,.253);
 for(let x of [.32,.5+2*pitch,W-.5-2*pitch,W-.32]){
 b(x,.9,.637,5.71,red,.219,.12);
 if(!f.small)for(let i=0;i<15;i++)b(x,.94+.37*i,.603,.292,terra,.32,.11);
 if(x>1&&x<W-1)f.drain(x,6.9,slate)}
 for(let x of [3.18,W-3.18]){
 b(x,7,6.23,.69,f.color,-.19,.54);b(x,7.63,6.36,.102,terra,-.21,.66);
 for(let a of [-2.91,-.61,.61,2.91])b(x+a,7,.21,.65,terra,.315,.13);
 f.disc(x,7.57,.607,.596,f.color,-.19,.56);f.arch(x,7.54,.986,.518,.134,terra,.344,.119);f.arch(x,7.55,.56,.297,.093,red,.35,.091)}
 const u=W-.5-pitch;b(u,3.01,.538,.769,'#939399',.274,.135,.014);b(u,2.48,.5,.34,G,.28,.124,.01);
 f.disc(u,3.473,.094,.127,'#dbccc2',.416,.052);f.disc(u,3.288,.168,.069,'#dbccc2',.417,.047)
}
function classic(f,corner){
 const W=f.w,b=f.b.bind(f),n=corner?1:16,p=(W-.79)/n,holes=[],bronze='#624538';
 f.base(0,W,1.55,'#eed3bb');
 for(let i=0;i<n;i++){
 let x=.395+(i+.5)*p,w=Math.min(1.47,p*.62);
 for(let j of [0,1]){
 let y=j?6.26:2.17;
 holes.push(f.opening(x,y,w,j?3.29:2.81,0,{trim:C,rim:j?.115:.091,split:.743}));
 b(x,y-.437,w+.12,.251,C,.224,.103);
 }
 b(x,.25,w,1.07,pale,.267,.043);
 f.profile([[x-.16,5.04],[x+.16,5.04],[x+.268,5.568],[x-.268,5.568]],.23,.167,C);
 if(!f.small){
 for(let a of [-1,1]){
 b(x+a*p*.455,6.067,.109,4.32,C,.226,.103);
 b(x+a*p*.455,10.05,.198,.324,pale,.319,.136);
 for(let j=0;j<3;j++){
 let u=x+a*(.23+j*.103),y=9.95+j*.053;
 f.profile([[x,9.858],[u,y+.076],[u+a*.285,y+.154],[u+a*.146,y+.005]],.341,.069,bronze)}
 f.loop(x+a*.135,9.977,.113,.11,.033,bronze,.416,.031)}
 f.disc(x,9.973,.104,.152,bronze,.415,.1);
 }
 if(i%2===0){b(x,10.78,.654,.561,f.color,-1.23,.81);b(x,11.326,.752,.083,pale,-1.28,.92)}
 }
 f.panel(0,W,0,10.8,f.color,holes);
 for(const y of [1.53,5.61,5.76,6.014,9.746,10.309,10.53,10.729])b(W/2,y,W,y===5.76?.204:.112,C,.216,y>10?.352:.182);
 if(!f.small)for(let x=.18;x<W;x+=.413)b(x,10.365,.197,.193,pale,.324,.164);
 for(let i of corner?[0,1]:[0,1,6,10,15,16]){
 let x=.395+p*i;
 for(let j=0;j<10;j++)b(x,1.686+j*.386,.52,.345,pale,.234,.175,.012)}
 if(!corner){shield(f,.59,2.99,6);for(let x of [.121,W*.31,W*.69,W-.137])f.drain(x,10.71,C)}
 const x=W/2,w=corner?W-.1:p*4+.24;
 b(x,10.81,w,.527,f.color,-.186,.511);b(x,11.234,w+.112,.146,pale,-.205,.64);
 b(x,5.841,w,.238,C,.186,1.54,.022);
 f.ironwork(x,6.084,w-.046,I,1.633,1.031);
 if(!f.small)for(const i of range(Math.floor(w/.5))){
 let u=x-w/2+.25+i*.5;
 for(let j of [-1,1])f.loop(u,6.6+j*.193,.173,.172,.028,I,1.678,.04);
 if(i%4===0)f.bar([u,5.19,.27],[u,5.86,1.56],.061,slate)}
}
function music(f){
 const b=f.b.bind(f),W=f.w,L=5.12,X=10.01,D='#263241',A='#b6cfdc';
 b(W/2,6.69,W,.41,pale,-.1,.51);b(W/2,7.034,W,.142,wine,-.21,.69);
 b(.775,0,1.55,5.51,f.color,0,.26);b(.731,.18,1.28,3.126,slate,.24,.135);
 b(3.24,3.24,3.49,.293,pale,-1,1.43);
 for(let x of [1.525,4.982,W-.241])b(x,0,.438,7,f.color,-.09,.577);
 b(3.16,3.531,3.34,3.188,'#c89f87',-.99,.133);
 for(let y of [3.58,4.01,4.44])b(3.25,y,3.4,.046,wine,.349,.052);
 for(let x of [2.28,3.26,4.236])b(x,3.53,.042,.92,wine,.34,.056);
 if(!f.small){
 shield(f,1.514,2.77,5);
 b(3.12,4.76,2.828,.611,pale,-.853,.036);f.text(4,3.109,5.067,2.276,.319,'#41242c',-.811,.022);
 for(let i=0;i<9;i++){
 let x=1.89+i*.34;b(x,.08,.04,3.17,I,-.351,.044);
 for(let y of [.49,1.39,2.29]){
 f.disc(x,y+(i%3)*.153,.103,.096,I,-.292,.041);
 f.stroke([[x,y+.01],[x+.184,y+.278],[x+.129,y+.481],[x,y+.621]],-.303,.049,I)}}
 for(let y=.22;y<3.26;y+=.458)b(3.26,y,3.143,.039,I,-.33,.047);
 }
 b(X,3.18,9.79,3.56,'#58404a',-.102,.177);b(15.394,0,.847,6.95,pale,0,.29);
 b(15.39,3.599,.722,2.615,D,.24,.1,0,'glass');
 for(let i=0;i<=10;i++)b(5.26+i*.948,3.31,.069,3.053,C,.184,.128);
 for(let y of [3.34,4.84,6.297])b(X,y,9.599,.079,C,.192,.141);
 // Openwork cast screen. Flat ribbons avoid dense tessellation of thin cylinders.
 function ribbon(arr,t=.048,z=.242){
 for(let j=1;j<arr.length;j++){
 let [x,y]=arr[j-1],[u,v]=arr[j];
 f.add(new f.T.BoxGeometry(Math.hypot(u-x,v-y)+.021,t,.071).rotateZ(Math.atan2(v-y,u-x)).translate((x+u)/2,(y+v)/2,z),C)}}
 for(let i=0;i<10;i++)for(let j of [0,1]){
 let x=5.734+i*.948,y=4.09+1.476*j;
 if(i===4||i===5){
 let d=i===4?1:-1;
 ribbon([[x-d*.459,y-.602],[x+d*.096,y+.727],[x+d*.33,y-.733]],.089);
 f.loop(x-d*.145,y+.16,.246,.296,.057,C,.256,.078);
 ribbon([[x-d*.479,y+.678],[x-d*.216,y+.312],[x+d*.428,y+.031]],.061);continue}
 f.loop(x,y,.147,.206,.047,C,.207,.092);
 if(!f.small)for(let k=0;k<12;k++)ribbon(range(8).map(l=>{
 const t=l/7,a=k*Math.PI/6+(i%2?1:-1)*t*1.22,r=.266+.736*t,m=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));
 return [x+.47*r*Math.cos(a)/m,y+.73*r*Math.sin(a)/m]}))
 }
 function panes(x,w,n,z,h){
 b(x,.287,w,h,D,.014,z-.014);
 for(let i=0;i<n;i++)b(x-w/2+w*(i+.5)/n,.424,w/n-.086,h-.255,A,z,.027,0,'glass')
 }
 panes(6.831,3.28,4,.78,3.042);b(6.84,2.53,3.31,.087,D,.809,.048);
 panes(9.404,1.83,2,.149,2.79);b(9.43,3.04,2.24,.33,A,.02,.99);
 f.steps(7.694,4.78,.336);
 b(12.942,0,5.411,3.287,A,.02,1.074);b(12.942,0,5.491,.279,D,1.07,.126);
 b(12.943,.28,5.423,.475,C,1.088,.118);
 panes(12.942,4.932,4,1.217,2.504);b(12.942,.277,5.04,.461,C,1.246,.039);
 b(12.935,3.236,5.885,.123,I,-.012,1.56,.022);
 b(X,6.285,9.833,.926,navy,.185,.338,.023);
 f.arch(12.026,6.775,2.1,.98,.061,navy,.368,.173);
 f.profile(range(41).map(i=>[12.026+1.062*Math.cos(i*Math.PI/40),6.775+.99*Math.sin(i*Math.PI/40)]),.523,.044,white);
 b(11.868,6.298,2.607,.901,white,.532,.038);
 for(let i=0;i<7;i++){
 let x=13.239+i*.214;f.profile([[x,6.3],[x+.121,6.3],[x+.369,7.188],[x+.248,7.188]],.529,.039,white)}
 f.disc(13.176,6.378,.223,.223,white,.578,.056);
 f.disc(13.176,6.378,.163,.163,'#da293c',.639,.041);
 f.text(100,8.893,6.75,3.055,.689,white,.544,.082);
 f.text(1,11.824,6.748,2.327,.699,navy,.581,.044);
 b(13.053,3.341,3.081,.662,D,1.403,.061,.018);
 f.text(102,13.053,3.692,2.789,.512,I,1.466,.071);
 f.text(2,13.053,3.692,2.789,.512,white,1.541,.021);
 f.text(3,13.053,3.012,1.629,.302,I,1.103,.037);
 if(!f.small)for(let x of [14.64,15.711]){
 const T=f.T;
 f.bar([x,.07,2.232],[x,2.708,2.232],.043,D);
 f.add(new T.CylinderGeometry(.375,.406,.084,18).translate(x,.103,2.232),wine);
 f.add(new T.CylinderGeometry(.079,.228,1.724,10).translate(x,1.583,2.232),pale);
 f.add(new T.CylinderGeometry(.003,.227,.613,10).translate(x,2.327,2.232),C);
 for(let j=0;j<8;j++){let a=j*.7854;f.bar([x+.224*Math.cos(a),.738,2.232+.224*Math.sin(a)],[x+.111*Math.cos(a),2.089,2.232+.111*Math.sin(a)],.034,C,5)}
 }
}
export function create(T,s,item,m,small=false){
 const f=new House(T,item.edge,s.key,m,small,marks);f.color=s.wall;tint(f);
 if(s.key==='muztorg')music(f);
 else if(s.key==='red-arch-house')brick(f);
 else{
 classic(f,false);
 const g=new House(T,item.sides[0],s.key+'-return',m,small,marks);g.color=s.wall;tint(g);
 classic(g,true);attach(f,g)
 }
 const group=f.finish();
 group.traverse(o=>{if(o.name.endsWith('-sign'))o.castShadow=o.receiveShadow=false});
 return group
}
