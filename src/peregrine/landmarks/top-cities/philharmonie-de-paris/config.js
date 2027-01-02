// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Philharmonie de Paris, Paris. Dimensions and their evidence: docs/3d-top-cities-philharmonie-de-paris.md
import { FOOTPRINTS } from './footprint.js';

export const SPEC = {
  "id": "philharmonie-de-paris",
  "name": "Philharmonie de Paris",
  "kind": "building",
  "ready": true,
  "origin": [
    2.394,
    48.8915
  ],
  "height": 52.5,
  "padM": 90,
  "frontageBearing": 165,
  // Pad on the outline, halfway between the foot of the ramp on the avenue and the park side of the hall.
  "terrainPad": { rings: FOOTPRINTS, refs: [[2.395421, 48.889254], [2.393590, 48.890916]], datum: 'median', featherM: 20 }
};
export const PALETTES = {
  "light": {
    "light": "#c1c4c6",
    "mid": "#9ea2a5",
    "slate": "#85868a",
    "bird": "#696c6f",
    "mirror": "#9aa3a8",
    "deep": "#59636a",
    "glass": "#4f5d64",
    "paving": "#babab8",
    "edge": "#d8dadb"
  },
  "dark": {
    "light": "#737678",
    "mid": "#5f6264",
    "slate": "#4f5151",
    "bird": "#3b3d3d",
    "mirror": "#5e686e",
    "deep": "#4a453a",
    "glass": "#a88a56",
    "paving": "#6c6a65",
    "edge": "#7e7f7b"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The concert hall opened in 2015 on the edge of the Parc de la Villette: a faceted aluminium hill one can walk on, cut by a tall tilted wall 100 m long and 52 m high, with a swirl of mirror-bright steel under its canopy. The bird-shaped panels are suggested by small dark tiles, the mirror swirl is one ribbed mound, and the interior and the park pavilions are left out. Cityscape: verified. Full 3D world: verified."
};
