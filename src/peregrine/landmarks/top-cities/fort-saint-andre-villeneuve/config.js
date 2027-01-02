// Fort Saint-André, Villeneuve-lès-Avignon. Dimensions and their evidence: docs/3d-top-cities-fort-saint-andre-villeneuve.md
export const SPEC = {
  "id": "fort-saint-andre-villeneuve",
  "name": "Fort Saint-André",
  "kind": "building",
  "ready": true,
  "origin": [
    4.8009,
    43.9662
  ],
  "height": 35.4,
  "belowGradeM": 2.5,
  "padM": 160,
  "nearM": 900,
  "frontageBearing": 180,
  "terrainPad": {"rings":[[[4.8004182,43.9654454],[4.8004557,43.9654095],[4.8005006,43.9653556],[4.8005755,43.965352],[4.8006429,43.9653735],[4.8006878,43.9653376],[4.8007502,43.9653196],[4.8008251,43.9653466],[4.8008501,43.9654095],[4.8014616,43.9656233],[4.8021044,43.9658272],[4.8026461,43.9660688],[4.8027422,43.9662],[4.8027472,43.9662575],[4.8024689,43.9663473],[4.8023815,43.9664964],[4.8023603,43.9667605],[4.8021731,43.9668073],[4.802017,43.966969],[4.8017861,43.9670013],[4.801574,43.9670741],[4.8013992,43.9662]]],"refs":[[4.800925,43.9653196],[4.8009063,43.9652927]],"datum":"median","featherM":30}
};
export const PALETTES = {
  "light": {
    "stone": "#d3c6a8",
    "trim": "#ddd1b7",
    "plaster": "#d8ccb4",
    "tile": "#b9805d",
    "grass": "#8b9068",
    "shade": "#666f4a",
    "scrub": "#b3ac8c",
    "rock": "#b0a68f",
    "deck": "#c2b79e",
    "glass": "#4b4a46",
    "dark": "#3e3a35"
  },
  "dark": {
    "stone": "#636159",
    "trim": "#686661",
    "plaster": "#66645f",
    "tile": "#573f31",
    "grass": "#3e4231",
    "shade": "#303627",
    "scrub": "#4e4c3b",
    "rock": "#53514c",
    "deck": "#5b5a54",
    "glass": "#c99a55",
    "dark": "#1d1c1c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Fourteenth-century royal fortress on a hill opposite Avignon: a long crenellated wall climbing in steps from a gate between two great round-fronted towers to a lone round tower, with an abbey and gardens inside. The slope outside the walls is a short bank of its own; in the 3D world the real hill stands there. The eastern wall stands on the edge of the rock. Gardens, most trees, ruins and small houses are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
