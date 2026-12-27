import {alley} from './alley128.js';
import { frame, splitPolygon } from './pilot.js';
import { buildings } from './buildings.js';
import {createMaterials} from './materials.js';
import { createHull } from './hulls.js';
import { establishLayout, boundsIntersect, inFootprint, chunkAt } from './layout.js';
import { createVehicle, vehicles, vehicleSize } from './vehicles.js';

const replacementIds = new Set(buildings.filter(b=>b.osm&&!b.frontOnly&&!b.preserveModel).flatMap(b=>[b.osm,...(b.adjoining??[])]));
export const avenueOwnsFacade = id => replacementIds.has(id);

const priorModels = new Set(['mira34','mira36','mira38','mira40','mira42','mira44','mira44m']);
const priorSections = /(?:mira-(?:37|39|41|43|45|47|50)(?:-|$)|vakhtangov-)/;
const cityMaterials = /[-_](stone|masonry|metal|glass|facade|roof)$/;
const overlap = new WeakMap();
const streamed = new WeakMap();
let materials;
function addAttributeVertices(T, geometry, additions) {
  if(!additions.length) return;
  for(const [name,attribute] of Object.entries(geometry.attributes)) {
    const values=new Float32Array((attribute.count+additions.length)*attribute.itemSize);
    for(let i=0;i<attribute.count;i++) for(let c=0;c<attribute.itemSize;c++) {
      values[i*attribute.itemSize+c]=attribute.getComponent(i,c);
    }
    function sample(point,c) {
      if(!point.between) return attribute.getComponent(point.i,c);
      const [a,b,t]=point.between;
      const start=sample(a,c),end=sample(b,c);
      return start+(end-start)*t;
    }
    for(const point of additions) for(let c=0;c<attribute.itemSize;c++) {
      values[point.i*attribute.itemSize+c]=sample(point,c);
    }
    geometry.setAttribute(name,new T.BufferAttribute(values,attribute.itemSize));
  }
}

function trimStrip(points,strip,append) {
  const polygon=points.map(point=>{
    const {x,z}=point,a=strip.a;
    return {...point,u:(x-a[0])*strip.dx+(z-a[1])*strip.dz,d:(x-a[0])*strip.nx+(z-a[1])*strip.nz};
  });
  const planes=[['u',-.035,1],['u',strip.width+.035,-1],['d',-1.75,1],['d',2.52,-1]];
  if(planes.some(([axis,bound,sign])=>polygon.every(point=>(point[axis]-bound)*sign<0))) return false;
  let remain=polygon;
  for(const [axis,bound,sign] of planes) {
    remain=splitPolygon(remain,axis,bound,sign,append);
    if(remain.length<3) break;
  }
  return true;
}

function removeLegacy(T,sector,layouts) {
  let removed=0;
  sector.updateMatrixWorld(true);
  for(const child of sector.children) if(child.name.startsWith('photo-facade-')) {
    if(priorModels.has(child.name.slice(13))) child.visible=false;
  }
  const precincts=layouts.filter(a=>a.shell&&a.spec.osm).map(a=>
    a.spec.legacyOutline ? {...a,polygons:[[a.spec.legacyOutline]]} : a);
  const strips=layouts.filter(a=>!a.spec.preserveModel).flatMap(a=>[a.edge,...a.sides].map(frame));
  sector.traverse(object=>{
    if(!object.isMesh||object.name.startsWith('pilot-')) return;
    if(priorSections.test(object.name)) { object.visible=false; return; }
    // The square's original foliage and trunks were stored in different batches.
    const treeBatch=/[-_]trunk$/.test(object.name)&&layouts.some(a=>a.spec.style==='theatre');
    if(!treeBatch&&!cityMaterials.test(object.name)) return;
    const geometry=object.geometry, index=geometry.getIndex(), positions=geometry.getAttribute('position');
    if(!positions) return;
    const count=index?.count??positions.count;
    const at=i=>index?index.getX(i):i;
    const m=object.matrixWorld.elements, remaining=[], additions=[], vertexCache=new Map();
    function vertex(i) {
      if(vertexCache.has(i)) return vertexCache.get(i);
      const px=positions.getX(i), py=positions.getY(i), pz=positions.getZ(i);
      const v={
        x:m[0]*px+m[4]*py+m[8]*pz+m[12],y:m[1]*px+m[5]*py+m[9]*pz+m[13],
        z:m[2]*px+m[6]*py+m[10]*pz+m[14],i,
      };
      vertexCache.set(i,v);
      return v;
    }
    function append(...points) {
      for(const point of points) {
        if(point.i===undefined) { point.i=positions.count+additions.length; additions.push(point); }
        remaining.push(point.i);
      }
    }
    const roof=object.name.endsWith('roof');
    for(let j=0;j<count;j+=3) {
      const points=[vertex(at(j)),vertex(at(j+1)),vertex(at(j+2))];
      const x=(points[0].x+points[1].x+points[2].x)/3,z=(points[0].z+points[1].z+points[2].z)/3;
      if(treeBatch){
        if(x>-136&&x< -79&&Math.abs(z+618.7)<17)removed++;
        else append(...points);
        continue;
      }
      const y=Math.max(...points.map(p=>p.y));
      const outside=point=>point.y<.2;
      if(y>.23&&precincts.some(a=>{
        const b=a.districtBounds;
        if(!(a.spec.style==='row23'&&x>-37&&x<2&&z>-551&&z< -499)&&(x<b[0]||z<b[1]||x>b[2]||z>b[3])) return false;
        const margin=roof?.35:1.55;
        return inFootprint(x,z,a.polygons,margin)&&points.every(p=>outside(p)||inFootprint(p.x,p.z,a.polygons,margin+.18));
      })) {
        removed++;
        continue;
      }
      const radius=roof?0:Math.max(...points.map(p=>Math.hypot(p.x-x,p.z-z)));
      if(!roof&&y>.20&&strips.some(strip=>{
        const offsetX=x-strip.a[0],offsetZ=z-strip.a[1];
        const u=offsetX*strip.dx+offsetZ*strip.dz, d=offsetX*strip.nx+offsetZ*strip.nz;
        return u>=-radius-.06&&u<=strip.width+radius+.06&&Math.abs(d)<radius+2.55&&trimStrip(points,strip,append);
      })) { removed++; continue; }
      append(...points);
    }
    if(remaining.length===count&&!additions.length) return;
    addAttributeVertices(T,geometry,additions);
    geometry.setIndex(remaining);
  });
  return removed;
}

