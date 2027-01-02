// Observatoire de Paris, Paris. Dimensions and their evidence: docs/3d-top-cities-observatoire-de-paris.md
export const SPEC = {
  "id": "observatoire-de-paris",
  "name": "Observatoire de Paris",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3365,
    48.8363
  ],
  "height": 35.95,
  "padM": 20,
  "nearM": 700,
  "frontageBearing": 0,
  "centre": [
    0,
    -15
  ],
  "axisDeg": 0
};
export const PALETTES = {
  "light": {
    "stone": "#cfc1a0",
    "trim": "#dacfb4",
    "base": "#b7a98a",
    "shade": "#aea181",
    "roof": "#a7a59d",
    "white": "#e6e8e6",
    "copper": "#6a7d73",
    "door": "#54504a",
    "paving": "#b9b19c",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#726855",
    "trim": "#78705f",
    "base": "#655b49",
    "shade": "#605744",
    "roof": "#5c5953",
    "white": "#8d9296",
    "copper": "#3a443d",
    "door": "#2e2b27",
    "paving": "#666053",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The oldest working observatory building (Claude Perrault, 1672), set on the Paris meridian: a tall stone block with octagonal corner towers, the white dome of the Arago telescope on the east tower, small copper domes on the roof and low nineteenth-century wings. The instruments, aerials and roof cabins are reduced to the shapes that can be seen from the avenues. Trees and the garden stay with the base map. Cityscape: verified. Full 3D world: verified."
};
