import {House,cream,iron,ivory,gold,seq,slate,attach,ring} from './parade.js';
import art from './outlines-40.js';
const lemon='#e9bf6d',ochre='#dca651',sage='#b7c589',taupe='#998173',shadow='#74563f';
function turret(f){
 const T=f.T,R=1.61;
 const drum=(y,h,r,c,top=r)=>f.add(new T.CylinderGeometry(top,r,h,48).translate(0,y+h/2,.02),c);
 drum(4.44,6.98,R,sage);
 for(const [y,h,r,c] of [[4.39,.12,1.66,cream],[4.51,.13,1.8,ivory],[4.64,.07,1.84,slate],[5.98,.038,1.625,'#949964'],[8.89,.025,1.624,'#949964'],[10.12,.025,1.623,'#949964'],[11.28,.19,1.66,cream],[11.47,.08,1.75,ivory],[11.55,.085,1.84,slate]])drum(y,h,r,c);
 for(let i=0;i<5;i++){
  const a=i/5*Math.PI/2,b=(i+1)/5*Math.PI/2;
  drum(11.62+Math.sin(a)*.95,(Math.sin(b)-Math.sin(a))*.95,1.58*Math.cos(a),slate,1.58*Math.cos(b))
 }
 drum(12.39,.11,.92,iron);drum(12.5,.15,.82,slate,.75);drum(12.65,.069,.83,iron);
 drum(12.72,.39,.78,slate,.089);drum(13.08,1.03,.052,gold,.013);
 if(!f.small)for(let i=0;i<24;i++){
   let a=i*Math.PI/12;
   const p=t=>[1.595*Math.cos(t)*Math.sin(a),11.62+Math.sin(t)*.95,.02+1.595*Math.cos(t)*Math.cos(a)];
   for(let j=0;j<4;j++)f.bar(p(j*Math.PI/10),p((j+1)*Math.PI/10),.026,'#83786e',6);
 }
 if(!f.small)for(let i=0;i<56;i++){
  const a=2*Math.PI*i/56;f.b(1.68*Math.sin(a),11.27,.09,.11,ivory,.02+1.68*Math.cos(a)-.05,.10)
 }
 const angled=(a,u,z,y,w,h,d,c,mat='stone')=>f.add(new T.BoxGeometry(w,h,d).translate(u,y+h/2,z).rotateY(a).translate(0,0,.02),c,mat);
 for(const a of [-Math.PI/4-.91,-Math.PI/4,-Math.PI/4+.91]){
  angled(a,0,R,6.03,.92,2.38,.115,cream);
  angled(a,0,R+.063,6.10,.77,2.21,.04,'#95adcb','glass');
  angled(a,0,R+.11,7.61,.82,.078,.073,ivory);
  angled(a,0,R+.097,6.01,1.012,.08,.23,cream);
  if(!f.small)for(let i=0;i<15;i++){
   const j=i*Math.PI/15,k=(i+1)*Math.PI/15;
   const p=t=>new T.Vector3(.46*Math.cos(t),8.4+.42*Math.sin(t),R+.034).applyMatrix4(new T.Matrix4().makeRotationY(a)).toArray();
   f.bar(p(j),p(k),.073,cream,6)
  }
  angled(a,0,R+.056,8.36,.96,.08,.09,cream)
 }
 for(const [x,z] of [[-1.42,.61],[-.61,1.42]]){
   for(const [y,h,d] of [[0,.31,.31],[.31,.91,.16],[.88,3.55,.1],[4.14,.28,.21],[4.35,.087,.31]])f.bar([x,y,z],[x,y+h,z],d,y?iron:taupe,10)
 }
 // Chamfered display and the winged bottle in front of it.
 const a=-Math.PI/4;
 const local=(u,y,v)=>[(u-v)*Math.SQRT1_2,y,(u+v)*Math.SQRT1_2+.02];
 angled(a,0,.38,.01,2.54,4.38,.44,lemon);
 angled(a,0,.62,.01,2.48,.76,.14,taupe);
 angled(a,0,.637,.76,1.49,2.95,.104,cream);
 angled(a,0,.70,.84,1.36,2.75,.058,'#647789','glass');
 angled(a,0,.75,2.99,1.4,.085,.064,cream);
 if(!f.small){
  const stroke=(pts,c)=>{for(let i=1;i<pts.length;i++)f.bar(local(...pts[i-1],.81),local(...pts[i],.81),.026,c,6)};
  stroke([[-.055,2.74],[.055,2.74],[.055,2.55],[.14,2.47],[.14,1.86],[-.14,1.86],[-.14,2.47],[-.055,2.55],[-.055,2.74]],'#ffda12');
  for(const s of [-1,1]){
    stroke([[.19,2.30],[.48,2.56],[.45,2.4],[.36,2.31],[.46,2.33],[.32,2.18],[.39,2.18],[.22,2.07]].map(([x,y])=>[x*s,y]),ivory);
    let u=s*.2,c=s<0?'#ff56b4':'#48eafb';
    stroke([[u-.13,1.6],[u+.13,1.6],[u+.14,1.42],[u+.08,1.33],[u,1.31],[u-.08,1.33],[u-.14,1.42],[u-.13,1.6]],c);
    stroke([[u,1.31],[u,1.07]],c);stroke([[u-.12,1.07],[u+.12,1.07]],c);
    stroke([[u-.13,1.49],[u+.13,1.49]],c);
  }
  stroke([[-.11,3.1],[-.12,3.31],[.1,3.31],[.08,3.1],[-.11,3.1]],'#ff753c');
  stroke([[0,3.24],[0,3.45],[.36,3.7]],'#ff7839');
 }
}
function rack(f,x,w){
 if(f.small)return;
 const n=Math.floor(w/.33);
 for(let k=0;k<2;k++){
  const y=1.06+.69*k;
  f.b(x,y,w-.22,.058,shadow,.055,.085);
  for(let j=0;j<n;j++){
    let u=x+(j-(n-1)/2)*(w-.31)/n,c=['#60422b','#334a43','#613426'][(j+k)%3];
    f.b(u,y+.061,.123,.326,c,.058,.081);f.b(u,y+.38,.046,.128,c,.073,.052);
    f.b(u,y+.139,.111,.146,j%2?'#cf9553':'#d6b77e',.142,.013)
  }
 }
}
function wing(f,start,end,side=false){
 const n=7,bay=(end-start)/n,cx=(start+end)/2,P=t=>start+bay*t;
 const cut=[];
 for(let i=0;i<n;i++){
   const x=P(i+.5), special=i>=2&&i<=4;
   const isDoor=i===1||i===3;
   const w=bay*(isDoor?.46:i===6&&!side?.80:.72),y=isDoor?.38:.93;
   cut.push(f.opening(x,y,w,3.78-y,0,{door:isDoor,sash:side&&i===1?'#533728':cream,dark:side&&i===1,split:isDoor?.745:.728,bars:isDoor?0:i===6?2:1,trim:null}));
   if(!isDoor){
     f.base(x-w/2,x+w/2,.90,taupe);
     // Only the first display case belongs to Алко-Холл.
     if(!side && i===0)rack(f,x,w);
     if(i!==5){
       f.b(x,0,w*.85,.397,taupe,.224,.71);
       f.b(x,.39,w*.92,.38,'#4e312a',.256,.66,.012);
       if(!side&&!f.small){
        f.text('signpost',x-.065,.588,w*.55,.148,ivory,.925,.009);
        f.rod(x+w*.26,.58,x+w*.374,.58,.94,.016,ivory);
        f.stroke([[x+w*.34,.627],[x+w*.38,.58],[x+w*.34,.534]],.94,.014,ivory)
       }
     }
   }else if(!side&&i===3){
     f.b(x,1.47,w-.13,.52,cream,.184,.042);f.b(x,1.54,w-.32,.38,'#443933',.23,.04)
   }
   const wy=5.81,ww=bay*(special?.53:.61);
   cut.push(f.opening(x,wy,ww,2.51,.14,{sash:cream,trim:cream,split:.686}));
   if(!f.small){
    f.b(x,5.23,ww+.2,.32,'#d9b795',.22,.079,.011);f.b(x,5.26,ww+.125,.278,cream,.303,.045);
    const top=8.23;
    f.arch(x,top,ww+.21,.35,.077,cream,.297);
    f.arch(x,top,ww+.32,.42,.042,ivory,.299);
    if(!special||i===3){
     f.disc(x,8.64,.25,.25,cream,.31);
     f.disc(x,8.64,.15,.15,lemon,.355);
     f.loop(x,8.64,.215,.215,.039,ivory,.36)
    }else f.arch(x,8.60,ww+.40,.34,.085,ivory,.292);
   }
 }
 f.panel(start,end,.014,10.36,lemon,cut);
 for(let i=0;i<=n;i++){
  const x=P(i),special=i>=2&&i<=5,w=bay*(special?.32:.197);
  if(i===n||i===0)continue;
  f.base(x-w/2,x+w/2,.91,taupe);
  for(let j=0;j<9;j++)f.b(x,.91+j*.326,w,.31,special?cream:'#f1ca8c',.216,.127);
  if(special){
    f.bar([x,5.12,.317],[x,8.91,.317],.362,cream,14);
    for(const [y,d] of [[5.09,.49],[5.29,.43],[8.65,.41],[8.78,.53]])f.bar([x,y,.317],[x,y+.12,.317],d,ivory,14);
    f.b(x,8.92,.59,.65,cream,.186,.33,.017);
    for(const y of [8.9,9.42,10.06])f.b(x,y,.76,.118,ivory,.199,.42,.013)
  }else f.b(x,5.05,.19,3.33,cream);
  f.b(x,9.56,.225,.59,cream,.228,.20)
 }
 f.band(start,end,4.79,[[.068,.15,cream],[.148,.237,cream],[.052,.332,ivory]]);
 f.band(start,end,9.306,[[.06,.14,cream],[.1,.2,cream]]);
 f.band(start,end,10.02,[[.11,.16,cream],[.155,.268,cream],[.064,.413,ivory],[.073,.448,slate]]);
 if(!f.small)for(let x=start+.12;x<end;x+=.174)f.b(x,9.87,.097,.154,cream,.24,.135);
 f.b(cx,10.33,bay*3.25,.68,lemon,-.025,.36);
 f.b(cx,10.96,bay*3.34,.095,cream,-.036,.49);
 for(let i=-6;i<=6;i++)if(Math.abs(i)>1)f.b(cx+i*bay*.236,10.42,.124,.55,cream,.327,.072);
 f.profile([[cx-1.07,10.37],[cx-1.07,11.31],[cx,11.83],[cx+1.07,11.31],[cx+1.07,10.37]],.153,.29,cream);
 f.profile(apWindow(cx),.445,.029,'#424554');
 for(let s of [-1,1])f.rod(cx,11.84,cx+s*1.14,11.32,.48,.123,ivory);
 f.b(cx,10.82,.74,.048,cream,.48,.07);
 f.balcony(cx,5.065,bay*1.84,cream,side);
 if(side){
   const x=P(1.5);
   f.profile([[x-1.19,3.8],[x,4.47],[x+1.19,3.8]],.19,1.12,'#8e4835');
   for(let j of [-1,1]){f.rod(x+j*1.24,3.8,x,4.49,1.32,.1,iron);f.bar([x+j*.92,3.15,.22],[x+j*.92,3.83,1.24],.074,iron)}
 }else{
   const a=P(1.13),b=P(4.04);
   for(const h of [4.1,4.43])f.b(a,h,bay*1.86,.049,'#744154',.233,.096);
   f.text('alko',a+.035,4.222,bay*1.61,.53,'#754435',.31,.071);
   f.text('alko',a,4.26,bay*1.61,.53,ivory,.385,.066,.003);
   for(const [lo,hi] of [[0,.475],[.535,1]])f.b(b+(lo+hi-1)*bay*1.18,3.939,(hi-lo)*bay*2.36,.635,ivory,.231,.118,.008);
   f.text('pharmacy',b,4.25,bay*2.29,.497,'#005538',.355,.075,.002);
   f.plate('40',start+.235,3.28,.48);
   for(let j=0;j<2;j++){
    const u=cx-bay*.83+j*.58;
    f.b(u,5.76,.58,.21,'#935138',1.22,.3);
    for(let i=0;i<9&&!f.small;i++){const x=u+(i%5-2)*.108,y=6+.1*Math.sin(i);f.disc(x,y,.11,.101,'#637429',1.38);f.disc(x,y+.073,.061,.052,ivory,1.44)}
   }
 }
}
function apWindow(x){return [[x-.36,10.41],[x+.36,10.41],...seq(13,i=>[x+.36*Math.cos(i*Math.PI/12),11+.33*Math.sin(i*Math.PI/12)])]}
export function create(T,s,L,m,small){
 const f=new House(T,L.edge,s.key,m,small,art);
 const side=new House(T,L.sides[0],s.key+'-return',m,small,art);
 if(small){
  side.distant(0,side.w-1.52,10.36,lemon,7);attach(f,side);
  f.distant(1.53,f.w,10.36,lemon,Math.round((f.w-1.53)/2.86));
  turret(f);return f.finish()
 }
 wing(side,0,side.w-1.52,true);
 side.drain(.114,10.34);
 attach(f,side);
 const stop=s.displayOutline?24.66:21.75;
 wing(f,1.53,stop);turret(f);
 for(const [lo,hi] of [[0,1.53],[stop,f.w]]){
   const holes=[];
   const count=Math.round((hi-lo)/2.70);
   if(lo>0)for(let i=0;i<count;i++){
     let x=lo+(hi-lo)*(i+.5)/count;
     holes.push(f.opening(x,.93,1.72,2.83,0,{trim:null}),f.opening(x,5.81,1.53,2.51,.14));
     f.b(x,5.2,1.69,.34,cream);f.arch(x,8.38,1.76,.36,.076,ivory);
   }
   f.panel(lo,hi,.014,10.36,lemon,holes);
   if(lo>0){
    f.base(lo,hi,.9,taupe);
    f.band(lo,hi,4.79,[[.125,.19,cream],[.142,.31,ivory]]);
    f.band(lo,hi,9.991,[[.154,.183,cream],[.18,.326,cream],[.079,.41,slate]]);
    for(let i=0;i<=count;i++)f.b(lo+(hi-lo)*i/count,5.04,.23,4.95,cream)
   }
 }
 f.b(-.039,0,.31,4.49,lemon,-1.58,1.755);
 f.b(-.493,0,.704,4.4,lemon,-1.64,.586);
 for(const x of [1.50,stop,f.w-.13])f.drain(x,10.35,'#9b8774');
 return f.finish()
}
