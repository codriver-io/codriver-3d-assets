// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Cannes, Cannes. Dimensions and their evidence: docs/3d-top-cities-gare-de-cannes.md
export const SPEC = {
  "id": "gare-de-cannes",
  "name": "Gare de Cannes",
  "kind": "building",
  "ready": true,
  "origin": [
    7.019718,
    43.554123
  ],
  "height": 11,
  "padM": 75,
  "nearM": 600,
  "frontageBearing": 181,
  "centre": [
    0,
    20
  ],
  "axisDeg": 0.7,
  "terrainPad": {"rings":[[[7.0189779,43.554011],[7.0191194,43.5540304],[7.0199673,43.5540228],[7.0206362,43.5539945],[7.0206343,43.5538778],[7.0200935,43.5538574],[7.0191167,43.553866],[7.0189756,43.5538816]]],"refs":[[7.0192202,43.553831],[7.0203359,43.5538301]],"datum":"median","featherM":5}
};
export const PALETTES = {
  "light": {
    "white": "#f6f6f3",
    "glass": "#34444e",
    "deep": "#283239",
    "frame": "#59626a",
    "roof": "#a3a49f",
    "rust": "#6f4a48",
    "pave": "#cbc4b8",
    "rail": "#a9bcc2",
    "dark": "#54585a"
  },
  "dark": {
    "white": "#70747b",
    "glass": "#e2bd7c",
    "deep": "#d0a866",
    "frame": "#2a3038",
    "roof": "#4d5054",
    "rust": "#342426",
    "pave": "#5f6062",
    "rail": "#4f5c67",
    "dark": "#272b30"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The renewed station of the festival city: a long white frame with a glass wall hanging over a recessed glazed hall, an open terrace at its east end, and a white portal beam over the terrace that leads up to the road above the tracks. The tracks run under the expressway behind the building and are not modelled. The roof is drawn 0.8 m too high, because the map has a 10 m block over the tracks that would otherwise lie on it. The station name, operator marks and the sign tower are left out. Cityscape: tested, pass: the roof is drawn 80 cm high to clear the map's block over the tracks. Full 3D world: tested, pass: the roof is drawn 80 cm high to clear the map's block over the tracks."
};
