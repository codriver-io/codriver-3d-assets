// Pont de Sully, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-de-sully.md
export const SPEC = {
  "id": "pont-de-sully",
  "name": "Pont de Sully",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.3588,
    48.8501
  ],
  "height": 6.7,
  "padM": 30,
  "nearM": 900,
  "frontageBearing": 335.4,
  "centre": [
    -62,
    37
  ],
  "axisDeg": -24.6,
  "footprintless": true,
  "belowGradeM": 8.6
};
export const PALETTES = {
  "light": {
    "asphalt": "#5b6166",
    "walk": "#aaa79e",
    "iron": "#5f7a63",
    "arch": "#5f7a63",
    "stone": "#cbc2ae",
    "trim": "#d8d0be",
    "shade": "#59645a",
    "lampIron": "#47504c",
    "lamp": "#e6e0c8"
  },
  "dark": {
    "asphalt": "#323436",
    "walk": "#5e5a54",
    "iron": "#344234",
    "arch": "#344234",
    "stone": "#70695c",
    "trim": "#777065",
    "shade": "#313630",
    "lampIron": "#272b28",
    "lamp": "#ffd992"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Two bridges in one line over the tip of the Île Saint-Louis (1877): three wide green iron arches slanting across the main river, and one iron arch between two small stone ones over the narrow arm. The small square between the two arms stays with the map. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
