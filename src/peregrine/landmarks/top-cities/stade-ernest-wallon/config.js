// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Ernest-Wallon, Toulouse. Dimensions and their evidence: docs/3d-top-cities-stade-ernest-wallon.md
export const SPEC = {
  id: "stade-ernest-wallon",
  name: "Stade Ernest-Wallon",
  kind: "building",
  ready: true,
  origin: [1.415703,43.621459],
  height: 32,
  padM: 120,
  frontageBearing: 247,
  terrainPad: {"rings":[[[1.4142287,43.6220625],[1.4142378,43.6220784],[1.4143393,43.6221757],[1.4144408,43.622273],[1.4145424,43.6223704],[1.4146141,43.6224361],[1.4147256,43.6224868],[1.414861,43.6225293],[1.4149965,43.6225718],[1.4151319,43.6226144],[1.4152674,43.6226569],[1.4154028,43.6226994],[1.4155383,43.622742],[1.4155602,43.6227486],[1.4156928,43.6227222],[1.4158255,43.6226958],[1.4158474,43.6226892],[1.4160047,43.6225793],[1.4160974,43.6225132],[1.4161489,43.6224282],[1.4162095,43.6223261],[1.41627,43.622224],[1.4163306,43.6221219],[1.4163911,43.6220198],[1.4164517,43.6219177],[1.4165122,43.6218156],[1.4165727,43.6217135],[1.4166231,43.6216277],[1.4166322,43.6216118],[1.4166347,43.6215162],[1.4166377,43.6213568],[1.4166286,43.6213409],[1.4165322,43.6212157],[1.4164926,43.6211787],[1.4163581,43.6211363],[1.4162236,43.621094],[1.416089,43.6210516],[1.4159545,43.6210092],[1.41582,43.6209668],[1.4156854,43.6209244],[1.4156635,43.6209178],[1.4155382,43.6208915],[1.4154231,43.6208972],[1.4153282,43.6209223],[1.4153063,43.6209289],[1.4151671,43.6209896],[1.4150279,43.6210503],[1.4148887,43.6211109],[1.4148197,43.6212002],[1.4147507,43.6212894],[1.4146818,43.6213786],[1.4146128,43.6214679],[1.4145438,43.6215571],[1.4144749,43.6216463],[1.4144156,43.6217464],[1.4143563,43.6218465],[1.414297,43.6219465],[1.4142378,43.6220466]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  grass: ["#5b7f45","#2c4326"],
  line: ["#d9ded2","#7d8579"],
  apron: ["#b0563f","#532c24"],
  seats: ["#a83c38","#52232a"],
  seatsDark: ["#8f3331","#451e24"],
  aisle: ["#b3b1ab","#5c5c5b"],
  concrete: ["#a8a59d","#55544f"],
  cladding: ["#8a8d90","#44484c"],
  dark: ["#3a3e42","#1f2326"],
  roof: ["#aebbc0","#535d62"],
  roofWhite: ["#d2d4d1","#666a6b"],
  roofDark: ["#63666a","#2f3235"],
  rib: ["#d5d9d9","#6b7173"],
  soffit: ["#8f9290","#6d6552"],
  edge: ["#c3c6c6","#5f6466"],
  steel: ["#8f9496","#4a4e50"],
  mast: ["#cfd2d1","#6d7173"],
  lamp: ["#e4e4da","#f0e3b5"],
  glass: ["#4b5a64","#b98f55"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The stadium bowl, the halls attached to its west side and the four masts; the covered training hall to the south and the club shop stay with the base map.",
};
