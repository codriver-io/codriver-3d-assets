// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// LDLC Arena, Décines-Charpieu. Dimensions and their evidence: docs/3d-top-cities-ldlc-arena.md
export const SPEC = {
  "id": "ldlc-arena",
  "name": "LDLC Arena",
  "kind": "building",
  "ready": true,
  "origin": [4.9799, 45.76938],
  "height": 27.4,
  "padM": 106,
  "frontageBearing": 101,
  "nearM": 700,
  "terrainPad": {
    "rings": [
      [
        [4.9789933, 45.7689908],
        [4.979012, 45.7690588],
        [4.9790306, 45.7691267],
        [4.9790567, 45.7692172],
        [4.9790828, 45.7693076],
        [4.9791089, 45.7693981],
        [4.979135, 45.7694886],
        [4.9791611, 45.769579],
        [4.9791872, 45.7696695],
        [4.9792151, 45.7697623],
        [4.9792429, 45.7698551],
        [4.9792523, 45.769871],
        [4.9793647, 45.7699071],
        [4.9794771, 45.7699432],
        [4.9795895, 45.7699794],
        [4.9797019, 45.7700155],
        [4.9798143, 45.7700516],
        [4.9799267, 45.7700878],
        [4.9800391, 45.7701239],
        [4.9800619, 45.7701305],
        [4.9801788, 45.7701139],
        [4.9802958, 45.7700973],
        [4.9804127, 45.7700807],
        [4.9805297, 45.7700641],
        [4.9806466, 45.7700476],
        [4.9807304, 45.7700357],
        [4.9807626, 45.7700132],
        [4.9807599, 45.7699235],
        [4.9807573, 45.7698338],
        [4.9807546, 45.7697441],
        [4.9807519, 45.7696543],
        [4.9807492, 45.7695646],
        [4.9807466, 45.7694749],
        [4.9807439, 45.7693852],
        [4.9807345, 45.7693693],
        [4.9806837, 45.7692894],
        [4.9806329, 45.7692095],
        [4.9805822, 45.7691296],
        [4.9805314, 45.7690497],
        [4.9804806, 45.7689698],
        [4.9804299, 45.7688899],
        [4.9802774, 45.7688186],
        [4.9802246, 45.7687992],
        [4.9800914, 45.768818],
        [4.9799581, 45.7688368],
        [4.9798249, 45.7688556],
        [4.9796917, 45.7688744],
        [4.9795584, 45.7688932],
        [4.9794252, 45.768912],
        [4.979292, 45.7689308],
        [4.9791587, 45.7689496],
        [4.9790255, 45.7689683]
      ]
    ],
    "datum": "median",
    "featherM": 10
  }
};
export const PALETTES = {
  "light": {
    "concrete": "#aaa69e",
    "concrete2": "#b9b5ad",
    "mesh": "#d3d4d1",
    "mesh2": "#cdcecb",
    "joint": "#4a4a48",
    "back": "#a9a6a0",
    "glass": "#5b6b74",
    "door": "#35383a",
    "roof": "#94a0a4",
    "roofside": "#c2c6c6",
    "pv": "#2f3d50",
    "plant": "#cfd1cf",
    "rail": "#d6dad8"
  },
  "dark": {
    "concrete": "#5a5754",
    "concrete2": "#625f5c",
    "mesh": "#6b6661",
    "mesh2": "#67625d",
    "joint": "#26262a",
    "back": "#37353a",
    "glass": "#e0b676",
    "door": "#1e2024",
    "roof": "#454c53",
    "roofside": "#666a70",
    "pv": "#18202c",
    "plant": "#6b6d72",
    "rail": "#74777c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The indoor arena beside the Groupama Stadium, opened in November 2023 with up to 16,000 places. The model shows the concrete box wrapped in two hanging screens of perforated metal, the open joint between them that widens towards the cut south-east corner, the glazed foyer, the raised hall roof with its field of solar panels and the lower practice hall on the north side. All heights are estimates to about ±2 m, because the public height scan is older than the building. The air photograph shows the last weeks of the works. The perforation of the panels is suggested by two tones, not cut. The east stair, the service doors and the roof plant are simplified; the west and north sides are little photographed. The arena sign and the giant letters are left out. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};
