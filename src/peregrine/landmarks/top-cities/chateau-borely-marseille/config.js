// Château Borély, Marseille. Dimensions and their evidence: docs/3d-top-cities-chateau-borely-marseille.md
export const SPEC = {
  "id": "chateau-borely-marseille",
  "name": "Château Borély",
  "kind": "building",
  "ready": true,
  "origin": [
    5.38202,
    43.25738
  ],
  "height": 19,
  "padM": 45,
  "nearM": 600,
  "frontageBearing": 336,
  "centre": [
    -3,
    3.4
  ],
  "axisDeg": -24,
  "terrainPad": {"rings":[[[5.3816882,43.2573591],[5.3821705,43.2575155],[5.3822778,43.2573398],[5.3817955,43.2571834]]],"refs":[[5.3819128,43.2574644],[5.3820532,43.2572346]],"datum":"median","featherM":10}
};
export const PALETTES = {
  "light": {
    "stone": "#dccbad",
    "trim": "#e5d8bd",
    "glass": "#949c9e",
    "roof": "#5e5152",
    "tile": "#6c5d5b"
  },
  "dark": {
    "stone": "#695e4a",
    "trim": "#6b6353",
    "glass": "#d2a866",
    "roof": "#2c282b",
    "tile": "#433c37"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The eighteenth-century country house of the Borély family in its park by the sea: a long ochre stone block with a pillared porch, balcony and carved pediment in the middle of both fronts, and a balustrade hiding dark hipped roofs. The carved pediment relief is plain rounded shapes, not a copy. The park, the basin, the chapel and the outbuildings of the forecourt stay as mapped. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
