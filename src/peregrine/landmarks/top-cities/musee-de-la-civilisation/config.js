// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Musée de la civilisation. Dimensions and their evidence: docs/3d-top-cities-musee-de-la-civilisation.md
export const SPEC = {
  "id": "musee-de-la-civilisation",
  "name": "Musée de la civilisation",
  "kind": "building",
  "ready": true,
  "origin": [-71.2024, 46.8151],
  "height": 36.7,
  "padM": 75,
  "frontageBearing": 79,
  "terrainPad": {"rings":[[[-71.2027881,46.8145107],[-71.202542,46.8145378],[-71.2024633,46.8145514],[-71.2024042,46.8145785],[-71.2022762,46.8145921],[-71.2021975,46.8146192],[-71.2020596,46.8146328],[-71.2019907,46.8146599],[-71.2018726,46.8146735],[-71.2018135,46.8147074],[-71.2018135,46.8147481],[-71.2018726,46.8149177],[-71.2019218,46.8149516],[-71.2019218,46.8149652],[-71.2020202,46.8150262],[-71.2020301,46.8150465],[-71.2020399,46.8151144],[-71.2019809,46.8151347],[-71.201971,46.8152093],[-71.2020006,46.8152636],[-71.2021187,46.815657],[-71.2021384,46.8156773],[-71.2021975,46.8156841],[-71.2028078,46.8155824],[-71.2028571,46.8155824],[-71.2028866,46.8156027],[-71.2029358,46.8156027],[-71.2031327,46.8155756],[-71.2031918,46.815562],[-71.2032115,46.8155417],[-71.2032115,46.8154942],[-71.2030933,46.8151279],[-71.2030441,46.8149923],[-71.2030047,46.8149516],[-71.2028866,46.814565],[-71.2028571,46.8145378],[-71.2028177,46.8145311]]],"refs":[[-71.201989,46.815101],[-71.201938,46.814925]],"datum":"median","featherM":10}
};
export const PALETTES = {
  "light": {
    "stone": "#c3c4c0",
    "trim": "#b4b4b0",
    "glass": "#4c7480",
    "copper": "#5f8f7c",
    "bronze": "#4d6a5f",
    "frame": "#3f7a72",
    "lead": "#56666b",
    "flat": "#8e918f",
    "slab": "#b3b1ac",
    "skylight": "#dfe3e0",
    "red": "#b9704a",
    "rubble": "#a9a7a2",
    "slate": "#66707a",
    "green": "#5d7b45"
  },
  "dark": {
    "stone": "#646970",
    "trim": "#5a5e65",
    "glass": "#c4a063",
    "copper": "#355554",
    "bronze": "#2c4043",
    "frame": "#25494e",
    "lead": "#313e4a",
    "flat": "#4e5660",
    "slab": "#5b5f63",
    "skylight": "#788390",
    "red": "#644436",
    "rubble": "#56595d",
    "slate": "#394453",
    "green": "#344a33"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Museum of 1988 in the Lower Town of Québec: two pale stone blocks under folded copper roofs with glazed triangular gables, stairs and sloping glass between them, and a slim tower of stone bands and glass lanterns. The old houses built into the west side are simplified, and the exact place of the stairs and glass slopes between the two blocks is read from one photograph, the aerial picture and the laser heights. Small street openings are estimated. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};
