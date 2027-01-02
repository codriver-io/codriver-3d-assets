// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour Swiss Life, Lyon. Dimensions and their evidence: docs/3d-top-cities-tour-swiss-life-lyon.md
export const SPEC = {
  "id": "tour-swiss-life-lyon",
  "name": "Tour Swiss Life",
  "kind": "building",
  "ready": true,
  "origin": [4.858386, 45.762976],
  "height": 84,
  "padM": 33,
  "frontageBearing": 172,
  "terrainPad": {"rings":[[[4.8581112,45.7630855],[4.8581434,45.763108],[4.8582889,45.7631213],[4.8584343,45.7631346],[4.8585798,45.763148],[4.858612,45.7631255],[4.8586278,45.7630417],[4.8586436,45.762958],[4.8586594,45.7628742],[4.8586514,45.7628507],[4.8584947,45.7627909],[4.8584719,45.7627843],[4.8583682,45.7627748],[4.8581922,45.762804],[4.85816,45.7628265],[4.8581437,45.7629128],[4.8581275,45.7629992]]],"refs":[[4.8580508,45.763006],[4.8584093,45.7629811]],"datum":"median","featherM":10}
};
export const PALETTES = {
  "light": {
    "glass": "#aabecd",
    "sky": "#b7c9d6",
    "lit": "#b3c5d2",
    "frame": "#6d7f8d",
    "joint": "#33424f",
    "rib": "#b4bcc2",
    "hall": "#4d5b66",
    "steel": "#8d99a3",
    "roof": "#85868a",
    "plant": "#9a9c9c"
  },
  "dark": {
    "glass": "#2a3644",
    "sky": "#33404f",
    "lit": "#c79a58",
    "frame": "#1c252f",
    "joint": "#141b23",
    "rib": "#4b525b",
    "hall": "#b08a52",
    "steel": "#3b434c",
    "roof": "#3d3e41",
    "plant": "#474a50"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 82 m mirror-glass office tower at the south end of the Part-Dieu, finished in 1989–1990. The model shows the plain rectangular shaft with its reflecting grid of panes, the dark joint with a pale rib that splits each front in two, the raised roof slabs and the glazed entrance halls. The sunken court and its bridges are left out. The entrance halls, roof plant and antennas are simplified. Only one front shows well in free photographs; the others are taken to match it. The company sign on the roof edge is left out. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
