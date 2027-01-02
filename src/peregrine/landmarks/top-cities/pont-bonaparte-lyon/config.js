// Pont Bonaparte, Lyon. Dimensions and their evidence: docs/3d-top-cities-pont-bonaparte-lyon.md
export const SPEC = {
  "id": "pont-bonaparte-lyon",
  "name": "Pont Bonaparte",
  "kind": "bridge",
  "ready": true,
  "origin": [
    4.828695,
    45.759469
  ],
  "height": 13.2,
  "padM": 80,
  "frontageBearing": 203,
  "belowGradeM": 9.7
};
export const PALETTES = {
  "light": {
    "stone": "#d3ccbd",
    "trim": "#e2dccf",
    "soffit": "#a49c8f",
    "arcade": "#6f685d",
    "walk": "#b5b0a6",
    "kerb": "#d8d4c9",
    "asphalt": "#5c5f62",
    "paint": "#dcdcd6",
    "mast": "#dcdedb",
    "lamp": "#ece7d2"
  },
  "dark": {
    "stone": "#6f6a60",
    "trim": "#7c776c",
    "soffit": "#4a4540",
    "arcade": "#37332e",
    "walk": "#5a5853",
    "kerb": "#6d6b66",
    "asphalt": "#2b2f34",
    "paint": "#8d9092",
    "mast": "#74777a",
    "lamp": "#ffd591"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The bridge between Bellecour and the cathedral of Saint-Jean, rebuilt from 1946 to 1950 as three arches of reinforced concrete clad in Hauteville stone. The model shows the wide middle arch, the two smaller side arches, the tall pointed pier heads that rise through the parapet and the parapet on its row of small arches. Arch rise, cornice and lamp masts are estimated from photographs; the curved corners at the quays are reduced to pedestals. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
