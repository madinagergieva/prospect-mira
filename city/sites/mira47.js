import {create,addPhysics,joint,inner} from '../gadiev-block.js';
const a=[-130.932,-970.946],b=[-134.372,-972.39],c=[-165.593,-967.614];
export default {
 key:'mira47',osm:'way/329527257',refs:'152–153',h:10.69,bays:8,
 wall:'#efb6a4',ground:'#f7dfc3',trim:'#fff1df',style:'nikitina47',
 edge:[joint,a],wrappedEdges:[[a,b],[b,c]],
 displayOutline:[joint,a,b,c,[-165.512,-967.058],[-163.678,-955.216],[-161.82,-955.504],[-147.851,-957.637],[-147.558,-955.748],inner,joint],
 build:create,addPhysics
};
