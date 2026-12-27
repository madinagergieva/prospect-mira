import {create,addPorches} from '../parade44.js';

// One continuous footprint, from the basement corner to the Sigul entrance.
const a=[-79.27,-918.405], b=[-73.389,-878.215];
const left=[-77.766,-920.415],right=[-71.612,-877.104];
export default {
 key:'mira44',osm:'way/269617706',adjoining:['way/378185716'],
 h:9.38,bays:22,wall:'#f3cb8b',ground:'#f2be70',trim:'#fff0d6',
 edge:[a,b],wrappedEdges:[[left,a],[b,right]],
 displayOutline:[left,a,b,right,[-68.442,-876.726],[-55.785,-879.148],
  [-57.505,-887.525],[-62.272,-886.603],[-64.701,-899.823],
  [-65.614,-901.211],[-67.292,-912.798],[-57.48,-915.031],[-58.328,-924.396],left],
 style:'parade44',floors:2,refs:'8 · БУТИК ПИЦЦ и СИГУЛ',build:create,addPhysics:addPorches
};
