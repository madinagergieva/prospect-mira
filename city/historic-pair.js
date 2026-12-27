import { mira52Start, mira52End, stationeryStart } from './petrovsky-layout.js';
import { addOculusGable } from './stationery-roof.js';
import { addDuneonMark, addPivnayaSign } from './mira-pilot-marks.js';
import { Facade, aperture, palette, frame, splitPolygon } from './pilot.js';
import { pilotMaterials } from './materials.js';
const blend = (v, w, t) => v + (w - v) * t;
export const pilotSector = '-1:-6';
const JOINT = mira52Start;
export const DUNEON = [[-103.038, -1090.63], JOINT];
export const PIVNAYA = [JOINT, mira52End];
function hidePreviousFacades(THREE, sector, duneon) {
  sector.updateMatrixWorld(true);
  const a = duneon.a;
  let hidden = 0;
  sector.traverse(object => {
    if (!object.isMesh) return;
    if (object.name.includes('mira-52-0')) {
      object.visible = false;
      hidden += (object.geometry.index?.count ?? object.geometry.attributes.position.count) / 3;
      return;
    }
    if (!/[-_](stone|masonry|metal|glass|facade)$/.test(object.name)) return;
    const geometry = object.geometry, positions = geometry.getAttribute('position'), index = geometry.getIndex();
    if (!index) return;
    const m = object.matrixWorld.elements, remaining = [], additions = [];
    const planes=[['u',-.045,1],['u',duneon.width+.04,-1],['d',-.085,1],['d',1.65,-1]];
    const vertexCache = new Map();
    // The streamed sector batches the old decorations with nearby houses. Remove
    // triangles only along the part of its frontage occupied by the café.
    const vertex = i => {
      if(vertexCache.has(i)) return vertexCache.get(i);
      const px = positions.getX(i), pz = positions.getZ(i);
      const x = m[0] * px + m[8] * pz + m[12] - a[0];
      const z = m[2] * px + m[10] * pz + m[14] - a[1];
      const u = x * duneon.dx + z * duneon.dz, d = x * duneon.nx + z * duneon.nz;
      const point={i,u,d};
      vertexCache.set(i,point);
      return point;
    };
    const append=(...points)=>remaining.push(...points.map(point=>{
      if(point.i===undefined) { point.i=positions.count+additions.length; additions.push(point); }
      return point.i;
    }));
    for (let i = 0; i < index.count; i += 3) {
      const triangle=[index.getX(i),index.getX(i+1),index.getX(i+2)].map(vertex);
      if(planes.some(([axis,bound,sign])=>triangle.every(point=>(point[axis]-bound)*sign<0))) {
        append(...triangle);
        continue;
      }
      let polygon=triangle;
      for(const [axis,bound,sign] of planes) {
        polygon=splitPolygon(polygon,axis,bound,sign,append);
        if(polygon.length<3) break;
      }
      hidden++;
    }
    if(additions.length) {
      for(const [name,attribute] of Object.entries(geometry.attributes)) {
        const values = new Float32Array((positions.count+additions.length)*attribute.itemSize);
        for(let i=0;i<positions.count;i++) for(let c=0;c<attribute.itemSize;c++) values[i*attribute.itemSize+c]=attribute.getComponent(i,c);
        for(const point of additions) {
          const [a,b,t]=point.between;
          function sample(item,c) {
            if(!item.between) return attribute.getComponent(item.i,c);
            return blend(sample(item.between[0],c),sample(item.between[1],c),item.between[2]);
          }
          for(let c=0;c<attribute.itemSize;c++) values[point.i*attribute.itemSize+c]=blend(sample(a,c),sample(b,c),t);
        }
        geometry.setAttribute(name,new THREE.BufferAttribute(values,attribute.itemSize));
      }
    }
    if(additions.length || remaining.length!==index.count) geometry.setIndex(remaining);
  });
  return hidden;
}

