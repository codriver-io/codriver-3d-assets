// Fort Carré, Antibes. Dimensions and their evidence: docs/3d-top-cities-fort-carre-antibes.md
export const SPEC = {
  "id": "fort-carre-antibes",
  "name": "Fort Carré",
  "kind": "building",
  "ready": true,
  "origin": [
    7.127222,
    43.590278
  ],
  "height": 29,
  "padM": 75,
  "nearM": 800,
  "frontageBearing": 180,
  "terrainPad": {"rings":[[[7.1274874,43.5908439],[7.1275383,43.5905161],[7.1274763,43.5904846],[7.1275569,43.5903633],[7.1275941,43.5903903],[7.1279352,43.5901657],[7.1274949,43.5901522],[7.1274874,43.590013],[7.1273646,43.5900759],[7.127036,43.5898288],[7.1270087,43.5901747],[7.1270682,43.5902097],[7.1269988,43.590296],[7.1269553,43.5902816],[7.1265647,43.590534],[7.1270409,43.5905295],[7.1270918,43.5904756],[7.1272344,43.5905295],[7.1272096,43.5906014]]],"refs":[[7.127346,43.5898827],[7.1271228,43.589757]],"datum":"median","featherM":15}
};
export const PALETTES = {
  "light": {
    "stone": "#c1b296",
    "upper": "#cdb896",
    "trim": "#ddd0b8",
    "deck": "#c4ab8b",
    "tile": "#b6876b",
    "dark": "#5b5046"
  },
  "dark": {
    "stone": "#56534f",
    "upper": "#625645",
    "trim": "#686662",
    "deck": "#5c544a",
    "tile": "#5a4234",
    "dark": "#2b2725"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Star-shaped fort on its wooded hill over the harbour: four sharp bastions with steep leaning walls and a round cordon, joined to a broad round tower with a tiled roof and an open court in the middle. The hill itself is not modelled: the walls show their full height down to the lowest foot on the flat map, and nearly so in the 3D world. Trees, paths, the war memorial and the outer wall by the sea are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
