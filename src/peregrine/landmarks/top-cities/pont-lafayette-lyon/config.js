// Pont Lafayette, Lyon. Dimensions and their evidence: docs/3d-top-cities-pont-lafayette-lyon.md
export const SPEC = {
  "id": "pont-lafayette-lyon",
  "name": "Pont Lafayette",
  "kind": "bridge",
  "ready": true,
  "origin": [
    4.839842,
    45.763556
  ],
  "height": 11.4,
  "padM": 115,
  "frontageBearing": 179,
  "belowGradeM": 9.8
};
export const PALETTES = {
  "light": {
    "steel": "#8a8a9f",
    "shade": "#6f6e80",
    "post": "#9fb9c2",
    "rail": "#c6d6de",
    "stone": "#d6cebd",
    "trim": "#e6dfd0",
    "niche": "#b3a995",
    "fig": "#f0ebdf",
    "walk": "#a2796d",
    "kerb": "#cbc7bc",
    "asphalt": "#5a5e62",
    "paint": "#dcdcd6",
    "mast": "#dfe2e1",
    "lamp": "#e9e4cf"
  },
  "dark": {
    "steel": "#454556",
    "shade": "#31313d",
    "post": "#4f5f69",
    "rail": "#65717b",
    "stone": "#6e695f",
    "trim": "#7b766b",
    "niche": "#544e47",
    "fig": "#8a857a",
    "walk": "#4f3f3d",
    "kerb": "#64625e",
    "asphalt": "#2b2f34",
    "paint": "#8d9092",
    "mast": "#74797c",
    "lamp": "#ffd591"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The steel arch bridge of 1888 to 1890 over the Rhône, in line with the cours Lafayette. The model shows its three flat arches of violet-grey steel with their close rows of posts, the pale blue cast railings, and the two stone piers whose rounded heads carry reclining allegories of the Rhône and the Saône in niches, under small balconies with flagpoles. The sculpted groups are reduced to a seated figure and an animal in rounded masses; the coats of arms, the flags and the trolleybus wires are left out. The number of inner ribs is estimated. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