function chimney(f,u,y,color,w=.46) {
  f.block(u,y,w,.48,.58,color,-.46,.014);
  f.block(u,y+.45,w+.16,.109,.69,color,-.50,.014);
  f.block(u,y+.545,w+.22,.063,.76,palette.cream,-.55,.012);
}
function pillar(f,u,y,h,w,color) {
  f.block(u,y,w,h,.14,color,.224,.011);
  f.block(u,y,w+.16,.14,.23,palette.cream,.23,.012);
  f.block(u,y+h-.14,w+.16,.13,.23,palette.cream,.23,.012);
}
const boxToOpening=o=>aperture(o.u,o.y,o.w,o.h,o.arch);

export function makeDuneon(THREE, axis, materials) {
  const f=new Facade(THREE,axis,'pilot-duneon',materials), w=f.w, h=9.6, floor=4.46;
  const centers=Array.from({length:5},(_,i)=>w*(.109+i*.194));
  const below=centers.map((u,i)=>i===2?{u,y:.20,w:1.94,h:2.99}:{u,y:.74,w:1.83,h:2.45});
  const above=centers.map(u=>({u,y:5.27,w:1.70,h:2.68}));
  f.panel(0,w,.014,floor,palette.mortar,below.map(boxToOpening));
  f.brickRows(w,.58,floor-.13,below);
  f.panel(0,w,floor,h,palette.whiteWall,above.map(boxToOpening));
  f.band(0,w,floor-.21,[[.075,.25,palette.rust],[.11,.41,'#8e4937'],[.11,.52,'#654633'],[.08,.40,palette.cream]]);
  f.band(0,w,4.91,[[.07,.19,palette.darkCream],[.065,.31,palette.cream]]);
  f.cornice(0,w,h-.49,palette.sunCream);
  for(const [i,o] of below.entries()) {
    if(i===2) f.door(o);
    else f.window(o,{trim:null,inner:'#2e2928'});
    const y=o.y+o.h;
    f.block(o.u,y+.08,o.w+.41,.105,.15,'#a74432',.249,.012);
    f.profile([[o.u-.13,y+.061],[o.u+.13,y+.061],[o.u+.18,y+.343],[o.u-.18,y+.343]],.285,.111,'#c16446',[],.016);
  }
  for(const [i,o] of above.entries()) {
    f.window(o,{inner:'#c3a78a',trim:palette.light});
    f.block(o.u,4.75,1.55,.255,.092,palette.darkCream,.217,.015);
    f.block(o.u,4.80,1.43,.148,.085,'#dcba90',.306,.011);
    f.block(o.u,o.y+o.h+.116,2.10,.10,.245,palette.cream,.25,.016);
    f.block(o.u,8.52,2.0,.07,.092,'#e1bd90',.224,.013);
    chimney(f,o.u,h+.028,i===4?palette.ochre:'#aa5138');
  }
  const plinthEdges=[.11,...centers.slice(1).map((u,i)=>(u+centers[i])/2),w-.13];
  for(const x of plinthEdges) {
    f.block(x,.025,.59,.63,.244,palette.base,.203,.014);
    for(let n=0;n<6;n++) f.block(x,.73+n*.43,.48,.19,.068,n%2?'#b95237':'#ae4b34',.233,.007);
  }
  // The door has its own entry step and a break in the stone base.
  for(const [a,b] of [[0,below[2].u-1],[below[2].u+1,w]]) {
    const pieces=Math.ceil((b-a)/.76);
    for(let i=0;i<pieces;i++) f.block(a+(i+.5)*(b-a)/pieces,.012,(b-a)/pieces-.012,.40,.192,palette.base,.215,.008);
  }
  pillar(f,.25,4.47,4.52,.32,palette.sunCream);
  pillar(f,w-.26,4.47,4.52,.32,palette.sunCream);
  f.pipe(.34,9.20);
  f.pipe(w-.28,9.20);
  addDuneonMark(f,below[2].u);
  return f.finish();
}

