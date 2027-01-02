// Temple d'Auguste et de Livie, Vienne. Dimensions and their evidence: docs/3d-top-cities-temple-auguste-et-livie-vienne.md
export const SPEC = {
  "id": "temple-auguste-et-livie-vienne",
  "name": "Temple d'Auguste et de Livie",
  "kind": "building",
  "ready": true,
  "origin": [4.8742, 45.5255],
  "height": 18.1,
  "padM": 32,
  "frontageBearing": 90,
  "terrainPad": {
    "rings": [
      [
        [4.8741062, 45.5255392],
        [4.8741383, 45.5255617],
        [4.8742691, 45.525562],
        [4.8744, 45.5255624],
        [4.8744505, 45.5255609],
        [4.8744826, 45.5255384],
        [4.8744836, 45.5254171],
        [4.8744515, 45.5253869],
        [4.8744007, 45.5253851],
        [4.8742698, 45.5253848],
        [4.874139, 45.5253844],
        [4.8741069, 45.5254069]
      ]
    ],
    "datum": "median",
    "featherM": 20,
    "refs": [
      [4.8744505, 45.5255609],
      [4.8744007, 45.5253851]
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cbc2b0",
    "relief": "#b9ac93",
    "base": "#b5aa98",
    "paving": "#c2b8a5",
    "cella": "#c8b089",
    "pale": "#c8b089",
    "tile": "#7f6353",
    "void": "#3a332b"
  },
  "dark": {
    "stone": "#6e6656",
    "relief": "#5e5545",
    "base": "#5b5447",
    "paving": "#5f594c",
    "cella": "#695b43",
    "pale": "#695b43",
    "tile": "#43332b",
    "void": "#1a1714"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Roman temple of Vienne, begun in the last decades of the first century BC and dedicated to Augustus and then Livia. The model shows its podium and front stairs, the sixteen fluted Corinthian columns, the solid back wall with its pilasters, the rebuilt cella, the entablature on modillions, both pediments and the tile roof. The capitals are turned shapes with a square abacus, not carved leaves. The wear of the stone and the holes of the lost bronze letters are not shown. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
