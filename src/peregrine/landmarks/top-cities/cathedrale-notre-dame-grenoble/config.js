// Cathédrale Notre-Dame de Grenoble, Grenoble. Dimensions and their evidence: docs/3d-top-cities-cathedrale-notre-dame-grenoble.md
export const SPEC = {
  "id": "cathedrale-notre-dame-grenoble",
  "name": "Cathédrale Notre-Dame de Grenoble",
  "kind": "building",
  "ready": true,
  "origin": [5.7322, 45.1925],
  "height": 34.35,
  "padM": 60,
  "frontageBearing": 298.5,
  "terrainPad": {
    "rings": [
      [
        [5.7315762, 45.1926376],
        [5.7315856, 45.1926535],
        [5.7316634, 45.1927234],
        [5.7317413, 45.1927933],
        [5.7318382, 45.1928448],
        [5.7319351, 45.1928964],
        [5.7319801, 45.1928964],
        [5.7320817, 45.1928574],
        [5.7321943, 45.1928041],
        [5.7323068, 45.1927509],
        [5.732438, 45.1926883],
        [5.7324474, 45.1926724],
        [5.732454, 45.1925885],
        [5.7324606, 45.1925047],
        [5.7324672, 45.1924208],
        [5.7324519, 45.192383],
        [5.7324107, 45.1923573],
        [5.7323159, 45.1923329],
        [5.7321332, 45.1923613],
        [5.7320805, 45.1923785],
        [5.7319827, 45.1924198],
        [5.731885, 45.1924611],
        [5.7317852, 45.1925147],
        [5.7316854, 45.1925682],
        [5.7315856, 45.1926217]
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cbc6ba",
    "trim": "#dcd6c6",
    "brick": "#a08672",
    "arch": "#8a6a55",
    "tile": "#a5694f",
    "plaster": "#dfbea6",
    "dark": "#33302e",
    "louvre": "#3d3630",
    "glass": "#566470",
    "dial": "#1f2124",
    "gold": "#d3a63f",
    "door": "#6b3b2c"
  },
  "dark": {
    "stone": "#696660",
    "trim": "#7a756a",
    "brick": "#53453a",
    "arch": "#47362b",
    "tile": "#55362a",
    "plaster": "#75685a",
    "dark": "#a67f4c",
    "louvre": "#25201d",
    "glass": "#d2a767",
    "dial": "#2b2620",
    "gold": "#c39a3c",
    "door": "#38201a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The cathedral of Grenoble on Place Notre-Dame. The model shows the bell tower of the thirteenth century with its great porch, clock and three storeys of brick openings, the pink house with a flamboyant Gothic doorway beside it, the long tiled nave and its aisles, and the church of Saint-Hugues with its brick gable and low porch. No photograph shows the courtyard side, the choir or the north side, so their windows are evenly spaced guesses under roofs measured on LiDAR. The iron cross on the tower is estimated from photographs. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
