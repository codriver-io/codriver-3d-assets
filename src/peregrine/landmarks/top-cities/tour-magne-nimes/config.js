// Tour Magne, Nîmes. Dimensions and their evidence: docs/3d-top-cities-tour-magne-nimes.md
export const SPEC = {
  "id": "tour-magne-nimes",
  "name": "Tour Magne",
  "kind": "building",
  "ready": true,
  "origin": [
    4.34944444,
    43.84305556
  ],
  "height": 31.5,
  "padM": 40,
  "nearM": 700,
  "frontageBearing": 202,
  "shaft": [
    2.6,
    0.6
  ],
  "terrainPad": {
    "rings": [
      [
        [
          4.3493157,
          43.8430501
        ],
        [
          4.3493421,
          43.8430556
        ],
        [
          4.3493294,
          43.843094
        ],
        [
          4.349353,
          43.8431404
        ],
        [
          4.3493914,
          43.8431684
        ],
        [
          4.3494764,
          43.8431743
        ],
        [
          4.3495114,
          43.8431418
        ],
        [
          4.3495644,
          43.8431485
        ],
        [
          4.3496244,
          43.8430226
        ],
        [
          4.3495897,
          43.8429686
        ],
        [
          4.3495516,
          43.8429603
        ],
        [
          4.3495516,
          43.84291
        ],
        [
          4.3495005,
          43.84291
        ],
        [
          4.3495005,
          43.8429442
        ],
        [
          4.3494752,
          43.8429352
        ],
        [
          4.349351,
          43.8429707
        ]
      ]
    ],
    "refs": [
      [
        4.3493074,
        43.8430017
      ],
      [
        4.3493697,
        43.8429388
      ],
      [
        4.3494694,
        43.8429028
      ],
      [
        4.3496064,
        43.8429478
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "stone": "#cfc3aa",
    "trim": "#ddd3bd",
    "rubble": "#aa9a80",
    "shade": "#5f5445",
    "tile": "#9c8a70"
  },
  "dark": {
    "stone": "#61605a",
    "trim": "#686764",
    "rubble": "#504b44",
    "shade": "#2d2925",
    "tile": "#49443b"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The ruined Roman tower above the gardens of Nîmes: an irregular octagonal base with two tall blind recesses, a pale octagonal shaft faced in small stone with a tier of shallow pilasters, and the broken north-west side where the hollow inner wall and its rubble core stand open to the sky. The outline of the ruin follows LiDAR heights on a 1 m grid, so ragged crests are typical, not stone for stone. The hill rises about 2.5 m on the north; the model stands on the lower south level, so the entrance steps there are left out. The lower north side of the base was partly hidden by trees in the height data. Modern stairs and the viewing platform are not modelled. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
