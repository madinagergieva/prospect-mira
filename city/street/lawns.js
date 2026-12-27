// Both planted strips use the same metre coordinates as the kerbs and track beds.
import {three as T} from '../three.js';
import {A as Instances} from '../../assets/three-B0k_xZFU.js';
import {evening,powder} from '../environment/illuminations.js';

const tau=2*Math.PI;
const rand=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const tint=hex=>new T.Color(hex);
class Plant {
  p=[]; col=[]; normals=[]; triangles=[]; dye=[];
  point(x,y,z,c,t=0){
    this.p.push(x,y,z);
    this.col.push(c.r,c.g,c.b);
    // Broad upward-facing shading normals approximate transmitted skylight.
    this.normals.push(x*2.7,1,z*2.7);
    this.dye.push(t);
    return this.dye.length-1;
  }
  finish(){
    const g=new T.BufferGeometry();
    for(const [name,list,n] of [['position',this.p,3],['normal',this.normals,3],['color',this.col,3],['dye',this.dye,1]])
      g.setAttribute(name,new T.BufferAttribute(new Float32Array(list),n));
    g.setIndex(this.triangles);
    g.computeBoundingSphere();
    g.boundingSphere.radius+=.04;
    return g;
  }
  leaf(x,y,z,angle,h,reach,w,base,mid,tip,dye=0){
    const c=Math.cos(angle),s=Math.sin(angle);
    const v=(u,r,b,t)=>this.point(x+c*r-s*b,y+h*u,z+s*r+c*b,t,dye);
    const a=v(0,0,-w*.46,base),b=v(0,0,w*.46,base);
    const d=v(.63,reach*.32,-w*.37,mid),e=v(.63,reach*.32,w*.37,mid);
    const f=v(1,reach,0,tip);
    this.triangles.push(a,b,d,b,e,d,d,e,f);
  }
}
function turf(){
  const g=new Plant(),r=rand(1597);
  for(let i=0;i<7;i++){
    const a=i*2.4+r()*.4, radius=.103*Math.sqrt(r());
    const hue=r();
    g.leaf(Math.cos(a)*radius,0,Math.sin(a)*radius,a+r()-.5,
      .084+.118*r(),.022+.069*r(),.016+r()*.013,
      tint(0x1b4033),tint(0x326e46).lerp(tint(0x7aa248),hue),
      tint(0x8db756).lerp(tint(0xc8d969),hue),1);
  }
  return g.finish();
}
function bloom(petals){
  const g=new Plant();
  const h=petals===9?.286:.26,x=.038,z=.011;
  const stem=tint(0x567c2d);
  for(let j=0;j<2;j++){
    const u=j*.0036,v=(1-j)*.0036;
    const a=g.point(-u,0,-v,stem),b=g.point(u,0,v,stem);
    const c=g.point(x-u,h,z-v,stem),d=g.point(x+u,h,z+v,stem);
    g.triangles.push(a,b,c,c,b,d);
  }
  for(let j=0;j<7;j++){
    const f=j*.068;
    g.leaf(f*x,f*h,f*z,j*2.4,.085-.005*j,.085-.006*j,.033,
      tint(0x204b22),tint(0x4b892c),tint(0x90b940));
  }
  // Slightly tilted, cupped petals and a raised ochre centre.
  const center=g.point(x,h+.016,z,tint(petals===9?0xffbe13:0xff9d0b));
  const tipRadius=petals===9?.115:.104;
  const point=(a,r,dy,c,t)=>g.point(x+r*Math.cos(a),
    h+dy+r*(.41*Math.cos(a)+.29*Math.sin(a)),z+r*Math.sin(a),tint(c),t);
  for(let i=0;i<petals;i++){
    const ang=tau*i/petals,delta=Math.PI/petals;
    const a=point(ang-delta,.013,.003,0xe68c14,0);
    const b=point(ang+delta,.013,.003,0xffbb29,0);
    g.triangles.push(center,a,b);
    const v=point(ang,.007,.002,0xbfb5ac,1);
    const lift=(petals===9?.005:.012)+Math.sin(i*12.3)*.003;
    const l=point(ang-delta*.93,tipRadius*.73,lift,0xfff9ea,1);
    const r=point(ang+delta*.93,tipRadius*.73,lift,0xe9e3ed,1);
    const p=point(ang-delta*.53,tipRadius,lift+.002,0xffffff,1);
    const q=point(ang+delta*.53,tipRadius,lift+.003,0xffffff,1);
    g.triangles.push(v,l,r,l,p,r,r,p,q);
  }
  return g.finish();
}

