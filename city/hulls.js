import {profileRoof,flatRoof} from './roof1211.js';
import { paradeMaterials } from './parade.js';
import { Facade, frame } from './pilot.js';
import { roof } from './relief.js';

function outline(T,points) {
  const shape=new T.Shape();
  shape.moveTo(points[0][0],-points[0][1]);
  for(const [x,z] of points.slice(1)) shape.lineTo(x,-z);
  shape.closePath();
  return shape;
}

export function createHull(T,{spec:s,polygons,walls,edge,fronts},materials) {
  if(s.ownShell)return new T.Group();
  if(['avenue1210','avenue129','museum128','square127','avenue126','avenue125','pair24','row23','pair20','nikitina49','club41','shops37','shops39','grand-hotel','ilahay','kaerdo','lookoom','theatre','parade24','parade28','parade44','parade40','parade38','parade36','parade34','parade32'].includes(s.style)) materials=paradeMaterials(T,materials);
  const origin=[0,0];
  const f=new Facade(T,{a:origin,nx:0,nz:1,width:1},'avenue-hull-'+s.key,materials);
  const primary=frame(edge);
  const cap=profileRoof(T,s,primary,polygons,materials);if(cap)f.root.add(cap);
  flatRoof(T,f,s,primary,polygons);
  const height=s.roofSlope?4.65:s.h;
  const roofY=s.customRoof?s.h-.22:height-.072;
  for(const [outer,...holes] of polygons) {
    const shape=outline(T,outer);
    shape.holes=holes.map(ring=>outline(T,ring));
    f.add(new T.ExtrudeGeometry(shape,{depth:.137,bevelEnabled:false,steps:1}).rotateX(-Math.PI/2).translate(0,roofY,0),roof);
  }
  function box(axis,u,y,w,h,depth,tint,z,kind='stone') {
    const [x,worldZ]=axis.at(u,z+depth/2);
    const geometry=new T.BoxGeometry(w,h,depth).rotateY(Math.atan2(axis.nx,axis.nz)).translate(x,y+h/2,worldZ);
    f.add(geometry,tint,kind);
  }
  for(const segment of walls) {
    const a=frame(segment), tint=new T.Color(s.wall).multiplyScalar(.82);
    if(a.width<.032) continue;
    box(a,a.width/2,.016,a.width,height-.016,.14,tint,-.16);
    box(a,a.width/2,.027,a.width,.47,.12,new T.Color(s.base??'#a89b8a').multiplyScalar(.84),-.072);
    box(a,a.width/2,height-.279,a.width,.192,.31,s.trim,-.128);
    if(s.style==='square127'&&s.key!=='justice') box(a,a.width/2,height,a.width,.32,.35,s.trim,-.32);
    // Courtyard windows share one batch with the rest of the shell.
    const windows=Math.min(13,Math.floor(a.width/3.5));
    const floors=s.floors??2;
    for(let i=0;i<windows;i++) for(let level=0;level<floors;level++) {
      const u=(i+.5)*a.width/windows,y=(level+.27)*height/floors,wh=height/floors*.48;
      box(a,u,y,1.14,wh,.058,'#726b60',-.023);
      box(a,u,y+.064,1.01,wh-.129,.056,'#5d6a75',.035,'glass');
      box(a,u,y-.083,1.26,.084,.173,s.trim,.011);
    }
  }
  // Leave the framed glass, portals, and doors visibly recessed.
  for(const front of fronts) {
    const axis=frame(front);
    box(axis,axis.width/2,.025,axis.width,height-.055,.051,'#4e433d',-1.10);
  }
  if(s.roofSlope) {
    const ridge=[primary.at(primary.width,-.01),primary.at(primary.width,-5.35),primary.at(0,-5.35),primary.at(0,-.01)];
    const p=new Float32Array([
      ridge[0][0],s.h,ridge[0][1],ridge[2][0],height+.96,ridge[2][1],ridge[1][0],s.h,ridge[1][1],
      ridge[0][0],s.h,ridge[0][1],ridge[3][0],height+.96,ridge[3][1],ridge[2][0],height+.96,ridge[2][1],
    ]);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(p,3)); geometry.computeVertexNormals();
    f.add(geometry,roof);
  }
  if(s.h>7.5&&s.h<13&&!s.style&&!s.roofSlope) {
    const g=new Facade(T,primary,'avenue-roof-detail-'+s.key,materials);
    for(const t of [.22,.72]) {
      const x=primary.width*t;
      g.block(x,s.h-.06,.58,.54,.97,s.wall,-2.36,.017);
      g.block(x,s.h+.48,.72,.10,1.07,s.trim,-2.41,.016);
    }
    f.root.add(g.finish());
  }
  return f.finish();
}
