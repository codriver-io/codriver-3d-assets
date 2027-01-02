// Pont d’Austerlitz, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-d-austerlitz.md
export const SPEC = {
  "id": "pont-d-austerlitz",
  "name": "Pont d’Austerlitz",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.3657,
    48.8447
  ],
  "height": 9.4,
  "padM": 30,
  "nearM": 900,
  "frontageBearing": 319.5,
  "centre": [
    24,
    -26
  ],
  "axisDeg": -40.5,
  "footprintless": true,
  "belowGradeM": 10.4
};
export const PALETTES = {
  "light": {
    "asphalt": "#5b6166",
    "walk": "#aaa79e",
    "stone": "#a9a294",
    "trim": "#d6cfbf",
    "ring": "#c5bdab",
    "shade": "#77705f",
    "carving": "#77726a",
    "lampIron": "#47504c",
    "lamp": "#e6e0c8"
  },
  "dark": {
    "asphalt": "#323436",
    "walk": "#5e5a54",
    "stone": "#5d574e",
    "trim": "#767065",
    "ring": "#6c665b",
    "shade": "#413c32",
    "carving": "#413e38",
    "lampIron": "#272b28",
    "lamp": "#ffd992"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The wide stone bridge between the Jardin des plantes and the Bastille side: five equal flat arches with tall pale voussoirs and a dark carved trophy on each pier (rebuilt 1854, widened 1885). The trophies are simple carved shapes without the names of the officers. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
