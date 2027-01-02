// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport Nantes Atlantique, Nantes. Dimensions and their evidence: docs/3d-top-cities-aeroport-nantes-atlantique.md
export const SPEC = {
  "id": "aeroport-nantes-atlantique",
  "name": "Aéroport Nantes Atlantique",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.60185,
    47.1579
  ],
  "height": 16,
  "padM": 170,
  "frontageBearing": 36,
  "terrainPad": {
    "rings": [
      [
        [
          -1.6012157,
          47.1564763
        ],
        [
          -1.6039946,
          47.1578491
        ],
        [
          -1.6025192,
          47.1592299
        ],
        [
          -1.5997403,
          47.1578571
        ],
        [
          -1.6012157,
          47.1564763
        ]
      ]
    ],
    "datum": "median",
    "featherM": 8
  }
};
export const PALETTES = {
  "light": {
    "concrete": "#c7c6c0",
    "clad": "#adb3b6",
    "glass": "#8196a3",
    "frame": "#5b7190",
    "dark": "#4a5156",
    "mesh": "#7c7469",
    "roof": "#74777a",
    "white": "#d4d7d8",
    "plant": "#979c9f",
    "wood": "#9a7954",
    "glow": "#8a9fab"
  },
  "dark": {
    "concrete": "#75756f",
    "clad": "#646a6e",
    "glass": "#2f3d47",
    "frame": "#2c3b58",
    "dark": "#2a2f33",
    "mesh": "#4a453d",
    "roof": "#43464a",
    "white": "#7d8183",
    "plant": "#575c60",
    "wood": "#584532",
    "glow": "#dcc48a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The passenger terminal of Nantes Atlantique airport at Bouguenais: a long two-storey front of glazed bays between projecting concrete piers under sloping louvred sunshades, with tall dark panels over the entrances, a low vaulted hall running forward beside the forecourt, a glazed boarding gallery on the apron and a flat-roofed coach-station canopy. No lettering, so the rooftop airport name and entrance signs are left out. Entrance positions, bay widths, roof plant and the jet bridges are simplified; the apron and end elevations are plain glazed walls seen only on the aerial photograph; the north-western boarding building is traced from aerial and LiDAR because it is not in the mapped outlines. Cityscape: verified. Full 3D world: verified."
};
