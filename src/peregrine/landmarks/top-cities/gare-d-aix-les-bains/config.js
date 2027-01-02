// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aix-les-Bains station, Aix-les-Bains. Dimensions and their evidence: docs/3d-top-cities-gare-d-aix-les-bains.md
export const SPEC = {
  "id": "gare-d-aix-les-bains",
  "name": "Aix-les-Bains station",
  "kind": "building",
  "ready": true,
  "origin": [5.909121, 45.688074],
  "height": 11.85,
  "padM": 96,
  "frontageBearing": 85,
  "terrainPad": {
    "rings": [
      [
        [5.9090289, 45.6887736],
        [5.9090383, 45.6887895],
        [5.9090611, 45.688796],
        [5.9091431, 45.6888006],
        [5.9092679, 45.6887923],
        [5.9092906, 45.6887858],
        [5.9093534, 45.6887145],
        [5.9093628, 45.6886986],
        [5.9096906, 45.687522],
        [5.9097089, 45.6873626],
        [5.9096995, 45.6873468],
        [5.9096753, 45.6873389],
        [5.9093122, 45.6872872],
        [5.9092302, 45.6872826],
        [5.9092075, 45.6872892],
        [5.9091981, 45.6873051]
      ]
    ],
    "refs": [
      [5.9091098, 45.688684],
      [5.9091295, 45.6887634],
      [5.9091616, 45.6887859],
      [5.9092568, 45.6887926],
      [5.9092795, 45.688786],
      [5.9093383, 45.6887117],
      [5.9093477, 45.6886958],
      [5.909361, 45.6886025],
      [5.9093743, 45.6885092],
      [5.9093876, 45.6884158],
      [5.9094009, 45.6883225],
      [5.9094142, 45.6882292],
      [5.9094275, 45.6881359],
      [5.9094408, 45.6880425],
      [5.9094541, 45.6879492],
      [5.9094665, 45.6878617],
      [5.9094788, 45.6877742],
      [5.9094911, 45.6876866],
      [5.9095034, 45.6875991],
      [5.9095157, 45.6875116],
      [5.9095264, 45.6874344],
      [5.9095371, 45.6873572],
      [5.909505, 45.6873347],
      [5.9093296, 45.6873227],
      [5.9092975, 45.6873452],
      [5.9092843, 45.6874354],
      [5.9092711, 45.6875256],
      [5.909258, 45.6876158],
      [5.9092448, 45.687706],
      [5.9092317, 45.6877963],
      [5.9092185, 45.6878865],
      [5.9092053, 45.6879767],
      [5.9091922, 45.6880669],
      [5.909179, 45.6881571],
      [5.9091659, 45.6882473],
      [5.9091546, 45.6883346],
      [5.9091434, 45.688422],
      [5.9091322, 45.6885093],
      [5.909121, 45.6885967]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "cream": "#e8e0cf",
    "trim": "#f2ecdf",
    "tile": "#a9624a",
    "glass": "#66777f",
    "dark": "#3a4146",
    "white": "#fafaf6",
    "steel": "#9ba3a6",
    "timber": "#a98a62",
    "paving": "#b9b3a8"
  },
  "dark": {
    "cream": "#7b7466",
    "trim": "#8b8474",
    "tile": "#523023",
    "glass": "#d9ad68",
    "dark": "#1a1d20",
    "white": "#8e8e88",
    "steel": "#4a5054",
    "timber": "#5f4c35",
    "paving": "#5a564f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The main station of Aix-les-Bains, opened in 1866, enlarged several times and given a new glazed front in 2008. The model shows the long single-storey wings with arched windows and tiled roofs, the two-storey hipped pavilions, the steel and glass hall front with its white fascia and thin canopy, the round clock on the roof and the platform roof along the building. The southern pavilion and the annex behind it are not in the photographs: their windows repeat the northern pavilion under measured roofs. Tracks, the other platforms, lettering and operator signs are left out. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
