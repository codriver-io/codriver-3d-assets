// Pont au Change, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-au-change.md
export const SPEC = {
  "id": "pont-au-change",
  "name": "Pont au Change",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.3467,
    48.8567
  ],
  "height": 6,
  "padM": 80,
  "frontageBearing": 292,
  "belowGradeM": 7
};
export const PALETTES = {
  "light": {
    "stone": "#cfc4ab",
    "trim": "#e4dcc9",
    "masonry": "#cfc4ab",
    "ring": "#e4dcc9",
    "panel": "#aaa18e",
    "soffit": "#aaa18e",
    "walk": "#b3afa6",
    "asphalt": "#585c60",
    "paint": "#dcdcd6",
    "iron": "#3f4a48",
    "lamp": "#e8e0c4"
  },
  "dark": {
    "stone": "#6e6859",
    "trim": "#7b7565",
    "masonry": "#6e6859",
    "ring": "#7b7565",
    "panel": "#4b453f",
    "soffit": "#4b453f",
    "walk": "#565550",
    "asphalt": "#2b2f34",
    "paint": "#8d9092",
    "iron": "#1d2423",
    "lamp": "#ffd591"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local flat-map y=0 is the level of the quay streets; the carriageway is 0.1 m proud at both mouths with a 0.5 m hump. River about 8.7 m below; piers run to 9.6 m below. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The three stone arches between the Conciergerie and the Place du Châtelet, rebuilt in 1858 to 1860. Each pier carries a carved wreath above a rounded cutwater, under a long stone balustrade. The wreaths are left without the imperial letter. Arch rise, cutwaters, cornice and lamp posts are estimated from photographs. The bridge still has to be fitted to the roads. Cityscape: not tested yet. Full 3D world: not tested yet."
};
