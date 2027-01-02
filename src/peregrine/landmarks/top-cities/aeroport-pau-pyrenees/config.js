// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport Pau-Pyrénées, Pau. Dimensions and their evidence: docs/3d-top-cities-aeroport-pau-pyrenees.md
export const SPEC = {
  id: "aeroport-pau-pyrenees",
  name: "Aéroport Pau-Pyrénées",
  kind: "building",
  ready: true,
  origin: [-0.413765,43.382032],
  height: 32,
  padM: 190,
  frontageBearing: 35,
  terrainPad: {"rings":[[[-0.4159059,43.3827462],[-0.415896,43.3827859],[-0.4158589,43.3828241],[-0.4158065,43.3828393],[-0.4157737,43.3828387],[-0.4156329,43.3828024],[-0.4154921,43.3827661],[-0.4153513,43.3827298],[-0.4152105,43.3826935],[-0.4150697,43.3826572],[-0.414929,43.3826209],[-0.4147882,43.3825846],[-0.4146474,43.3825483],[-0.4145066,43.382512],[-0.4143658,43.3824757],[-0.414225,43.3824395],[-0.4140813,43.382397],[-0.4139375,43.3823545],[-0.4137938,43.382312],[-0.41365,43.3822695],[-0.4136282,43.3822629],[-0.4134842,43.3821799],[-0.4134062,43.3821214],[-0.4133282,43.3820629],[-0.4133191,43.382047],[-0.4133161,43.381974],[-0.4133451,43.38191],[-0.4133542,43.3818941],[-0.4134115,43.3818035],[-0.4134689,43.3817129],[-0.4135263,43.3816223],[-0.4135837,43.3815317],[-0.4136273,43.3815317],[-0.4137189,43.3815762],[-0.4138339,43.3816352],[-0.4139489,43.3816942],[-0.4140639,43.3817532],[-0.4141789,43.3818122],[-0.4142939,43.3818711],[-0.4144088,43.3819301],[-0.41453,43.3819935],[-0.4146511,43.3820569],[-0.4147722,43.3821203],[-0.4148934,43.3821837],[-0.4150145,43.3822471],[-0.4151356,43.3823105],[-0.4152568,43.3823739],[-0.4153779,43.3824373],[-0.415499,43.3825006],[-0.4156202,43.382564],[-0.4157413,43.3826274],[-0.4158624,43.3826908],[-0.4158941,43.3827239]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  roof: ["#dcdcd8","#6c7074"],
  trim: ["#c5c8c8","#5d6266"],
  white: ["#dfe0dd","#74787b"],
  panel: ["#a9aeb1","#4c5256"],
  terracotta: ["#b5694a","#5f382a"],
  joint: ["#8a4d37","#46291f"],
  curtain: ["#4c5f6b","#c7a467"],
  glass: ["#445560","#b79358"],
  frame: ["#5a6266","#2b3033"],
  strut: ["#8a9194","#3c4245"],
  louvre: ["#9fb0b2","#4d5657"],
  gravel: ["#8b8b88","#3d3f41"],
  void: ["#2b2f32","#1a1c1e"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Passenger terminal and the round control tower; the older low buildings between them stay with the base map. No aircraft or boarding bridges.",
};
