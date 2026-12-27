// Цоколаева. All lengths are metres in the local street frame.
// Market canopy, lettering and light strips are geometry, without image planes.
const font={'Р':['11110','10001','10001','11110','10000','10000','10000'],'Ы':['10001','10001','10001','11001','10101','10101','11001'],'Н':['10001','10001','10001','11111','10001','10001','10001'],'О':['01110','10001','10001','10001','10001','10001','01110'],'К':['10001','10010','10100','11000','10100','10010','10001']}
const ink='353342',warm='ffdc99',metal='505060',wood='986745'
export function market(j,L,s,pt,face,foot,H){
 const x=L/2
 s(x,foot,L,.51-foot,.16,'756462',0)
 for(let a=.8;a<L;a+=1.55)s(a,H-1.6,1.52,1.43,.17,'bd8158',.01)
 for(let u=0;u<2;u++){
  let h=u?3.94:.46,cols=Math.round(L/(u?1.56:2.1))
  for(let n=0;n<cols;n++){
   let step=L/cols,c=step*(n+.5)
   if(j===0&&Math.abs(c-x)<5.4)continue
   if(j===2&&!u&&n%4!==1)continue
   s(c,h,step-.015,u?1.65:2.76,.16,ink,0)
   s(c,h+.08,step-.125,u?1.44:2.54,.19,['5c5965','6b7282','555668','69687a'][n%4],null,n%4===0)
   if(!u){s(c,h+2.18,step,.07,.22,metal);s(c,h+.06,.072,2.4,.24,ink)}
  }
 }
 s(x,3.04,L+.1,.82,.39,'33303b',.04)
 s(x,3.86,L+.18,.115,.45,'ba865e',.02)
 if(j!==0)return
 // Recessed gallery with paired posts and wood-lined soffit. The two
 // references do not establish that the canopy and portal are contemporary.
 s(x,.07,10.5,4.94,.27,'393342',.05)
 for(let i=0;i<13;i++)s(x+(i-6)*.78,.09,.75,4.85,.29,i%2?'79503a':'876448')
 s(x,.11,4.04,3.3,.32,'393341')
 for(let a of [-1,1]){
  s(x+a*.83,.23,1.57,2.75,.4,'65596d',null,true)
  s(x+a*.17,1.1,.053,.68,.49,'dfaa6d',.38)
  s(x+a*4.82,foot,.43,4.9-foot,3.53,ink,3.06)
  for(let i=0;i<5;i++)s(x+a*4.82,.05+i*.88,.45,.82,3.55,i%2?'aa754e':'946448',3.04)
  s(x+a*3.48,3.27,.039,1.12,2.2,ink,2.16)
  for(let h of [3.1,3.47])s(x+a*3.48,h,.84,.075,2.56,wood,1.88)
  s(x+a*3.48,3.15,.72,.32,2.52,warm,1.91,true)
  for(let u=-2;u<=2;u++)s(x+a*3.48+.134*u,3.14,.033,.36,2.535,wood,2.52)
  let u=x+a*4.03
  s(u,foot,.86,.63-foot,3.07,'ab8666',2.24)
  for(let h=0;h<3;h++)s(u,.54+h*.24,1.02-.14*h,.33,3.12-.075*h,['536d42','728249','8d9c56'][h],2.2+.07*h)
 }
 for(let i=0;i<18;i++)s(x,4.24,10.2,.19,.55+i*.19,i%2?'956b54':'845940',.36+i*.19)
 s(x,foot,10.6,.09-foot,4.15,'baa18d',0)
 s(x,4.37,11.02,1.36,3.87,'302f39',.02)
 s(x,5.68,11.18,.12,3.94,'55525e',0)
 for(let i=0;i<9;i++)s(x-5.22+i*1.3,4.41,.03,1.21,3.89,'474451')
 let pix=.138
 ;[...'РЫНОК'].forEach((ch,n)=>font[ch].forEach((line,r)=>[...line].forEach((v,a)=>{
  if(v==='1')s(x+(n*6+a-14)*pix,4.57+(6-r)*pix,pix*1.015,pix*1.015,4.01,'fff1dd',3.9,true)
 })))
 for(let a of [-1,1])for(let n=0;n<3;n++)s(x+a*(2.57+n*.27),4.75+.11*n,.14,.54,3.97,'cf4c46',3.91)
 // Five rounded bands around the inner portal.
 for(let [n,color]of ['f5eef2','84d0e7','f1e58a','e595ab','b28dd3'].entries()){
  const r=.71+.159*n,z=.72+.012*n
  s(x,2.47+r,2.54,.16,z,color,.31,true)
  for(let a of [-1,1]){
   s(x+a*(1.265+r+.08),.09,.16,2.39,z,color,.31,true)
   const arc=(t,d)=>pt(x+a*(1.265+Math.sin(t)*d),2.47+Math.cos(t)*d,z)
   for(let m=0;m<8;m++){
    const t=m*Math.PI/16,u=t+Math.PI/16
    face(arc(t,r),arc(u,r),arc(u,r+.161),arc(t,r+.161),color,true)
   }
  }
 }
}
export function approach(d,j,L,s,pt,y,base){
 if(j!==d.door)return
 for(let x of d.centers){
  const at=(u,z)=>{let [a,,b]=pt(u,0,z);return y(a,b)-base}
  const ground=at(x,1.7)
  const b=ground+.43
  s(x,ground-.3,2.88,3.23,.37,'b9a694',.02)
  s(x,b,1.89,2.23,.42,ink)
  s(x,b+.02,1.69,2.13,.45,d.tall?'8d5238':'476266')
  s(x,b+.03,.045,2.16,.5,ink)
  s(x-.22,b+.88,.07,.48,.54,'d5b385',.45)
  for(let a of [-1,1]){
   s(x+a*.42,b+1.23,.55,.72,.51,'595661',null,true)
   s(x+a*1.33,b,.082,2.54,1.28,metal,1.21)
   s(x+a*1.29,b-.41,.061,1.25,2.12,metal,2.04)
   s(x+a*1.29,b+.8,.081,.083,2.23,metal,.55)
  }
  for(let k=0;k<3;k++)s(x,ground-.23,2.47,.38+.14*k,2.22-k*.34,'bfada0',.18)
  s(x,b+2.38,3.37,.19,1.84,d.tall?'b98a6f':'806663',0)
  s(x,b+2.56,3.55,.1,1.9,metal,0)
  s(x,b+2.31,.65,.063,1.22,warm,.89,true)
  s(x+1.12,b+1.22,.28,.34,.45,ink)
  s(x+1.12,b+1.38,.16,.07,.46,'fdd690')
  let u=x+2.62
  if(u<L-.5){
   const h=at(u,1.25)
   s(u,h-.1,.41,.72,1.44,'586760',1.04)
   s(u,h+.6,.47,.09,1.49,ink,.98)
  }
 }
}
export const lanes=[
 [[-71,-38],[-36,-6.8],[24.4,-32.8],[49,-57],[104,-112]],
 [[-71,-38],[-19.8,-87]], [[-46,-114],[-19.8,-87],[24.4,-32.8],[66,10]],
 [[-18,-124],[49,-57]],[[-18,-124],[32,-179]],
 [[-51,50],[-99,96]], [[-110,4],[-148,42],[-148,49],[-106,92]],
 [[5.4,16],[39,-17.5]]]
