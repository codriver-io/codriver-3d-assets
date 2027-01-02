// Pont de la Guillotière, Lyon. Dimensions and their evidence: docs/3d-top-cities-pont-de-la-guillotiere.md
export const SPEC = {
  "id": "pont-de-la-guillotiere",
  "name": "Pont de la Guillotière",
  "kind": "bridge",
  "ready": true,
  "origin": [
    4.8382495,
    45.7566977
  ],
  "height": 9.9,
  "padM": 120,
  "frontageBearing": 203,
  "belowGradeM": 11.1
};
export const PALETTES = {
  "light": {
    "asphalt": "#5a5e62",
    "walk": "#a2796d",
    "kerb": "#c9c6bd",
    "girder": "#9abfbb",
    "shade": "#93aaa7",
    "rail": "#dfe6e4",
    "pier": "#b6ada0",
    "mast": "#e4e6e4",
    "lamp": "#e9e4cf",
    "paint": "#dcdcd6"
  },
  "dark": {
    "asphalt": "#2b2f34",
    "walk": "#4f3f3d",
    "kerb": "#63625f",
    "girder": "#5b6d70",
    "shade": "#333e42",
    "rail": "#74797c",
    "pier": "#5d5852",
    "mast": "#74797c",
    "lamp": "#ffd591",
    "paint": "#8d9092"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The oldest crossing of the Rhône in Lyon, in its present form of 1953 to 1958: a wide, very flat road bridge of three spans between the Presqu’île and the Guillotière district. The model shows the pale blue-green haunched girders, the two low stone piers with pointed ends, the railings and the tall lamp masts. The number of girders and the shape of their brackets are estimated; the splayed corners at the quays are not modelled. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
