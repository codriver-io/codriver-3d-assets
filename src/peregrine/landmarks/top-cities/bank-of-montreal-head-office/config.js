// Bank of Montreal, Place d’Armes. Dimensions and their evidence: docs/3d-top-cities-bank-of-montreal-head-office.md
export const SPEC = {
  "id": "bank-of-montreal-head-office",
  "name": "Bank of Montreal, Place d’Armes",
  "kind": "building",
  "ready": true,
  "origin": [-73.5576, 45.5052],
  "height": 31.9,
  "padM": 45,
  "frontageBearing": 120,
  "terrainPad": {
    "rings": [[[-73.5586337,45.5048179],[-73.558536,45.5049831],[-73.5584112,45.5051432],[-73.5583396,45.5052289],[-73.558104,45.5052973],[-73.5578684,45.5052289],[-73.5575592,45.5051076],[-73.5574615,45.5049424],[-73.5575592,45.5047772],[-73.5577913,45.5045367],[-73.5580269,45.5044683],[-73.5582625,45.5045367],[-73.5583372,45.5045667],[-73.558536,45.5046527]]],
    "refs": [[-73.5577208,45.5048885],[-73.5577503,45.5048527],[-73.5577798,45.5048168],[-73.5578094,45.504781],[-73.5578389,45.5047451],[-73.5578684,45.5047093],[-73.557898,45.5046734]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#b6b1a6",
    "trim": "#c6c1b6",
    "shade": "#8f8c85",
    "patina": "#65857b",
    "column": "#d4d1ca",
    "glass": "#3b4448",
    "copper": "#93b8a8",
    "relief": "#a5825a",
    "gild": "#8a6b48",
    "door": "#3f3a36",
    "roof": "#8f8b83"
  },
  "dark": {
    "stone": "#63676e",
    "trim": "#6b7077",
    "shade": "#4c5057",
    "patina": "#38504f",
    "column": "#737981",
    "glass": "#c4a063",
    "copper": "#4a6768",
    "relief": "#6a5a4a",
    "gild": "#554433",
    "door": "#25262a",
    "roof": "#4e5259"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Historic seat of the Bank of Montreal (1847, rebuilt behind its front by McKim, Mead & White in 1905): six tall Corinthian columns and a pediment with golden-brown sculpture, a high attic behind them, and a broad low copper dome on a stone drum. The capitals, the relief in the pediment and the cresting of the attic are simplified. The sides stand against other buildings and are plain. The bank tower next door is not part of the model. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
