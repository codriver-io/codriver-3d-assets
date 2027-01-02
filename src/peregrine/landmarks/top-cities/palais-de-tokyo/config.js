// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais de Tokyo, Paris. Dimensions and their evidence: docs/3d-top-cities-palais-de-tokyo.md
export const SPEC = {
  "id": "palais-de-tokyo",
  "name": "Palais de Tokyo",
  "kind": "building",
  "ready": true,
  "origin": [
    2.2972,
    48.8643
  ],
  "height": 23.2,
  "padM": 16,
  "nearM": 800,
  "frontageBearing": 162.2,
  "centre": [
    0,
    5
  ],
  "axisDeg": -17.8,
  "terrainPad": {"rings":[[[2.29638,48.8635384],[2.2964517,48.8635384],[2.2966361,48.8635858],[2.2967692,48.8636062],[2.2968511,48.8636333],[2.296974,48.8637215],[2.297015,48.8637351],[2.2971891,48.8637418],[2.297312,48.8637758],[2.297353,48.8637758],[2.2975373,48.8638165],[2.297609,48.8638572],[2.2976909,48.8638775],[2.2977626,48.8638775],[2.2978036,48.8638639],[2.2979675,48.8638639],[2.2983157,48.8639385],[2.2983874,48.863986],[2.2984898,48.8640199],[2.2985,48.8640606],[2.2985307,48.8640878],[2.2985,48.8642438],[2.2984795,48.8642506],[2.2984488,48.8643048],[2.2984283,48.8643116],[2.2983976,48.8643659],[2.2983771,48.8643726],[2.2981006,48.8647186],[2.2980494,48.8647457],[2.2979265,48.8647457],[2.2973018,48.8647186],[2.2972403,48.864705],[2.2971993,48.8646711],[2.2971379,48.8646507],[2.2970969,48.8646507],[2.2969638,48.8646168],[2.2967897,48.8646304],[2.296677,48.8646779],[2.2960011,48.8646507],[2.2958884,48.864644],[2.2958577,48.8646304],[2.2958475,48.8645693],[2.2959192,48.8644405],[2.2959192,48.8644133],[2.2960421,48.8641895],[2.2960421,48.8641624],[2.2961547,48.8639589],[2.2961547,48.8639318],[2.2962674,48.8637283],[2.2963288,48.8635791]]],"refs":[[2.296984,48.864108],[2.296724,48.864053]],"datum":"median","featherM":15}
};
export const PALETTES = {
  "light": {
    "stone": "#d6ccb8",
    "trim": "#e0d7c4",
    "column": "#ddd3bf",
    "relief": "#c9bda5",
    "step": "#cbc3b2",
    "zinc": "#a3afb4",
    "roof": "#b1b0a9",
    "shade": "#6c665b",
    "bronze": "#57604f",
    "statue": "#bdb29c",
    "water": "#8fb0b4",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#766e62",
    "trim": "#7b7468",
    "column": "#7a7265",
    "relief": "#6f6657",
    "step": "#70695e",
    "zinc": "#5a5f5f",
    "roof": "#615f5a",
    "shade": "#3b3730",
    "bronze": "#30342a",
    "statue": "#686053",
    "water": "#2c474f",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The twin museum palace built for the 1937 International Exposition (Dondel, Aubert, Viard and Dastugue): a tall portico of plain columns round an open court, steps and carved walls down to an esplanade with a long pool, and two curved wings towards the Seine. The west wing is the Palais de Tokyo, the east wing the Musée d'Art Moderne de Paris. The carved walls are suggested with plain mounds, not copied. The statues are reduced to a few silhouettes. Terrace furniture is left out. The ground falls from avenue du Président Wilson to the river; the model has one level, the esplanade, and in Full 3D world it stands at the middle of the slope. Cityscape: verified. Full 3D world: verified."
};
