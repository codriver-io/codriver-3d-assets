// Pont de Tolbiac, Paris. Dimensions and their evidence: docs/3d-top-cities-pont-de-tolbiac.md
export const SPEC = {
  "id": "pont-de-tolbiac",
  "name": "Pont de Tolbiac",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.3815,
    48.8337
  ],
  "height": 9.4,
  "padM": 30,
  "nearM": 900,
  "frontageBearing": 320,
  "centre": [
    -32,
    85
  ],
  "axisDeg": -40,
  "footprintless": true,
  "belowGradeM": 8.9
};
export const PALETTES = {
  "light": {
    "asphalt": "#5b6166",
    "walk": "#aaa79e",
    "stone": "#c8b99f",
    "trim": "#d9ceb8",
    "ring": "#cdbfa6",
    "shade": "#8b8069",
    "lampIron": "#47504c",
    "lamp": "#e6e0c8"
  },
  "dark": {
    "asphalt": "#323436",
    "walk": "#5e5a54",
    "stone": "#6e6454",
    "trim": "#776f62",
    "ring": "#716758",
    "shade": "#4c4538",
    "lampIron": "#272b28",
    "lamp": "#ffd992"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The stone bridge between the new library quarter and Bercy (1882): five wide elliptical arches with toothed stone rings on round-ended piers, below a plain stone parapet. The memorial to the Free French aircrew is left out. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
