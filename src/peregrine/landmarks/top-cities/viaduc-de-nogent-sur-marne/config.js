// Viaduc de Nogent-sur-Marne, Nogent-sur-Marne. Dimensions and their evidence: docs/3d-top-cities-viaduc-de-nogent-sur-marne.md
export const SPEC = {
  "id": "viaduc-de-nogent-sur-marne",
  "name": "Viaduc de Nogent-sur-Marne",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.4967,
    48.8322
  ],
  "height": 24.5,
  "padM": 480,
  "frontageBearing": 300,
  "terrainPad": {
    "datum": "median",
    "featherM": 2,
    "rings": [
      [
        [
          2.4963725,
          48.832616
        ],
        [
          2.4964271,
          48.832616
        ],
        [
          2.4964271,
          48.8325798
        ],
        [
          2.4963725,
          48.8325798
        ]
      ]
    ],
    "refs": [
      [
        2.4961541,
        48.833023
      ],
      [
        2.4963725,
        48.8326884
      ],
      [
        2.4964817,
        48.8325256
      ],
      [
        2.4970275,
        48.8316936
      ],
      [
        2.4972459,
        48.8313589
      ]
    ]
  },
  "belowGradeM": 4,
  "rangeM": 3200,
  "nearM": 700
};
export const PALETTES = {
  "light": {
    "stone": "#ad9f86",
    "rubble": "#8d8069",
    "trim": "#cfc6b2",
    "concrete": "#c3beb2",
    "ballast": "#8b857b",
    "rail": "#5d5a57",
    "mast": "#7f8788"
  },
  "dark": {
    "stone": "#61574a",
    "rubble": "#4f463a",
    "trim": "#746d62",
    "concrete": "#6d6962",
    "ballast": "#4e4944",
    "rail": "#343230",
    "mast": "#474a4b"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The railway viaduct that carries the Paris–Mulhouse line and the RER E over the Marne: twenty-five tall round masonry arches curving down from Nogent, four wide concrete arches rebuilt in 1945 over the river and the island, and later beam spans over the motorway. Trains, overhead wires and signals are left out. The low town arches are drawn evenly; their exact widths were not surveyed. Cityscape: verified. Full 3D world: verified."
};
