// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Opéra de Marseille, Marseille. Dimensions and their evidence: docs/3d-top-cities-opera-de-marseille.md
export const SPEC = {
  "id": "opera-de-marseille",
  "name": "Opéra de Marseille",
  "kind": "building",
  "ready": true,
  "origin": [
    5.375873,
    43.293374
  ],
  "height": 29.1,
  "padM": 45,
  "nearM": 600,
  "frontageBearing": 341,
  "centre": [
    0.45,
    2.03
  ],
  "axisDeg": -19,
  "terrainPad": {"rings":[[[5.3755251,43.2935731],[5.3759732,43.2936854],[5.3762115,43.2931818],[5.3757634,43.2930695]]],"refs":[[5.3755669,43.2936006],[5.376204,43.2932473]],"datum":"median","featherM":8}
};
export const PALETTES = {
  "light": {
    "stone": "#d2c6ac",
    "trim": "#ded3ba",
    "col": "#e6e4dc",
    "rib": "#87929a",
    "glass": "#55626a",
    "roof": "#98a1a4",
    "iron": "#3f4443",
    "curtain": "#6d5a50"
  },
  "dark": {
    "stone": "#5e5a4f",
    "trim": "#656158",
    "col": "#6c7075",
    "rib": "#303841",
    "glass": "#c79a58",
    "roof": "#343b41",
    "iron": "#1e2124",
    "curtain": "#d0a062"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The municipal opera house of Marseille: a tall stone box behind a portico of six giant Ionic columns, which survived the fire of 1919, under the carved attic and iron grilles of the rebuilding of 1924, with the curved zinc roofs of the auditorium and the stage behind. The carved frieze and the attic reliefs are plain human silhouettes, not copies of the sculptures. Lettering, posters, lamps and flags are left out. The window grid of the side walls is regular where the real one varies. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
