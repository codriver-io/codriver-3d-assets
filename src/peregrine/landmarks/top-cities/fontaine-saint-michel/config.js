// Fontaine Saint-Michel, Paris. Dimensions and their evidence: docs/3d-top-cities-fontaine-saint-michel.md
export const SPEC = {
  "id": "fontaine-saint-michel",
  "name": "Fontaine Saint-Michel",
  "kind": "building",
  "ready": true,
  "origin": [
    2.34375,
    48.8532
  ],
  "height": 25.9,
  "padM": 16,
  "nearM": 600,
  "frontageBearing": 34.8,
  "centre": [
    -3.5,
    2.6
  ],
  "axisDeg": 34.8,
  "terrainPad": {
    "rings": [
      [
        [
          2.343659,
          48.853265
        ],
        [
          2.343843,
          48.853181
        ],
        [
          2.34375,
          48.853093
        ],
        [
          2.343566,
          48.853177
        ]
      ]
    ],
    "datum": "median"
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cbbc99",
    "trim": "#d8ccb0",
    "relief": "#bfae8b",
    "shade": "#a3967a",
    "plaque": "#e4e0d4",
    "marble": "#bb8478",
    "bronze": "#46594f",
    "rock": "#a69a82",
    "water": "#6f8f8f",
    "zinc": "#68727b",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#8d7a57",
    "trim": "#978463",
    "relief": "#84714f",
    "shade": "#8a6f45",
    "plaque": "#a39a84",
    "marble": "#674740",
    "bronze": "#2b3833",
    "rock": "#5b5345",
    "water": "#3d5559",
    "zinc": "#393e41",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The great wall fountain of the Latin Quarter (Gabriel Davioud, 1860): Saint Michael over the demon in a round-headed niche, four red marble columns with bronze figures, an inscription block under a curved pediment, stepped basins and two winged dragons. Statues are simplified figures of our own; the inscription is a plain panel. The house behind stays with the base map; the model only carries its first six metres and its curved roof. Cityscape: verified. Full 3D world: verified."
};
