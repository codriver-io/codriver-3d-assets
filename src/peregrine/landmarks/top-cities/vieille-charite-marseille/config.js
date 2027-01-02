// Vieille Charité, Marseille. Dimensions and their evidence: docs/3d-top-cities-vieille-charite-marseille.md
export const SPEC = {
  "id": "vieille-charite-marseille",
  "name": "Vieille Charité",
  "kind": "building",
  "ready": true,
  "origin": [
    5.36797,
    43.30062
  ],
  "height": 27,
  "padM": 75,
  "nearM": 650,
  "frontageBearing": 189,
  "centre": [
    0,
    0
  ],
  "axisDeg": 9,
  "terrainPad": {"rings":[[[5.3675638,43.3011307],[5.3682697,43.3010493],[5.3683939,43.3009713],[5.368446,43.300889],[5.3682656,43.3000603],[5.3678462,43.3001086],[5.3678783,43.3002558],[5.3677686,43.3002685],[5.3677405,43.3001398],[5.3675528,43.3001615],[5.3675514,43.3001553],[5.3673564,43.3001778]]],"refs":[[5.36797,43.30062],[5.3680339,43.3003398]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "stone": "#dcbfa9",
    "trim": "#e3d0b5",
    "plain": "#d7b69f",
    "shade": "#8a705a",
    "glass": "#56616a",
    "roof": "#b47a59",
    "dome": "#c9bfb1",
    "iron": "#3f4243"
  },
  "dark": {
    "stone": "#675e5a",
    "trim": "#6b6660",
    "plain": "#655954",
    "shade": "#a47a4c",
    "glass": "#c79a5a",
    "roof": "#553c2f",
    "dome": "#5e5e5e",
    "iron": "#1e2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The old almshouse of the Panier quarter: three storeys of open arcades in pink and cream stone round a long courtyard, closed to the streets by plain walls, with Pierre Puget’s oval domed chapel behind a columned porch in the middle. The galleries are recesses 1.6 m deep, not walkable vaults. The ground is the level of the courtyard; the streets outside fall by up to 6 m on the west side and are not modelled. The pelicans of the pediment are plain relief. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