import {walker,windGL} from '../../breeze.js';
function leaves(uniforms,flowers,range){
  const mat=new T.MeshStandardMaterial({side:2,vertexColors:true,roughness:1});
  mat.customProgramCacheKey=()=>'mira-lawn-'+range;
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms,{lawnRange:{value:range},isFlower:{value:+flowers}});
    shader.uniforms.walker=walker;shader.vertexShader=windGL+`uniform float walker;
      attribute float dye;
      uniform float lawnTime,lawnSnow,lawnRange,isFlower,lawnDetail;
      uniform vec3 lawnEye;
    `+shader.vertexShader
      .replace('#include <color_vertex>',`
        vColor=vec4(color*mix(vec3(1.),instanceColor,dye),1.);
        vColor.rgb=mix(vColor.rgb,vec3(.72,.82,.87),lawnSnow*smoothstep(.01,.12,position.y));
      `)
      .replace('#include <begin_vertex>',`
        vec3 transformed=position;
        vec2 base=instanceMatrix[3].xz;
        float radius=lawnRange*lawnDetail;
        float fade=1.-smoothstep(radius*.55,radius,distance(lawnEye.xz,base));
        float bend=sin(lawnTime*1.62+base.x*1.1+base.y*.94)
                   +.48*sin(lawnTime*2.14-base.x+base.y*2.31);
        vec2 away=base-lawnEye.xz;
        float contact=(1.-smoothstep(.12,1.04,length(away)))*walker;
        vec2 gust=vec2(.082,.043)*(bend+wave(base,lawnTime)*(2.6-.8*isFlower))+away/max(length(away),.12)*contact*.76;
        // Bend the tips in world space, leaving each root pinned.
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,gust),dot(instanceMatrix[2].xz,gust))
          *position.y*smoothstep(.0,.18,position.y)*(1.-lawnSnow);
        float winter=mix(.76,1.,isFlower)*lawnSnow;
        transformed.y=position.y*fade*(1.-winter)*(1.-.43*contact)-.022*(1.-fade+isFlower*lawnSnow);
      `);
    shader.fragmentShader='uniform float lawnNight,lawnSnow;\n'+shader.fragmentShader
      .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        totalEmissiveRadiance+=diffuseColor.rgb*(.065-.050*lawnNight);
      `);
  };
  return mat;
}
const colors=[0xfff8e6,0xffd251,0xffb7ac,0xfffaf4,0xc6a0fa,0xfffdf3];
export class Lawns {
  cells=[];
  uniforms={lawnTime:{value:0},lawnSnow:powder,lawnNight:evening,
    lawnEye:{value:new T.Vector3()},lawnDetail:{value:1}};
  constructor(root,blocks,west,east,center,obstacles){
    this.root=root;
    this.center=center;
    this.outer=[west.x,east.x];
    const grass=turf();
    const petals=leaves(this.uniforms,true,32);
    this.models=[[grass,leaves(this.uniforms,false,23),23],
      [grass,leaves(this.uniforms,false,14),14],[bloom(9),petals,32],[bloom(5),petals,32]];
    // Instance buffers are allocated only near the player. A seed per section
    // keeps every flower in the same place after leaving and returning.
    for(const [lo,hi] of blocks)for(let a=lo;a<hi;a+=9){
      const b=Math.min(a+9,hi);
      this.cells.push({lo,hi,a,b,z:(a+b)*.5,items:null,
        obstacles:obstacles.filter(o=>o[1]>a-2&&o[1]<b+2)});
    }
  }
  populate(cell){
    const {lo,hi,a,b,obstacles}=cell,r=rand(7381-a*139);
    const batches=this.models.map(()=>[]);
    const obj=new T.Group();
    const add=(id,x,z,width,h,color)=>{
      obj.position.set(x,.104,z);
      obj.rotation.y=tau*r();
      obj.scale.set(width,h,width);
      obj.updateMatrix();
      batches[id].push([obj.matrix.clone(),color]);
    };
    for(const slot of [0,1]){
      const side=slot?1:-1,rail=this.outer[slot];
      const width=z=>side*(rail(z)-this.center(z))-1.69-2.302;
      const start=z=>this.center(z)+side*2.302;
      // Clearance is measured from the outside of each root, including its
      // widest leaf. The bench footprint is rotated with the avenue.
      const place=(u,z,margin)=>{
        if(z<lo+.15+margin||z>hi-.15-margin||u<margin||u>width(z)-margin)return;
        const x=start(z)+side*u;
        for(const [bx,bz,w,d,yaw] of obstacles){
          const dx=x-bx,dz=z-bz;
          if(d){
            const s=Math.sin(yaw),c=Math.cos(yaw);
            if(Math.abs(c*dx-s*dz)<w+margin+.07&&Math.abs(s*dx+c*dz)<d+margin+.04)return;
          }else if(dx*dx+dz*dz<(w+margin+.075)**2)return;
        }
        return x;
      };
      for(let j=0;j<Math.ceil((b-a)/.215);j++){
        const row=a+j*.215;
        for(let i=0;i<width(row)/.215;i++){
          const z=row+.215*r(),u=.215*(i+r());
          if(z>=b)continue;
          const size=.91+.37*r();
          const scale=Math.min(size,Math.min(u,width(z)-u)/.238);
          if(scale<.32)continue;
          const x=place(u,z,.231*scale+.004);
          if(x===undefined)continue;
          const patch=.88+.16*Math.sin(x*2.7+z*1.4)+.12*Math.cos(x*3.2-z*2.3);
          const shade=.79+.35*r();
          add(r()<.34?0:1,x,z,scale,Math.min(scale,1.12)*patch*(.92+.40*r()),
            new T.Color(shade*(.78+.3*r()),shade,.82+.31*r()));
        }
      }
      // Loose drifts, alternating with unplanted intervals and a few singles.
      for(let j=0;j<Math.ceil((b-a)/1.53);j++){
        const cz=a+(j+.18+r()*.64)*(b-a)/Math.ceil((b-a)/1.53);
        const mid=Math.min(width(cz)-.38,.53+r()*(j%2?width(cz)-.94:1.12));
        const count=6+Math.floor(r()*6),tone=Math.floor(r()*colors.length);
        const occupied=[];
        for(let k=0;k<count;k++){
          const t=tau*r(),f=Math.sqrt(r()),z=cz+.74*f*Math.cos(t);
          const u=mid+.53*f*Math.sin(t);
          if(z<a||z>b)continue;
          const x=place(u,z,.181);
          if(x===undefined||occupied.some(([px,pz])=>(px-x)**2+(pz-z)**2<.014))continue;
          occupied.push([x,z]);
          const hue=r()<.71?tone:Math.floor(r()*colors.length);
          add(hue===0||hue===5||hue===3?2:3,x,z,1.11+r()*.45,.97+r()*.53,tint(colors[hue]));
        }
      }
    }
    cell.items=[];
    batches.forEach((list,i)=>{
      if(!list.length)return;
      const [geo,mat,range]=this.models[i];
      const mesh=new Instances(geo,mat,list.length);
      mesh.name=i<2?'mira-grass':'mira-flowers';
      mesh.receiveShadow=true;
      list.forEach(([matrix,rgb],j)=>{mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,rgb)});
      mesh.computeBoundingSphere();
      this.root.add(mesh);cell.items.push({mesh,range});
    });
  }
  update(p){
    for(const cell of this.cells){
      const dist=Math.hypot(Math.max(0,Math.abs(this.center(cell.z)-p.x)-10),Math.max(0,Math.abs(cell.z-p.z)-4.5));
      if(!cell.items&&dist<37)this.populate(cell);
      if(!cell.items)continue;
      if(dist>46){
        for(const {mesh} of cell.items){this.root.remove(mesh);mesh.dispose()}
        cell.items=null;
      }else for(const {mesh,range} of cell.items)
        mesh.visible=dist<range*this.uniforms.lawnDetail.value+4;
    }
  }
  frame(p,time,quality){
    this.uniforms.lawnEye.value.set(p.x,0,p.z);
    this.uniforms.lawnTime.value=time;
    this.uniforms.lawnDetail.value=quality==='low'?.76:1;
  }
}
