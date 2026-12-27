// Main trunk from the v13.2.5 specimen() tree in the library.
// Compact v17 trees 0..3 have roots and branches but no connecting stem.
import * as T from '../../assets/three-B0k_xZFU.js'
const V=T.pt
export function stem(k){
 let seed=9421+k,h=8.05,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),tau=2*Math.PI,{cos,sin}=Math
 let birch=k===2,pine=k===4,slim=k===1,wide=k===3
 let tones=(birch?'403541 625053 9a8380 b6a39c d5c4ad ebdcc8 fff0cd':'332634 462d36 593737 76463b 915741 af7350 c78e61').split(' ').map(v=>new T._('#'+v))
 let pos=[],rgb=[],idx=[],r=slim?.016:birch?.019:wide?.035:.028,rot=rand()*tau
 function point(a,b,c){return new V(a,b,c)}
 function wood(path,main=false){
 let n=main?24:9,prev,base=rand()*tau
 for(let g=1;g<path.length;g++){
 let A=path[g-1],B=path[g],a=point(...A),b=point(...B),dir=b.clone().sub(a),m=Math.ceil(dir.length()*(main?81:25)),axis=dir.normalize()
 let u=point(0,0,1).cross(axis).normalize(),v=axis.clone().cross(u)
 for(let t=0;t<=m;t++){
 if(g>1&&!t)continue
 let f=t/m,center=a.clone().lerp(b,f),radius=A[3]*(1-f)+B[3]*f,ring=[]
 let scar=birch&&rand()<.43?Math.floor(rand()*n):-99
 for(let i=0;i<n;i++){
 let ang=base+i*tau/n,unit=u.clone().multiplyScalar(cos(ang)).addScaledVector(v,sin(ang))
 let P=center.clone().addScaledVector(unit,radius*(1+.064*sin(i*7.4)+rand()*.04))
 ring.push(P)
 }
 if(prev)for(let i=0;i<n;i++){
 let j=(i+1)%n,ang=base+(i+.5)*tau/n
 let br=sin(ang)*.94-cos(ang)*.78
 let ci=birch?(Math.abs(scar-i)<2?rand()*2:4.7+br*.7+rand()):2.73+br+.55*sin(i*13.9+center.y*11)+.4*cos(2*i+center.y*41)+rand()*.73
 if(!birch&&main&&rand()<.065)ci-=1
 let c=tones[Math.max(0,Math.min(6,Math.floor(ci)))],start=pos.length/3
 for(let p of [prev[i],prev[j],ring[j],ring[i]]){pos.push(p.x*h,p.y*h,p.z*h);rgb.push(c.r,c.g,c.b)}
 idx.push(start,start+1,start+2,start,start+2,start+3)
 }
 prev=ring
 }}}
 let lean=wide?.048:slim?.006:pine?0:.017*cos(rot),cz=.012*sin(rot)
 wood([[0,0,0,r*1.72],[0,.055,0,r*1.13],[-.008,.156,cz,r],[lean,.31,cz,r*.83],[lean*.6,.48,0,r*.57],[lean,.69,.012,r*.32],[lean,.94,0,.001]],true)

 const [sx,sz,tx,tz]=[[.19,-.108,-.038,-.121],[0,.076,-.155,.045],[-.05,-.055,-.155,-.077],[-.582,.21,-.218,.18]][k]
 for(let j=0;j<pos.length;j+=3){
  const u=Math.min(1,Math.max(0,(pos[j+1]-.52)/1.94))
  pos[j]+=sx+(tx-sx-lean*h)*u
  pos[j+2]+=sz+(tz-sz-cz*h)*u
 }
 const g=new T.f()
 g.setAttribute('position',new T.d(Float32Array.from(pos),3))
 g.setAttribute('color',new T.d(Float32Array.from(rgb),3))
 g.setIndex(idx);g.computeVertexNormals();return g
}
