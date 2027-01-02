// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Court Philippe-Chatrier, Paris. Dimensions and their evidence: docs/3d-top-cities-court-philippe-chatrier.md
export const SPEC = {
  "id": "court-philippe-chatrier",
  "name": "Court Philippe-Chatrier",
  "kind": "building",
  "ready": true,
  "origin": [
    2.24925,
    48.8471
  ],
  "height": 29.8,
  "padM": 14,
  "nearM": 900,
  "frontageBearing": 21,
  "centre": [
    2.8,
    -12.9
  ],
  "axisDeg": 21,
  "terrainPad": {"rings":[[[2.248826,48.8478522],[2.2502457,48.8474936],[2.2496821,48.8465275],[2.2482624,48.8468861]]],"refs":[[2.249445,48.847767],[2.249699,48.847703]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "white": "#dfe1de",
    "concrete": "#b8b7b1",
    "floor": "#a4a7a8",
    "seat": "#c4a477",
    "grey": "#8b9094",
    "clay": "#bd623d",
    "green": "#2f5a49",
    "line": "#eceae2",
    "fabric": "#eef0ee",
    "soffit": "#c9cdce",
    "post": "#d3d6d5",
    "door": "#7a3d32",
    "shade": "#8a9291",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "white": "#7b7a76",
    "concrete": "#65635e",
    "floor": "#5a5a59",
    "seat": "#6c593f",
    "grey": "#4c4e4e",
    "clay": "#683520",
    "green": "#1a3127",
    "line": "#827e78",
    "fabric": "#8d9296",
    "soffit": "#6f6f6d",
    "post": "#747471",
    "door": "#43211b",
    "shade": "#4c4f4d",
    "glass": "#5b5138",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The centre court of Roland-Garros: a square stadium of white screens and steep stands round the clay court, rebuilt for 2019, with the eleven winged beams of the folding roof of 2020 parked over the north stand. No sponsor boards, club names or lettering. The clay is about two metres below the outside ground in life and is drawn just above it, so the map ground does not cover it. The roof is always shown open. Cityscape: verified. Full 3D world: verified."
};
