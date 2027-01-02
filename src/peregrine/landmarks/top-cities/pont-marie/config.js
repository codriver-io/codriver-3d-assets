// Pont Marie, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-marie.md
export const SPEC = {
  "id": "pont-marie",
  "name": "Pont Marie",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.3574,
    48.8527
  ],
  "height": 7.9,
  "padM": 30,
  "nearM": 900,
  "frontageBearing": 299.5,
  "centre": [
    0,
    -17
  ],
  "axisDeg": -60.5,
  "footprintless": true,
  "belowGradeM": 9.8
};
export const PALETTES = {
  "light": {
    "asphalt": "#5b6166",
    "walk": "#aaa79e",
    "stone": "#c9c1ae",
    "trim": "#d6cebc",
    "ring": "#c2b9a5",
    "shade": "#8d8778",
    "moss": "#85846c",
    "lampIron": "#47504c",
    "lamp": "#e6e0c8"
  },
  "dark": {
    "asphalt": "#323436",
    "walk": "#5e5a54",
    "stone": "#6f685c",
    "trim": "#766f64",
    "ring": "#6b6457",
    "shade": "#4e4940",
    "moss": "#494739",
    "lampIron": "#272b28",
    "lamp": "#ffd992"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "One of the oldest bridges of Paris (1635), from the Marais to the Île Saint-Louis: five round stone arches, each a little different, pointed cutwaters with mossy caps and an empty niche over every pier. Single stones are not drawn. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
