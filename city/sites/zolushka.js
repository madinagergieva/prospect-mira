import { createMira46 as render } from '../mira46.js';
const site = {
  "key": "zolushka",
  "osm": "way/323240658",
  "refs": "проспект Мира, 46",
  "h": 9.3,
  "bays": 8,
  "wall": "#a64e32",
  "ground": "#a64e32",
  "trim": "#e9cfaf",
  "edge": [
    [
      -86.704,
      -958.902
    ],
    [
      -82.825,
      -936.539
    ]
  ],
  "wrappedEdges": [
    [
      [
        -82.825,
        -936.539
      ],
      [
        -14.278,
        -948.348
      ]
    ]
  ],
  "base": "#c6ac93"
};
site.build = render;
export default site;
