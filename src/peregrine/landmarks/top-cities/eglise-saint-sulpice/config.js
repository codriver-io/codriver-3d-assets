// Église Saint-Sulpice, Paris. Dimensions and their evidence: docs/3d-top-cities-eglise-saint-sulpice.md
export const SPEC = {
  "id": "eglise-saint-sulpice",
  "name": "Église Saint-Sulpice",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3348,
    48.851
  ],
  "height": 71,
  "padM": 75,
  "frontageBearing": 262.7,
  "terrainPad": {
    "rings": [
      [
        [
          2.3339626,
          48.8512011
        ],
        [
          2.3356823,
          48.8513461
        ],
        [
          2.3357881,
          48.8508025
        ],
        [
          2.3340684,
          48.8506576
        ],
        [
          2.3339626,
          48.8512011
        ]
      ]
    ],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d3c4a3",
    "trim": "#ded2b6",
    "shade": "#ab9c7e",
    "roof": "#59616b",
    "zinc": "#8b949a",
    "glass": "#4f5c66",
    "void": "#343a40",
    "door": "#4b4238"
  },
  "dark": {
    "stone": "#7f7765",
    "trim": "#8a8270",
    "shade": "#655d4d",
    "roof": "#333941",
    "zinc": "#4d545a",
    "glass": "#2b343c",
    "void": "#1d2125",
    "door": "#2a251f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The great church of the Left Bank, begun in 1646 (Gamard, Le Vau, Gittard, Oppenord); its west front by Giovanni Servandoni (from 1733) sets an open Ionic loggia on a Doric portico. The two towers differ: the taller north one was rebuilt by Jean-François Chalgrin (from 1777), the south one was never finished. Capitals, reliefs, balusters and statues are simplified; side chapels, sacristies and roofs behind the transept are regularised; interiors are not modelled. Cityscape: verified. Full 3D world: verified."
};
