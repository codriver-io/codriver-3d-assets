// Palais Brongniart, Paris. Dimensions and their evidence: docs/3d-top-cities-palais-brongniart.md
export const SPEC = {
  "id": "palais-brongniart",
  "name": "Palais Brongniart",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3414,
    48.86915
  ],
  "height": 31.8,
  "padM": 18,
  "nearM": 700,
  "frontageBearing": 107.5,
  "centre": [
    -2.4,
    1.2
  ],
  "axisDeg": 17.5
};
export const PALETTES = {
  "light": {
    "stone": "#cdc1a5",
    "wall": "#bcae90",
    "trim": "#d8cdb4",
    "base": "#b3a68b",
    "figure": "#c4b89c",
    "roof": "#717a80",
    "zinc": "#8b9399",
    "copper": "#77908a",
    "skylight": "#9db1b8",
    "door": "#4f4a43",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#716857",
    "wall": "#a07f4c",
    "trim": "#776f5f",
    "base": "#625a4a",
    "figure": "#6c6353",
    "roof": "#3e4244",
    "zinc": "#4c4f51",
    "copper": "#414e49",
    "skylight": "#7d7255",
    "door": "#2b2824",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The former Paris stock exchange (Alexandre-Théodore Brongniart, 1826): a Corinthian temple with columns on every side, widened to a cross in 1907, with an attic, glazed roofs and broad steps between seated statues. Corinthian capitals are turned bells with a square slab. The name over the columns is left out. The railings and trees stay with the base map. Cityscape: verified. Full 3D world: verified."
};