const X=-3799.03,Z=-2049.11
export function nearLane(x,z,r=2.3){
 x-=X;z-=Z
 if(x>110||z>101||x< -154||z< -185)return false
 return lanes.some(l=>l.some(([a,b],i)=>{
  if(!i)return false
  let [u,v]=l[i-1],m=a-u,n=b-v,t=Math.max(0,Math.min(1,((x-u)*m+(z-v)*n)/(m*m+n*n)))
  return Math.hypot(x-u-t*m,z-v-t*n)<r
 }))
}
export function lanes16(y,face){
 // Follow the existing road mask. A narrow edge and gravel shoulder replace
 // isolated rectangles. The main road and zebra crossings stay in their layer.
 function ribbon(a,b,w,col,h,off=0){
  let x=b[0]-a[0],z=b[1]-a[1],L=Math.hypot(x,z),c=x/L,s=z/L
  const p=(u,v)=>{let A=X+a[0]+u*c-v*s,B=Z+a[1]+u*s+v*c;return [A,y(A,B)+h,B]}
  for(let u=0;u<L;u+=2.25){
   let v=Math.min(L,u+2.25),l=off-w/2,r=off+w/2
   face(p(u,r),p(v,r),p(v,l),p(u,l),col)
  }
 }
 lanes.forEach((ls,n)=>ls.slice(1).forEach((b,i)=>{
  let a=ls[i]
  ribbon(a,b,3.65,'797a80',.147+n*.003)
  for(let m of [-1,1])ribbon(a,b,.19,'aaa097',.147+n*.003,m*1.91)
 }))
}


