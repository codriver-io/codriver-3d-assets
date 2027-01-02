// Pont Saint-Bénézet (Pont d’Avignon), Avignon. Dimensions and their evidence: docs/3d-top-cities-pont-saint-benezet.md
export const SPEC = {
  "id": "pont-saint-benezet",
  "name": "Pont Saint-Bénézet (Pont d’Avignon)",
  "kind": "building",
  "ready": true,
  "origin": [
    4.805,
    43.95388889
  ],
  "height": 24.4,
  "padM": 16,
  "nearM": 600,
  "frontageBearing": 235,
  "centre": [
    -0.7,
    17.6
  ],
  "axisDeg": 55.3,
  "terrainPad": {
    "rings": [
      [
        [
          4.8046061,
          43.9541944
        ],
        [
          4.8047126,
          43.9540836
        ],
        [
          4.8046306,
          43.9540427
        ],
        [
          4.804524,
          43.9541535
        ]
      ]
    ],
    "datum": "median",
    "featherM": 5
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d5c7ad",
    "pale": "#e2d6be",
    "dark": "#b3a68e",
    "trim": "#cbbda2",
    "soffit": "#a4967d",
    "paving": "#c3b8a2",
    "roof": "#beb29b",
    "tile": "#8f7059",
    "void": "#3b352d",
    "door": "#4b3b2d",
    "bronze": "#4a4438",
    "rail": "#5b5f60"
  },
  "dark": {
    "stone": "#64625c",
    "pale": "#6a6965",
    "dark": "#54514b",
    "trim": "#5f5d56",
    "soffit": "#4d4a42",
    "paving": "#5c5a56",
    "roof": "#595752",
    "tile": "#43372f",
    "void": "#2a2723",
    "door": "#231d18",
    "bronze": "#23211e",
    "rail": "#2b2f33"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The broken medieval bridge of the song: four broad low arches of pale limestone that stop in the Rhône, pointed pier feet pierced by flood openings, the small chapel with its bell gable on the third pier, and the gate tower on the town bank. Only visitors on foot use it; the town road passes under the fourth arch and stays clear. y = 0 is the river, so on the flat map the road under the last arch lies about 2.8 m lower than in reality. The ramparts beyond the tower and the metal visitor lights are left out. Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31."
};
