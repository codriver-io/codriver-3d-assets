// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// La Piscine, Roubaix. Dimensions and their evidence: docs/3d-top-cities-la-piscine-roubaix.md
export const SPEC = {
  "id": "la-piscine-roubaix",
  "name": "La Piscine",
  "kind": "building",
  "ready": true,
  "origin": [
    3.1674,
    50.6922
  ],
  "height": 17.5,
  "padM": 100,
  "frontageBearing": 4.5,
  "terrainPad": {"rings":[[[3.1677714,50.6918651],[3.1678352,50.6918651],[3.1678777,50.6918854],[3.1679735,50.6920143],[3.1679735,50.6920346],[3.168016,50.6920753],[3.168016,50.6920957],[3.1680585,50.6921364],[3.1680585,50.6921567],[3.1681011,50.6921974],[3.1682287,50.6924077],[3.1682606,50.6924348],[3.1683776,50.6927333],[3.1684201,50.6927807],[3.1684414,50.6928825],[3.1684201,50.6929028],[3.1683032,50.69293],[3.1682393,50.6929707],[3.1682181,50.6930114],[3.1681649,50.6930317],[3.1677714,50.693086],[3.1677288,50.6930588],[3.1676757,50.6929028],[3.1676438,50.6928621],[3.1675799,50.6928214],[3.1674736,50.6928011],[3.1672183,50.6928214],[3.1671014,50.6927333],[3.1670163,50.6927129],[3.1669206,50.6927129],[3.1667504,50.6927468],[3.1666759,50.6927468],[3.1666334,50.6927197],[3.1666121,50.692618],[3.1666759,50.692584],[3.1668887,50.6925569],[3.1669631,50.6925366],[3.1670482,50.6924687],[3.1670482,50.692367],[3.1668887,50.6921635],[3.1668993,50.6921092],[3.1673991,50.69196],[3.1675693,50.6919261]]],"refs":[[3.167408,50.692807],[3.167691,50.692792]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "brickwall": "#b06a45",
    "brick": "#9a5a3c",
    "joint": "#7c4a35",
    "trim": "#ded8ca",
    "stone": "#8f8f8b",
    "vault": "#8c8e8c",
    "zinc": "#8b9294",
    "roof": "#7d8184",
    "white": "#e3e4e0",
    "glass": "#52656e",
    "sun": "#d8b356",
    "iron": "#3f4648",
    "void": "#2d2f30"
  },
  "dark": {
    "brickwall": "#633a26",
    "brick": "#563221",
    "joint": "#45291d",
    "trim": "#7c776f",
    "stone": "#504f4c",
    "vault": "#4e4e4d",
    "zinc": "#4e5051",
    "roof": "#464749",
    "white": "#7f7d7b",
    "glass": "#b98f56",
    "sun": "#79622f",
    "iron": "#232728",
    "void": "#6f5232"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Art Deco municipal baths of 1932, a museum since 2001: a long metal barrel vault over the pool with half-round sunburst windows at both ends, brick wings round a cloister garden, and a glass entrance under a thin flying roof beside an old brick chimney. The lettering at the entrance, the garden sculptures, planting and paths are left out. Cityscape: verified. Full 3D world: verified."
};
