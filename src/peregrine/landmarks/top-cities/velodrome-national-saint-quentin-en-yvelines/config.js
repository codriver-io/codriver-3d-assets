// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Vélodrome national de Saint-Quentin-en-Yvelines, Montigny-le-Bretonneux. Dimensions and their evidence: docs/3d-top-cities-velodrome-national-saint-quentin-en-yvelines.md
export const SPEC = {
  "id": "velodrome-national-saint-quentin-en-yvelines",
  "name": "Vélodrome national de Saint-Quentin-en-Yvelines",
  "kind": "building",
  "ready": true,
  "origin": [
    2.0349,
    48.788
  ],
  "height": 14,
  "padM": 75,
  "frontageBearing": 326,
  "terrainPad": {"rings":[[[2.0349863,48.787395],[2.035109,48.787395],[2.0352113,48.7874424],[2.0353033,48.7874492],[2.035467,48.7875035],[2.0355897,48.7875781],[2.0356101,48.7875781],[2.0357124,48.7876663],[2.0357533,48.7877341],[2.0358453,48.7877951],[2.0358453,48.7879376],[2.0357431,48.7881546],[2.0356306,48.7882903],[2.0355488,48.7883513],[2.0355488,48.7883649],[2.0354976,48.788392],[2.0354976,48.7884056],[2.0352318,48.7885616],[2.0350477,48.7886362],[2.0349148,48.7886633],[2.0348023,48.7886837],[2.0347307,48.7886837],[2.0346489,48.7886294],[2.0344137,48.7885684],[2.0342501,48.7884599],[2.0341478,48.7884395],[2.0340967,48.7883717],[2.0340865,48.7881614],[2.0341171,48.7880529],[2.0341989,48.7878901],[2.0342398,48.7878562],[2.034291,48.7877748],[2.0343114,48.787768],[2.0343728,48.7876934],[2.0344035,48.7876798],[2.0344035,48.7876663],[2.0345875,48.7875374],[2.034608,48.7875374],[2.0346693,48.7874967],[2.0348432,48.7874289]]],"refs":[[2.0339456,48.7884522],[2.0338638,48.7883617]],"datum":"median","featherM":12},
  "belowGradeM": 10
};
export const PALETTES = {
  "light": {
    "copper": "#a35f48",
    "deep": "#6e4438",
    "roof": "#a5857b",
    "glass": "#2f3550",
    "frame": "#2f363b",
    "seam": "#a25638",
    "concrete": "#d9d6cf",
    "void": "#39424a"
  },
  "dark": {
    "copper": "#5b3428",
    "deep": "#3e251f",
    "roof": "#5c4944",
    "glass": "#b98f56",
    "frame": "#1a1e20",
    "seam": "#5b2f1f",
    "concrete": "#7a7672",
    "void": "#6f5232"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Olympic cycling track of 2024: a copper-coloured oval drum 130 m long under a shallow curved roof, with a deep overhang sheltering its glazed entrance. Name, sponsor and Games lettering, the temporary coloured film on the glass, the BMX stadium and the parking are left out. Cityscape: verified. Full 3D world: verified."
};
