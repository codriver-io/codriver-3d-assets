// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Médiathèque José-Cabanis (Arche Marengo), Toulouse. Dimensions and their evidence: docs/3d-top-cities-mediatheque-jose-cabanis.md
export const SPEC = {
  "id": "mediatheque-jose-cabanis",
  "name": "Médiathèque José-Cabanis (Arche Marengo)",
  "kind": "building",
  "ready": true,
  "origin": [
    1.4556692,
    43.6103007
  ],
  "height": 34.4,
  "padM": 20,
  "frontageBearing": 226
};
export const PALETTES = {
  "light": {
    "terra": "#823f36",
    "terraDark": "#522822",
    "crown": "#2b2123",
    "white": "#dcdedb",
    "steel": "#8f9ba0",
    "glass": "#4a646b",
    "belly": "#35484e",
    "wood": "#8b5a3c",
    "roof": "#8b979b",
    "pier": "#b9b8b2",
    "window": "#6d8890",
    "plant": "#9aa0a0"
  },
  "dark": {
    "terra": "#5b332a",
    "terraDark": "#38201c",
    "crown": "#1c1617",
    "white": "#7a7f80",
    "steel": "#4a5459",
    "glass": "#b99a5e",
    "belly": "#6a6248",
    "wood": "#5e3f2b",
    "roof": "#3b454a",
    "pier": "#5d5f5e",
    "window": "#d6ab66",
    "plant": "#494e50"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Arche Marengo of 2003, home of Toulouse’s main library: two terracotta-louvred blocks either side of a tall passage on the axis of the allées Jean-Jaurès, joined by a glazed crown under one wide steel roof. The sunken garden along the front, below street level, is not shown. The rear blocks’ facades are estimated: no free photograph shows them. Library banners and lettering are left out. Cityscape: verified. Full 3D world: verified."
};