// Pavement is projected locally, without replacing the tile or changing elevation.
// Slots are interrupted at each residential door and at the edge of a lane.
export function garden16(d,L,pt,face,y){
 const m=d.market
 function xy(x,z,h=0){
  let [u,,v]=pt(x,0,z);return [u,y(u,v)+h,v]
 }
 function slab(a,b,s,t,h,col){
  face(xy(a,t,h),xy(b,t,h),xy(b,s,h),xy(a,s,h),col)
 }
 function rail(a,b,s,t,h,l,col,on=false){
  let A=xy(a,s,h),B=xy(b,s,h),C=xy(b,t,h),D=xy(a,t,h)
  let E=xy(a,s,l),F=xy(b,s,l),G=xy(b,t,l),H=xy(a,t,l)
  face(D,C,G,H,col,on);face(B,A,E,F,col,on);face(A,D,H,E,col,on);face(C,B,F,G,col,on);face(E,H,G,F,col,on)
 }
 if(m){
  for(let n=0;n<18;n++)for(let k=0;k<6;k++){
   let x=L*n/18,z=.24+k*1.52
   slab(x,x+L/18,z,z+1.527,.055,(n+k)%3===1?'b6a49a':'c3b4a4')
  }
  for(let n of [-1,1])for(let j of [3.69,6.11]){
   let x=L/2+n*5.64
   rail(x-.107,x+.107,j-.1,j+.1,0,.74,'464052')
   rail(x-.115,x+.115,j-.11,j+.11,.57,.65,'e6c578')
  }
  return
 }
 const deep=d.tall?6.85:4.7
 for(let a=.12;a<L-.9;a+=1.36){
  let b=Math.min(a+1.366,L-.1),mid=(a+b)/2
  let opening=d.centers.some(x=>Math.abs(mid-x)<2.06)
  slab(a,b,.12,1.42,.057,'b8ab9d')
  if(opening){slab(a,b,1.4,deep+.64,.061,'b9b1a3');continue}
  let end=deep
  while(end>1.7){
   const [x,,z]=xy(mid,end)
   if(!nearLane(x,z,2.14))break
   end-=.34
  }
  if(end<2)continue
  slab(a,b,1.39,end,.075,Math.floor(mid/5)%2?'899759':'8a944f')
  if(end>3.1){
   rail(a,b-.025,end-.13,end,.035,.186,'c3b5a3')
   if(mid%5<2.8){
    let h=.24+.075*Math.floor(mid%3)
    rail(a+.05,b-.06,1.92,2.71,.067,h+.18,'617b43')
    rail(a+.16,b-.23,2.02,2.6,h+.17,h+.295,'899d4b')
    if(mid%3<1.6)for(let q=0;q<4;q++){
     let u=a+.24+q*.244
     rail(u,u+.13,2.48,2.61,h+.275,h+.385,q%2?'f0c469':'cf6b60')
    }
   }
  }
 }
 if(d.i===11){
  for(let x=3;x<=L-5;x+=9){
   rail(x-.061,x+.061,4.61,4.74,.01,2.87,'836c55')
   rail(x,x+9,4.62,4.73,2.75,2.87,'a8844e')
   rail(x-.15,x+.15,4.56,4.8,2.66,2.75,'686052')
  }
 }
}
export function grow16(plus,bs,profiles){
 for(const b of bs){
  let d=profiles[b.id]
  if(!d?.block16||d.market)continue
  let r=b.rings[0][0],[x,z]=r[d.door],[u,v]=r[(d.door+1)%r.length]
  let L=Math.hypot(u-x,v-z),c=(u-x)/L,s=(v-z)/L
  for(let i=0,a=5.1;a<L-3;i++,a+=8.7+(i%3)*1.17){
   let depth=d.tall?5.39:3.74,X=x+c*a-s*depth,Z=z+s*a+c*depth
   if(d.centers.some(v=>Math.abs(v-a)<2.76)||nearLane(X,Z,2.75))continue
   if(plus.t?.some(t=>Math.hypot(t[1]-X,t[2]-Z)<3))continue
   if(Math.hypot(X+3717.78,Z+2134.54)<3.45||Math.hypot(X+3838.03,Z+2066.11)<3.7)continue
   plus.t?.push([24+(i+d.i)%4,X,Z,i*1.02,.68+.085*(i%4)])
  }
 }
}

