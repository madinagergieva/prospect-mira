import earcut from '../earcut.js'
// Quarter study. © OpenStreetMap contributors. Plane positions in local metres.
// Storey counts from published housing summaries. Internal division, elevations and entrances estimated.
export function quarter({T,root,cube,plane,rod,nightGroup,floorAt}){
 const P={"181089543": [[-42.54722533312228, -64.36427118714629], [-41.9245002535211, -47.603137380770434], [-4.728593252580229, -48.8764917608829], [-5.350400154209169, -65.63722939909815]], "181089415": [[-98.84369039744807, -14.167975494524192], [-98.0469729225247, 17.82215603482645], [-68.47572766159035, 17.166712125963727], [-70.0598969372814, -44.16191820038512], [-70.41869012750645, -58.243221422979545], [-79.91045512188204, -58.03338746113021]], "332199864": [[-2.9735310148232763, -64.97435151122237], [-2.7077720911065732, -54.02953958070181], [6.853182507312795, -54.235658883445495], [6.5870274154355215, -65.17955263599391]], "332193343": [[9.199849650457374, -66.33824196803062], [9.85475290630085, -47.05935230276502], [21.04111555552612, -47.410394579448464], [20.386212299682533, -66.6892842447141]], "332193338": [[21.937494957244123, -66.80628901533814], [22.091110326707085, -54.41015464537162], [27.386312604143647, -54.46048198417016], [27.44220494039771, -50.04397136528247], [43.44600970861505, -50.20385551328627], [43.56374156433387, -40.58192830455362], [56.03505000796973, -41.030931315342265], [55.48832396397219, -51.61231721856002], [54.13817355113302, -51.59041144968124], [53.98013974147926, -64.32716654330714], [52.839636858413826, -66.53788275614845], [51.24577777559523, -67.10469685628799]], "332238116": [[28.2470508538156, -40.0406227731532], [28.539870393300443, -32.53335731112935], [56.32786954745447, -33.523665853318455], [56.03505000796973, -41.030931315342265], [43.56374156433387, -40.58192830455362]], "262672204": [[33.95442182471125, -4.4733584195291165], [34.14152039494556, 7.332765039295826], [58.887465424902686, 7.014259820600147], [58.41938109118014, -23.087137672814027], [49.702539662094324, -22.96443274147962], [49.994706689314675, -4.6774036654321485]]},pi=Math.PI, cream='f4ddb3', milk='fff0d4',lead='675262',ink='4d4047',red='a65944',brass='cc9149'
 const greys=['635468','567386','687185','787580','50475d']
 // All elevations run left to right when viewed from outside. Positive d points outwards.
 function face(a,b,Y){
  const W=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/W,s=(b[1]-a[1])/W,ang=Math.atan2(-s,c)
  function pt(u,h,d){return [a[0]+u*c-d*s,Y+h,a[1]+u*s+d*c]}
  function box(u,h,d,w,t,g,col,tilt=0){cube(...pt(u,h,d),w,t,g,col,ang,tilt)}
  function bar(i,j,w,col){rod(pt(...i),pt(...j),w,col)}
  function lit(u,h,d,w,t,color=0){windows[color].push([...pt(u,h,d),ang,w,t])}
  return {W,pt,box,bar,lit,ang}
 }
 const windows=[[],[],[]]
 const Y=floorAt(-23,-56),B=P[181089543]
 const tween=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 const cut=.513,midA=tween(B[0],B[3],cut),midB=tween(B[1],B[2],cut)
 function windowRow(f,u,h,d,w,t,seed,bay=false){
  const {box,lit}=f
  const trim=seed%9===1?'a47858':milk
  box(u,h,d,w+.17,t+.19,.153,'846258')
  box(u,h,d+.062,w+.05,t+.08,.123,trim)
  box(u,h,d+.133,w-.11,t-.09,.048,greys[seed%5])
  if((seed*17+13)%47<17)lit(u,h,d+.168,w-.13,t-.1,seed%3)
  for(let n of bay?[-.255,0,.255]:[.058])box(u+w*n,h,d+.2,.064,t,.061,trim)
  box(u,h+t*.236,d+.199,w,.061,.064,trim)
  box(u,h-t*.5-.061,d+.161,w+.2,.102,.293,cream)
 }
 // Coordinates are expressed along the facade as viewed from the street.
 function sign(f,u,h,d,w,t,txt,bg,fg){
  let a=document.createElement('canvas');a.width=768;a.height=Math.round(768*t/w)
  let cv=a.getContext('2d')
  cv.fillStyle='#'+bg;cv.fillRect(0,0,a.width,a.height)
  cv.fillStyle='#'+fg;cv.font='bold '+Math.floor(a.height*.75)+'px Arial, sans-serif'
  cv.textAlign='center';cv.textBaseline='middle';cv.fillText(txt,384,a.height*.545,722)
  let tx=new T.p(a);tx.colorSpace=T.$;tx.needsUpdate=true
  let m=new T.z(new T.q(w,t),new T.H({map:tx,roughness:.99,emissiveMap:tx,emissive:new T._('#444044')}))
  m.position.set(...f.pt(u,h,d));m.rotation.y=f.ang;root.add(m)
  f.box(u,h,d-.069,w+.05,t+.048,.124,bg)
 }
 function disc(f,u,h,d,r,glass,framed=true){
  const {box,bar,pt}=f
  const p=(a,R=r,D=d)=>[u+Math.sin(a)*R,h+Math.cos(a)*R,D]
  for(let i=0;i<32;i++){
   let a=i*pi/16,b=a+pi/16
   plane(pt(u,h,d),pt(...p(a)),pt(...p(b)),pt(u,h,d),glass)
   bar(p(a,r,d+.045),p(b,r,d+.045),framed?.111:.05,framed?'f4e8d1':'938480')
   if(framed)bar(p(a,r-.137,d+.062),p(b,r-.137,d+.062),.043,'c49c64')
  }
  for(let k=-4;k<=4;k++){
   let x=k*r*.2,H=Math.sqrt(r*r-x*x)
   box(u+x,h,d+.113,k?.043:.073,H*2,.044,k?'473f44':milk)
  }
  if(framed)for(let s of [-1,1])for(let t of [-1,1]){
   let prev
   for(let j=0;j<=13;j++){
    const a=pi*.14+j*.48,l=(.30-j*.018)*r,q=[u+s*(.345*r+l*Math.sin(a)),h+t*(.335*r+l*Math.cos(a)),d+.15]
    if(prev)bar(prev,q,.043,'473f44');prev=q
   }
  }
 }
 function ac(f,u,h,d){
  f.box(u,h,d+.185,.85,.58,.42,'ede4d6')
  f.box(u-.07,h,d+.406,.5,.415,.04,'776c6b')
  for(let i=-2;i<=2;i++)f.box(u-.07,h+i*.072,d+.441,.49,.032,.035,'d1c9b9')
  f.bar([u+.22,h-.34,d],[u+.22,h-.34,d+.453],.062,lead)
 }
 function bars(f,u,h,d,w,t){
  for(let y of [h-t/2,h+t/2])f.box(u,y,d,w,.045,.089,ink)
  for(let i=0;i<=8;i++){
   let x=u-w/2+w*i/8
   f.bar([x,h-t/2,d],[x,h-t*.28,d+.084],.031,ink)
   f.bar([x,h-t*.28,d+.084],[x,h+t*.5,d],.031,ink)
  }
 }
 function steps(f,u,d,w,n,h,stone){
  for(let i=0;i<n;i++)f.box(u,h-(i*.145)-.072,d+.5+i*.307,w,.16,1.14,stone)
  for(let s of [-1,1]){
   const x=u+s*(w/2-.138),p=d+.68
   f.bar([x,h+.91,p],[x,h+.91-.145*n,p+n*.307],.057,lead)
   f.bar([x,h+.91,p],[x,h+.91,.1],.057,lead)
   for(let i=0;i<=n;i++)f.box(x,h+.425-i*.145,p+i*.307,.044,.96,.045,ink)
  }
 }
 const ochre='d59c48',sand='dfb56d',ivory='ebcc93',foot='616257'
 function nal(f,H,l,no){
  let localGlow=new T.J(0xffcc88,5.7,7.3,1.58);localGlow.position.set(...f.pt(no===11?12:10,3.291,1.528));nightGroup.add(localGlow)
  const {box,W,bar,lit}=f,first=no===11
  let at=(x)=>x*W/18.6
  box(W/2,H/2-.37,-.108,W+.021,H+.9,.32,first?ivory:'ebc07a')
  box(W/2,1.63,.092,W,4.17,.23,first?'d29a43':'daa557')
  box(W/2,-.12,.144,W,.96,.225,foot)
  for(let h of [1.32,2.38,3.54])box(W/2,h,.214,W,.043,.041,'876255')
  for(let y of [3.8,H-.35,H])box(W/2,y,.19,W+.17,.156,.39,cream)
  // Wide glazed balconies towards the ends. Projecting paired windows towards the centre.
  let bays=first?[[1.65,3.23,.52,sand],[6.46,6.21,1.03,ivory],[12.68,6.11,1.27,ochre],[17.18,2.7,.06,ivory]]:
                    [[2.72,5.19,1.14,'d8a258'],[6.28,1.7,.76,sand],[9.9,5.21,1.18,'daa453'],[15.51,5.64,.96,sand]]
  for(let [k,[x,w,d,col]]of bays.entries()){
   let u=at(x),a=at(w),start=(!first&&k===3)||first&&k===0?6.92:3.88
   box(u,(H+start)/2,d/2,a,H-start,d+.13,col)
   box(u,start+.124,d/2,a+.07,.187,d+.24,'b98249')
   if(d>.14)for(let s of [-1,1])box(u+s*(a/2-.33),start-.19,d*.43,.34,.51,d*.96,col)
   for(let i=1;i<l;i++){
    let h=i*3.06+2.42,seed=i*31+k*11+no
    if(h<start){windowRow(f,u,h,.08,1.14,1.78,seed);continue}
    if((first&&k===1)||(!first&&k===3)){
     windowRow(f,u,h+.055,d+.09,a-.35,2.21,seed,true)
     for(let q of [-3,-1,1,3])box(u+q*(a-.35)/8,h+.05,d+.29,.058,2.17,.07,milk)
     box(u,h-1.42,d+.08,a+.074,.107,.223,cream)
    }else if(!first&&k===1){
     windowRow(f,u,h,.112,1.21,2.31,seed)
     box(u,h-.954,d+.085,a,1.03,.22,ochre)
     box(u,h-.397,d+.164,a,.067,.113,ink)
     for(let i=0;i<6;i++)box(u-a*.45+i*a*.18,h-.59,d+.162,.03,.365,.047,ink)
    }else{
     let z=(!first&&k!==3)||(first&&k===0),n=a<3.41?1:2
     for(let b=0;b<n;b++){
      let m=u+(b-(n-1)/2)*a*.451
      if(z&&b===(k===2?0:n-1)){
       box(m,h-.11,d+.379,2.23,3.06,.72,col)
       windowRow(f,m,h+.074,d+.757,1.95,2.25,seed+b)
       for(let s of [-1,1])box(m+s*1.12,h+.06,d+.41,.066,2.1,.637,greys[(i+b)%5])
      }else{
       windowRow(f,m,h,d+.104,n===1?1.38:1.75,2.03,seed+b)
       if(i%3===2&&k===2)for(let j of [0,1,2])box(m,h-.67+j*.156,d+.419,1.89,.049,.11,ink)
      }
     }
    }
   }
   box(u,H-.12,d*.51,a+.149,.204,d+.32,milk)
  }
  const w=(u,width)=>{u=at(u);windowRow(f,u,1.98,.221,width,1.87,14);bars(f,u,1.98,.519,width+.06,1.9)}
  function entry(x,width,label){
   let u=at(x),h=label==='clinic'?.29:.51
   box(u,h+1.23,.294,width+.26,2.66,.25,'625053')
   box(u,h+1.19,.44,width,2.38,.142,milk)
   for(let i=0;i<2;i++){
    let a=u+(i-.5)*width/2
    box(a,h+1.29,.545,width/2-.107,2.03,.072,label==='ВСП-1'?'a6b1b2':'536170')
    box(a,h+1.31,.605,.057,.52,.094,ink)
   }
   box(u,h+2.56,.38,width+.4,.19,.52,'5f4441')
   steps(f,u,.48,width+.62,label==='clinic'?3:5,h,'ae9e93')
   if(label==='ВСП-1')sign(f,u,3.422,.354,1.58,.385,label,'dca559','362e3a')
  }
  if(first){
   box(at(2.34),1.87,.264,at(4.14),3.49,.181,'614749')
   for(let i=0;i<16;i++)box(at(.46+i*.247),1.84,.388,.058,3.3,.105,'8e6e5a')
   entry(5.78,1.41,'');w(9.08,1.54);entry(12.32,1.484,'clinic')
   disc(f,at(16.375),1.91,.31,1.125,'494757')
   sign(f,at(6.32),3.32,.428,2.36,.452,'НАЛЬЧИКСКАЯ  11','286084','fff6e2')
   sign(f,at(10.965),2.48,.423,.765,.65,'ЦЕНТР','347698','fff5cf')
   box(at(13.45),2.76,.77,.133,1.02,1.034,'2c769c')
   for(let q of [-1,1])box(at(13.45)+q*.084,2.76,.79,.05,.43,.089,milk)
   ac(f,at(17.91),3.42,.24)
  }else{
   entry(2.58,2.49,'');w(5.26,1.15);w(7.06,1.15)
   entry(9.91,2.71,'ВСП-1');disc(f,at(13.32),1.975,.31,1.12,'bf9955')
   w(15.91,1.23);w(17.64,1.23);ac(f,at(7.71),3.51,.19);ac(f,at(12.016),3.51,.19)
   for(let j of [2,4,7])ac(f,at(7.18),j*3.06+1.32,1.234)
   box(.115,H*.5,.34,.112,H,.116,'644e47')
   for(let h=1;h<H;h+=3.06)box(.115,h,.341,.174,.098,.174,lead)
  }
 }

 // Rear elevations are a study. The centres of both entrances are inherited from 18.8.
 function rear(f,H,levels,no){
  const {W,box,bar,lit}=f,m=W/2,a=no===11,accent=a?'c99c5c':'bf8050',base=a?'eadaa9':'e4bc81',clad=a?'83908a':'87554b'
  box(m,H/2-.48,-.131,W,H+1,.32,base)
  box(m,.26,.043,W,1.35,.22,'796164')
  box(m,H/2,.081,4.35,H,.146,accent)
  for(let x of [.43,W-.43,m-2.22,m+2.22]){
   box(x,H/2,.217,.092,H,.11,'8a6957')
   for(let h=.46;h<H;h+=3.06)box(x,h,.235,.148,.085,.136,cream)
   bar([x,.92,.21],[x,.49,.5],.119,lead)
  }
  for(let s of [-1,1]){
   const u=m+s*6.99,b=m+s*3.72
   box(u,.52,.178,1.13,.37,.075,ink)
   for(let n=-3;n<=3;n++)box(u+n*.147,.52,.224,.029,.39,.042,'ab8566')
   box(b,H/2,.13,2.77,H,.18,a?'e6b968':'d49f65')
   for(let k=0;k<levels;k++){
    let h=k*3.06+2.17,seed=no*29+k*5+s*2,x=b
    windowRow(f,u,h,.096,2.12,1.68,seed,true)
    if(!k)bars(f,u,h,.353,2.09,1.65)
    if(seed%7===1||seed%13===0)ac(f,u+s*1.16,h-.92,.28)
    if(k===0){windowRow(f,b,h,.22,1.43,1.65,seed+7);bars(f,b,h,.47,1.44,1.68);continue}
    const open=(k*7+no+s)%9===3
    box(x,h-1.42,.605,2.87,.17,1.52,cream)
    for(let i of [-1,1])box(x+i*1.34,h,.712,.154,2.98,1.25,base)
    if(open){
     windowRow(f,b,h,.24,2.36,2.02,seed+9)
     for(let q=-6;q<=6;q++)box(x+q*.196,h-.87,1.31,.036,1,.04,ink)
     for(let y of [-.35,-1.34])box(x,h+y,1.31,2.64,.06,.073,lead)
     for(let q of [-1,0,1]){box(x+q*.41,h-1.14,1.09,.34,.39,.32,'ae6042');box(x+q*.41,h-.905,1.09,.4,.19,.33,'758144')}
    }else{
     box(x,h-.946,1.241,2.57,.84,.17,k%4===0?clad:ivory)
     windowRow(f,b,h+.346,1.146,2.42,1.87,seed+8,true)
    }
   }
   box(b,H+.014,.665,2.98,.17,1.69,clad)
   box(m+s*5.73,3.257,.344,6.85,.074,.076,'c18c40')
  }
  for(let k=1;k<levels;k++){
   let h=1.727+3.06*k
   windowRow(f,m,h,.205,1.86,2.29,k*19+no,true)
   box(m,h-1.314,.192,3.93,.167,.22,'efcd96')
  }
  for(let h of [3.65,H-.42,H])box(m,h,.121,W,.156,.52,cream)
  box(m,1.621,.225,3.59,3.2,.42,clad)
  box(m,1.589,.445,2.08,2.52,.111,ink)
  for(let s of [-1,1]){
   box(m+s*.502,1.576,.518,.935,2.36,.083,a?'465b5c':'684449')
   box(m+s*.506,1.991,.583,.721,1.28,.054,'728290');lit(m+s*.506,1.991,.628,.69,1.24,2)
   box(m+s*.145,1.452,.676,.04,.58,.092,brass)
   box(m+s*1.64,1.719,1.99,.161,3.04,.162,ivory)
   box(m+s*1.64,.512,1.99,.253,.66,.253,lead)
  }
  box(m+1.22,1.47,.513,.169,.341,.074,ink)
  for(let h of [1.47,1.52,1.57])box(m+1.22,h,.559,.101,.024,.021,cream)
  // Keep the historic sill. Compute the risers from the local finished paving.
  const [px,,pz]=f.pt(m,0,2.38),grade=floorAt(px,pz)+.155-Y
  const top=.371,rise=(top-grade)/3
  for(let i=0;i<3;i++){
   const h=top-i*rise,d=i===0?1.09:1.955+(i-1)*.34
   box(m,h-.116,d,3.09,.205,i===0?1.4:.34,'9c8179')
   box(m,h-.016,d,3.126,.032,i===0?1.43:.37,'ddc6a9')
   box(m,h+.002,d+(i===0?.655:.126),3.02,.007,.047,'846f69')
  }
  for(const s of [-1,1]){
   const x=m+s*1.41
   for(const [d,h] of [[.68,top],[1.68,top],[2.43,grade]])
    box(x,h+.425,d,.052,.864,.052,lead)
   for(const h of [.46,.875]){
    bar([x,top+h,.68],[x,top+h,1.68],.054,lead)
    bar([x,top+h,1.68],[x,grade+h,2.43],.054,lead)
   }
  }
  // Slim metal covers and a shared downpipe on the canopy return.
  box(m,3.216,2.445,4.44,.125,.09,clad)
  box(m-1.855,1.685,2.155,.087,2.965,.087,clad)
  for(const y of [.48,1.84,2.96])box(m-1.855,y,2.155,.122,.043,.115,lead)
  bar([m-1.855,3.14,2.155],[m-1.855,3.186,2.43],.095,clad)
  bar([m-1.855,.247,2.155],[m-1.855,.188,2.41],.095,clad)
  box(m,3.217,1.16,4.38,.202,2.55,lead)
  box(m,3.294,1.12,4.48,.105,2.72,clad)
  box(m,3.051,1.41,.84,.134,.37,milk);lit(m,3.054,1.613,.81,.106)
  const l=new T.J(0xffc788,7.2,6.9,1.53);l.position.set(...f.pt(m,2.92,1.47));nightGroup.add(l)
  // Low planted troughs and slatted seats leave the centre of the passage clear.
  for(let s of [-1,1]){
   let x=m+s*6.99
   box(x,.156,.95,3.31,.42,1.22,'ab816e');box(x,.372,.95,3.12,.081,1.06,'715147')
   for(let j=0;j<13;j++){
    const u=x+(j-6)*.224,h=.48+(j*13+no)%5*.069,d=.89+s*(j%3-1)*.233
    box(u,h,d,.29,(h-.376)*2,.41,['788447','8f9e55','616f3a'][j%3])
    if(j%3)box(u,h*2-.36,d,.157,.142,.16,a?'eba377':'eac29e')
   }
   x=m+s*4.05
   for(const side of [-1,1]){
    const end=x+side*.976
    box(end,.546,1.392,.057,.366,.058,lead)
    box(end,.731,1.34,.067,.067,.47,lead)
   }
   for(let g of [-.82,.82]){box(x+g,.19,1.38,.118,.63,.495,lead);box(x+g,.593,1.159,.064,.717,.088,ink)}
   for(let q=0;q<3;q++){box(x,.51,1.23+q*.17,2.24,.083,.15,'b47244');box(x,.66+q*.133,1.115,2.24,.117,.07,'af663d')}
  }
 }

 function tower(A,levels,code){
  const H=levels*3.06+.43,base=code===13?'e7c487':'efdbb1',panel=code===13?'c78853':'d1a26d'
  const tint=code===13?'804750':'75444b'
  for(let j=0;j<4;j++){
   const a=A[j],b=A[(j+1)%4],f=face(a,b,Y),{W,box,bar,pt,lit}=f,m=W/2
   if(j===1){rear(f,H,levels,code);continue}
   if(j===3){nal(f,H,levels,code);continue}
   if(j===0&&code===13){
    box(m,H/2-.45,-.12,W,H+.9,.31,'e8c584')
    box(m,1.58,.08,W,4.14,.185,'cf9652')
    for(let d of [3.51,H-.29,H])box(m,d,.14,W+.26,.192,.33,cream)
    for(let i=1;i<levels;i++)windowRow(f,m,2.1+i*3.06,.166,1.12,1.83,i+2)
    continue
   }
   if((j===2&&code===13)||(j===0&&code===11)){
    if(code===13)box(m,H-1.11,-.086,W,2.4,.15,base)
    continue
   }
   box(m,H/2-.45,-.16,W,H+.9,.32,base)
   box(m,1.48,.041,W,4.12,.119,panel)
   box(m,.08,.11,W,1.14,.167,'825e59')
   for(let h of [3.51,H-3.1,H-.36,H])box(m,h,.16,W+.32,.227,.43,cream)
   for(let u of [.31,W-.31]){
    box(u,H*.5,.135,.58,H,.27,cream)
    for(let i=0;i<levels;i++)box(u,i*3.06+1.93,.26,.61,.144,.163,'dcb782')
   }
   // Stepped projecting bays, alternating enclosed and open balconies.
   const end=j%2===0
   for(let u of end?[m]:[m-3.04,m+3.04])box(u,H*.5,.065,2.57,H-.6,.181,panel)
   for(let i=0;i<levels;i++){
    const y=2.04+3.06*i
    for(let k of end?[-1,0,1]:[-2,-1,0,1,2]){
     let u=m+k*(end?5.56:3.47),r=code*331+j*47+i*91+k*7
     if(!i&&!k&&j===1)continue
     if(i>0&&Math.abs(k)===2){
      const enclosed=r%7!==0&&r%5!==2
      box(u,y-1.35,.55,3.04,.23,1.41,cream)
      box(u,y-.89,1.116,2.92,.84,.17,panel)
      box(u,y-.421,1.137,3.02,.087,.21,milk)
      for(let d of [-1,1])box(u+d*1.381,y+.065,.58,.164,2.83,1.11,cream)
      if(enclosed)windowRow(f,u,y+.454,1.106,2.61,1.65,r,true)
      else{
       windowRow(f,u,y,.064,1.73,2.36,r)
       for(let n=-6;n<=6;n++)box(u+n*.204,y-.562,1.25,.04,.743,.05,ink)
       box(u,y-.194,1.25,2.93,.062,.07,lead)
       if(r%2)box(u+.4,y-.32,1.38,1.34,.213,.27,'935141')
      }
     }else if(!end&&!k&&i>0){
      for(let [w,d] of [[3.09,.45],[2.65,.78],[2.13,.97]]){
       box(u,y,d*.5,w,3.07,d,cream);box(u,y-1.33,d*.5,w+.11,.167,d+.1,panel)
      }
      windowRow(f,u,y+.09,1,2.12,1.87,r,true)
     }else{
      windowRow(f,u,y,.176,end&&k===0?1.12:1.75,i?1.73:2.08,r)
      if(i&&r%4===0){
       box(u+.58,y-1.182,.372,.82,.51,.464,'e2d9bf')
       for(let g=-2;g<=2;g++)box(u+.533,y-1.18+g*.064,.613,.451,.026,.023,lead)
      }
     }
    }
   }
   if(!end){
    for(let u of [.694,W-.704])box(u,H*.5,.283,.115,H,.112,'986f58')
    for(let s of [-1,1]){
     bar([m+3.7*s,H+.03,.92],[m,H+1.97,.92],.29,cream)
     bar([m+3.86*s,H+.24,.94],[m,H+2.214,.94],.216,tint)
    }
    plane(pt(m-3.72,H-.04,.8),pt(m,H+2.08,.8),pt(m+3.72,H-.04,.8),pt(m,H-.04,.8),panel)
    box(m,H+.768,.86,.871,.871,.062,lead)
    for(let n=0;n<12;n++){
     let p=i=>[m+.536*Math.cos(i*pi/6),H+.774+.536*Math.sin(i*pi/6),.938]
     bar(p(n),p(n+1),.115,milk)
    }
   }
  }
  const f=face(A[1],A[2],Y),{W,pt,box}=f,D=Math.hypot(A[0][0]-A[1][0],A[0][1]-A[1][1])
  box(W/2,H-.04,-D/2,W+.54,.21,D+1.08,tint)
  for(let a of [.62,-D-.55]){
   plane(pt(-.32,H+.06,a),pt(W+.32,H+.06,a),pt(W-2.86,H+2.6,-D/2),pt(2.86,H+2.6,-D/2),tint)
   for(let x=0;x<W;x+=1.13)f.bar([x,H+.084,a],[2.86+x/W*(W-5.72),H+2.63,-D/2],.062,'9c6156')
  }
  for(let x of [-.32,W+.32]){let u=x<0?2.86:W-2.86
   plane(pt(x,H+.06,.62),pt(u,H+2.6,-D/2),pt(x,H+.06,-D-.55),pt(x,H+.06,-D/2),'734453')}
  for(let u of [3.4,W-4.1]){box(u,H+1.87,-6,1.11,3.74,1.21,'c49c71');box(u,H+3.8,-6,1.39,.19,1.54,ink)}
  box(W*.58,H+3.61,-9,.069,3.11,.07,lead)
 }
 tower([B[0],B[1],midB,midA],11,13);tower([midA,midB,B[2],B[3]],10,11)
 function hip(a,b,w,y,t,col){
  const {W,pt,bar}=face(a,b,y),m=W/2
  const p=pt(.02,0,0),q=pt(W,0,0),r=pt(W,0,-w),s=pt(0,0,-w),u=pt(w*.29,t,-w/2),v=pt(W-w*.29,t,-w/2)
  plane(p,q,v,u,col);plane(s,r,v,u,'79555a')
  plane(p,u,s,tween(p,s,.5),'985b52');plane(q,v,r,tween(q,r,.5),'925854')
  for(let [x,z]of [[p,u],[s,u],[q,v],[r,v],[u,v]])rod(x,z,.117,'b17b62')
  for(let x=1;x<W;x+=1.17)bar([x,0,0],[w*.29+x/W*(W-w*.58),t,-w/2],.042,'ab7360')
 }
 // Local street study, not surveyed parcel ownership. Roofs step down from the corner.
 {
 const A=P[262672204],D=P[332238116],E=P[332193338],N=P[332193343],Q=P[332199864]
 const amber='e3ae63',terra='ab5841',sienna='914936',metal='57616b',mint='abc5b2',frost='eadbc9'
 const ground=A=>A.reduce((s,p)=>s+floorAt(...p),0)/A.length
 function cap(A,h,tint){
  const tri=earcut(A.flat()),v=i=>[A[i][0],h,A[i][1]]
  for(let i=0;i<tri.length;i+=3){let [p,q,r]=tri.slice(i,i+3).map(v);plane(p,q,r,tween(p,r,.5),tint)}
 }
 const at=(A,i)=>face(A[i],A[(i+1)%A.length],ground(A))
 function shellLow(A,h,col,top){
  let y=ground(A)
  cap(A,y+h,top)
  A.forEach((v,i)=>{
   let {W,box}=at(A,i),x=W/2
   box(x,h*.5-.456,-.09,W+.01,h+.92,.19,col)
   box(x,.049,.036,W,.946,.132,'76605a')
   box(x,.537,.075,W,.089,.148,'a4816c')
   for(let [t,d,c] of [[-.35,.15,'bb8664'],[-.212,.221,col],[-.074,.34,top]])box(x,h+t,.052,W+.18,.132,d,c)
  })
 }
 function pipe(f,x,h){
  f.box(x,h*.5+.17,.257,.117,h-.325,.116,metal)
  for(let y=.82;y<h;y+=1.38)f.box(x,y,.259,.166,.086,.16,frost)
  f.bar([x,.515,.25],[x,.247,.575],.134,lead)
 }
 function brick(f,a,b,h,col,start=.625){
  let {box}=f
  for(let k=0;k*0.154<h-start-.12;k++){
   let t=start+.154*k
   box((a+b)*.5,t,.058,b-a,.014,.017,col)
   for(let u=a+.19+(k%2)*.152;u<b-.16;u+=.322){
    let n=(Math.floor(u/.32)*11+k*7)%29
    if(n===4||n===9||n===12)box(u,t+.08,.061,.302,.126,.024,n===4?'bb6b4c':n===9?'994937':'b96242')
   }
  }
 }
 function vintage(f,x,y,w,t,tone,seed,grate=false){
  let {box}=f
  box(x,y,.105,w+.42,t+.396,.142,tone)
  windowRow(f,x,y,.196,w,t,seed)
  box(x-w*.16,y,.406,.049,t,.068,milk)
  box(x,y+t/2+.189,.216,w+.547,.11,.286,tone)
  box(x,y+t/2+.267,.212,w+.294,.066,.235,tone)
  box(x,y-t/2-.186,.196,w+.438,.128,.344,tone)
  if(grate)bars(f,x,y,.484,w,t)
 }
 function port(f,u,h=0,paint='694643',w=1.38){
  let {box}=f
  box(u,h+1.209,.14,w+.273,2.658,.219,ink)
  for(let s of [-1,1]){
   let x=u+s*w*.25
   box(x,h+1.183,.265,w*.477,2.39,.092,paint)
   for(let v of [.574,1.71]){
    box(x,h+v,.32,w*.36,.927,.058,'493841')
    box(x,h+v,.36,w*.309,.858,.042,paint)
   }
  }
  box(u+.107,h+1.1,.414,.056,.321,.11,brass)
 }
 function ribbed(f,a,b,h,tint,gate=false){
  const {box,bar}=f,m=(a+b)/2,w=b-a
  box(m,h*.5-.31,.053,w,h+.63,.14,tint)
  for(let u=a+.08;u<b;u+=.142)box(u,h*.5,.14,.038,h,.037,'8d4034')
  for(let x of [a,m,b])box(x,h*.5,.173,.086,h,.086,gate?ink:sienna)
  for(let q of [.14,h-.12])box(m,q,.174,w,.09,.092,gate?ink:terra)
  box(m,h+.06,.117,w+.17,.127,.524,metal)
  if(gate){box(m+.178,1.227,.235,.216,.12,.064,brass)
   for(let s of [-1,1])bar([m,1.4,.221],[m+s*w*.48,2.25,.221],.046,sienna)}
 }
 function glow(f,u,h,d,p){
  let l=new T.J(0xffbf79,p,6.45,1.67);l.position.set(...f.pt(u,h,d));nightGroup.add(l)
  f.box(u,h+.127,d,.408,.157,.274,cream);f.lit(u,h+.11,d+.151,.358,.116,1)
 }
 function palms(f,x,d,count){
  const {box}=f
  for(let i=0;i<count;i++){
   let y=.3+((i*3+13)%7)*.081,u=x+.28*i
   box(u,y,d,.318,y*2,.55,['6c7d47','889550','546c44'][i%3])
   box(u+.12,y*1.72,d,.254,.23,.3,'82924a')
  }
 }
 // Karl Marx 33 / Alagirskaya 22, orchard side and brick wing.
 shellLow(A,4.21,amber,'725457')
 hip(A[1],A[2],11.66,ground(A)+4.2,1.74,'834e48')
 hip(A[3],A[4],18.27,ground(A)+4.19,1.38,'82737a')
 for(let j of [1,2]){
  let f=at(A,j),{W,box}=f,b=j===1?W:10.7
  for(let x of [.41,b-.41]){
   for(let k=0;k<11;k++)box(x,.732+k*.292,.099,k%2?.54:.763,.258,.169,'f0c578')
   for(let t of [3.825,3.966])box(x,t,.166,1.016,.138,.237,cream)
  }
  for(let k=0;k<b-.21;k+=.257)box(k+.12,3.759,.155,.137,.129,.222,'f7d593')
  for(let v of [.61,3.55,3.96])box(b/2,v,.153,b,.099,.206,'f5ce92')
  for(let x of (j===1?[2.38,4.83,7.28,12.16,14.61,17.06,20.86,23.14]:[2.26,5.49,8.52])){
   vintage(f,x,2.143,1.487,1.973,'ffdfa4',j*5+Math.round(x))
   box(x,.249,.121,1.082,.302,.048,ink)
   for(let n=-3;n<=3;n++)box(x+n*.131,.25,.155,.021,.291,.031,'947a69')
  }
  if(j===1){port(f,9.76,.38,'7c4c36');steps(f,9.76,.217,2.16,3,.381,'aa9386')
   box(9.76,3.071,.782,2.49,.182,1.73,metal,.1);glow(f,9.76,2.794,.694,4)
   for(let x of [1.01,18.644,23.882])pipe(f,x,4.08)
   palms(f,13.89,1.197,14);palms(f,3.81,1.161,10)
  }else{
   const a=b
   box((a+W)/2,2.248,.092,W-a,3.497,.105,'936353')
   box((a+W)/2,4.09,.175,W-a+.18,.233,.472,metal)
   for(let y=.67;y<3.901;y+=.155)box((a+W)/2,y,.156,W-a,.018,.024,'b38164')
   for(let [i,x] of [12.5,15.46,18.42,21.38].entries())vintage(f,x,2.237,1.31,1.854,'d7b897',i+6)
   port(f,25.127,.4);steps(f,25.127,.282,2.28,3,.43,'988273')
   for(let x of [.92,10.261,22.94,W-.27])pipe(f,x,4.06)
   ribbed(f,26.83,W,3.17,'a14938',true)
  }
 }
 for(let j of [0,4]){
  let f=at(A,j)
  for(let u=1.91;u<f.W-1;u+=3.27)windowRow(f,u,2.077,.179,1.538,1.713,11+Math.floor(u))
  pipe(f,.41,4.09)
 }
 // Low gated frontage near No 35. Door and rear boundary positions are approximate.
 shellLow(D,3.96,'c9a482','625664')
 hip(D[1],D[2],7.477,ground(D)+3.947,1.36,'76676b')
 {
  let f=at(D,2),{box,W}=f
  box(W/2,2.188,.074,W,3.486,.111,mint)
  box(W/2,.27,.078,W,1.14,.111,'6f8a7f')
  for(let x of [3.68,5.958]){
   vintage(f,x,2.249,1.358,1.569,'dbe1c8',6,true)
   box(x,.412,.161,1.15,.539,.092,'524845');bars(f,x,.412,.234,1.14,.496)
  }
  port(f,1.341,.54,'853e33');steps(f,1.34,.206,1.921,4,.54,'a48476')
  box(1.379,3.312,.875,2.62,.159,1.999,'734e43',.159)
  glow(f,1.34,2.994,.721,5);pipe(f,W-.273,3.9)
  f=at(D,1)
  for(let x of [1.98,5.16,11.38,14.96,21.43,24.47])windowRow(f,x,2.134,.066,1.52,1.54,Math.round(x))
  for(let x of [8.14,18.29]){port(f,x,.258);steps(f,x,.208,1.765,2,.258,'b1957b')}
  for(let x of [.32,16.53,27.28])pipe(f,x,3.84)
  palms(f,10.79,1.28,14)
  f=face(A[3],D[2],(ground(A)+ground(D))*.5)
  ribbed(f,0,4.5,3.136,'a34d39',true);ribbed(f,4.51,7.63,3.038,'b3563a');ribbed(f,7.644,f.W,3.014,'984331')
  port(f,9.05,.322,'83422d',1.24);steps(f,9.05,.368,1.79,2,.308,'af9888')
  for(let x of [0,4.56,7.62,f.W]){
   f.box(x,1.563,.193,.301,3.38,.349,'a7563b');f.box(x,3.312,.199,.416,.139,.52,'78403b')
  }
  f.box(8.989,3.369,.678,3.51,.157,2.368,'7d7270',.193)
  for(let x of [7.616,10.41])f.box(x,1.587,1.54,.069,3.259,.075,metal)
  for(let i=0;i<14;i++)f.box(7.375+i*.25,3.451,.685,.058,.044,2.34,'a59a8c',.194)
  glow(f,9.02,2.765,.902,4.97)
  f.box(5.31,1.44,-.055,10.44,3.31,.119,'985043')
  for(let x of [.07,4.56,7.635,10.52])f.box(x,1.558,-.214,.196,3.18,.282,ink)
  for(let h of [.34,2.73])f.box(5.304,h,-.153,10.452,.115,.104,'743e35')
 }

 // The low wing shares a map polygon with the taller, chamfered corner.
 shellLow(E,3.892,'cd8f77','74454a')
 hip(E[3],E[4],16.62,ground(E)+3.882,1.66,'794648')
 hip(E[6],E[7],12.31,ground(E)+3.88,1.33,'a04f4c')
 const X=[ [41.834,-67], [41.985,-51.518], E[8],E[9],E[10],E[11] ]
 const y=ground(E)
 cap(X,y+7.884,'75474a')
 const ridge=[47.64,y+9.145,-59.28]
 X.forEach((v,j)=>{
  let f=face(v,X[(j+1)%X.length],y),{W,box,pt}=f,m=W/2
  box(m,3.86,.013,W+.014,8.05,.094,terra)
  if(j===2||j===5)brick(f,0,W,7.63,'c0825b')
  let p=pt(0,7.912,.052),q=pt(W,7.912,.052)
  plane(p,q,ridge,tween(p,ridge,.53),j%2?'774f51':'794748')
  rod(p,ridge,.068,'ac7461')
  for(let [h,t,d,c]of [[.178,.631,.223,'825652'],[.56,.127,.218,'cb7857'],[3.764,.186,.24,sienna],[3.978,.142,.289,'d18457'],[4.134,.136,.248,'bd6647'],[7.448,.153,.177,'944931'],[7.583,.141,.231,'d88a5e'],[7.76,.161,.48,'824033'],[7.907,.14,.56,lead]])box(m,h,.103,W+.11,t,d,c)
  for(let x=.136;x<W;x+=.259)box(x,7.302,.152,.159,.178,.208,'c5744e')
  if(j===2||j===5){
   for(let x of [.395,W-.398])for(let n=0;n<22;n++)box(x,.782+n*.296,.104,n%2?.498:.64,.272,.149,'cb7453')
   pipe(f,.887,7.816)
   for(let i=0;i<3;i++){
    let x=(i+.582)*W/3.129
    for(let k=0;k<2;k++)vintage(f,x,k?5.828:2.141,1.426,1.897,k?'cd845a':'c7734b',k*9+i+7)
    if(i===2&&j===2)ac(f,x-1.159,5.177,.195)
   }
  }else if(j===0||j===1){
   for(let x=1.94;x<W-1.2;x+=3.27)windowRow(f,x,5.899,.092,1.42,1.68,Math.floor(x))
  }
 })
 {
  // Projecting steel balcony over the splayed corner.
  const f=face(E[9],E[11],y),{W,box,bar,pt}=f,u=W/2
  box(u,4.031,.578,W,7.946,.259,terra)
  brick({box:(x,h,d,w,t,g,c)=>box(x,h,d+.689,w,t,g,c)},0,W,7.81,'cd815a')
  let t=face([pt(0,0,.731)[0],pt(0,0,.731)[2]],[pt(W,0,.731)[0],pt(W,0,.731)[2]],y)
  port(t,u,.554,'584647',1.758);steps(t,u,.344,3.249,4,.548,'b29d88')
  windowRow(t,u,5.693,.133,1.893,2.489,8,true)
  box(u,4.117,1.305,3.955,.218,2.057,'635257')
  box(u,4.236,1.332,3.976,.105,2.092,'a67d67')
  for(let x of [u-1.79,u+1.79]){
   bar([x,3.081,.535],[x,4.117,2.155],.084,metal)
   box(x,5.704,2.173,.066,3.257,.071,ink)
   for(let y of [4.354,5.206])box(x,y,1.392,.069,.081,1.691,ink)
   for(let i=0;i<9;i++)box(x,4.73,.609+i*.18,.049,.924,.043,ink)
  }
  for(let k=0;k<21;k++)box(u-1.794+k*.1794,4.774,2.191,.046,.928,.057,ink)
  for(let y of [4.336,4.961,5.237])box(u,y,2.183,3.663,.075,.07,ink)
  for(let [x,w,h,c] of [[-.825,1.16,.889,'45435a'],[.203,.779,1.225,'354a70'],[.863,.443,.658,'507f9e']]){
   box(u+x,5.243-h/2,2.273,w,h,.066,c);box(u+x,5.284-h,2.315,w,.069,.045,'9cacc1')
  }
  box(u,7.273,1.206,4.024,.136,2.51,'62555c',.121)
  box(u,7.152,2.428,4.057,.151,.117,metal)
  glow(t,u,3.52,.98,5.19)
 }
 {
  const f=at(E,6)
  ribbed(f,5.31,f.W,3.37,'984535',true)
  vintage(f,1.76,2.177,1.445,1.814,'e1a482',8);port(f,4.149,.27);pipe(f,.342,3.827)
  for(let i of [1,3,4]){
   let f=at(E,i)
   for(let x=1.86;x<f.W-1;x+=3.43)windowRow(f,x,2.145,.128,1.33,1.72,17+Math.floor(x))
  }
  let g=at(E,11)
  ribbed(g,10.19,14.651,3.18,'9e4439',true)
  for(let x of [16.4,19.04])vintage(g,x,2.048,1.48,1.721,'edceaa',4,true)
  let u=g.W-4.05,{box}=g
  box(u,1.735,.139,7.94,4.06,.233,'d9c399');box(u,.387,.302,7.951,.932,.168,'9f3938')
  box(u,4.918,-3.23,7.939,2.896,6.83,'c6b8a3')
  windowRow(g,u+.81,5.11,.235,2.371,1.46,33,true);bars(g,u+.81,5.11,.525,2.38,1.47)
  box(u,6.731,-3.06,8.63,.18,7.791,'507774',.153)
  box(u,3.44,.317,8.24,.146,1.45,'933f40');box(u,6.19,.732,8.67,.156,.238,'476867')
  for(let dx of [-2.338,2.44]){
   windowRow(g,u+dx,1.851,.324,1.821,1.86,37,true)
   for(let i=0;i<6;i++)box(u+dx-.541+i%3*.527,1.47+Math.floor(i/3)*.624,.579,.392,.523,.065,['eac544','cd5445','91c0bf','779657','e9c27f','608aa0'][i])
  }
  // A red shop base, a glazed door and a steel stair. Angles and heights are estimates.
  box(u,.68,.362,7.931,1.21,.155,'953f37')
  box(u,.223,.48,7.94,.274,.126,'d2ac8f')
  for(let i=0;i<30;i++){
   let x=u-3.846+i*.265
   box(x,.24,.551,.128,.145,.024,'ab7766')
   box(x,.24,.567,.064,.073,.02,'f4cf97')
  }
  for(let i=0;i<4;i++)box(u,.392-i*.098,1.355+i*.163,2.1, .151,1.22,'aa6155')
  box(u,1.591,.437,1.503,2.395,.159,'493943')
  box(u,1.607,.524,1.341,2.197,.084,'425867')
  for(let dx of [-.657,.657])box(u+dx,1.61,.585,.074,2.22,.082,cream)
  box(u+.459,1.619,.625,.048,.522,.081,brass)
  for(let i=0;i<4;i++)box(u-.284,1.011+i*.41,.61,.547,.361,.079,['b7be63','649690','b35541','e29a45'][i])
  g.bar([u+.992,1.39,.82],[u+.992,.98,2.321],.057,'567d72')
  for(let i of [0,.5,1])box(u+.992,.868-i*.385,.82+i*1.501,.044,1.025,.058,'456656')
  sign(g,u,3.124,.633,2.98,.342,'ПРОДУКТЫ','963437','fff4d7')
  sign(g,u,2.806,.633,2.98,.323,'ИГРУШКИ','963437','fff4d7')
  for(let i of [-1,1])box(u+i*1.566,2.913,.565,.103,.771,.122,'c7aa83')
  // Horizontal rails, diagonal ties, vines and a covered outside stair.
  box(u,3.519,1.04,8.314,.159,1.738,'674745')
  for(let n=0;n<11;n++){
   let x=u-4.05+n*.81
   box(x,4.125,1.853,.047,1.032,.048,'4d4450')
   if(n<10){
    g.bar([x,3.74,1.841],[x+.81,4.486,1.841],.029,'524853')
    g.bar([x,4.486,1.841],[x+.81,3.74,1.841],.029,'524853')
   }
  }
  for(let y of [3.692,4.496,4.671])box(u,y,1.852,8.205,.062,.064,'504047')
  for(let i=0;i<4;i++){
   const x=u-3.389+i*.607
   box(x,3.773,1.457,.47,.374,.47,i%2?'986148':'b47f52')
   box(x,4.013,1.473,.447,.261,.41,i%2?'839055':'69905b')
  }
  const end=u-4.15,start=end-4.92
  for(let i=0;i<18;i++){
   let x=start+.137+i*.2733,h=.196*(i+1)
   box(x,h,1.178,.307,.098,1.157,'775251')
   box(x-.128,h+.025,1.178,.052,.109,1.174,'a8785d')
   for(let d of [.65,1.704])if(i%2===0)box(x,h+.543,d,.044,1.105,.046,ink)
  }
  for(let d of [.641,1.716]){
   for(let y of [-.154,.981])g.bar([start,.156+y,d],[end,3.653+y,d],.108,ink)
   for(let q of [.057,.47,.937]){
    const x=start+4.92*q
    box(x,1.499+1.769*q,d,.074,2.978+3.546*q,.081,'684a52')
   }
   g.bar([start,2.874,d],[end,6.382,d],.161,'73494b')
  }
  for(let i=0;i<22;i++){
   const t=(i+.5)/22,h=2.942+t*3.49,x=start+t*4.92
   box(x,h,1.212,.261,.212,1.648,i%2?'7b4244':'92544a')
  }
  g.bar([start,2.975,2.03],[end,6.465,2.03],.177,'764044')
  box(u-1.6,6.381,1.377,5.46,.136,1.226,'3e655d')
  for(let j of [-3.88,1.028])box(u+j,5.088,1.729,.065,2.745,.065,'564150')
  glow(g,u,3.252,1.23,3)

 }
 for(let [a,c] of [[N,'ad5037'],[Q,'d9b384']]){
  shellLow(a,4.075,c,'765454')
  hip(a[3],a[0],a===N?19.14:10.91,ground(a)+4.07,1.67,'7a5756')
  let f=at(a,3)
  for(let u=1.79;u<f.W-.939;u+=2.477)vintage(f,u,2.186,1.418,1.82,'e7c696',Math.floor(u))
  pipe(f,.372,4.023)
  let g=at(a,1)
  for(let x of [1.71,4.41,7.18])windowRow(g,x,2.12,.131,1.339,1.714,Math.round(x)+6)
  if(a===N)port(g,9.742,.236)
 }
 // Street furniture, in local space. No road or tram simulation changes.
 const pole=(x,z,h)=>{
  let y=floorAt(x,z)
  cube(x,y+h/2-.121,z,.211,h+.258,.229,'96847b')
  for(let k of [.52,h-.44,h-.81])cube(x,y+k,z,.268,.129,.288,'685958')
  cube(x,y+h-.512,z,.261,.112,1.434,'685559')
  return [x,y+h-.416,z]
 }
 let posts=[pole(60.177,5.847,7.76),pole(60.31,-22.455,7.458),pole(59.36,-47.48,8.111),pole(57.618,-67.205,7.623)]
 for(let i=1;i<posts.length;i++)for(let d of [-.39,0,.472]){
  let u=posts[i-1].slice(),v=posts[i].slice();u[0]+=d;v[0]+=d
  let pt=t=>{let p=tween(u,v,t);p[1]-=t*(1-t)*(2.2+d*.8);return p}
  for(let k=0;k<5;k++)rod(pt(k/5),pt((k+1)/5),.034,'554c55')
 }
 // Crossing marker visible in the street panorama. Its position on the pavement is approximate.
 {
  const x=50.08,z=-69.21,y=floorAt(x,z)
  cube(x,y+1.075,z,.083,2.187,.083,'6b727d')
  for(let t of [.22,.36])cube(x,y+t,z,.14,.128,.139,ink)
  const f=face([x+.508,z+.328],[x-.508,z-.328],y-.947),u=f.W*.5
  const {box,pt,bar}=f
  box(u,2.658,.06,.995,.996,.092,'cad448')
  box(u,2.658,.115,.831,.835,.037,'f5ecd0')
  box(u,2.658,.144,.756,.754,.026,'375f9a')
  plane(pt(u-.345,2.37,.165),pt(u+.341,2.37,.165),pt(u,2.971,.165),pt(u-.345,2.37,.165),'ffeedf')
  for(let i=0;i<5;i++)box(u-.181+i*.094,2.428,.174,.059,.047,.021,'343043')
  box(u-.048,2.759,.189,.064,.071,.031,'343043')
  for(let [[a,h],[b,k]] of [[[-.03,2.717],[.03,2.596]],[[.03,2.596],[-.086,2.491]],[[.018,2.594],[.115,2.466]],[[-.024,2.698],[-.121,2.591]],[[-.024,2.69],[.118,2.614]]])
   bar([u+a,h,.189],[u+b,k,.189],.036,'343043')
 }
 for(let [x,z,r]of [[55.37,9.284,.7],[61.3,1.1,.612],[60.78,-3.692,.737],[60.28,-7.55,.76]]){
  const y=floorAt(x,z)
  cube(x,y+.838,z,.161,1.47,.169,'80583a')
  for(let k=0;k<11;k++){
   let w=r*(1.744-.139*k),h=y+.667+k*.357
   for(let i=0;i<6;i++){
    let a=i*1.0472+k*.82,rad=w*.341
    cube(x+Math.cos(a)*rad,h+.087*Math.sin(k*7+i),z+Math.sin(a)*rad,w*.57,.581,w*.61,['486642','607944','647f43','557341','748b4a','466844'][(k*7+i)%6],a)
   }
  }
 }

 }

 // Kosta 134. One continuous frontage across both source tiles.
 const K=P[181089415],NW=[-106.18,-57.45],SW=[-105.83,-43.45],L=[-99.58,-43.59],Z=floorAt(-99,-12)
 const stone='e6d9bb',ash='bcae9c',blue='386081',rim='8a7973',mid='cfc4af',rosy='ae7868'
 const north=[NW,SW,L,K[3],K[4]],south=[L,K[1],K[2],K[3]]
 function shell(A,H,high){
  let top=A.map(([x,z])=>[x,Z+H,z])
  for(let i=1;i<A.length-1;i++)plane(top[0],top[i],top[i+1],top[0],high?'928481':'b4aaa2')
  A.forEach((a,i)=>{
   let b=A[(i+1)%A.length],f=face(a,b,Z),{W,box}=f
   if(W<1||(!high&&i===3))return
   let m=W/2
   box(m,H/2-.5,.094,W+.27,H+1,.63,stone)
   box(m,.31,.16,W+.336,2.31,.642,'ab9781')
   box(m,H-.22,.2,W+.54,.47,.97,'c9b9a2');box(m,H+.089,.22,W+.77,.156,1.235,'857679')
   if(high){
    if(i===2){
     box(m,(H+15)/2,.26,W,H-15,.52,mid)
     for(let k=0;k<8;k++)windowRow(f,2.38+3.06*k,18.96,.506,1.36,1.7,k+41)
     return
    }
    const front=i===0,side=i===4
    for(let h of [1.32,2.05,2.76,3.54])box(m,h,.427,W,.12,.099,ash)
    if(front){
     for(let x of [.48,W-.48]){
      box(x,H/2,.447,.42,H-.3,.38,mid)
      for(let h=4;h<H;h+=1.17)box(x,h,.644,.43,.09,.062,'c2a883')
     }
     box(m,(H+4.3)/2,.429,W-1.42,H-5.67,.116,'eadabe')
     for(let x of [m-4.16,m+4.16])box(x,2.04,.606,.57,4.14,.55,'cfb598')
     for(let g=-21;g<=21;g++)box(m+g*.297,2.01,.578,.045,3.72,.1,lead)
     for(let h of [.73,1.6,2.49,3.31])box(m,h,.583,W-.81,.045,.099,lead)
     sign(f,m,3.5,.87,7.23,.694,'ОБСЛУЖИВАНИЕ ЮРИДИЧЕСКИХ ЛИЦ','587386','f4ecd5')
     return
    }
    let count=side?10:i===3?4:2
    for(let k=0;k<count;k++){
     let u=(k+.5)*W/count
     if(side&&k===0)continue
     for(let j=0;j<6;j++){
      let h=2.36+3.39*j
      if(!j&&side&&(k===2||k===3))continue
      windowRow(f,u,h,.441,1.44,1.84,k*51+j+35)
      if(!j||j===1&&side)bars(f,u,h,.716,1.49,1.9)
      if(j&&(k*19+j*13)%7<3)ac(f,u+1.062,h+.59,.46)
     }
    }
    if(side){
     const u=W*.302
     box(u,1.85,.518,4.86,3.73,.362,mid)
     for(let j of [-1,1])box(u+1.075*j,1.86,.75,1.635,2.9,.18,'53484a')
     box(u,3.893,1.392,8.52,.38,2.7,'bfb4a6')
     steps(f,u,.74,5.46,5,.397,ash)
     sign(f,u,3.922,2.818,4.01,.557,'ПОЧТА РОССИИ','293e60','f9e8ca')
     const e=face([NW[0]+3.54,NW[1]-.31],[NW[0]-.39,NW[1]+3.76],Z)
     e.box(e.W/2,10.34,1.57,e.W,20.33,2.851,mid)
     for(let j=0;j<6;j++){
      let h=2.86+3.28*j
      e.box(e.W/2,h,3.014,e.W,2.69,.13,'617689')
      for(let l=0;l<=4;l++)e.box(e.W*l/4,h,3.109,.088,2.76,.126,stone)
      e.box(e.W/2,h+.39,3.087,e.W,.082,.166,stone)
      e.box(e.W/2,h-1.43,3.055,e.W+.15,.288,.42,ash)
     }
    }
   }else if(i>0){
    // South service entrance and court windows. Rear rhythm is provisional.
    const count=i===1?7:13
    for(let j=0;j<count;j++){
     let u=W*(j+.5)/count
     if(i===1&&j===2){
      box(u,2,.47,2.39,3.8,.24,'53454a')
      box(u,3.98,1.36,5.4,.202,2.17,'7392a1')
      for(let z of [-1,1])box(u+2.6*z,1.895,2.314,.087,4.03,.095,stone)
      continue
     }
     for(let h of [2.67,7.47,12.12]){
      windowRow(f,u,h,.471,2.38,h<3?2.36:2.79,11*j+Math.round(h),i===2)
      if(h<3)bars(f,u,h,.765,2.4,2.39)
     }
     if(j%3===0)ac(f,u+1.54,8.84,.517)
    }
    for(let h of [4.67,9.45,14.4])box(m,h,.464,W+.23,.156,.23,mid)
   }
  })
 }
 shell(south,15.28,false);shell(north,21.32,true)
 {
  const f=face(L,K[1],Z),{W,box,lit,bar,pt}=f,m=W/2,b=W/11
  box(m,2.42,.428,W,4.34,.181,'c3b39f')
  for(let k=0;k<10;k++)box(m,.54+.38*k,.543,W,.077,.105,'938175')
  for(let j=0;j<=11;j++){
   let x=b*j
   box(x,9.898,.446,1.316,10.73,.42,stone)
   for(let h=5.018;h<=14.9;h+=1.168)box(x,h,.667,1.33,.047,.067,'bfad99')
  }
  for(let j=0;j<11;j++){
   let u=(j+.5)*b
   for(let i of [0,1]){
    let h=7.322+4.861*i
    box(u,h,.423,b-1.32,4.32,.19,'d6c6ad')
    for(let k=-5;k<=5;k++)box(u+k*.329,h-1.895,.581,.049,.569,.082,'bcad9c')
    box(u,h+.223,.575,b-1.72,3.148,.233,'8f817c')
    box(u,h+.265,.721,b-1.887,2.929,.092,greys[(j*31+i*4)%5])
    if((j+3*i)%4===1)lit(u,h+.263,.788,b-1.922,2.905,i)
    for(let k of [-.5,-.177,.177,.5])box(u+(b-1.872)*k,h+.23,.83,.104,3.093,.132,j%4?mid:'af9379')
    box(u,h+.85,.835,b-1.838,.11,.112,mid)
    box(u,h-1.34,.713,b-1.402,.11,.512,cream)
    if(i&&j%3===0)ac(f,u-2.274,h-.895,.684)
   }
   if(![2,5,9].includes(j)){
    windowRow(f,u,2.726,.583,3.151,2.322,84+j,true)
    bars(f,u,2.728,.89,3.173,2.348)
   }
  }
  for(let j of [2,5,9]){
   let u=(j+.5)*b,q=j===5
   box(u,2.418,.727,q?5.354:3.72,3.468,.643,'e2d6c0')
   for(let g of q?[-1,1]:[0]){
    let a=u+g*1.249
    box(a,2.448,1.032,2.22,3.16,.176,'cbbeb0')
    disc(f,a,2.548,1.132,1.062,'443d46',false)
    box(a,2.42,1.274,.069,2.931,.038,'8d766c')
   }
   steps(f,u,1.07,q?10.95:6.68,7,.979,rosy)
   if(q){
    let lobbyLight=new T.J(0xffda9b,16,10.3,1.61);lobbyLight.position.set(...pt(u,3.69,2.786));nightGroup.add(lobbyLight)
    for(let a of [-2.84,2.84]){
     box(u+a,1.34,2.97,.062,1.02,.067,lead)
     bar([u+a,1.91,2.48],[u+a,.921,4.464],.068,lead)
    }
    box(u,2.75,1.28,.701,1.19,.084,blue)
    box(u,2.25,1.336,.701,.216,.054,'b95c70')
   }
  }
  // The cornice steps out above the three portals and bears the later group of signs.
  for(let j=0;j<88;j++){
   let u=(j+.5)*W/88,r=Math.min(...[2,5,9].map(v=>Math.abs(u-(v+.5)*b))),d=2.06+1.089*Math.min(1,Math.max(0,5.4-r))
   box(u,4.383,d/2+.24,W/88+.005,.779,d,'ddd4bf')
   box(u,4.831,d/2+.24,W/88+.019,.157,d+.13,blue)
   box(u,3.957,d/2+.24,W/88+.024,.092,d+.055,lead)
   if(j%4===0)lit(u,4.021,d+.275,.408,.064,0)
  }
  sign(f,m-2.15,4.395,3.432,4.29,.629,'ПОЧТА РОССИИ','e6dcc8','203a64')
  sign(f,m+1.118,4.395,3.432,1.786,.63,'ВТБ','e6dcc8','26497e')
  sign(f,m+3.328,4.395,3.432,1.51,.63,'WB','e6dcc8','b73063')
  sign(f,9.5*b,4.394,3.436,4.89,.723,'ПОЧТА РОССИИ',blue,'f6efdb')
  for(let s of [-1,1]){
   let u=m+s*6.67
   for(let k=0;k<4;k++)box(u,1.096+k*.154,1.92,1.98,.139,2.31,k%2?stone:ash)
   box(u,1.52,1.92,1.63,.37,1.837,'808951')
  }
  // Forecourt at terrain grade. Keep all existing simulation coordinates.
  function point(u,d,h){
   let [x,_,z]=pt(u,0,d);return [x,floorAt(x,z)+h,z]
  }
  for(let j=0;j<48;j++){
   let a=j*W/48,b=(j+1)*W/48
   for(let [c,d,h,col]of [[0,4.26,.124,'b9a494'],[4.26,4.58,.14,mid],[4.58,20.2,.104,'77727a'],[20.2,20.57,.14,mid]]){
    plane(point(a,c,h),point(a,d,h),point(b,d,h),point(b,c,h),col)
   }
  }
  for(let u=2.3;u<W;u+=2.79){
   if(Math.abs(u-m)<4.57)continue
   plane(point(u,5.16,.136),point(u,10.24,.136),point(u+.089,10.24,.136),point(u+.089,5.16,.136),'c6b7a5')
  }
  for(let u of [6,17,45,56]){
   box(u,15.52,-13.1,1.4,.66,1.73,mid);box(u,15.96,-13.1,1.65,.21,1.98,rim)
  }
 }

 // Low open fences, with an uninterrupted driveway to the west and a separate northern apron.
 for(let [x,z,a,b] of edges){
  let n=Math.ceil(Math.hypot(x-a,z-b)/2.54)
  for(let k=0;k<=n;k++){
   let X=x+(a-x)*k/n,Z=z+(b-z)*k/n,y=floorAt(X,Z)
   cube(X,y+.567,Z,.223,1.19,.223,'926c59');cube(X,y+1.184,Z,.282,.112,.282,'dfbe92')
   if(k===n)continue
   let u=X+(a-x)/n,v=Z+(b-z)/n,w=floorAt(u,v)
   for(let h of [.236,.988])rod([X,y+h,Z],[u,w+h,v],.089,'51625e')
   rod([X,y+.097,Z],[u,w+.097,v],.206,'cab192')
   for(let g=1;g<9;g++)cube(X+(u-X)*g/9,y+.62+(w-y)*g/9,Z+(v-Z)*g/9,.046,.83,.046,'4b605c')
  }
 }
 for(let g=0;g<3;g++){
  let win=windows[g];if(!win.length)continue
  let col=new T._('#'+['ffe2a1','ffbc73','f8985a'][g])
  const m=new T.A(new T.u(),new T.H({color:col,emissive:col,emissiveIntensity:.8,roughness:.73}),win.length)
  const tmp=new T.U()
  win.forEach(([x,y,z,ang,w,h],i)=>{tmp.position.set(x,y,z);tmp.rotation.set(0,ang,0);tmp.scale.set(w,h,.021);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix)})
  m.computeBoundingSphere();nightGroup.add(m)
 }
 root.userData.quarter1811={crossing:[50.08,-69.21],east:[262672204, 332193338, 332238116, 332199864, 332193343],kosta:{id:181089415,storeys:[3,6],heights:[15.28,21.32]},building:181089543,levels:[11,10],join:[midA,midB],panes:windows.map(x=>x.length),edges,estimated:true}
}
export const edges=[[-54,-55,-54,-35],[-54,-29,-54,4],[-44.9,-33.6,-40.1,-33.6],[-30.4,-33.71,-18.54,-33.71],[-8,-33.64,20.72,-33.64],[27.83,-31.44,42.84,-31.44],[44,-22.67,44,-6.47]]

// Shared survey frame in the local grid. Only the envelope is surveyed.
export function rearFixture(x,z){
 const dx=x+41.9245002535211,dz=z+47.603137380770434
 const a=37.19590700094087,b=-1.273354380112466,L=Math.hypot(a,b)
 const u=(dx*a+dz*b)/L,d=(dz*a-dx*b)/L
 if(d<-.08||d>2.66||u<0||u>L)return false
 for(const mid of [.513/2,1.513/2]){
  const t=u-L*mid,w=Math.abs(t)
  if(w<=1.755&&d<2.64||Math.abs(t+1.855)<.18&&d>1.91&&d<2.59)return true
  if(Math.abs(w-4.05)<1.224&&d>.944&&d<1.794)return true
  if(Math.abs(w-6.99)<1.774&&d>.221&&d<1.681)return true
 }
 return false
}
