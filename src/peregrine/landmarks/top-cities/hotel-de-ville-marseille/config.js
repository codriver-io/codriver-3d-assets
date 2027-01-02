// Hôtel de Ville de Marseille, Marseille. Dimensions and their evidence: docs/3d-top-cities-hotel-de-ville-marseille.md
export const SPEC = {
  "id": "hotel-de-ville-marseille",
  "name": "Hôtel de Ville de Marseille",
  "kind": "building",
  "ready": true,
  "origin": [
    5.37,
    43.29625
  ],
  "height": 26.6,
  "padM": 40,
  "nearM": 600,
  "frontageBearing": 170,
  "centre": [
    -7.39,
    -9.57
  ],
  "axisDeg": -9.5,
  "terrainPad": {"rings":[[[5.3696717,43.2963873],[5.3698544,43.2964095],[5.3698378,43.2964812],[5.3699377,43.2964934],[5.3699542,43.2964217],[5.37011,43.2964406],[5.3701489,43.2962714],[5.3700296,43.2962568],[5.3700322,43.2962453],[5.3698326,43.2962211],[5.3698299,43.2962326],[5.3697107,43.296218]]],"refs":[[5.3696816,43.2962354],[5.3701686,43.2962947]],"datum":"median","featherM":8}
};
export const PALETTES = {
  "light": {
    "stone": "#d9c3ae",
    "trim": "#e2d3c0",
    "panel": "#dfcfb8",
    "glass": "#586670",
    "roof": "#a9785e",
    "door": "#5a4234"
  },
  "dark": {
    "stone": "#66605c",
    "trim": "#6a6766",
    "panel": "#666053",
    "glass": "#cfa262",
    "roof": "#543c30",
    "door": "#2a201c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The seventeenth-century town hall on the north quay of the Vieux-Port: a pinkish stone block with two pedimented wings, a middle with a columned door and a long balcony, and a bridge room over the street behind that joins it to the pavilion next door. The royal bust, the coat of arms and the trophies of flags over the balcony are plain faceted relief, not copies. Flags, bollards and lettering are left out. The pavilion behind the street, which the map draws in one outline with the town hall, is a plain volume with regular windows. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
