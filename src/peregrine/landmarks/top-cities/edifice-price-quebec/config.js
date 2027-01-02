// Édifice Price. Dimensions and their evidence: docs/3d-top-cities-edifice-price-quebec.md
export const SPEC = {
  "id": "edifice-price-quebec",
  "name": "Édifice Price",
  "kind": "building",
  "ready": true,
  "origin": [
    -71.20811,
    46.81295
  ],
  "height": 82,
  "padM": 24,
  "frontageBearing": 2
};
export const PALETTES = {
  light: { stone: '#c6bfae', trim: '#b0a896', copper: '#61716a', roof: '#8a8a84', glass: '#3f4e59', bronze: '#4b4437' },
  dark: { stone: '#66625a', trim: '#57534b', copper: '#36443f', roof: '#434547', glass: '#b39a60', bronze: '#2b2720' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Old Québec's art deco tower of 1931, grey limestone with vertical piers, stepping back to a steep green copper roof.",
};
