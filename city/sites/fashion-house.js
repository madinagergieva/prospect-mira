import { createFashionHouse as render } from '../fashion-house.js';
const site = {
  "key": "fashion-house",
  "osm": "way/202260343",
  "refs": "5",
  "h": 16.4,
  "bays": 8,
  "wall": "#d7b58d",
  "ground": "#9c9690",
  "trim": "#f6e5ce",
  "edge": [
    [
      -84.527,
      -1037.868
    ],
    [
      -79.206,
      -1000.018
    ]
  ],
  "floors": 5,
  "style": "ribbon",
  "wrappedEdges": [
    [
      [
        -71.936,
        -1039.634
      ],
      [
        -84.527,
        -1037.868
      ]
    ],
    [
      [
        -79.206,
        -1000.018
      ],
      [
        -66.615,
        -1001.784
      ]
    ]
  ]
};
site.build = (T, spec, layout, materials, compact) => render(T, layout, materials, compact);
export default site;
