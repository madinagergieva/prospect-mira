import {create} from '../parade28.js';
import {frame} from '../pilot.js';
const start=[-52.706,-699.866],corner=[-42.079,-641.542],end=[-11.435,-647.029];
const front=frame([start,corner]),side=frame([corner,end]), radius=1.65;
const u=front.at(front.width-radius), v=side.at(radius);
// The short bevel is filled by the curved bay. Back walls follow the three survey plots.
export default {
 key:'mira28',osm:'way/332187574',adjoining:['way/269615186','way/332178958'],
 h:9.33,bays:25,wall:'#efd4b4',ground:'#f7ddcb',trim:'#f9e5c4',
 edge:[start,u],wrappedEdges:[[v,end],[u,v]],radius,
 displayOutline:[start,u,v,end,[-13.228,-658.916],[-31.296,-655.761],[-32.046,-661.038],
  [-33.594,-668.715],[-39.764,-701.865],start],
 style:'parade28',floors:2,refs:'10, 10.1 · Мира 28 и 26',build:create,
 addPhysics(world,shape,site){
  const side=frame(site.wrappedEdges[0]),[x,z]=side.at(1.09,.73);
  const a=-Math.atan2(side.dz,side.dx)/2;
  world.createCollider(shape.cuboid(1.54,.56,.64).setTranslation(x,.56,z)
   .setRotation({x:0,y:Math.sin(a),z:0,w:Math.cos(a)}))
 }
};
