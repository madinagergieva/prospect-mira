import { createStationery as render } from '../stationery.js';
const site = {
  "key": "stationery",
  "osm": "way/332189281",
  "refs": "3–4",
  "h": 6.48,
  "bays": 4,
  "wall": "#b2ae70",
  "ground": "#b7ab70",
  "trim": "#f6e5ce",
  "edge": [
    [
      -99.186042,
      -1062.409202
    ],
    [
      -97.835,
      -1053.576
    ]
  ],
  "frontOnly": true,
  "wrappedEdges": [
    [
      [
        -97.835,
        -1053.576
      ],
      [
        -95.708,
        -1052.01
      ]
    ],
    [
      [
        -95.708,
        -1052.01
      ],
      [
        -76.418,
        -1054.465
      ]
    ]
  ]
};
site.build = (T, spec, layout, materials, compact) => render(T, layout, materials, compact);
export default site;
