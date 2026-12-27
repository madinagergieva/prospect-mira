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
  return {W,pt,box,bar,lit}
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
 function tower(A,levels,code){
  const H=levels*3.06+.43,base=code===13?'e7c487':'efdbb1',panel=code===13?'c78853':'d1a26d'
  const tint=code===13?'804750':'75444b'
  for(let j=0;j<4;j++){
   const a=A[j],b=A[(j+1)%4],f=face(a,b,Y),{W,box,bar,pt,lit}=f,m=W/2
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
 // Trading centre, yard edge only. The seam between the two map tiles is internal.
 const K=P[181089415]
 for(let j of [1,2,3]){
  let f=face(K[j],K[j+1],floorAt(...tween(K[j],K[j+1],.5))),{W,box}=f
  box(W/2,4.52,.175,W+.26,10.36,.63,'d9bb9a')
  for(let y of [2.26,5.63,8.82]){
   box(W/2,y,.55,W,1.82,.18,'596172')
   box(W/2,y-.98,.55,W+.32,.227,.54,cream)
   for(let k=1;k<W-1;k+=1.66)box(k,y,.67,.092,1.86,.13,'c8ac92')
   for(let k=2;k<W-1;k+=6.64)if(Math.sin(k*14+y)>.35)f.lit(k-.16,y,.674,1.55,1.67,0)
  }
  for(let x=.17;x<W;x+=6.64)box(x,4.85,.56,.52,10.42,.59,'f3dcc3')
  box(W/2,10.041,.31,W+.47,.52,1.52,'8d6a64')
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
 root.userData.quarter187={building:181089543,levels:[11,10],join:[midA,midB],panes:windows.map(x=>x.length),edges,estimated:true}
}
export const edges=[[-54,-55,-54,-35],[-54,-29,-54,4],[-44.9,-33.6,-40.1,-33.6],[-30.4,-33.71,-18.54,-33.71],[-8,-33.64,20.72,-33.64],[27.83,-31.44,42.84,-31.44],[44,-22.67,44,-6.47]]
