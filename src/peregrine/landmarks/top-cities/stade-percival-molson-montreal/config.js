// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Percival-Molson. Dimensions and their evidence: docs/3d-top-cities-stade-percival-molson-montreal.md
export const SPEC = {
  "id": "stade-percival-molson-montreal",
  "name": "Stade Percival-Molson",
  "kind": "building",
  "ready": true,
  "origin": [-73.5806, 45.51],
  "height": 37.4,
  "padM": 130,
  "frontageBearing": 180,
  "terrainPad": {"rings":[[[-73.5802906,45.5092104],[-73.5802329,45.5092104],[-73.5801944,45.5092239],[-73.5801175,45.5092782],[-73.5800118,45.5094274],[-73.5799349,45.5094817],[-73.5798964,45.5094885],[-73.579858,45.5095292],[-73.5797714,45.5099226],[-73.5796561,45.5103295],[-73.5796657,45.5105127],[-73.5796945,45.5105466],[-73.5797714,45.5105737],[-73.5798868,45.5105737],[-73.5799926,45.5106076],[-73.5800695,45.5106619],[-73.5800791,45.510689],[-73.5801464,45.5107501],[-73.5801656,45.5108382],[-73.5802041,45.5108789],[-73.5803675,45.5109332],[-73.5805117,45.5109603],[-73.5808386,45.5109536],[-73.5808963,45.5109671],[-73.580954,45.5110078],[-73.5810116,45.5111163],[-73.5811078,45.5112452],[-73.5811462,45.5112588],[-73.5813001,45.5112452],[-73.5813577,45.5112249],[-73.581377,45.5111977],[-73.5814539,45.5111367],[-73.5814731,45.5111367],[-73.5815596,45.5110824],[-73.5815885,45.5110146],[-73.5816654,45.5109536],[-73.5816654,45.51094],[-73.5817327,45.5108993],[-73.5817904,45.5108179],[-73.5817904,45.5107772],[-73.5818288,45.5107094],[-73.5818673,45.5105127],[-73.5819153,45.5103635],[-73.5818961,45.51016],[-73.5819153,45.5101261],[-73.5819538,45.5099294],[-73.5820019,45.5098412],[-73.5820403,45.5096648],[-73.5820115,45.5096309],[-73.5819442,45.5096106],[-73.5818192,45.509597],[-73.5817038,45.5095292],[-73.5815019,45.509536],[-73.5814443,45.5095224],[-73.5813866,45.5094817],[-73.5813674,45.509441],[-73.5813097,45.5094071],[-73.5812808,45.5093596],[-73.5810116,45.5092579],[-73.5808963,45.5092579],[-73.5808386,45.5092375],[-73.5807713,45.5092375],[-73.5806175,45.5092443],[-73.5805598,45.5092646],[-73.580454,45.5092646],[-73.5803867,45.5092511]]],"refs":[[-73.5811435,45.5094779],[-73.580184,45.5104746]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "concrete": "#b7b3a9",
    "stand": "#aaa69c",
    "bench": "#d9dbda",
    "white": "#e9e9e4",
    "steel": "#7d868d",
    "void": "#4a4f54",
    "red": "#b03038",
    "track": "#a04c3c",
    "turf": "#4d7f4f",
    "line": "#e8ebe2",
    "post": "#d8c24a",
    "stone": "#a39d92"
  },
  "dark": {
    "concrete": "#63686f",
    "stand": "#5c6168",
    "bench": "#757e8d",
    "white": "#7d8693",
    "steel": "#45505f",
    "void": "#23272b",
    "red": "#60202c",
    "track": "#603430",
    "turf": "#2c4a35",
    "line": "#aab4a6",
    "post": "#747136",
    "stone": "#595c62"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Open football stadium of McGill University (1915, enlarged in 2010) on the flank of Mount Royal, home of the Alouettes: a long single slope of benches set into the hill and turned round the north end, and on the city side a low concrete tier under a steel upper deck, around a turf field inside a red running track. Benches are drawn row by row but not seat by seat. The neighbouring hospital and sports buildings at the south and east, the scoreboard on their wall, the club crest on the turf and the temporary boxes are left out. On the flat map the back of the west stand shows as a tall wall that the hill hides in reality. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
