// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont du Garigliano, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-du-garigliano.md
export const SPEC = {
  "id": "pont-du-garigliano",
  "name": "Pont du Garigliano",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.2689,
    48.8388
  ],
  "height": 11.2,
  "padM": 30,
  "nearM": 900,
  "frontageBearing": 34.69999999999999,
  "centre": [
    -38,
    -58
  ],
  "axisDeg": 34.7,
  "footprintless": true,
  "belowGradeM": 15.6
};
export const PALETTES = {
  "light": {
    "asphalt": "#5b6166",
    "walk": "#aaa79e",
    "steel": "#588873",
    "rib": "#669884",
    "stone": "#dcd9cf",
    "trim": "#c9c6bc",
    "shade": "#4f6d61",
    "lampIron": "#47504c",
    "lamp": "#e6e0c8"
  },
  "dark": {
    "asphalt": "#323436",
    "walk": "#5e5a54",
    "steel": "#30493d",
    "rib": "#385246",
    "stone": "#79756e",
    "trim": "#6f6b64",
    "shade": "#2b3b33",
    "lampIron": "#272b28",
    "lamp": "#ffd992"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The highest road bridge of Paris (1966): a slim green steel deck in three spans on pairs of splayed white piers, with tall lamps bending over the road. The tram stop signs at the south end and the information panels are left out. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
