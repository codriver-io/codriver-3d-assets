// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// La Samaritaine, Paris. Dimensions and their evidence: docs/3d-top-cities-la-samaritaine.md
export const SPEC = {
  "id": "la-samaritaine",
  "name": "La Samaritaine",
  "kind": "building",
  "ready": true,
  "origin": [
    2.34253,
    48.85947
  ],
  "height": 39.5,
  "padM": 100,
  "frontageBearing": 196
};
export const PALETTES = {
  "light": {
    "stone": "#e2d9c5",
    "trim": "#efe9da",
    "glass": "#4b626d",
    "steel": "#aeb5b4",
    "iron": "#39443f",
    "mosaic": "#d8aa3e",
    "zinc": "#8b949a",
    "roof": "#a19e95",
    "skylight": "#86aab4",
    "wave": "#b7cdd2",
    "wave2": "#9fbac2"
  },
  "dark": {
    "stone": "#7f796b",
    "trim": "#8e887b",
    "glass": "#8d784a",
    "steel": "#636a6b",
    "iron": "#1f2623",
    "mosaic": "#776231",
    "zinc": "#4d545a",
    "roof": "#57554f",
    "skylight": "#7e7352",
    "wave": "#647a81",
    "wave2": "#546970"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Paris department store by the Pont Neuf: Henri Sauvage’s cream Art Deco front of 1928 on the Seine with its stepped terraces and rounded corner pavilions, Frantz Jourdain’s steel-and-glass store of 1910 behind it with yellow mosaic piers, zinc mansard and glass hall roof, and across rue Baillet the rippled glass front on rue de Rivoli (SANAA, 2021). All lettering is left off: the name panels are blank mosaic and the river garland carries no letters. Art Nouveau foliage, enamel motifs, ironwork and balcony mouldings are reduced to flat colour and simple shapes. The interior, the hall’s frieze and the roof gardens are not modelled; the rue Baillet and rear faces of the Rivoli block are plain. The store’s west and north faces repeat the east front’s system, and the place of its raised central bay is estimated. Cityscape: verified. Full 3D world: verified."
};
