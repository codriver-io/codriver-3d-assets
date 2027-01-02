// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour Majunga, Puteaux. Dimensions and their evidence: docs/3d-top-cities-tour-majunga.md
export const SPEC = {
  "id": "tour-majunga",
  "name": "Tour Majunga",
  "kind": "building",
  "ready": true,
  "origin": [
    2.2432,
    48.8887
  ],
  "height": 198.7,
  "padM": 55,
  "frontageBearing": 216,
  "terrainPad": {"rings":[[[2.2439595,48.8885088],[2.2440005,48.8885223],[2.2441951,48.8888004],[2.2439287,48.8889157],[2.2439082,48.8889361],[2.2437955,48.8889768],[2.243775,48.8889971],[2.2436623,48.8890378],[2.2436418,48.8890582],[2.2434984,48.8891124],[2.2434471,48.8891463],[2.2434062,48.8891463],[2.2433857,48.8891192],[2.2433139,48.8890989],[2.243232,48.8890039],[2.2432012,48.8889903],[2.2431602,48.8888954]]],"refs":[[2.243519,48.888651],[2.243298,48.888757]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "pane": "#a3b5bf",
    "glass": "#56708c",
    "fin": "#e6eaeb",
    "void": "#283238",
    "green": "#5f7653",
    "metal": "#8c979d"
  },
  "dark": {
    "pane": "#5b6469",
    "glass": "#b98f56",
    "fin": "#818181",
    "void": "#6f5232",
    "green": "#35412e",
    "metal": "#4e5356"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 195 m office tower of three folded glass leaves standing side by side at La Défense: their edges lean out and in as they climb, their tops slope to different heights, and sixteen two-storey planted loggias zigzag up the garden face. Tenant names and lettering on the crown are left out, as are the walkway and the garden terraces around the foot. Cityscape: verified. Full 3D world: verified."
};
