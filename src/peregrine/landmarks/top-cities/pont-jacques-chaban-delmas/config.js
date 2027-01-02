// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Jacques-Chaban-Delmas, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-pont-jacques-chaban-delmas.md
export const SPEC = {
  "id": "pont-jacques-chaban-delmas",
  "name": "Pont Jacques-Chaban-Delmas",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -0.5517,
    44.8585
  ],
  "height": 77,
  "padM": 300,
  "nearM": 1200,
  "rangeM": 6000,
  "frontageBearing": 145
};
export const PALETTES = {
  "light": {
    "concrete": "#c5c1b4",
    "plinth": "#a39c8b",
    "white": "#e8e8e3",
    "rib": "#cfd0cb",
    "walk": "#a89878",
    "asphalt": "#696b6b",
    "paint": "#e4e2d6",
    "glass": "#7fb3c6",
    "steel": "#cfd6d8",
    "void": "#3b4146",
    "lamp": "#f3ecd6"
  },
  "dark": {
    "concrete": "#7f8a8e",
    "plinth": "#5a5f60",
    "white": "#94a0a6",
    "rib": "#6d787e",
    "walk": "#4a4c4c",
    "asphalt": "#303c47",
    "paint": "#b9bdbe",
    "glass": "#3fb9a4",
    "steel": "#6f8790",
    "void": "#1b2126",
    "lamp": "#ffe2ac"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the flat map and, on terrain, sea level (absolute-deck policy): deck crown 12.6 m on the flat map, 15.6 m on terrain. Metres, +X east, +Y up, +Z south.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The lift bridge of 2013: two pairs of slim concrete towers, 77 m high with a sweeping cut at the top and a glazed stair on the outer nose, carry a 117 m white steel span that rises for cruise ships; the footways run outside the towers across open slots. Shown with the span down, as traffic uses it. The lifting machinery, the counterweights inside the towers, barriers and the tram reservation signs are left out. Tower lighting changes with the tide in reality; here it keeps one colour at night. Cityscape: not tested yet. Full 3D world: not tested yet."
};
