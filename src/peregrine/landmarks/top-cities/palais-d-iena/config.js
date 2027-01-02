// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais d'Iéna, Paris. Dimensions and their evidence: docs/3d-top-cities-palais-d-iena.md
export const SPEC = {
  "id": "palais-d-iena",
  "name": "Palais d'Iéna",
  "kind": "building",
  "ready": true,
  "origin": [
    2.292,
    48.8637
  ],
  "height": 25,
  "padM": 16,
  "nearM": 700,
  "frontageBearing": 54,
  "centre": [
    33.9,
    -29.6
  ],
  "axisDeg": 54,
  "terrainPad": {"rings":[[[2.292005,48.8632061],[2.2920562,48.8632264],[2.2922303,48.8634096],[2.292261,48.8634231],[2.2925273,48.8636944],[2.292558,48.863708],[2.2925785,48.8637555],[2.2926194,48.8637758],[2.2926502,48.8638233],[2.2927321,48.8638776],[2.2927628,48.8639318],[2.2927628,48.8640064],[2.2927116,48.8640811],[2.2926399,48.8641285],[2.2925273,48.8641624],[2.2924146,48.8641624],[2.2923532,48.8641489],[2.2923224,48.8641285],[2.2922098,48.8641082],[2.2921586,48.8640811],[2.2920459,48.8640675],[2.2920152,48.8640336],[2.2919947,48.8640336],[2.2912778,48.8638437],[2.2912573,48.8638165],[2.2912983,48.8637623],[2.2912881,48.8637283],[2.2912369,48.863708],[2.2911549,48.8637283],[2.2911344,48.863708],[2.2911959,48.8636266],[2.2912164,48.8636198],[2.2912983,48.8635249],[2.291329,48.8635113],[2.291329,48.8634977],[2.2915339,48.8633621],[2.2915543,48.8633621],[2.291667,48.8632942],[2.2917387,48.8632807],[2.2918104,48.86324],[2.2918411,48.8632332],[2.2919026,48.8632536],[2.2919538,48.86324]]],"refs":[[2.292677,48.864206],[2.292838,48.864061]],"datum":"median","featherM":30}
};
export const PALETTES = {
  "light": {
    "stone": "#cdbfa5",
    "trim": "#d9ccb3",
    "panel": "#b9a08f",
    "lattice": "#c3a895",
    "shade": "#5f544c",
    "roof": "#a9a498",
    "zinc": "#9aa3a6",
    "white": "#dcdad2",
    "blue": "#3a5a96",
    "red": "#b9423c",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#716757",
    "trim": "#776e5f",
    "panel": "#66564c",
    "lattice": "#6b5b4f",
    "shade": "#342d28",
    "roof": "#5d5951",
    "zinc": "#555858",
    "white": "#79766f",
    "blue": "#203150",
    "red": "#662420",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Auguste Perret's concrete palace on place d'Iéna (1937–1946), built as a museum of public works and now home to the Economic, Social and Environmental Council: a round chamber behind tall tapering columns, two long wings with slender posts and deep cornices, and a raised hall between them. The pictures on the white panels between the columns change and are left blank. The garden, forecourt flags and statue are not modelled. The garden range of the 1990s is simplified. Cityscape: verified. Full 3D world: verified."
};