export function makePivnaya(THREE, axis, materials) {
  const f=new Facade(THREE,axis,'pilot-pivnaya',materials), w=f.w, h=6.48, floor=3.38;
  const end=frame([mira52Start,stationeryStart]).width;
  const align=Array.from({length:5},(_,i)=>w*(.071+i*.110));
  const ground=[
    {u:align[0],y:.64,w:1.36,h:1.91},{u:align[1],y:.18,w:1.51,h:2.55},
    {u:align[2],y:.64,w:1.36,h:1.91},{u:align[3],y:.64,w:1.36,h:1.91},
    {u:align[4],y:.18,w:1.49,h:2.55},
  ];
  const top=align.map((u,i)=>({u,y:3.98,w:i===0?1.27:1.36,h:1.72,arch:[0,4].includes(i)?.49:0}));
  f.panel(0,end,.02,floor,palette.pistachio,ground.map(boxToOpening));
  f.panel(0,end,floor,h,palette.softGreen,top.map(boxToOpening));
  f.band(0,end,floor-.115,[[.065,.21,palette.darkCream],[.112,.38,palette.cream],[.068,.43,palette.light]]);
  f.cornice(0,end,h-.32,palette.cream);
  for(const [i,o] of ground.entries()) {
    if([1,4].includes(i)) f.door(o,i===1||i===4);
    else f.window(o,{trim:palette.cream,inner:palette.darkBrown,ornament:false});
    if(i<5) f.block(o.u,o.y+o.h-.07,o.w+.14,.158,.22,'#624332',.246,.011);
    if(i+1<ground.length) pillar(f,(o.u+ground[i+1].u)/2,.47,2.70,.22,palette.cream);
  }
  for(const [i,o] of top.entries()) {
    f.window(o,{inner:'#a69a70',trim:palette.light});
    f.block(o.u,3.63,o.w+.12,.188,.095,'#d7c589',.227,.012);
    f.block(o.u,3.674,o.w-.043,.103,.071,'#a5a66b',.309,.011);
    if(i+1<top.length) pillar(f,(o.u+top[i+1].u)/2,3.53,2.56,.16,'#e6d3a0');
  }
  for(const u of [.52,w*.32]) chimney(f,u,h+.135,'#c0bd82');
  f.block(1.48,h+.19,2.89,.44,.77,palette.ochre,-.44,.016);
  f.block(1.48,h+.57,3.02,.083,.89,palette.light,-.49,.018);
  // Recreate the central balcony and pediment that sit to the right of the pub.
  const cx=align[4], y=3.91;
  addOculusGable(f,cx,2.66,h);
  f.block(cx,y-.14,2.58,.18,.77,palette.base,.21,.019);
  for(const yy of [y+.09,y+.64]) f.bar([cx-1.25,yy,.96],[cx+1.25,yy,.96],.052,palette.darkMetal);
  for(let i=0;i<11;i++) {
    const u=cx-1.19+i*.237;
    f.bar([u,y+.04,.96],[u,y+.66,.96],.027,palette.darkMetal,8);
    const loop=new THREE.TorusGeometry(.098,.011,4,12).rotateZ(.30).translate(u,y+.33,.971);
    f.add(loop,palette.darkMetal,'metal');
  }
  for(const u of [cx-1.22,cx+1.22]) f.bar([u,y+.64,.27],[u,y+.64,.96],.044,palette.darkMetal);
  for(const [a,b] of [[0,ground[1].u-.74],[ground[1].u+.76,ground[4].u-.77],[ground[4].u+.77,end]]) {
    f.block((a+b)/2,.02,b-a,.405,.16,palette.greyStone,.218,.008);
  }
  addPivnayaSign(f,align[1]+.34);
  f.pipe(.16,6.51);
  return f.finish();
}

export function installFacadePilot(THREE, sector, sectorId) {
  if(sectorId!==pilotSector) return;
  const duneon=frame(DUNEON), pub=frame(PIVNAYA);
  const hidden=hidePreviousFacades(THREE,sector,duneon);
  const materials=pilotMaterials(THREE);
  const display=new THREE.Group();
  display.name='mira-facade-pilot';
  display.add(makeDuneon(THREE,duneon,materials),makePivnaya(THREE,pub,materials));
  display.userData.removedLegacyTriangles=hidden;
  sector.add(display);
}
