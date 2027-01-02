// Pont Wilson, Lyon. Dimensions and their evidence: docs/3d-top-cities-pont-wilson-lyon.md
export const SPEC = {
  "id": "pont-wilson-lyon",
  "name": "Pont Wilson",
  "kind": "bridge",
  "ready": true,
  "origin": [
    4.839306,
    45.760068
  ],
  "height": 11.0,
  "padM": 120,
  "frontageBearing": 184,
  "belowGradeM": 10.3
};
export const PALETTES = {
  "light": {
    "stone": "#cfc8b8",
    "ring": "#e3ddd0",
    "soffit": "#a49d8f",
    "shade": "#7f796d",
    "walk": "#a5786a",
    "kerb": "#cbc7bc",
    "asphalt": "#5a5e62",
    "paint": "#dcdcd6",
    "mast": "#dfe2e1",
    "lamp": "#e9e4cf"
  },
  "dark": {
    "stone": "#69655c",
    "ring": "#7d796f",
    "soffit": "#4b4842",
    "shade": "#38352f",
    "walk": "#50403d",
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
  "note": "The white stone-faced arch bridge of 1918 over the Rhône, rebuilt in 1948 after the war. The model shows its four flat river arches with voussoir rings, the small round arches that open the spandrels beside each pier, the paired columns standing on rounded cutwaters, the massive bank pier with its extra arch over the quay, and the stone balustrade on a corbelled cornice. The column capitals are plain, the balusters are square, and the floodlights on the cutwaters are left out. The first arch by the Presqu’île is partly hidden by the quay in the photographs, so its spandrels are assumed to match the others. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};
