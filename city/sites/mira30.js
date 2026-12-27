import { createFacade as render } from '../architecture.js';
const site = {
  "key": "mira30",
  "osm": "way/943235074",
  "refs": "019a",
  "h": 9.1,
  "bays": 8,
  "wall": "#dbad90",
  "ground": "#d4aa96",
  "trim": "#f7e1c4",
  "edge": [
    [
      -55.159,
      -721.995
    ],
    [
      -52.706,
      -699.866
    ]
  ],
  "pilasters": true,
  "balconies": [
    1,
    6
  ],
  "doors": [
    2,
    5
  ],
  "cornice": "dentils",
  "rustication": true
};
site.build = render;
export default site;
