import {House,cream,iron,ivory,gold,seq,wood} from './parade.js';
import art from './outlines-32.js';
const salmon='#ec9c78',orange='#fa560b',tile='#b69a87',roof='#893334',lemon='#ffcc14';
function bird(f,x,y,b){
 const path=[[x-b*.487,y-b*.485],...seq(21,i=>[x+b*(.518*Math.sin(i*Math.PI/20)-.05),y-b*.486*Math.cos(i*Math.PI/20)]),[x-b*.487,y+b*.485]];
 f.profile(path,.065,.028,'#171414');
 f.text('birdOrange',x,y,b,b,orange,.094,.013,0,0,'lit');
 f.text('birdWhite',x,y,b,b,ivory,.108,.013)
}
function pennant(f,x){
 const flag=[[x-.33,.414],[x+.33,.414],[x+.33,2.426],...seq(11,i=>[x-.33+.66*Math.cos(i*Math.PI/20),2.426+.697*Math.sin(i*Math.PI/20)])];
 f.bar([x+.326,.072,1.52],[x+.326,.143,1.52],.53,cream,18);
 f.rod(x+.326,.114,x+.326,2.446,1.51,.039,ivory);
 f.profile(flag,1.498,.031,orange);f.stroke(flag.slice(2),1.534,.039,'#ed5a15');
 f.text('dodo',x+.001,1.626,2.076,.267,ivory,1.538,.013,0,Math.PI/2)
}
export function create(T,s,L,m,small){
 const f=new House(T,L.edge,s.key,m,small,art),w=f.w,holes=[],l=.18*w,c=(w+l)/2,u=l*.51;
 if(small){
  f.distant(0,w,s.h,salmon,6,cream,wood);
  f.balcony(u,4.82,2.527,cream,true);f.b(c,3.786,5.69,.418,orange,.221,.106);
  return f.finish()
 }
 holes.push(f.opening(u,.488,1.373,3.124,.225,{door:true,dark:true,split:.786,sash:wood,trim:'#ecc6a3'}));
 holes.push(f.opening(u,4.817,1.519,2.528,.672,{split:.732,sash:wood}));
 f.panel(0,l,.01,9.309,'#f1cbad',holes);holes.length=0;
 f.balcony(u,4.82,2.527,cream,true);
 f.disc(.448,3.1,.24,.24,'#59252e',.264,.122);f.loop(.448,3.1,.205,.205,.014,'#ae7167',.387);
 f.text('32',.448,3.1,.22,.165,ivory,.424);
 f.base(0,u-.764,1.02,tile);f.base(u+.764,l,1.02,tile);
 const bays=seq(5,i=>l+(i+.5)*(w-l)/5);
 for(const [i,x] of bays.entries()){
  const door=!i||i===4,y=door?.497:1.176;
  holes.push(f.opening(x,y,1.506,3.526-y,0,{door,bars:0,sash:wood,trim:wood,rim:.038,split:(2.968-y)/(3.526-y)}));
  if(door){
   f.b(x-.265,.577,.076,2.381,wood,.128,.073);
   for(let h of [1.667,2.287])f.disc(x+.171,h,.085,.085,lemon,.064,.024,'lit');
   f.text('10–23',x+.171,1.979,.477,.139,ivory,.074,.025)
  }else if(i===1)bird(f,x,2.072,1.184);
  else if(i===2)f.text('КОФЕ',x,2.611,.84,.259,'#ff7606',.087,.052,.003,0,'lit');
  else{
   f.b(x,1.559,.681,.984,'#b45969',.071,.035);
   f.profile([[x-.339,1.561],[x-.339,2.04],[x-.202,2.136],[x+.15,1.959],[x+.34,2.11],[x+.34,1.561]],.11,.014,'#8e4764');
   f.profile([[x-.237,1.922],[x+.165,1.756],[x+.186,2.394]],.127,.014,'#ffbe5a');
   for(let [a,h] of [[-.065,1.916],[.077,1.89],[.086,2.121]])f.disc(x+a,h,.061,.071,'#d64817',.143,.012)
  }
  holes.push(f.opening(x,5.206,1.195,2.117,.588,{sash:wood,split:.718,rim:.135,trim:cream}));
  f.arch(x,6.735,1.48,.736,.075,ivory,.332,.088);
  for(const k of [-1,1]){
   const v=x+k*.802;
   f.b(v,5.188,.141,2.678,cream,.229,.132);
   for(let t of [5.26,6.714])f.b(v,t,.23,.119,ivory,.278,.154,.008);
  }
  f.profile([[x-.094,7.387],[x+.094,7.387],[x+.158,7.736],[x-.158,7.736]],.306,.16,ivory);
  f.b(x,6.231,1.082,.041,wood,.113,.052);
  f.band(x-.935,x+.935,7.841,[[.088,.151,cream],[.089,.226,ivory],[.089,.318,cream]]);
  f.b(x,8.107,1.565,.131,cream,.235,.093);
  f.b(x,4.564,1.508,.317,'#de8969',.22,.029);
  for(const k of [-1,1])f.b(x+k*.927,4.527,.327,.4,cream,.219,.056)
 }
 f.panel(l,w,.01,9.309,salmon,holes);
 f.base(l,bays[0]-.836,1.048,tile);f.base(bays[0]+.856,bays[4]-.856,1.048,tile);f.base(bays[4]+.836,w,1.048,tile);
 f.b(c,1.04,bays[4]-bays[0]-1.71,.077,cream,.216,.139);
 for(let x of [l,w-.507])f.b(x,1.068,.469,7.791,cream,.22,.081);
 for(let x of [.133,w-.147])f.drain(x,9.346,roof);
 f.band(0,w,8.659,[[.082,.138,cream],[.119,.236,ivory],[.242,.265,cream],[.098,.39,ivory],[.149,.489,cream],[.092,.543,roof]]);
 f.band(l,w-.446,4.427,[[.071,.195,cream],[.108,.212,ivory]]);
 f.band(l,w-.446,4.921,[[.109,.158,cream],[.082,.213,ivory]]);
 for(let i=1;i<=5;i++)f.b(l+2.587*i-.59,4.521,.184,.083,'#a89482',.281,.268);
 f.text('dodo',c,4.018,5.714,.58,orange,.23,.114,.024);
 f.text('dodo',c,4.028,5.714,.58,'#fff6ee',.365,.04,.004);
 for(const x of [c-2.586,c+2.586]){
  f.b(x,.014,1.531,.301,tile,.23,.469);
  f.add(new T.BoxGeometry(1.634,.062,.589).rotateX(.351).translate(x,.359,.47),'#a29696','metal')
 }
 pennant(f,c+1.26);
 return f.finish()
}
