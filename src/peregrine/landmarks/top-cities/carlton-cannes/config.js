// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Carlton, Cannes. Dimensions and their evidence: docs/3d-top-cities-carlton-cannes.md
export const SPEC = {
  "id": "carlton-cannes",
  "name": "Carlton",
  "kind": "building",
  "ready": true,
  "origin": [
    7.027291,
    43.549892
  ],
  "height": 44,
  "padM": 75,
  "nearM": 700,
  "frontageBearing": 206.7,
  "terrainPad": {"rings":[[[7.0278153,43.5499189],[7.0276678,43.5493261],[7.0266663,43.5496548],[7.0271881,43.5504876],[7.0273802,43.5504148],[7.0277025,43.5503582],[7.0279244,43.550334]]],"refs":[[7.0271051,43.5493889],[7.02726,43.549335]],"datum":"median","featherM":12}
};
export const PALETTES = {
  "light": {
    "stone": "#ece6d8",
    "white": "#f7f2e4",
    "glass": "#6d7a82",
    "rose": "#cfaa9a",
    "iron": "#7f8384",
    "lead": "#8f9290",
    "tile": "#8e4537",
    "slate": "#5b626c",
    "deck": "#cfc6b8"
  },
  "dark": {
    "stone": "#70716c",
    "white": "#747779",
    "glass": "#e0b166",
    "rose": "#5e4b47",
    "iron": "#323539",
    "lead": "#43484c",
    "tile": "#43221d",
    "slate": "#2b3039",
    "deck": "#616162"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The white palace hotel of the Croisette: a long front of bow windows between two round corner towers with pointed slate domes, a balustraded terrace below a red mansard, and arched gables along the parapet. The hotel name on the parapet and the towers, flags, awnings and garden are left out. The wings added behind in 2023 are plain volumes, because no free photograph shows them; the low block along rue d’Antibes stays as mapped. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
