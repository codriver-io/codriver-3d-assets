// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport de Bordeaux-Mérignac, Mérignac. Dimensions and their evidence: docs/3d-top-cities-aeroport-bordeaux-merignac.md
export const SPEC = {
  "id": "aeroport-bordeaux-merignac",
  "name": "Aéroport de Bordeaux-Mérignac",
  "kind": "building",
  "ready": true,
  "origin": [
    -0.7016,
    44.831
  ],
  "height": 47.7,
  "padM": 40,
  "nearM": 750,
  "frontageBearing": 45
};
export const PALETTES = {
  "light": {
    "roof": "#5e6266",
    "pale": "#d6d5ce",
    "white": "#e6e6e2",
    "metal": "#b4bbbe",
    "louvre": "#8f979b",
    "glass": "#4f6a72",
    "green": "#6d9690",
    "cab": "#2b3a44",
    "pier": "#bcb8ac",
    "dark": "#3b4044",
    "link": "#7d8285"
  },
  "dark": {
    "roof": "#2c3136",
    "pale": "#6d6f6c",
    "white": "#7d8080",
    "metal": "#565e63",
    "louvre": "#474e53",
    "glass": "#c9a565",
    "green": "#a7a878",
    "cab": "#9c9a78",
    "pier": "#66645d",
    "dark": "#1d2124",
    "link": "#3c4145"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Bordeaux’s airport terminal: the wide dark flat-roofed Hall B of 1996 with its glazed front on the raised departures road, Hall A with six glass roof lanterns, the older office slab, and the white control tower with its tilted ring and dark glass cab. Shows the terminal before the building works between the two halls (planned until 2029). The low-cost terminal, the long regional jetty, the hangars, the jet bridges’ moving parts and the raised departures road are left to the map. Facade divisions are estimated: few street-level photographs are free to use. Cityscape: verified. Full 3D world: verified."
};
