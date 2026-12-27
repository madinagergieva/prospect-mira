
const radius=.64;
const hypot=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const center=edge=>edge[0].map((n,i)=>(n+edge[1][i])/2);
const midpoint=([a,b])=>[.5*(a[0]+b[0]),.5*(a[1]+b[1])];
const edges=ring=>ring.slice(1).map((b,i)=>[ring[i],b]);
export const chunkAt=(x,z)=>Math.floor(x/200)+':'+Math.floor(z/200);
export const boundsOf=points=>[
  Math.min(...points.map(p=>p[0])),Math.min(...points.map(p=>p[1])),
  Math.max(...points.map(p=>p[0])),Math.max(...points.map(p=>p[1])),
];
export const boundsIntersect=(a,b)=>a[0]<=b[2]&&b[0]<=a[2]&&a[1]<=b[3]&&b[1]<=a[3];

const local=([a,b],[x,z])=>{
  const w=hypot(a,b), dx=(b[0]-a[0])/w, dz=(b[1]-a[1])/w;
  return [(x-a[0])*dx+(z-a[1])*dz,(x-a[0])*(-dz)+(z-a[1])*dx];
};

function frontage(ringEdge, front, tolerance=.32) {
  const [[u1,z1],[u2,z2]]=ringEdge.map(p=>local(front,p)), width=hypot(...front);
  return Math.max(Math.abs(z1),Math.abs(z2))<tolerance
    && Math.min(u1,u2)<width-.03&&Math.max(u1,u2)>.03;
}

function rectangles(spec) {
  const [a,b]=spec.edge, w=hypot(a,b), d=spec.depth;
  const offset=p=>[p[0]+(b[1]-a[1])*d/w,p[1]-(b[0]-a[0])*d/w];
  return [[[a,b,offset(b),offset(a),a]]];
}

function facingOut(edge,ring) {
  const [a,b]=edge, [x,z]=midpoint(edge), w=hypot(a,b);
  return inRing(x-(b[1]-a[1])*.15/w,z+(b[0]-a[0])*.15/w,ring)?[b,a]:edge;
}

function sideEdges(spec, polygons) {
  if(!(spec.wrap||spec.cornerShop||spec.signs?.some(s=>s.side))) return [];
  const byLength=polygons.flatMap(([ring])=>edges(ring)
    .filter(edge=>hypot(...edge)>1.65&&!frontage(edge,spec.edge))
    .filter(edge=>Math.min(...edge.flatMap(a=>spec.edge.map(b=>hypot(a,b))))<1.6)
    .map(edge=>facingOut(edge,ring)));
  byLength.sort((a,b)=>hypot(...b)-hypot(...a));
  if(!byLength.length) return byLength;
  const limit=spec.cornerShop?5.7:Math.max(3,Math.min(11,hypot(...spec.edge)*.61));
  return byLength.slice(0,spec.wrap?2:1).map(([a,b])=>{
    const distance=hypot(a,b);
    if(distance<=limit) return [a,b];
    const t=limit/distance;
    if(spec.edge.some(point=>hypot(a,point)<1.6)) return [a,a.map((v,i)=>v+(b[i]-v)*t)];
    return [b.map((v,i)=>v+(a[i]-v)*t),b];
  });
}

export function establishLayout(data, buildings) {
  const needed=new Set(buildings.map(b=>b.osm));
  const geodata=new Map(data.features.filter(f=>needed.has(f.id)).map(f=>[
    f.id,f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates,
  ]));
  const perFootprint=new Map();
  for(const spec of buildings) {
    if(!perFootprint.has(spec.osm)) perFootprint.set(spec.osm,[]);
    perFootprint.get(spec.osm).push(spec);
  }
  return buildings.map(spec=>{
    const group=perFootprint.get(spec.osm);
    const polygons=spec.displayOutline?[[spec.displayOutline]]:spec.osm?geodata.get(spec.osm):rectangles(spec);
    if(!polygons?.length||hypot(...spec.edge)<1) throw new Error('Missing facade footprint '+spec.key);
    const corner=sideEdges(spec,polygons);
    const sides=spec.wrappedEdges??(spec.cornerSide?[...corner,spec.cornerSide]:corner);
    const fronts=group.flatMap(item=>[item.edge,...(item.extra||[])]);
    const edgeTolerance=spec.customRoof?4.6:.34;
    const walls=polygons.flatMap(([outside,...holes])=>[
      ...edges(outside).flatMap(segment=>{
        if(fronts.some(front=>frontage(segment,front,edgeTolerance))) return [];
        const overlapping=sides.find(side=>frontage(segment,side));
        if(!overlapping) return [facingOut(segment,outside)];
        const a=segment.find(p=>overlapping.every(q=>hypot(p,q)>.07));
        const b=overlapping.find(p=>segment.every(q=>hypot(p,q)>.07));
        return a&&b&&hypot(a,b)>.09?[facingOut([a,b],outside)]:[];
      }),
      ...holes.flatMap(edges),
    ]);
    const shell=spec===group[0]&&!spec.frontOnly&&!spec.keepHull&&!spec.preserveModel;
    const strip=spec.frontOnly||spec.keepHull;
    const [x,z]=center(spec.edge), bounds=boundsOf(polygons.flatMap(p=>p.flat()));
    const districtBounds=[bounds[0]-1.85,bounds[1]-1.85,bounds[2]+1.85,bounds[3]+1.85];
    return { spec, polygons, sides, walls, fronts, shell, strip, home:chunkAt(x,z), districtBounds, edge:spec.edge };
  });
}

function inRing(x,z,ring) {
  let inside=false;
  for(let i=1;i<ring.length;i++) {
    const [a,b]=[ring[i-1],ring[i]];
    if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]) inside=!inside;
  }
  return inside;
}

function nearEdge(x,z,ring,r) {
  const r2=r*r;
  for(let i=1;i<ring.length;i++) {
    const [a,b]=[ring[i-1],ring[i]], dx=b[0]-a[0], dz=b[1]-a[1], px=x-a[0], pz=z-a[1];
    if(Math.abs(x-a[0])>Math.abs(dx)+r||Math.abs(z-a[1])>Math.abs(dz)+r) continue;
    const t=Math.max(0,Math.min(1,(px*dx+pz*dz)/(dx*dx+dz*dz||1)));
    if((px-dx*t)**2+(pz-dz*t)**2<=r2) return true;
  }
  return false;
}

export function inFootprint(x,z,polygons,margin=radius) {
  return polygons.some(([ring,...holes])=>(inRing(x,z,ring)||nearEdge(x,z,ring,margin))
    && !holes.some(hole=>inRing(x,z,hole)&&!nearEdge(x,z,hole,margin)));
}
