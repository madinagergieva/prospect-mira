import {frame} from '../pilot.js';
import {create} from '../parade24.js';
// Preserve the original selection key and both surveyed courtyards.
const junction=[-44.662,-620.945],back=[15.827,-632.376],end=[-38.509,-576.874];
const side=frame([junction,back]),avenue=frame([junction,[-41.093,-599.559]]);
const a=side.at(2.8),b=avenue.at(2.8),siria=side.at(36.85);
const court=[[-22.69,-578.885],[-22.91,-580.596],[-23.872,-589.072],
 [12.453,-593.216],[10.717,-608.325],[-27.311,-603.97],[-28.387,-608.691],
 [18.721,-617.19],back];
export default {
 key:'georgian',osm:'way/285879858',adjoining:['way/943008810'],style:'parade24',
 refs:'Мира 24 и 22 · два фасада и семь вывесок',h:9.36,bays:17,floors:2,
 wall:'#d99180',trim:'#ffebcc',ground:'#e9c8a3',
 edge:[b,end],wrappedEdges:[[siria,a],[a,b]],
 displayOutline:[b,end,...court,siria,a,b],
 // Include the old square corner when clearing the baked district mesh.
 legacyOutline:[junction,[-43.872,-616.801],[-41.093,-599.559],[-38.501,-577.085],...court,junction],
 build:create
};
