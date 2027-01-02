// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stadium de Toulouse, Toulouse. Dimensions and their evidence: docs/3d-top-cities-stadium-de-toulouse.md
export const SPEC = {
  "id": "stadium-de-toulouse",
  "name": "Stadium de Toulouse",
  "kind": "building",
  "ready": true,
  "origin": [
    1.4341,
    43.5831
  ],
  "height": 35.4,
  "padM": 70,
  "nearM": 750,
  "rangeM": 3000,
  "frontageBearing": 0
};
export const PALETTES = {
  "light": {
    "membrane": "#dcdcd5",
    "white": "#d3d2cc",
    "steel": "#a3a7aa",
    "seat": "#494457",
    "concrete": "#9b9994",
    "grass": "#3b5430",
    "grass2": "#435e36",
    "mesh": "#83878a",
    "dark": "#30343a",
    "glass": "#46525c",
    "lamp": "#e6e8e6"
  },
  "dark": {
    "membrane": "#7f8287",
    "white": "#6f7175",
    "steel": "#54585d",
    "seat": "#332c45",
    "concrete": "#4c4c4d",
    "grass": "#2b4226",
    "grass2": "#304a2a",
    "mesh": "#43474b",
    "dark": "#1d2126",
    "glass": "#c9a565",
    "lamp": "#fff1cf"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Stadium de Toulouse on the Île du Ramier: an oval white concrete wall ringed by slender columns, a floating roof ring of small white membrane vaults over a single bowl of dark violet seats, a flat-roofed main stand that breaks the oval, a long grey screened building on the side of the training pitches, and lighting frames that lean in over the pitch. Seats are drawn as rows with aisles, not one by one. Advertising, club letters, screens, goals and fences are left out. No close photograph of the forecourt side of the main stand was found, so its windows, canopy and front bay are approximate inside measured limits. Cityscape: verified. Full 3D world: verified."
};
