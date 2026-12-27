import {create} from '../parade40.js';
const site = {
  "key": "mira40",
  "edge": [
    [
      -72.264,
      -848.986
    ],
    [
      -67.424,
      -814.436
    ]
  ],
  "osm": "way/323444824",
  "h": 10.36,
  "bays": 7,
  "wall": "#e9bf6d",
  "ground": "#e9bf6d",
  "trim": "#fae6cd",
  "refs": "02, 03",
  "style": "parade40",
  "floors": 2,
  "wrappedEdges": [
    [
      [
        -54.074,
        -852.164
      ],
      [
        -72.264,
        -848.986
      ]
    ]
  ]
};
// Set to false to retain the separate pre-existing volume at Dzhanaeva 18.
// The visual join leaves both original map records and physics data intact.
const wrapToLane = true;
if(wrapToLane){
 const corner=[-73.96,-860.73], end=[-41.262,-866.85];
 site.edge=[corner,site.edge[1]];
 site.wrappedEdges=[[[corner[0]+.654*(end[0]-corner[0]),corner[1]+.654*(end[1]-corner[1])],corner]];
 site.adjoining=['way/378182282'];
 site.displayOutline=[corner,site.edge[1],[-30.798,-820.691],[-31.972,-828.212],
  [-49.91,-825.634],[-54.53,-852.44],[-38.842,-854.963],end,corner];
}
site.build = create;
export default site;
