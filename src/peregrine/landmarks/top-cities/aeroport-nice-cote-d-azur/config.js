// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport Nice-Côte d’Azur, Terminal 1, Nice. Dimensions and their evidence: docs/3d-top-cities-aeroport-nice-cote-d-azur.md
export const SPEC = {
  "id": "aeroport-nice-cote-d-azur",
  "name": "Aéroport Nice-Côte d’Azur, Terminal 1",
  "kind": "building",
  "ready": true,
  "origin": [
    7.2133105,
    43.6651269
  ],
  "height": 41.5,
  "padM": 60,
  "nearM": 800,
  "rangeM": 3000,
  "frontageBearing": 351.5
};
export const PALETTES = {
  "light": {
    "roof": "#c4c8c6",
    "slat": "#8b9497",
    "crest": "#8294a0",
    "steel": "#5c6577",
    "white": "#e3e2db",
    "glass": "#46525b",
    "cab": "#20262c",
    "beige": "#d8c4a0",
    "trim": "#b98f7d",
    "concrete": "#b9b6ac",
    "void": "#2f3438",
    "tile": "#7a5a55",
    "flat": "#c3bfb1"
  },
  "dark": {
    "roof": "#6f7473",
    "slat": "#4c5254",
    "crest": "#46525b",
    "steel": "#333a47",
    "white": "#8f8f89",
    "glass": "#c79a58",
    "cab": "#3a4650",
    "beige": "#877a62",
    "trim": "#6e5449",
    "concrete": "#66645e",
    "void": "#4a3c28",
    "tile": "#46332f",
    "flat": "#6c695f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Terminal 1 of Nice’s airport beside the Promenade des Anglais: a hall 138 m long under two concave white slatted roofs that sweep up to a glazed crest, slate-blue steel arms that hook down over the road and the airside walkway, the older beige airport building with its small former tower, and the control tower, a white ribbed shaft inside eight free-standing columns with a flared dark glass cab. Terminal 2, the tram stop, the long low pier west of the terminal, the office block north of the tower, the boarding bridges, all lettering and the aerials on the tower are left out. The west halls, the annex and the interior of the glazed ends are simplified. The road side stands about 2 m above the apron on site; the model uses one ground plane between the two. Cityscape: verified. Full 3D world: verified."
};
