// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade de la Meinau, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-stade-de-la-meinau.md
export const SPEC = {
  id: "stade-de-la-meinau",
  name: "Stade de la Meinau",
  kind: "building",
  ready: true,
  origin: [7.75513,48.55991],
  height: 36.9,
  padM: 128,
  frontageBearing: 180,
  terrainPad: {"rings":[[[7.7537388,48.5595866],[7.7537413,48.5596955],[7.7537439,48.5598045],[7.7537464,48.5599134],[7.753749,48.5600223],[7.7537515,48.5601312],[7.7537541,48.5602401],[7.7537566,48.5603491],[7.7537592,48.560458],[7.7538067,48.5605748],[7.7538166,48.5605907],[7.7539251,48.5606805],[7.754088,48.5607479],[7.754112,48.5607545],[7.7542794,48.5607545],[7.7544468,48.5607545],[7.7546142,48.5607545],[7.7547816,48.5607545],[7.754949,48.5607545],[7.7551164,48.5607545],[7.7552838,48.5607545],[7.7554512,48.5607545],[7.7556186,48.5607545],[7.755786,48.5607545],[7.7559534,48.5607545],[7.7561208,48.5607545],[7.7561448,48.5607479],[7.7563213,48.5606895],[7.7564163,48.5605907],[7.7564262,48.5605748],[7.7564669,48.560458],[7.7564669,48.5603491],[7.7564669,48.5602401],[7.7564669,48.5601312],[7.7564669,48.5600223],[7.7564669,48.5599134],[7.7564669,48.5598045],[7.7564669,48.5596955],[7.7564669,48.5595866],[7.7564086,48.5594914],[7.7563502,48.5593962],[7.7562919,48.5593009],[7.7562335,48.5592057],[7.7561751,48.5591105],[7.7561412,48.559088],[7.7559773,48.559088],[7.7558134,48.559088],[7.7556494,48.559088],[7.7554855,48.559088],[7.7553216,48.559088],[7.7551577,48.559088],[7.7549937,48.559088],[7.7548298,48.559088],[7.7546659,48.559088],[7.754502,48.559088],[7.754338,48.559088],[7.7541741,48.559088],[7.7540102,48.559088],[7.7539763,48.5591105],[7.7539288,48.5592057],[7.7538813,48.5593009],[7.7538338,48.5593962],[7.7537863,48.5594914]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  blade: ["#e3e3df","#7d8290"],
  skin: ["#c5c5c0","#66686c"],
  rib: ["#aeb0ae","#56585c"],
  roof: ["#cdcecc","#4b4946"],
  zinc: ["#8794a0","#3c434b"],
  panel: ["#53647c","#273040"],
  steel: ["#8a8f93","#404447"],
  concrete: ["#aeaaa2","#514f4b"],
  dark: ["#4a4a49","#8c7348"],
  glass: ["#4c5a66","#c79a58"],
  seats: ["#3c62a0","#1f3152"],
  aisle: ["#9a9b9a","#48494a"],
  apron: ["#4c5f94","#252f4a"],
  grass: ["#4f7a3f","#263a20"],
  grass2: ["#5a8748","#2b4224"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The stadium only; the shop, ticket offices, square and park stay with the base map.",
};
