// Place des Vosges, Paris. Dimensions and their evidence: docs/3d-top-cities-place-des-vosges.md
export const SPEC = {
  "id": "place-des-vosges",
  "name": "Place des Vosges",
  "kind": "building",
  "ready": true,
  "origin": [
    2.36555,
    48.85565
  ],
  "height": 26,
  "padM": 112,
  "nearM": 600,
  "frontageBearing": 194.8,
  "axisDeg": 14.8
};
export const PALETTES = {
  "light": {
    "brick": "#b77458",
    "stone": "#d9cdb3",
    "shade": "#a79a84",
    "slate": "#5f6871",
    "joinery": "#e4dfd2",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "brick": "#653f2f",
    "stone": "#776f5f",
    "shade": "#5c5346",
    "slate": "#34383c",
    "joinery": "#837e74",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The oldest planned square of Paris (1605–1612): thirty-six houses of brick and pale stone over a continuous arcade, each with its own steep slate roof, and the taller King’s and Queen’s pavilions facing each other across the garden. Only the front range of each house is modelled (about 10 m deep); the back wings stay with the base map. All houses share one window rhythm, although a few real ones differ. The garden, its trees, fountains and the statue of Louis XIII are not modelled. Cityscape: verified. Full 3D world: verified."
};
