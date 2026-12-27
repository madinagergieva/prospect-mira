import { createLimer as render } from '../limer.js';
const site = {
  "key": "limer",
  "osm": "relation/4851706",
  "refs": "001–003",
  "h": 9.6,
  "bays": 6,
  "wall": "#e1d6c3",
  "ground": "#dbd0bc",
  "trim": "#f6e5ce",
  "edge": [
    [
      -104.794,
      -1104.657
    ],
    [
      -103.038,
      -1090.63
    ]
  ],
  "frontOnly": true,
  "cornerShop": true,
  "cornerSide": [
    [
      -66.484,
      -1112.744
    ],
    [
      -102.839,
      -1107.59
    ]
  ]
};
site.build = (T, spec, layout, materials, compact) => render(T, layout, materials, compact);
export default site;
