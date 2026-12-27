// Coordinates in metres, from the project's OSM snapshot (© OpenStreetMap contributors).
// X increases east, Z south. Heights order the finishes above the baked district.
import {three as T} from '../three.js';

const at=(line,v,axis=0)=>{
  const i=line.findIndex(p=>p[axis]>=v);
  if(i<1)return line[i===0?0:line.length-1][1-axis];
  const a=line[i-1],b=line[i];
  return a[1-axis]+(v-a[axis])*(b[1-axis]-a[1-axis])/(b[axis]-a[axis]);
};
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>Math.min(1,Math.max(0,t));
function asphalt(){
  // Fine aggregate, baked once. Use metric UVs on both carriageways.
  const c=document.createElement('canvas');c.width=c.height=512;
  const ctx=c.getContext('2d'),im=ctx.createImageData(512,512);
  let seed=18;
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  for(let i=0;i<im.data.length;i+=4){
    const l=69+23*(random()-random())+(random()<.028?26:0);
    im.data.set([l,l+2,l+6,255],i);
  }
  ctx.putImageData(im,0,0);
  const texture=new T.CanvasTexture(c);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
  return texture;
}
// Soften intermediate survey bends with a short tangent arc, keeping both tie-ins fixed.
function rounded(path){
  const out=[path[0]];
  for(let i=1;i<path.length-1;i++){
    const a=path[i-1],b=path[i],c=path[i+1];
    const d=p=>Math.min(.48,2.4/Math.hypot(p[0]-b[0],p[1]-b[1]));
    const l=d(a),r=d(c);
    for(let k=0;k<=6;k++){
      const t=k/6;
      out.push(b.map((v,j)=>v+(a[j]-v)*l*(1-t)**2+(c[j]-v)*r*t*t));
    }
  }
  out.push(path.at(-1));return out;
}
export function kirova(data,root,m,west,east,join,wire){
  const way=id=>data.features.find(f=>f.id==='way/'+id).geometry.coordinates;
  const north=[...way(178257761),...way(1420950054).slice(0,-1),...way(241108830).slice(0,-1)].sort((a,b)=>a[0]-b[0]);
  const south=[...way(239439289),...way(1418325306).slice(1)];
  const left=-225.383,right=24.864;
  // Match lane-derived widths on the approaches. At the eastern end leave
  // a common tram reservation between the two through carriageways.
  const transition=x=>ease((x+122)/20);
  const N=x=>at(north,x)-mix(4.70,5.05,transition(x));
  const S=x=>at(south,x)+mix(4.70,3.55,transition(x));
  const C=x=>(N(x)+S(x))/2;
  const batches=new Map();
  function surface(key,props,order){
    const mat=new T.MeshStandardMaterial({roughness:.93,...props,polygonOffset:true,
      polygonOffsetFactor:-4,polygonOffsetUnits:-order});
    mat.name='kirova-'+key;
    mat.userData.roadway=key!=='curb';
    m['kirova-'+key]=mat;return mat;
  }
  const tar=surface('asphalt',{map:asphalt()},6);
  const paint=surface('paint',{color:0xe9e5d7},7);
  const curb=surface('curb',{color:0xbdb7a9},8);
  const channel=surface('gutter',{color:0x393941},7);
  const groove=surface('flange',{color:0x242129},9);
  const steel=surface('track',{color:0xd9cbb9,metalness:.37,roughness:.29},10);
  // A pair of vertices across a ribbon. UVs on granite continue the existing grid.
  function ribbon(mat,points){
    if(!batches.has(mat))batches.set(mat,{p:[],uv:[],idx:[]});
    const {p,uv,idx}=batches.get(mat);
    for(let i=0;i<points.length;i++){
      const k=p.length/3;
      for(const [x,z,y] of points[i]){
        p.push(x,y,z);
        const scale=mat===tar?4:8;
        uv.push(x/scale,z/scale);
      }
      if(i)idx.push(k-2,k-1,k,k,k-1,k+1);
    }
  }
  const knots=[...new Set([...north,...south].map(p=>p[0]).concat([-122,-102,-145,-103]))].sort((a,b)=>a-b);
  function strip(mat,a,b,lo,hi,y,h=y){
    const points=[a,...knots.filter(x=>a<x&&x<b),b];
    ribbon(mat,points.map(x=>[[x,lo(x),y],[x,hi(x),h]]));
  }
  function line(mat,a,b,fn,width,y){
    strip(mat,a,b,x=>fn(x)-width/2,x=>fn(x)+width/2,y);
  }
  const roadY=.078, edgeY=.109;
  strip(tar,left,right,N,S,roadY);
  // Kerbs and continuous tiled approaches. No surface crossing for way 499031195
  // (layer=-1, tunnel=yes). Leave the two track mouths flush.
  strip(m.pave,left,right,x=>N(x)-4.96,N,.072);
  // Widen the return up to both corner plinths under the avenue's inlaid walk.
  strip(m.pave,left,-145,S,x=>S(x)+8.85,.072);
  strip(m.pave,-145,-141,()=>-1104,()=>-1096,.054);
  strip(m.pave,-106,-103,()=>-1104,()=>-1099,.054);
  strip(m.pave,-145,-103,S,()=>-1104,.072);
  strip(m.pave,-103,right,S,x=>S(x)+6.52,.072);
  function border(a,b,fn,side){
    const offset=d=>x=>fn(x)+d*side;
    line(channel,a,b,offset(-.12),.24,.080);
    line(paint,a,b,offset(-.36),.105,.082);
    line(curb,a,b,offset(.10),.20,edgeY);
    // Bevels slope onto the asphalt and back to the walk.
    if(side>0){
      strip(curb,a,b,offset(-.025),fn,.079,edgeY);
      strip(curb,a,b,offset(.2),offset(.24),edgeY,.072);
    }else{
      strip(curb,a,b,fn,offset(-.025),edgeY,.079);
      strip(curb,a,b,offset(.24),offset(.2),.072,edgeY);
    }
  }
  border(left,right,N,-1);
  border(left,-128.8,S,1);border(-124.45,-112.74,S,1);border(-108.41,right,S,1);
  // Broken lane dividers stop before the tram curves. On the east approach
  // the inner lane occupies the rails; keep paint clear of both flangeways.
  function dashes(a,b,axis){
    for(let x=a;x<b-.5;x+=9)line(paint,x,Math.min(x+3,b),axis,.125,.082);
  }
  for(const sign of [-1,1]){
    line(paint,left,-130,x=>C(x)+sign*.132,.12,.082);
    const edge=sign<0?N:S;
    for(const k of [1,2])dashes(left,-130,x=>mix(edge(x),C(x),k/3));
    dashes(-98,right,x=>edge(x)-sign*3.13);
  }
  const outbound=way(262055403).filter(([x,z])=>z<join&&x<=right);
  const inbound=[...way(120275226).filter(([,z])=>z<join).reverse(),
    ...way(836360974).slice(0,-1).reverse().filter(([x])=>x<=right)];
  for(const [tram,bend] of [[west,inbound],[east,outbound]]){
    const points=rounded([[tram.x(join),join],...bend]);
    const sections=points.map(([x,z],i)=>{
      if(i===0)return d=>[x+d,z];
      const a=points[i-1],b=points[i+1]||points[i];
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
      return d=>[x-(b[1]-a[1])*d/len,z+(b[0]-a[0])*d/len];
    });
    for(const d of [-.76,.76]){
      for(const [mat,w,y] of [[groove,.082,.101],[steel,.034,.112]]){
        ribbon(mat,sections.map(f=>[[...f(d-w),y],[...f(d+w),y]]));
      }
    }
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i];
      wire([x,5.12,z],[u,5.12,v],.017);
    }
  }
  for(const [mat,{p,uv,idx}] of batches){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));
    g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));
    g.setIndex(idx);g.computeVertexNormals();
    const mesh=new T.Mesh(g,mat);mesh.name=mat===m.pave?'kirova-walk':mat.name;
    mesh.receiveShadow=true;root.add(mesh);
  }
  return [N,S];
}