export function installAvenue(T,sector,id,data) {
  let layout=overlap.get(data), display=streamed.get(data);
  if(!layout) {
    layout=establishLayout(data,buildings);
    overlap.set(data,layout);
    display=[];
    streamed.set(data,display);
  }
  const [col,row]=id.split(':').map(Number);
  const bounds=[col*200-35,row*200-35,(col+1)*200+35,(row+1)*200+35];
  const nearby=layout.filter(a=>boundsIntersect(a.districtBounds,bounds));
  const relevant=nearby.filter(a=>a.home===id);
  const vendors=vehicles.filter(spec=>chunkAt(spec.x,spec.z)===id);
  if(!nearby.length&&!vendors.length) return;
  const removed=removeLegacy(T,sector,nearby);
  const group=new T.Group();
  group.name='mira-avenue-reconstruction';
  group.userData.removedLegacyTriangles=removed;
  if(relevant.length||vendors.length) materials??=createMaterials(T);
  for(const item of relevant) {
    const {spec, edge}=item;
    if(spec.key==='park128')alley(T,group);
    if(spec.preserveModel) group.add(spec.build(T,spec,item,materials));
    else {
      const root=new T.Group();
      root.name='avenue-'+spec.key;
      const compact=spec.build(T,spec,item,materials,true);
      compact.name+='-distance';
      // Distant facades retain the silhouette and colors without expensive small relief.
      compact.traverse(o=>{if(o.isMesh) o.castShadow=false;});
      root.add(compact);
      group.add(root);
      const a=frame(edge);
      display.push({T, root, compact, item, axis:a, sector, detail:null});
    }
    if(item.shell) group.add(createHull(T,item,materials));
  }
  for(const vendor of vendors) group.add(createVehicle(T,vendor,materials));
  sector.add(group);
}

export function updateAvenueDetail(data,point) {
  for(const part of streamed.get(data)??[]) {
    const {axis, root, compact, item}=part;
    const x=point.x-axis.a[0],z=point.z-axis.a[1];
    const location=x*axis.dx+z*axis.dz;
    const lateral=x*axis.nx+z*axis.nz;
    const distance=Math.hypot(lateral, Math.max(-location,0,location-axis.width));
    const preview=['#museum','#artbar','#muztorg','#mira20'].includes(window.location.hash);
    if(distance<(['#museum','#artbar','#muztorg'].includes(window.location.hash)?34:preview?46:136)&&part.sector.visible&&!part.detail) {
      part.detail=item.spec.build(part.T,item.spec,item,materials);
      part.detail.name+='-close';
      root.add(part.detail);
      compact.visible=false;
    }
    if(distance>(preview?65:162)&&part.detail) {
      part.detail.traverse(o=>{if(o.isMesh) o.geometry.dispose();});
      root.remove(part.detail);
      part.detail=null;
      compact.visible=true;
    }
  }
}

export function addVehicleCollision(world, shape) {
  for(const spec of buildings) spec.addPhysics?.(world,shape,spec);
  for(const spec of vehicles) {
    const [l,d]=vehicleSize(spec);
    const yaw=Math.atan2(-spec.dz,spec.dx);
    world.createCollider(shape.cuboid(l*.493, .94, d*.49).setTranslation(spec.x,.99,spec.z)
      .setRotation({x:0,y:Math.sin(yaw/2),z:0,w:Math.cos(yaw/2)}));
  }
}

