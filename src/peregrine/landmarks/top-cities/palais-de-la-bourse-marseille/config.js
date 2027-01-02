// Palais de la Bourse, Marseille. Dimensions and their evidence: docs/3d-top-cities-palais-de-la-bourse-marseille.md
export const SPEC = {
  "id": "palais-de-la-bourse-marseille",
  "name": "Palais de la Bourse",
  "kind": "building",
  "ready": true,
  "origin": [
    5.37528,
    43.29611
  ],
  "height": 33.3,
  "padM": 50,
  "nearM": 650,
  "frontageBearing": 155,
  "centre": [
    10.61,
    -1.98
  ],
  "axisDeg": -25,
  "terrainPad": {"rings":[[[5.3749556,43.2963242],[5.375497,43.2965079],[5.3758402,43.2959722],[5.3757563,43.2959437],[5.3757804,43.2959063],[5.3754068,43.2957794],[5.3753827,43.2958169],[5.3752988,43.2957884]]],"refs":[[5.3758329,43.2958943],[5.3750046,43.2961882]],"datum":"median","featherM":8}
};
export const PALETTES = {
  "light": {
    "stone": "#d3ccb8",
    "trim": "#dfd9ca",
    "glass": "#4f5d66",
    "roof": "#85878a",
    "iron": "#3d4142",
    "skylight": "#c0c9cb",
    "shade": "#9c8f76",
    "clock": "#eef0ec"
  },
  "dark": {
    "stone": "#63625b",
    "trim": "#696966",
    "glass": "#c89c5c",
    "roof": "#393938",
    "iron": "#1d2023",
    "skylight": "#5a626c",
    "shade": "#49463f",
    "clock": "#f3e6c0"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The exchange and chamber of commerce on La Canebière: a rusticated ground floor with five arches, a deep loggia of ten giant Corinthian columns, an attic with roundels and a clock under the city arms, and behind it a hipped zinc roof with the long glazed lantern of the great hall. The arms, the sea figures, the statues in the niches and the reliefs are plain silhouettes. The inscription, the names on the roundels, flags and railings are left out. The back and side fronts are set out as a regular order of arches and hooded windows; no close photograph of them was found. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
