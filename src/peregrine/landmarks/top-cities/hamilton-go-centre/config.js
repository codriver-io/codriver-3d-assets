// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hamilton GO Centre. Dimensions and their evidence: docs/3d-top-cities-hamilton-go-centre.md
export const SPEC = {
  "id": "hamilton-go-centre",
  "name": "Hamilton GO Centre",
  "kind": "building",
  "ready": true,
  "origin": [-79.8692, 43.253],
  "height": 31.5,
  "padM": 80,
  "frontageBearing": 18,
  "terrainPad": {
    "rings": [[[-79.8699748,43.2530709],[-79.8698724,43.2533029],[-79.8697785,43.2534681],[-79.8695517,43.2535365],[-79.8692858,43.2536015],[-79.8691087,43.2535957],[-79.8688634,43.2535261],[-79.868699,43.2534541],[-79.8685174,43.2532753],[-79.8684235,43.2531101],[-79.8684646,43.2530168],[-79.8685244,43.2528814],[-79.8686183,43.2527162],[-79.8688451,43.2526478],[-79.8696541,43.2528373],[-79.8698809,43.2529057]]],
    "refs": [[-79.8692286,43.2534692],[-79.869171,43.2534556],[-79.8691134,43.253442],[-79.8690558,43.2534283],[-79.8689982,43.2534147],[-79.8689406,43.2534011],[-79.868883,43.2533874]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cec6b6",
    "pale": "#dcd6c8",
    "glass": "#4a5963",
    "frame": "#aab4b8",
    "roof": "#96928a",
    "steel": "#c5c8c8"
  },
  "dark": {
    "stone": "#6c6a63",
    "pale": "#747776",
    "glass": "#c4a063",
    "frame": "#5c6978",
    "roof": "#52565d",
    "steel": "#6a7482"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Art Moderne station of the Toronto, Hamilton and Buffalo Railway, finished in 1933 and used by GO trains since 1996: a stepped limestone block with a glazed slot and a flagpole up the middle, low wings with rounded corners, and the platform canopy behind. The bus terminal with its folded blue roofs, the tracks and the raised railway land are not part of the model; the canopy ends with the station outline although the real one runs on to the east. Signs and logos are left out. The concourse front is simplified. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
