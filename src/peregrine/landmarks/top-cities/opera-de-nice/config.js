// Opéra de Nice, Nice. Dimensions and their evidence: docs/3d-top-cities-opera-de-nice.md
export const SPEC = {
  "id": "opera-de-nice",
  "name": "Opéra de Nice",
  "kind": "building",
  "ready": true,
  "origin": [
    7.272514,
    43.695458
  ],
  "height": 32.5,
  "padM": 45,
  "nearM": 600,
  "frontageBearing": 357,
  "centre": [
    -1.5,
    0
  ],
  "axisDeg": -3,
  "terrainPad": {"rings":[[[7.2722605,43.6956947],[7.272655,43.6957096],[7.2727012,43.6957078],[7.2727396,43.6956921],[7.2727616,43.6956642],[7.2727634,43.6956391],[7.2726968,43.69522],[7.272296,43.6952049]]],"refs":[[7.2724752,43.6957361],[7.2726247,43.6957328]],"datum":"median","featherM":15}
};
export const PALETTES = {
  "light": {
    "stone": "#f1ede4",
    "trim": "#f8f5ee",
    "glass": "#6a7a80",
    "pink": "#dcae9c",
    "ochre": "#c17f69",
    "shade": "#8f877a",
    "gold": "#b8954e",
    "green": "#7d9685",
    "iron": "#4a5652",
    "zinc": "#a4a8a8"
  },
  "dark": {
    "stone": "#6e7074",
    "trim": "#73757a",
    "glass": "#dcb06a",
    "pink": "#675553",
    "ochre": "#5b3e38",
    "shade": "#434241",
    "gold": "#564929",
    "green": "#3b4a46",
    "iron": "#232a2b",
    "zinc": "#4d5259"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "White and rose opera house between the old town and the sea: six rose columns and an open loggia with four statues between two pavilions with round-headed crests, a rounded corner, a shallow dome over the hall and a gabled stage tower towards the quay. Statues, medallions and the carved crests are plain silhouettes. Lettering, flags, posters and lamps are left out. The quay is 1.4 m higher than the entrance, so in the 3D world the foot of the sea front is covered. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};
