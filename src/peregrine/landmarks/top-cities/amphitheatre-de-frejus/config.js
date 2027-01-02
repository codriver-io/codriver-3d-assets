// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Amphithéâtre de Fréjus, Fréjus. Dimensions and their evidence: docs/3d-top-cities-amphitheatre-de-frejus.md
export const SPEC = {
  "id": "amphitheatre-de-frejus",
  "name": "Amphithéâtre de Fréjus",
  "kind": "building",
  "ready": true,
  "origin": [
    6.728742,
    43.434452
  ],
  "height": 11.9,
  "padM": 60,
  "nearM": 700,
  "frontageBearing": 142,
  "centre": [
    0.5,
    -3
  ],
  "axisDeg": 52,
  "terrainPad": {"rings":[[[6.7291405,43.4341144],[6.7290514,43.4340786],[6.7289472,43.4340629],[6.728833,43.4340681],[6.7287145,43.4340938],[6.7285978,43.4341389],[6.7284885,43.434201],[6.7283924,43.4342771],[6.728314,43.4343632],[6.7282574,43.4344552],[6.7282254,43.4345484],[6.7282197,43.4346381],[6.7282404,43.4347198],[6.7282866,43.4347894],[6.7283559,43.4348435],[6.728445,43.4348793],[6.7285491,43.434895],[6.7286633,43.4348898],[6.7287818,43.4348641],[6.7288986,43.434819],[6.7290078,43.4347569],[6.729104,43.4346808],[6.7291824,43.4345947],[6.7292389,43.4345027],[6.729271,43.4344095],[6.7292767,43.4343198],[6.729256,43.4342381],[6.7292097,43.4341685]]],"refs":[[6.7288494,43.4340347],[6.7292179,43.4341299]],"datum":"median","featherM":12}
};
export const PALETTES = {
  "light": {
    "stone": "#a08e74",
    "concrete": "#cfccc5",
    "seat": "#dcd9d2",
    "sand": "#d2c3a8",
    "pave": "#c3beb4",
    "red": "#5e2a26",
    "gate": "#b8372a",
    "rail": "#8d9296",
    "zinc": "#9aa3a8",
    "soffit": "#474c50",
    "dark": "#403b38"
  },
  "dark": {
    "stone": "#4b463d",
    "concrete": "#616468",
    "seat": "#676a6f",
    "sand": "#636059",
    "pave": "#5c5d5f",
    "red": "#2c1514",
    "gate": "#561b16",
    "rail": "#424850",
    "zinc": "#485059",
    "soffit": "#21252a",
    "dark": "#1e1d1e"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Roman amphitheatre of Forum Julii as it stands since its restoration: broken masonry vaults and buttresses round the foot, pale concrete walls and seats set on top of them, and a dark metal canopy ring round an open sand arena. The ruined vaults are simplified to round dark openings and stepped buttresses. The land rises about 5 m on the north side; the model stands on the level of the arena and its main entrance. Lamps, stage and barriers are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
