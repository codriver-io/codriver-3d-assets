// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Nantes, Nantes. Dimensions and their evidence: docs/3d-top-cities-gare-de-nantes.md
export const SPEC = {
  "id": "gare-de-nantes",
  "name": "Gare de Nantes",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.54222,
    47.21694
  ],
  "height": 35,
  "padM": 130,
  "frontageBearing": 344
};
export const PALETTES = {
  "light": {
    "concrete": "#b9b6ae",
    "white": "#eeebe4",
    "glass": "#718a95",
    "shop": "#47575f",
    "metal": "#a5acaf",
    "roof": "#7b7e80",
    "skin": "#cdd1d0",
    "mosaic": "#848f83",
    "moss": "#5b7263",
    "orange": "#cf6a36"
  },
  "dark": {
    "concrete": "#69675f",
    "white": "#8d8b86",
    "glass": "#94835a",
    "shop": "#a98c54",
    "metal": "#5d6264",
    "roof": "#45484a",
    "skin": "#7a7e7e",
    "mosaic": "#4a524b",
    "moss": "#26382c",
    "orange": "#733f25"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Nantes main station: the 1968 north building by Louis Arretche, the mezzanine of 2020 by Rudy Ricciotti bridging the tracks on white branching columns, and the 1989 south building, with the glazed office tower at the north-east corner. The white trees are simplified and those of the concourse are set just outside its glazing so that they read from the street. The foliage roof edge is a coarse lattice. The mosaic is an impression in flat patches and its wall is assumed to be the north end. South building and track side are plain, as no exterior photograph of them was available. No tracks, platforms, trains or lettering. Cityscape: verified. Full 3D world: verified."
};
