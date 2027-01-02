// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Mons station, Mons. Dimensions and their evidence: docs/3d-top-cities-gare-de-mons.md
export const SPEC = {
  id: "gare-de-mons",
  name: "Mons station",
  kind: "building",
  ready: true,
  origin: [3.941714,50.454133],
  height: 20.7,
  padM: 124,
  frontageBearing: 122.6,
  belowGradeM: 1,
  terrainPad: {"rings":[[[3.9402183,50.4546597],[3.9402323,50.4547053],[3.9402569,50.4547359],[3.9403114,50.4547619],[3.9403625,50.4547741],[3.9403764,50.454777],[3.9404655,50.4547815],[3.9405893,50.4547755],[3.9407049,50.4547608],[3.9407934,50.4547433],[3.9408183,50.4547367],[3.9409214,50.454706],[3.9410678,50.4546469],[3.9412141,50.4545878],[3.9413604,50.4545287],[3.9415067,50.4544696],[3.9416531,50.4544106],[3.9417994,50.4543515],[3.9419457,50.4542924],[3.942092,50.4542333],[3.9422383,50.4541742],[3.9423847,50.4541151],[3.942531,50.454056],[3.9426773,50.453997],[3.9428236,50.4539379],[3.9429803,50.4538592],[3.9430698,50.4538012],[3.9431071,50.4537718],[3.9431657,50.4536974],[3.9431872,50.4536632],[3.9432032,50.453592],[3.9431813,50.4535539],[3.9431709,50.453538],[3.9431265,50.4535132],[3.9430781,50.4535014],[3.9430201,50.4534908],[3.942898,50.4534925],[3.942716,50.4535235],[3.9426584,50.4535341],[3.9426335,50.4535407],[3.9425534,50.4535629],[3.9424674,50.4535914],[3.9423971,50.4536152],[3.9423458,50.4536326],[3.9421616,50.4537032],[3.942062,50.4537418],[3.9419135,50.4538005],[3.941765,50.4538593],[3.9416165,50.453918],[3.9414681,50.4539767],[3.9413196,50.4540355],[3.9411711,50.4540942],[3.9410227,50.4541529],[3.9408742,50.4542117],[3.9407257,50.4542704],[3.9405773,50.4543291],[3.9404794,50.4543799],[3.9403942,50.4544407],[3.9403054,50.4545191],[3.9402631,50.4545677],[3.9402395,50.4546004],[3.9402291,50.4546163]]],"refs":[[3.9431061,50.4536515],[3.9429844,50.4535304]],"datum":"median","featherM":12},
};
// Material: [day, night].
const COLOURS = {
  white: ["#e1e2df","#80817c"],
  shade: ["#bcbebb","#62645f"],
  line: ["#c4c8c8","#73766f"],
  canopy: ["#bcc5c6","#8f8a72"],
  skirt: ["#c5cccc","#6d706a"],
  glass: ["#4a5a63","#c79a58"],
  dark: ["#363e45","#1c2024"],
  wood: ["#a9793f","#7d5a31"],
  stone: ["#77797a","#3a3b3d"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the Service public de Wallonie surface model and orthophotos, CC BY 4.0",
  note: "The gallery, its two end canopies and the covered stairs down to the platforms; tracks, long platform roofs and bus bays stay with the base map.",
};
