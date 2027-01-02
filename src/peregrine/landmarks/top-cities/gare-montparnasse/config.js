// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare Montparnasse, Paris. Dimensions and their evidence: docs/3d-top-cities-gare-montparnasse.md
import { FOOTPRINTS } from './footprint.js';

export const SPEC = {
  "id": "gare-montparnasse",
  "name": "Gare Montparnasse",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3203,
    48.8408
  ],
  "height": 66,
  "padM": 130,
  "frontageBearing": 39.4,
  // Pad on the outline, level with the square before the glass front: a round pad cut up to 13 m into the rising land behind the station.
  "terrainPad": { rings: FOOTPRINTS, refs: [[2.320419, 48.841448], [2.320809, 48.841237]], datum: 'median', featherM: 20 }
};
export const PALETTES = {
  "light": {
    "concrete": "#c4c0b6",
    "white": "#e4e2da",
    "glass": "#62767f",
    "hall": "#8eb0b2",
    "dark": "#50565a",
    "roof": "#84868a",
    "terrace": "#a39782",
    "steel": "#737b80",
    "clock": "#eeeae0",
    "panel": "#7e9c8c"
  },
  "dark": {
    "concrete": "#6c6a65",
    "white": "#807f7a",
    "glass": "#5f5a49",
    "hall": "#a48c5a",
    "dark": "#2c3033",
    "roof": "#46484b",
    "terrace": "#5a5347",
    "steel": "#41474b",
    "clock": "#a5a298",
    "panel": "#46574f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The main station building of Gare Montparnasse, opened in 1969: a low, wide podium with chamfered corners under a 166 m long, 62 m high office slab with close white vertical fins, and the arched glass front \"Porte Océane\" of 1990 between two concrete lift towers on the square. Only the station front building is modelled; the two side slabs, the Jardin Atlantique deck and the tracks stay with the base map. Signs and logos are left out, and the glass roof of the hall is simplified. Cityscape: verified. Full 3D world: verified."
};
