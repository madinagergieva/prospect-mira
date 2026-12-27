import { createMira46 as render } from '../mira46.js';
const site = {
  "key": "vitrina",
  "osm": "way/323240653",
  "refs": "FINCH, Витрина",
  "h": 9.3,
  "bays": 8,
  "wall": "#a64e32",
  "ground": "#a64e32",
  "trim": "#e9cfaf",
  "edge": [
    [
      -89.516,
      -978.966
    ],
    [
      -85.881,
      -959.291
    ]
  ],
  "wrappedEdges": [
    [
      [
        -56.795,
        -984.965
      ],
      [
        -89.516,
        -978.966
      ]
    ]
  ],
  "base": "#c6ac93"
};
site.build = render;
export default site;
