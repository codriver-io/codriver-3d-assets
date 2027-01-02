// Opéra de Toulon, Toulon. Dimensions and their evidence: docs/3d-top-cities-opera-de-toulon.md
export const SPEC = {
  "id": "opera-de-toulon",
  "name": "Opéra de Toulon",
  "kind": "building",
  "ready": true,
  "origin": [
    5.9325,
    43.1243
  ],
  "height": 31.4,
  "padM": 45,
  "nearM": 600,
  "frontageBearing": 195,
  "centre": [
    2,
    -15
  ],
  "axisDeg": 15,
  "terrainPad": {"rings":[[[5.9324792,43.1247934],[5.9328097,43.1247287],[5.9326173,43.1242046],[5.932603,43.1242074],[5.93258,43.124145],[5.9325575,43.1241494],[5.9325399,43.1241016],[5.9322831,43.1241518],[5.9323006,43.1241996],[5.9322781,43.124204],[5.932301,43.1242664],[5.9322867,43.1242692]]],"refs":[[5.9322815,43.1241196],[5.9324582,43.1240803]],"datum":"median","featherM":7}
};
export const PALETTES = {
  "light": {
    "stone": "#dcc9a0",
    "trim": "#e8dcc0",
    "glass": "#59666c",
    "pink": "#cfa392",
    "shade": "#8d7c62",
    "gold": "#c9a24e",
    "green": "#7fa18c",
    "tile": "#bb8262",
    "zinc": "#a7afb2",
    "iron": "#2c302e",
    "gate": "#3a423d"
  },
  "dark": {
    "stone": "#676255",
    "trim": "#6d6c66",
    "glass": "#dcae62",
    "pink": "#61504d",
    "shade": "#423d34",
    "gold": "#5e4f29",
    "green": "#3c4f4a",
    "tile": "#584034",
    "zinc": "#4e565e",
    "iron": "#151818",
    "gate": "#1a201f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The largest provincial opera house of its time, in cream stone: an arched porch and a loggia with rose columns between two figure niches on the square, a tiled gable and a high curved stage roof behind, and six statues along the back front. Muses, seated figures and the group over the front are plain silhouettes. Posters, banners and lettering are left out. The land rises almost 3 m towards the back; there the model has a taller plain base, which the ground covers in the 3D world. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
