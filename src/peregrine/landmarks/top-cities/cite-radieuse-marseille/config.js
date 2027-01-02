// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Cité radieuse, Marseille. Dimensions and their evidence: docs/3d-top-cities-cite-radieuse-marseille.md
export const SPEC = {
  "id": "cite-radieuse-marseille",
  "name": "Cité radieuse",
  "kind": "building",
  "ready": true,
  "origin": [
    5.39639,
    43.2614
  ],
  "height": 72.2,
  "padM": 85,
  "nearM": 900,
  "frontageBearing": 270,
  "centre": [
    -9.78,
    11.2
  ],
  "axisDeg": -0.5,
  "terrainPad": {"rings":[[[5.3961101,43.2619218],[5.3964136,43.2619237],[5.3964286,43.2606769],[5.3961252,43.2606751]]],"refs":[[5.3960902,43.2618373],[5.3964485,43.2607615]],"datum":"median","featherM":12}
};
export const PALETTES = {
  "light": {
    "concrete": "#d0c9bc",
    "dark": "#6f6c66",
    "glass": "#56656d",
    "lattice": "#a89d8a",
    "deck": "#b9ae9c",
    "roof": "#8d8578",
    "white": "#e4e0d6",
    "red": "#b5452f",
    "blue": "#3f6a93",
    "yellow": "#d9ab3c",
    "green": "#5a7f55"
  },
  "dark": {
    "concrete": "#60605e",
    "dark": "#343536",
    "glass": "#d0a566",
    "lattice": "#4f4d49",
    "deck": "#575553",
    "roof": "#424140",
    "white": "#6b6e71",
    "red": "#552219",
    "blue": "#1e344e",
    "yellow": "#665420",
    "green": "#2a3e2d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The first Unité d’habitation: a concrete slab of flats 138 m long and 56 m high standing on two rows of splayed pilotis, with deep loggias in painted colours, a two-storey shopping street marked by tall fins, and a roof terrace with the curved gymnasium, the lift tower and two flared ventilation stacks. The colours of the loggia cheeks follow a simple repeating scheme, not the survey of the real polychromy. The storey pattern of a double and a single loggia is regular along the whole front. The sculpted reliefs, the lettering and the planting are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
