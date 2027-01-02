// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Salle Wilfrid-Pelletier, Place des Arts. Dimensions and their evidence: docs/3d-top-cities-place-des-arts-montreal.md
export const SPEC = {
  "id": "place-des-arts-montreal",
  "name": "Salle Wilfrid-Pelletier, Place des Arts",
  "kind": "building",
  "ready": true,
  "origin": [-73.5668, 45.5082],
  "height": 31.9,
  "padM": 70,
  "frontageBearing": 124,
  "terrainPad": {"rings":[[[-73.5671027,45.5083106],[-73.5670354,45.5083106],[-73.5668719,45.5083513],[-73.5668623,45.5083649],[-73.5667373,45.5084124],[-73.5666316,45.5084938],[-73.566622,45.5085277],[-73.5665931,45.5085548],[-73.5665739,45.5086226],[-73.5665739,45.5087786],[-73.5666027,45.5088329],[-73.5666604,45.5088668],[-73.5667662,45.5089007],[-73.56692,45.5089211],[-73.5670065,45.5089482],[-73.5670642,45.5089889],[-73.567093,45.5090296],[-73.5671027,45.5090839],[-73.5671315,45.5091042],[-73.5671699,45.509111],[-73.5672949,45.5091788],[-73.5674103,45.5092195],[-73.5674584,45.5092127],[-73.5677756,45.5089753],[-73.5678044,45.5089075],[-73.5679198,45.5087447],[-73.5679294,45.5086973],[-73.5678429,45.5086362],[-73.567766,45.5086091],[-73.5676506,45.5085412],[-73.5676122,45.5085345],[-73.5675449,45.5084734],[-73.5674007,45.5084734],[-73.5673045,45.5084463],[-73.5671988,45.5083581],[-73.5671796,45.5083581],[-73.5671411,45.5083242]]],"refs":[[-73.566557,45.508483],[-73.5667,45.508335]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "concrete": "#dfdfdb",
    "pier": "#f1f1ed",
    "glass": "#3b4345",
    "bronze": "#6a5a46",
    "copper": "#4d8871",
    "roof": "#b9b3a5",
    "membrane": "#e9ebe9"
  },
  "dark": {
    "concrete": "#747b83",
    "pier": "#7c838c",
    "glass": "#c4a063",
    "bronze": "#3b3834",
    "copper": "#2c514e",
    "roof": "#64686d",
    "membrane": "#7d8796"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "The large concert and opera hall of Place des Arts (1963): a sweeping curved front of slender white concrete piers before dark glass, and above it the long wedge of the auditorium, edged in green copper and rising towards the stage. The street side has rows of tall narrow windows and a bronze gallery. Only the hall is modelled, not the other theatres, the esplanade or its pools. Window counts on the street sides follow two photographs; the north side is mirrored from them. The street behind lies about 1.4 m lower than the esplanade; the model stands on the esplanade level. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
