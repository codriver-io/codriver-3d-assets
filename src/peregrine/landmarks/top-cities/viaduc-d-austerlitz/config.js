// Viaduc d'Austerlitz, Paris. Dimensions and their evidence: docs/3d-top-cities-viaduc-d-austerlitz.md
export const SPEC = {
  "id": "viaduc-d-austerlitz",
  "name": "Viaduc d'Austerlitz",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.36785,
    48.84354
  ],
  "height": 22.3,
  "padM": 30,
  "frontageBearing": 318,
  "terrainPad": {
    "rings": [
      [
        [
          2.366889,
          48.84312
        ],
        [
          2.367042,
          48.84321
        ],
        [
          2.367269,
          48.843042
        ],
        [
          2.367116,
          48.842952
        ],
        [
          2.366889,
          48.84312
        ]
      ],
      [
        [
          2.368451,
          48.844034
        ],
        [
          2.368604,
          48.844123
        ],
        [
          2.368831,
          48.843955
        ],
        [
          2.368678,
          48.843865
        ],
        [
          2.368451,
          48.844034
        ]
      ]
    ],
    "refs": [[2.369149,48.844274],[2.366553,48.842611]],
    "datum": "median",
    "featherM": 6
  }
};
export const PALETTES = {
  "light": {
    "iron": "#7b858b",
    "rail": "#8e989d",
    "deck": "#6f6f6b",
    "dark": "#4a5054",
    "stone": "#cfc5ad",
    "trim": "#dcd3bd"
  },
  "dark": {
    "iron": "#434c52",
    "rail": "#505a60",
    "deck": "#32353a",
    "dark": "#23282c",
    "stone": "#6f6959",
    "trim": "#7b7463"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The single 140 m steel arch that has carried metro line 5 over the Seine since 1904, with no pier in the river. The arches pass through the deck to their hinges between four stone pylons, and the line curves away on the right bank. The cast ornaments are plain lattice and small raised shapes, the tablets are blank, and the number of iron columns under the land spans is estimated. Cityscape: verified; the base map still draws the metro tracks flat on the ground and water below. Full 3D world: verified, same remark."
};
