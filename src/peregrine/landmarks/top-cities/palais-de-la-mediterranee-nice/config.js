// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais de la Méditerranée, Nice. Dimensions and their evidence: docs/3d-top-cities-palais-de-la-mediterranee-nice.md
export const SPEC = {
  "id": "palais-de-la-mediterranee-nice",
  "name": "Palais de la Méditerranée",
  "kind": "building",
  "ready": true,
  "origin": [
    7.263,
    43.6953
  ],
  "height": 32,
  "padM": 60,
  "nearM": 650,
  "frontageBearing": 173,
  "centre": [
    0,
    0
  ],
  "axisDeg": -7,
  "terrainPad": {"rings":[[[7.262574,43.6955609],[7.2627465,43.6955761],[7.2627375,43.6956297],[7.2630767,43.6956598],[7.2630706,43.6956954],[7.2632679,43.695713],[7.2633514,43.695295],[7.2633884,43.6952983],[7.263428,43.6950646],[7.2626388,43.6949946],[7.2626301,43.6950454],[7.2626609,43.6950482]]],"refs":[[7.2628048,43.694975],[7.2630514,43.6949968]],"datum":"median","featherM":7}
};
export const PALETTES = {
  "light": {
    "stone": "#ece6d8",
    "trim": "#f4efe3",
    "glass": "#4f6570",
    "green": "#40645f",
    "lawn": "#7f8763",
    "sand": "#d2c2a4",
    "dark": "#4a4f52",
    "roof": "#8b8d86"
  },
  "dark": {
    "stone": "#6f7172",
    "trim": "#737578",
    "glass": "#d9ae68",
    "green": "#1e3132",
    "lawn": "#3c4234",
    "sand": "#635f57",
    "dark": "#8a6f48",
    "roof": "#2e3132"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The white art deco front of the promenade des Anglais: five arches with bowl-shaped balconies under a colonnade that is open to the sky behind it, between two pavilions carrying sculptured pylons, with a modern hotel round a raised court. The reliefs of sea horses and women, the heads and the ironwork are plain silhouettes. Lettering, awnings, the figure on the balcony and terrace furniture are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
