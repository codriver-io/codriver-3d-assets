// Basilique Notre-Dame-du-Port, Clermont-Ferrand. Dimensions and their evidence: docs/3d-top-cities-basilique-notre-dame-du-port.md
export const SPEC = {
  "id": "basilique-notre-dame-du-port",
  "name": "Basilique Notre-Dame-du-Port",
  "kind": "building",
  "ready": true,
  "origin": [3.08944444, 45.78069444],
  "height": 41,
  "padM": 55,
  "frontageBearing": 90,
  "belowGradeM": 2,
  "terrainPad": {
    "rings": [
      [
        [3.0892249, 45.7806089],
        [3.0892262, 45.7806793],
        [3.0892381, 45.7807287],
        [3.0892475, 45.7807446],
        [3.0893015, 45.7807926],
        [3.0893243, 45.7807992],
        [3.0894383, 45.7808225],
        [3.0895523, 45.7808458],
        [3.0896663, 45.7808691],
        [3.0898202, 45.7808639],
        [3.089843, 45.7808573],
        [3.0898803, 45.7808314],
        [3.0899468, 45.780766],
        [3.0900134, 45.7807006],
        [3.0900283, 45.780673],
        [3.090029, 45.7806033],
        [3.0900124, 45.7805782],
        [3.0899338, 45.7805386],
        [3.0898417, 45.7805044],
        [3.0898015, 45.7804941],
        [3.0897253, 45.780495],
        [3.0897174, 45.7804958],
        [3.089588, 45.7805122],
        [3.0894585, 45.7805285],
        [3.0893291, 45.7805448],
        [3.0893063, 45.7805514],
        [3.0892343, 45.780593]
      ]
    ],
    "datum": "median",
    "featherM": 12,
    "refs": [
      [3.0894383, 45.7808225],
      [3.0898417, 45.7805044]
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#c9b189",
    "trim": "#dac7a2",
    "rubble": "#9a8f80",
    "basalt": "#57504f",
    "pale": "#d0c9b9",
    "tile": "#a96f58",
    "lava": "#958f87",
    "slate": "#525c64",
    "glass": "#434e58",
    "louvre": "#38332f",
    "iron": "#4c5257"
  },
  "dark": {
    "stone": "#6a5b43",
    "trim": "#7b6b50",
    "rubble": "#4b453d",
    "basalt": "#262324",
    "pale": "#777265",
    "tile": "#513529",
    "lava": "#47443f",
    "slate": "#262b2f",
    "glass": "#d2a35c",
    "louvre": "#171513",
    "iron": "#23272a"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Romanesque basilica of the Auvergne, on the World Heritage list with the routes to Santiago. The model shows the five blind arches and the triple arches of the south side, the transept gable with its dark stone patterns, the raised block and octagonal tower over the crossing, the east end stepping up from its round chapels, the two rubble towers in the west with the dark bell tower between them, and the pointed porch. The north side is hidden by houses and repeats the south side without its doors. The east end follows the outline, the height survey and one old photograph. Carved capitals, the relief over the south door, railings and the crypt are left out. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
