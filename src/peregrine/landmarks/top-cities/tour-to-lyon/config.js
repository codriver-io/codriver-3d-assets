// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour To-Lyon, Lyon Part-Dieu. Dimensions and their evidence: docs/3d-top-cities-tour-to-lyon.md
export const SPEC = {
  "id": "tour-to-lyon", "name": "Tour To-Lyon", "kind": "building", "ready": true,
  "origin": [4.8588, 45.7592], "height": 171, "padM": 66, "frontageBearing": 187,
  "nearM": 700
};
export const PALETTES = {
  "light": { "skin": "#2b323d", "fin": "#20262e", "crown": "#363f4c", "glass": "#54657b", "glass2": "#435164", "lit": "#6b7b90", "shop": "#6f9490", "court": "#c3c5c3", "deck": "#6d6f70", "plant": "#a4a6a4" },
  "dark": { "skin": "#222831", "fin": "#181d24", "crown": "#2e3540", "glass": "#455563", "glass2": "#33414d", "lit": "#c79a58", "shop": "#9a7a4c", "court": "#666a6d", "deck": "#33373b", "plant": "#505458" }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 171 m black glass office tower beside Lyon Part-Dieu station, completed in 2023. The model shows the slab with its floors of folded panes, the ribbed crown, the wider eight-storey base it rises from and the Pullman hotel round its court. The LiDAR predates the tower's completion, so its plan and setbacks are read from photographs. The window module is 1.57 m, slightly coarser than the real one. Signs of the owner and hotel are left out. The ground around falls from about +1 m on the boulevard to -2.6 m on the station side; the model stands on y = 0. The hotel court has no floor of its own. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};
