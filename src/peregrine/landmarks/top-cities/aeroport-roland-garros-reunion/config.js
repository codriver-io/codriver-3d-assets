// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport Roland-Garros, Saint-Denis / Sainte-Marie (La Réunion). Dimensions and their evidence: docs/3d-top-cities-aeroport-roland-garros-reunion.md
export const SPEC = {
  id: "aeroport-roland-garros-reunion",
  name: "Aéroport Roland-Garros",
  kind: "building",
  ready: true,
  origin: [55.5118,-20.8921],
  height: 26.5,
  padM: 50,
  frontageBearing: 206,
  nearM: 900,
  belowGradeM: 6,
  terrainPad: {"rings":[[[55.5115922,-20.8909498],[55.5132297,-20.8916861],[55.5130129,-20.892107],[55.5130909,-20.8924113],[55.5130357,-20.8924562],[55.5112419,-20.8916297]],[[55.5105674,-20.891137],[55.5113385,-20.8914837],[55.5109465,-20.8922446],[55.5101754,-20.8918979]],[[55.513551,-20.8921396],[55.513629,-20.8921746],[55.5135914,-20.8922475],[55.5135135,-20.8922124]]],"refs":[[55.5114418,-20.8917595],[55.5117884,-20.8919153],[55.512135,-20.8920712],[55.5124815,-20.892227],[55.5127415,-20.8923439]],"datum":"median","featherM":8,"terraces":[{"ring":[[55.5105674,-20.891137],[55.5113385,-20.8914837],[55.5109465,-20.8922446],[55.5101754,-20.8918979]],"offsetM":-5.3,"featherM":5},{"ring":[[55.5115922,-20.8909498],[55.5132297,-20.8916861],[55.5130296,-20.8920746],[55.511392,-20.8913383]],"offsetM":-4.4,"featherM":6},{"ring":[[55.513551,-20.8921396],[55.513629,-20.8921746],[55.5135914,-20.8922475],[55.5135135,-20.8922124]],"offsetM":-1.6,"featherM":5}]},
};
// Material: [day, night].
const COLOURS = {
  wall: ["#b7b8b4","#6a6d6e"],
  roof: ["#99a1a5","#454c53"],
  rib: ["#7e868c","#394047"],
  deck: ["#70767a","#2f353b"],
  frame: ["#c3c6c5","#70767a"],
  glow: ["#4c626b","#c9a469"],
  glass: ["#33454e","#232d34"],
  wood: ["#86694a","#7d5a36"],
  pv: ["#38424f","#1e252e"],
  drum: ["#56636b","#323a41"],
  concrete: ["#8f8c85","#4a4845"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "No aircraft, boarding bridges or lettering; car parks, walkway canopies and service buildings are left to the base map.",
};
