// L’Arbre Blanc, Montpellier. Dimensions and their evidence: docs/3d-top-cities-arbre-blanc-montpellier.md
export const SPEC = {
  "id": "arbre-blanc-montpellier",
  "name": "L’Arbre Blanc",
  "kind": "building",
  "ready": true,
  "origin": [
    3.89811,
    43.60588
  ],
  "height": 56,
  "padM": 24,
  "frontageBearing": 90,
  "balconies": 193,
  "plan": [
    [
      -13.3,
      2.2
    ],
    [
      -11.5,
      -7.2
    ],
    [
      -7,
      -16.4
    ],
    [
      1.9,
      -21.4
    ],
    [
      7.4,
      -20.9
    ],
    [
      12.4,
      -17.3
    ],
    [
      13.2,
      -11.4
    ],
    [
      9.2,
      -1.5
    ],
    [
      8.1,
      4.2
    ],
    [
      8.3,
      14.9
    ],
    [
      5.5,
      20.3
    ],
    [
      -0.5,
      21.9
    ],
    [
      -5.9,
      20.2
    ],
    [
      -10,
      14.6
    ],
    [
      -11.8,
      12.1
    ]
  ]
};
export const PALETTES = {
  "light": {
    "white": "#fbfaf6",
    "panel": "#f0eee8",
    "deck": "#eeebe3",
    "rail": "#e2e7e7",
    "glass": "#a3b2b7",
    "lit": "#93a3a8"
  },
  "dark": {
    "white": "#a3a6a8",
    "panel": "#92969a",
    "deck": "#90918f",
    "rail": "#7f8890",
    "glass": "#474f58",
    "lit": "#a98d60"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Seventeen-storey white residential tower by Sou Fujimoto, Nicolas Laisné, Dimitri Roussel and Oxo (2019) on the Lez: a curved, corner-free plan bristling with 193 cantilevered balconies of up to 7.5 m, slatted pergolas and a pergola-covered roof terrace. Balcony positions, widths and lengths are generated from a fixed pattern that matches their number, reach and scatter, not a survey of each one. Planting, furniture and the low forecourt structures are not modelled. Cityscape: verified. Full 3D world: verified."
};
