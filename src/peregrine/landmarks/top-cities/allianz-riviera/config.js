// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Allianz Riviera, Nice. Dimensions and their evidence: docs/3d-top-cities-allianz-riviera.md
export const SPEC = {
  "id": "allianz-riviera",
  "name": "Allianz Riviera",
  "kind": "building",
  "ready": true,
  "origin": [
    7.1926,
    43.7051
  ],
  "height": 40.6,
  "padM": 60,
  "nearM": 800,
  "rangeM": 3000,
  "frontageBearing": 262
};
export const PALETTES = {
  "light": {
    "roof": "#eceeec",
    "etfe": "#b4c3cd",
    "steel": "#f3f5f5",
    "panel": "#3a4552",
    "soffit": "#ab957a",
    "seat": "#8a4243",
    "concrete": "#c0bcb2",
    "dark": "#41454a",
    "glass": "#56636c",
    "grass": "#507a38",
    "grass2": "#5b8641",
    "mark": "#f4f6f0"
  },
  "dark": {
    "roof": "#8b9092",
    "etfe": "#6d7f8d",
    "steel": "#b4bbbe",
    "panel": "#1f2730",
    "soffit": "#6d5f4e",
    "seat": "#4e2a2c",
    "concrete": "#5d5c58",
    "dark": "#26292d",
    "glass": "#c79a58",
    "grass": "#38542b",
    "grass2": "#405e31",
    "mark": "#b9bdb0"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The stadium of Nice, opened in 2013: a rounded translucent envelope behind a white steel lattice, waving from 40 metres over the long sides down to 33 metres at the corners, with a ring of dark solar panels and a white membrane roof round the open pitch, on a terrace six metres above the street. The translucent film is drawn as an opaque pale blue surface. The lettering, the separate shops on the terrace, the canopy frame at the north entrance and the lamps are left out. The real lattice has about twice as many bars. Cityscape: verified. Full 3D world: verified."
};
