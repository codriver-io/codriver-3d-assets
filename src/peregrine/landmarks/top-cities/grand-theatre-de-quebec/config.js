// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grand Théâtre de Québec. Dimensions and their evidence: docs/3d-top-cities-grand-theatre-de-quebec.md
export const SPEC = {
  "id": "grand-theatre-de-quebec",
  "name": "Grand Théâtre de Québec",
  "kind": "building",
  "ready": true,
  "origin": [-71.2222, 46.806],
  "height": 35.6,
  "padM": 75,
  "frontageBearing": 231,
  "terrainPad": {
    "rings": [[[-71.222616,46.8063059],[-71.2225161,46.8064711],[-71.2218886,46.8068163],[-71.2216473,46.8068847],[-71.221406,46.8068163],[-71.2209509,46.8064287],[-71.220851,46.8062635],[-71.2209509,46.8060983],[-71.2215784,46.8057531],[-71.2218197,46.8056847],[-71.222061,46.8057531],[-71.2225161,46.8061407]]],
    "refs": [[-71.221934,46.8059007],[-71.2219993,46.8059559],[-71.2220646,46.8060111],[-71.2221299,46.8060663],[-71.2221952,46.8061215],[-71.2222605,46.8061767],[-71.2223258,46.8062319]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "concrete": "#a1a29e",
    "fin": "#aeafab",
    "glass": "#364a56",
    "strip": "#a9c3cb",
    "steel": "#8896a0",
    "dark": "#35383b",
    "flat": "#8f9290",
    "roof": "#6f6a63",
    "cladding": "#b0afa8",
    "pale": "#c6cbc9"
  },
  "dark": {
    "concrete": "#56595c",
    "fin": "#5d6163",
    "glass": "#c4a063",
    "strip": "#5c7184",
    "steel": "#646f7d",
    "dark": "#20252d",
    "flat": "#4e5660",
    "roof": "#3e4045",
    "cladding": "#606262",
    "pale": "#6b7683"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Theatre of 1971: a square concrete box with fins between plain panels, dark glazed corners with stairs behind them, a steel and glass screen put round it in 2019, and a tall stage tower over a falling roof. The glass of the 2019 screen is clear, so only its posts, rails and top strip are modelled and the concrete stays visible behind them. The carved relief of the panels, the lettering and the planted terraces are left out. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
