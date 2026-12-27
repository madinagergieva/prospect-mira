import {create,addPhysics,joint,inner} from '../gadiev-block.js';
const a=[-125.611,-930.83],b=[-129.442,-927.564],c=[-142.498,-925.453];
export default {
 key:'mira45',osm:'way/331712070',refs:'149–151',h:10.96,bays:12,
 wall:'#e3d6c6',ground:'#b6b880',trim:'#fff3df',style:'limoncello',
 edge:[a,joint],wrappedEdges:[[b,a],[c,b]],
 displayOutline:[c,b,a,joint,inner,[-145.928,-945.15],[-152.391,-944.106],[-151.796,-940.429],[-151.283,-937.307],[-144.6,-938.384],c],
 build:create,addPhysics
};
