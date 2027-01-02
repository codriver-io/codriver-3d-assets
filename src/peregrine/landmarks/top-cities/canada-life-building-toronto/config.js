// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Canada Life Building. Dimensions and their evidence: docs/3d-top-cities-canada-life-building-toronto.md
export const SPEC = {
  "id": "canada-life-building-toronto",
  "name": "Canada Life Building",
  "kind": "building",
  "ready": true,
  "origin": [-79.3869, 43.6518],
  "height": 97.5,
  "padM": 75,
  "frontageBearing": 73,
  "terrainPad": {
    "rings": [[[-79.3882804,43.6520337],[-79.3881859,43.6521989],[-79.3879576,43.6522673],[-79.3875865,43.6523487],[-79.3873582,43.6522803],[-79.3872637,43.6521151],[-79.387124,43.6518639],[-79.3870782,43.6517567],[-79.3870612,43.6517169],[-79.3869975,43.6515675],[-79.3869232,43.6513096],[-79.3870177,43.6511444],[-79.387246,43.651076],[-79.387623,43.650991],[-79.3878513,43.6510594],[-79.3879458,43.6512246]]],
    "refs": [[-79.3874354,43.6520856],[-79.3873867,43.6519705],[-79.3873381,43.6518555],[-79.3872895,43.6517404],[-79.3872409,43.6516253],[-79.3871922,43.6515102],[-79.3871436,43.6513952]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cfc7b8",
    "trim": "#dbd3c4",
    "glass": "#454c52",
    "sash": "#5e6468",
    "spandrel": "#5b5a52",
    "roof": "#a39d91",
    "lead": "#7e8583",
    "steel": "#94908a",
    "beacon": "#f4f2ea"
  },
  "dark": {
    "stone": "#6d6f70",
    "trim": "#737678",
    "glass": "#c4a063",
    "sash": "#353d48",
    "spandrel": "#33383b",
    "roof": "#595c61",
    "lead": "#464f59",
    "steel": "#51555d",
    "beacon": "#fff3d0"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Beaux-Arts head office of 1931 on University Avenue at Queen Street: a long limestone block with a ten-column colonnade, two lower end wings, stepped stages and a square belfry that carries an open steel weather beacon. Carved ornament is reduced to plain mouldings, and the lettering on the tower is left out. Windows on the light courts and the lane side are estimated; the footbridge over the lane to the newer office block is left out. The beacon is shown white and does not change with the weather. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
