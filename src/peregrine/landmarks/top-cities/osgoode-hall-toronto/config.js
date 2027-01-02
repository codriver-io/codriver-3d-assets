// Osgoode Hall. Dimensions and their evidence: docs/3d-top-cities-osgoode-hall-toronto.md
export const SPEC = {
  "id": "osgoode-hall-toronto",
  "name": "Osgoode Hall",
  "kind": "building",
  "ready": true,
  "origin": [-79.3858, 43.6521],
  "height": 25.2,
  "padM": 80,
  "frontageBearing": 164,
  "terrainPad": {
    "rings": [[[-79.3866574,43.6523991],[-79.3865629,43.6525643],[-79.3863346,43.6526327],[-79.3858908,43.6527478],[-79.3857097,43.6527865],[-79.3851473,43.6528864],[-79.3850612,43.6528722],[-79.3848329,43.6528038],[-79.3847384,43.6526386],[-79.3845563,43.6522485],[-79.3844265,43.6519413],[-79.384521,43.6517761],[-79.3848273,43.6515649],[-79.3850556,43.6514965],[-79.3858575,43.6513226],[-79.3859116,43.6513351],[-79.3861399,43.6514035],[-79.386319,43.6516625],[-79.3864135,43.6518277],[-79.3865536,43.6521006],[-79.3866155,43.652258]]],
    "refs": [[-79.3850415,43.6516507],[-79.3851712,43.6516238],[-79.3853008,43.6515969],[-79.3854305,43.65157],[-79.3855601,43.6515431],[-79.3856898,43.6515162],[-79.3858194,43.6514893]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#c9bda2",
    "trim": "#d9d2be",
    "brick": "#8f4a3a",
    "buff": "#afa28a",
    "slate": "#5b6166",
    "flat": "#8d8f8e",
    "copper": "#8fb3a0",
    "glass": "#4c565e",
    "frame": "#e6e3da",
    "door": "#4a3527"
  },
  "dark": {
    "stone": "#6e6b62",
    "trim": "#747775",
    "brick": "#4e2f2d",
    "buff": "#605c53",
    "slate": "#333b47",
    "flat": "#4d555f",
    "copper": "#4e686a",
    "glass": "#c4a063",
    "frame": "#7c838d",
    "door": "#2a2321"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Law courts and Law Society of Ontario, begun in 1829 by John Ewart, extended in 1844-46 by Henry Bowyer Lane and given its sandstone centre by Cumberland and Storm in 1857-60: a six-column portico on three rusticated arches between two red brick wings with porticoes of their own. The library and court ranges behind the front are simplified to their walls, window rows and roof shapes; their east side is not shown in any open photograph and its windows are estimated. Vermiculated stone and carved keystones are plain. The iron fence and lawns are left out. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
