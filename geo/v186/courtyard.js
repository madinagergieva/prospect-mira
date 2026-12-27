// Architectural study, not a verified address assignment. One unit = one metre.
// The only exact building measurements are the four GIS vertices of way/332199865.
export function courtyard({T,root,cube,plane,rod,nightGroup,litPanes,lamps,low,gy,floorAt}){
 const P=[[-31.847329220270353, -31.952299800416746], [-31.017715805613786, -16.08210157915242], [-16.976695893746836, -16.774118800438877], [-17.806309308403506, -32.64431702170326]],pi=Math.PI, cream='f4ddb3', milk='fff0d4',lead='675262',ink='4d4047',red='a65944',brass='cc9149'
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
 function light(p,power,range){
  const q=new T.J(0xffc583,power,range,1.52);q.position.set(...p);nightGroup.add(q)
 }
 function spout(f,u,h,d=.176){
  const {box,bar}=f
  box(u,h*.5+.11,d,.114,h-.24,.119,'694f4a')
  box(u-.033,h*.5+.08,d+.055,.027,h-.3,.018,'ba8e6e')
  for(let y=.45;y<h;y+=1.84)box(u,y,d,.157,.064,.151,ink)
  bar([u,.32,d],[u,.152,d+.29],.117,lead);bar([u,h-.17,d],[u,h,d+.197],.114,lead)
 }
 function sill(f,u,h,w,n){
  const {box}=f
  box(u,h,.31,w,.096,.32,'854935')
  box(u,h-.087,.31,w-.09,.147,.245,'ab5c43')
  for(let j=0;j<7;j++){
   let x=u+(j-3)*w*.116,q=h+.031+(j*3%5)*.032
   box(x,q,.31,.141,.184,.154,['6e884d','939345','507649'][(j+n)%3])
   if((j+n)%3!==1)box(x+.028,q+.115,.38,.096,.089,.092,['f48663','da505e','ecbb6a'][(j*j+n)%3])
  }
 }
 // B. The old estimated top height is retained as the ridge datum.
 const Y=floorAt(-24.4,-24.3), E=8.24
 for(let k=0;k<4;k++){
  const a=P[k],b=P[(k+1)%4],f=face(a,b,Y),{W,box,bar,pt,lit}=f
  plane(pt(0,-.55,0),pt(W,-.55,0),pt(W,E,0),pt(0,E,0),k%2?'e2ac80':'d6a177')
  box(W/2,.055,.022,W+.092,1.015,.15,'887166')
  // Stone plinth with offset courses and a projecting water table.
  for(let j=0;j<2;j++)for(let m=0;m<Math.ceil(W/.76);m++){
   const start=Math.max(0,(m-(j?.5:0))*.76),end=Math.min(start+.736,W-.016)
   if(end-start>.035)box((start+end)/2,.23+.206*j,.11,end-start,.187,.041,['90796a','967865','997f6b','877469'][(m+2*j)%4])
  }
  for(const [h,t,d,col] of [[.57,.108,.352,'b68a6e'],[2.993,.072,.16,'b78260'],[3.066,.093,.23,'fad494'],[5.67,.106,.23,'f0cb9a'],[7.94,.131,.236,'f3cd96'],[8.092,.131,.356,cream],[8.225,.172,.685,'845149']]){
   box(W/2,h,.049,W+d*.57,t,d,col)
  }
  for(const u of [.173,W-.173]){
   box(u,4.32,.031,.346,7.44,.14,'e8be90')
   for(let j=0;j<21;j++)box(u,.798+j*.347,.095,j%2?.35:.52,.312,.105,j%2?'efc897':'f7d8a4')
  }
  for(let j=0;j<W-.35;j+=.55)box(j+.24,7.858,.18,.193,.181,.206,'f2d4a0')
  const count=5
  for(let i=0;i<count;i++){
   const u=(i+.5)*W/count
   if((i%2===0&&i!==2)&&k%2){
    box(u,.31,.154,.851,.311,.043,'584551')
    for(let n=-2;n<=2;n++)box(u+.159*n,.32,.187,.032,.313,.031,'c6a083')
   }
   for(let j=0;j<3;j++){
    const front=k===1,stair=front&&i===2,idx=k*17+i*3+j
    if(stair&&!j)continue
    const h=1.793+j*2.589+(stair?.09:0),w=stair?1.061:i===2?1.9:1.518,t=stair?1.899:1.61
    box(u,h,.035,w+.247,t+.272,.128,'b47955')
    box(u,h+.024,.106,w+.154,t+.147,.123,'f5d6a4')
    box(u,h,.146,w,t,.102,idx%4===0?'845649':'fff0d5')
    const n=w>1.8?3:2
    for(let l=0;l<n;l++){
     const x=u+(l+.5-n*.5)*w/n,S=w/n-.102
     box(x,h,.2,S,t-.13,.036,greys[(i+2*j+l+k)%5])
     box(x,h+t*.196,.23,S+.033,.056,.055,idx%4===0?'885042':'f3d9b4')
     box(x-S*.31,h+.034,.225,S*.175,t-.241,.012,idx%2?'a7adb3':'849399')
     if(idx%5===1||idx%7===0||stair){
      lit(x,h-t*.154,.245,S-.018,t*.623,(idx+l)%3)
      lit(x,h+t*.338,.245,S-.018,t*.217,(idx+l)%3)
     }
    }
    box(u,h-t*.5-.087,.141,w+.334,.119,.342,'fff0cd')
    box(u,h+t*.5+.125,.139,w+.323,.112,.254,'efc693')
    if((idx%7===2||front&&i===3&&j===0)&&!stair)sill(f,u,h-t*.5+.067,w*.79,idx)
    if((k===0||k===1)&&j===1&&(i===1||i===3)){
     box(u,h-.925,.385,w+.392,.137,.97,'ac7954')
     box(u,h-.835,.393,w+.485,.073,1.01,cream)
     for(let q of [-1,1]){
      const x=u+q*(w/2+.102)
      bar([x,h-.89,.758],[x,h-1.305,.118],.072,lead)
      box(x,h-.41,.54,.041,.046,.638,ink)
     }
     for(let v of [-.78,-.31,-.146])box(u,h+v,.834,w+.233,.048,.045,ink)
     for(let l=-6;l<=6;l++)box(u+l*.143,h-.478,.838,.029,.712,.041,lead)
    }
   }
  }
  spout(f,.652,E,.213)
  if(k===1){
   const u=W*.5
   box(u,1.39,.12,2.208,2.8,.304,'a66848')
   box(u,1.475,.281,1.847,2.604,.099,cream)
   box(u,1.531,.36,1.597,2.302,.083,'344954')
   for(let q of [-1,1]){
    box(u+q*.395,1.49,.422,.74,2.103,.065,'416268')
    box(u+q*.395,1.927,.461,.543,.827,.043,'a3a595')
    box(u+q*.395,1.927,.492,.459,.746,.028,'465667')
    box(u+q*.395,.931,.467,.536,.691,.047,'325059')
    box(u+q*.079,1.382,.511,.047,.32,.109,'d9b56b')
    bar([u+q*.976,2.777,1.16],[u+q*.976,2.035,.311],.052,ink)
   }
   for(let l=0;l<3;l++)box(u,.136+l*.125,.792-l*.14,2.418,.149,1.567-l*.28,'bba093')
   box(u,2.836,.831,2.486,.104,1.447,'704b4a',.109)
   box(u,2.762,1.512,2.539,.098,.097,'aa6044')
   box(u,2.634,.721,.416,.079,.185,'ffc270')
   lit(u,2.592,.737,.32,.042)
   light(pt(u,2.46,.879),8.6,5.1)
  }
 }
 // A four-sided metal roof, rising to a short ridge, following the original non-square corners.
 const A=P.map(([x,z])=>[x+(x+24.41)*.056,Y+E+.04,z+(z+24.36)*.05])
 const r0=[-24.529,Y+9.6,-26.91],r1=[-24.255,Y+9.6,-21.76]
 for(let j=0;j<4;j++){
  const a=A[j],b=A[(j+1)%4],d=j<=1?r1:r0,e=j===0||j===3?r0:r1
  plane(a,b,d,e,['ab5946','bb6c4e','b96348','a45b49'][j])
  rod(a,b,.137,'644752');rod(a,e,.112,'803e36')
  // Parallel seams stop where they meet either hip.
  const length=Math.hypot(b[0]-a[0],b[2]-a[2])
  const mix=(l,r,s)=>l.map((x,i)=>x+(r[i]-x)*s)
  const proj=q=>((q[0]-a[0])*(b[0]-a[0])+(q[2]-a[2])*(b[2]-a[2]))/length
  const p=proj(e),q=proj(d)
  for(let n=1;n<21;n++){
   const k=n*length/21
   const from=mix(a,b,k/length)
   const to=k<=p?mix(a,e,k/p):k>=q?mix(b,d,(length-k)/(length-q)):mix(e,d,(k-p)/(q-p))
   from[1]+=.024;to[1]+=.024
   rod(from,to,.044,n%3?'974e41':'c5795a')
  }
 }
 rod(r0,r1,.168,'904233')
 for(let [x,z] of [[-26.7,-23.23],[-22.05,-28.5]]){
  cube(x,Y+9.27,z,.783,1.261,.799,'af6950')
  cube(x,Y+9.915,z,.963,.166,1.015,'654555')
  for(let q of [-1,1])cube(x,Y+9.759,z+q*.412,.593,.125,.043,ink)
 }
 // Approximation of the neighbouring long roof, centred on the separate map pin at 28A.
 const x=-44.19,z=-15.71,w=11.15,d=27.22,h=floorAt(x,z)
 cube(x,h+1.529,z,w,4.21,d,'ccbaa3')
 cube(x,h+.192,z,w+.14,.77,d+.14,'776c6d')
 for(let q of [-1,1]){
  const X=x+q*w/2,F=face([X,z+q*d/2],[X,z-q*d/2],h)
  for(let i=0;i<9;i++){
   const u=(i+.5)*d/9
   F.box(u-1.427,1.97,.052,.203,3.396,.207,'e2d3b6')
   if(i===2||i===6){
    F.box(u,1.41,.054,2.445,2.87,.194,'596477')
    for(let j=0;j<11;j++)F.box(u+(j-5)*.198,1.45,.162,.162,2.672,.041,'677d87')
   }else{
    F.box(u,2.348,.054,1.785,.85,.138,'f0e2c6')
    for(let j=-1;j<2;j++)F.box(u+j*.565,2.36,.137,.514,.69,.038,'657483')
   }
  }
  spout(F,.54,3.68)
  const l=z+q*(d/2+.34),b=z-q*(d/2+.34)
  plane([X+q*.26,h+3.611,l],[X+q*.26,h+3.611,b],[x,h+4.687,b],[x,h+4.687,l],'818386')
  for(let m=-13;m<=13;m++)rod([X+q*.262,h+3.65,z+m*1.04],[x,h+4.73,z+m*1.04],.057,'a1a1a0')
  cube(X+q*.24,h+3.604,z,.145,.22,d+.73,'53576a')
  plane([x-w/2,h+3.613,l-q*.34],[x+w/2,h+3.613,l-q*.34],[x,h+4.68,l-q*.34],[x,h+4.68,l-q*.34],'c8ad93')
 }
 cube(x,h+4.71,z,.21,.113,d+.77,lead)
 // Courtyard elevations. The number of entrances on no.24 is known. Axes are provisional.
 for(const x of [-28.73,-5.07,25.35]){
  const small=x< -18,wall=small?-8.14:-8.28,y=floorAt(x,wall-.8)
  const f=face([x,wall],[x-3,wall],y),{box,bar,pt,lit}=f
  const body=small?'684332':'445d59',panel=small?'935939':'537874'
  box(0,1.594,.381,1.826,2.573,.087,body)
  for(let q of [-1,1]){
   const u=q*.428
   box(u,1.531,.444,.797,2.232,.057,panel)
   box(u,1.934,.48,.693,1.052,.043,small?'edbc7d':'c5c6a9')
   box(u,1.934,.507,.593,.951,.035,'47576a')
   for(let j of [-1,1]){
    box(u+j*.14,1.932,.541,.026,.964,.041,body)
    box(u,1.934+j*.196,.538,.61,.039,.037,body)
   }
   box(u,.925,.496,.651,.68,.038,body)
   box(u,.925,.521,.528,.502,.037,panel)
   box(q*.098,1.391,.593,.049,.336,.062,'f5cb91')
   for(let a of [-1,1])box(q*.098,1.38+a*.142,.56,.056,.055,.116,ink)
   box(q*1.109,1.541,.132,.224,2.975,.31,small?'de9549':'f1d9ae')
   for(let j=0;j<7;j++)box(q*1.112,.557+j*.338,.313,.271,.288,.091,small?'f0c482':'ecd0a3')
   for(let j=0;j<3;j++)bar([1.173*q,.19+j*.085,1.426-j*.345],[1.173*q,1.033+j*.104,1.426-j*.345],.044,lead)
   bar([q*1.091,2.961,1.53],[q*1.091,2.257,.323],.064,body)
   bar([q*1.091,2.972,1.337],[q*1.091,2.97,.231],.065,lead)
  }
  box(0,2.744,.494,1.796,.19,.075,'e3cda4')
  box(0,2.747,.551,1.62,.109,.052,'806550')
  box(0,3.126,.817,2.927,.138,1.873,small?'844237':'5d5260',.089)
  for(let i=-5;i<=5;i++)box(i*.262,3.221,.812,.043,.05,1.894,small?'c17b57':'89748a',.089)
  box(0,3.044,1.742,2.957,.164,.097,small?'e1aa6c':'b98462')
  box(0,2.961,1.703,2.949,.046,.169,'4e4654')
  box(1.134,1.609,.409,.203,.381,.092,lead)
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)box(1.131+i*.051,1.586+j*.057,.466,.033,.031,.023,'e2c197')
  box(1.131,1.727,.466,.127,.032,.025,'6cb290')
  for(let j=0;j<3;j++)box(0,.156+j*.101,1.649-j*.35,2.569,.041,.057,'9a8175')
  if(small)light(pt(0,2.704,1.101),10,5.6)
  lit(0,2.964,1.31,.625,.091,0)
 }
 // Modest detailing on the lower rear facade. No invented shop names, numbers or roof storey.
 const lo=face([-17.5,-8.14],[-33.93,-8.14],low)
 for(let [y,t,g,col] of [[.421,.214,.23,'957565'],[.606,.125,.296,'f3c783'],[3.316,.107,.174,'b6713e'],[3.432,.139,.29,cream],[6.36,.091,.214,'f4c888'],[9.403,.132,.33,'ffdda0'],[9.572,.189,.49,'fbdfad'],[9.765,.117,.659,'714a46']])lo.box(8.215,y,.067,16.45,t,g,col)
 for(const x of [-32.2,-25.52,-22.16,-19.05]){
  const u=-17.5-x
  for(let j=0;j<3;j++){
   const h=1.93+3.03*j
   for(let q of [-1,1])lo.box(u+q*1.062,h,.106,.157,2.049,.136,'f5ca87')
   lo.box(u,h+.998,.119,2.261,.146,.231,'ffe0a2')
   lo.box(u,h+1.131,.116,2.482,.107,.344,'b37847')
   lo.box(u,h+.316,.222,1.866,.056,.053,'855d49')
   lo.box(u,h-.994,.204,2.173,.094,.359,'e5b973')
   if((j===0&&x===-25.52)||(x===-32.2&&j===1))sill(lo,u,h-.828,1.3,1)
  }
  lo.box(u,.326,.216,.96,.313,.062,'5a4951')
  for(let m=-3;m<=3;m++)lo.box(u+m*.135,.333,.261,.027,.31,.053,'b38a6a')
 }
 for(let u of [.212,9.731,16.171])spout(lo,u,9.83,.354)
 // Light cornices, stairwell outlines, ventilated plinth and varied balcony railings at no.24.
 const hi=face([33.9,-8.28],[-17.5,-8.28],gy)
 for(let [a,b] of [[-17.5,2.81],[7.25,33.9]]){
  for(let [yy,hh,d,col] of [[1.065,.124,.236,'dab888'],[3.854,.167,.336,'c78f50'],[4.033,.219,.393,'f6dfb6'],[4.165,.102,.273,'d9b581']])hi.box(33.9-(a+b)/2,yy,.035,b-a,hh,d,col)
 }
 for(let xx of [-5.07,25.35]){
  const u=33.9-xx
  for(let q of [-1,1])hi.box(u+q*1.102,16.073,.107,.233,23.659,.278,'e1bc84')
  for(let m=0;m<8;m++){
   let H=6.08+2.99*m
   hi.box(u,H-1.184,.114,1.974,.142,.246,'d6b98b')
   hi.box(u,H+.374,.218,1.217,.073,.089,'ead7ae')
  }
 }
 for(let x of [-15.62,-12.15,-8.78,-1.7,1.23,8.52,11.95,15.25,18.79,22.07,28.59,32.01]){
  let u=33.9-x
  hi.box(u,2.45+.216,.218,1.642,.068,.057,'ead5af')
  hi.box(u,3.361,.116,1.974,.135,.239,'f3daab')
  hi.box(u,1.573,.226,2.021,.067,.261,'b48a63')
  if(x===-8.78||x===15.25||x===1.23)sill(hi,u,1.721,1.318,4)
 }
 for(let x of [-12.15,-1.7,11.95,22.07,28.59])for(let n=0;n<8;n++){
  let h=5.68+n*2.99,u=33.9-x
  hi.box(u,h-1.198,1.261,3.12,.149,.143,'dfbd8d')
  if((n+Math.round(x))%4===0){
   for(let j=-6;j<=6;j++)hi.box(u+j*.217,h-.643,1.245,.04,.762,.043,lead)
   hi.box(u,h-.279,1.273,3.035,.069,.089,'605355')
  }else{
   hi.box(u,h+.934,1.373,2.802,.058,.055,'d0b38f')
   hi.box(u,h+1.52,1.222,3.014,.104,.375,'926e66')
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
 root.userData.proposal186={id:'way/332199865',addressVerified:false,corners:P,estimatedRidge:Y+9.6,panes:windows.map(a=>a.length)}
}
