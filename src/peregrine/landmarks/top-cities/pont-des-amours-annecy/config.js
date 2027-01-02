// Pont des Amours, Annecy. Dimensions and their evidence: docs/3d-top-cities-pont-des-amours-annecy.md
export const SPEC = {
  "id": "pont-des-amours-annecy",
  "name": "Pont des Amours",
  "kind": "bridge",
  "ready": true,
  "origin": [
    6.131428,
    45.900157
  ],
  "height": 6.5,
  "padM": 24,
  "frontageBearing": 0,
  "footprintless": true,
  "terrainPad": {
    "rings": [
      [
        [
          6.1311944,
          45.9003686
        ],
        [
          6.1315145,
          45.9003686
        ],
        [
          6.1315145,
          45.9002972
        ],
        [
          6.1311944,
          45.9002972
        ],
        [
          6.1311944,
          45.9003686
        ]
      ],
      [
        [
          6.1311944,
          45.9000847
        ],
        [
          6.1315145,
          45.9000847
        ],
        [
          6.1315145,
          45.9000132
        ],
        [
          6.1311944,
          45.9000132
        ],
        [
          6.1311944,
          45.9000847
        ]
      ]
    ],
    "refs": [
      [
        6.1313544,
        45.900374
      ],
      [
        6.1313544,
        45.9000087
      ]
    ],
    "datum": "median",
    "featherM": 3
  }
};
export const PALETTES = {
  "light": {
    "deck": "#b3aa9b",
    "joist": "#54635f",
    "iron": "#4a736d",
    "rib": "#6f8a84",
    "stone": "#c8c4b9",
    "ston2": "#c3bfb4",
    "ston3": "#cdc9be",
    "coping": "#ddd8ca",
    "path": "#c3b595",
    "step": "#b9b19e",
    "glow": "#efe6c4"
  },
  "dark": {
    "deck": "#615b51",
    "joist": "#2b3534",
    "iron": "#2a4541",
    "rib": "#435753",
    "stone": "#6a675e",
    "ston2": "#67645b",
    "ston3": "#6e6b62",
    "coping": "#7c776b",
    "path": "#6a6250",
    "step": "#625c50",
    "glow": "#ffd894"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local flat-map y=0 is the level of the quay streets; metres, +X east, +Y up, +Z south. The deck stands just proud of it and the river, piers and arches hang below. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The iron footbridge of 1907 where the Vassé canal meets the lake of Annecy, between the Pâquier and the Jardins de l’Europe. The model shows its flat arch of five riveted ribs, the slender posts that carry the gently curved deck, the lattice railings, and the stone landings with ramps along the quays and lamp posts at the corners. Tall plane trees hide the south landing on LiDAR and on the air photograph, so it mirrors the north one. Sources give two opening days in 1907, 9 June and 8 November. The navigation sign and the scrolls of the railing are left out. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
