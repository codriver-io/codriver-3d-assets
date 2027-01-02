// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Strépy-Thieu boat lift, La Louvière. Dimensions and their evidence: docs/3d-top-cities-ascenseur-strepy-thieu.md
export const SPEC = {
  id: "ascenseur-strepy-thieu",
  name: "Strépy-Thieu boat lift",
  kind: "building",
  ready: true,
  origin: [4.110245,50.479018],
  height: 105,
  padM: 172,
  frontageBearing: 212.2,
  terrainPad: {"rings":[[[4.1096221,50.4776805],[4.1092829,50.4778165],[4.109234,50.4777671],[4.109083,50.4777426],[4.1089397,50.4778001],[4.1089091,50.4778973],[4.108958,50.4779467],[4.1086187,50.4780826],[4.1096079,50.4790822],[4.1097423,50.4790326],[4.1104264,50.4797239],[4.1107089,50.4796587],[4.110063,50.479006],[4.1103067,50.4789084],[4.1109526,50.479561],[4.111167,50.4794271],[4.1104829,50.4787358],[4.1106113,50.4786801]]],"refs":[[4.1084,50.4772],[4.10835,50.477]],"datum":"median","featherM":30,"terraces":[{"ring":[[4.111686,50.4798],[4.11073,50.480184],[4.111738,50.481204],[4.112694,50.48082]],"offsetM":69,"featherM":30}]},
};
// Material: [day, night].
const COLOURS = {
  concrete: ["#b6ac9b","#5e564a"],
  rib: ["#a89e8d","#544c41"],
  joint: ["#8d806c","#494239"],
  pale: ["#c0b8a6","#66614f"],
  panel: ["#35393e","#16191d"],
  frame: ["#565c62","#2a2e33"],
  glass: ["#4a5862","#c79a58"],
  column: ["#54473f","#2d211d"],
  rust: ["#8a4a38","#46261d"],
  cable: ["#3d3c3b","#1f1e1e"],
  roof: ["#a9a8a3","#515050"],
  light: ["#c9d2d3","#8c8f84"],
  water: ["#4c6468","#1f2c31"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the Service public de Wallonie surface model and orthophotos, CC BY 4.0",
  note: "The lift, its machine hall and the two channels as far as the hillside; the canal basins, the road bridge in front and the control room stay with the base map.",
};
