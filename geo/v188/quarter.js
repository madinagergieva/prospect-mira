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

 function tower(A,levels,code){
  const H=levels*3.06+.43,base=code===13?'e7c487':'efdbb1',panel=code===13?'c78853':'d1a26d'
  const tint=code===13?'804750':'75444b'
  for(let j=0;j<4;j++){
   const a=A[j],b=A[(j+1)%4],f=face(a,b,Y),{W,box,bar,pt,lit}=f,m=W/2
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
   if(j===1){
    box(m,1.54,.18,2.61,3.09,.47,'85564b');box(m,1.52,.434,2.14,2.72,.16,ink)
    for(let q of [-1,1]){
     box(m+q*.52,1.84,.539,.853,1.73,.062,'51677b');lit(m+q*.52,1.84,.588,.796,1.7)
     box(m+q*.135,1.453,.625,.065,.75,.115,brass)
     box(m+q*1.4,1.651,1.52,.19,3.3,.19,cream)
    }
    for(let t=0;t<3;t++)box(m,.062+t*.103,1.491-t*.264,3.29,.29,2.95-t*.53,'cba990')
    box(m,3.17,1.06,3.97,.242,2.34,tint);box(m,3.01,1.23,1.52,.09,.38,milk);lit(m,3.056,2.23,1.51,.115)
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
 // Keep the five original east perimeter shells. Adapt the caps to the existing grades.
 for(let [id,col,h] of [[332199864,'945652',9.6],[332193343,'815b55',9.6],[332193338,'845050',9.6],[332238116,'807274',9.6],[262672204,'906055',6.4]]){
  const A=P[id]
  A.forEach((a,i)=>{
   const b=A[(i+1)%A.length],y=floorAt(...a),z=floorAt(...b)
   for(let q of [h,h-.25,.36])rod([a[0],y+q,a[1]],[b[0],z+q,b[1]],q===h?.47:.31,q===h?col:'e7bf91')
   const f=face(a,b,(y+z)*.5)
   if(f.W>8){
    f.box(.39,h*.5,.135,.139,h,.15,lead)
    for(let i=0;i<4;i++)f.box(.39,.8+i*1.52,.144,.199,.085,.19,cream)
   }
  })
 }
 function hip(a,b,w,y,t,col){
  const {W,pt,bar}=face(a,b,y),m=W/2
  const p=pt(.02,0,0),q=pt(W,0,0),r=pt(W,0,-w),s=pt(0,0,-w),u=pt(w*.29,t,-w/2),v=pt(W-w*.29,t,-w/2)
  plane(p,q,v,u,col);plane(s,r,v,u,'79555a')
  plane(p,u,s,tween(p,s,.5),'985b52');plane(q,v,r,tween(q,r,.5),'925854')
  for(let [x,z]of [[p,u],[s,u],[q,v],[r,v],[u,v]])rod(x,z,.117,'b17b62')
  for(let x=1;x<W;x+=1.17)bar([x,0,0],[w*.29+x/W*(W-w*.58),t,-w/2],.042,'ab7360')
 }
 hip([-2.9,-54.1],[6.79,-54.28],10.75,7.19,1.51,'a06a56')
 hip([9.84,-47.17],[21,-47.53],19.12,7.18,1.89,'755458')
 hip([28.48,-32.62],[56.24,-33.6],7.35,6.99,1.4,'756571')
 hip([22,-54.54],[54,-54.9],11.66,7.14,1.95,'935854')
 hip([43.7,-40.77],[55.57,-41.17],13.72,7.12,1.64,'814e50')
 hip([34.14,7.24],[58.84,6.9],11.66,3.83,1.93,'965053')
 hip([49.99,-4.75],[58.5,-4.83],18.18,3.68,1.53,'7f5855')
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
 root.userData.quarter188={kosta:{id:181089415,storeys:[3,6],heights:[15.28,21.32]},building:181089543,levels:[11,10],join:[midA,midB],panes:windows.map(x=>x.length),edges,estimated:true}
}
export const edges=[[-54,-55,-54,-35],[-54,-29,-54,4],[-44.9,-33.6,-40.1,-33.6],[-30.4,-33.71,-18.54,-33.71],[-8,-33.64,20.72,-33.64],[27.83,-31.44,42.84,-31.44],[44,-22.67,44,-6.47]]
