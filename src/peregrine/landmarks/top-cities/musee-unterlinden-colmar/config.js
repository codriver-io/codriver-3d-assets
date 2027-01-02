// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Musée Unterlinden, Colmar. Dimensions and their evidence: docs/3d-top-cities-musee-unterlinden-colmar.md
export const SPEC = {
  id: "musee-unterlinden-colmar",
  name: "Musée Unterlinden",
  kind: "building",
  ready: true,
  origin: [7.355539,48.080005],
  height: 23.8,
  padM: 82,
  frontageBearing: 14,
  terrainPad: {"rings":[[[7.3548508,48.0794795],[7.3548892,48.0795824],[7.3549385,48.0796802],[7.3549878,48.079778],[7.3550372,48.0798757],[7.3550865,48.0799735],[7.3551467,48.0800711],[7.3552069,48.0801688],[7.355267,48.0802664],[7.3553272,48.080364],[7.3553874,48.0804617],[7.3554476,48.0805593],[7.3554574,48.0805752],[7.3555219,48.0806749],[7.3555695,48.0806749],[7.3557133,48.0806331],[7.3558572,48.0805913],[7.3560011,48.0805496],[7.356145,48.0805078],[7.3561548,48.0804919],[7.3561284,48.0803821],[7.356102,48.0802723],[7.3560757,48.0801625],[7.3560493,48.0800527],[7.3560229,48.0799429],[7.3559965,48.0798331],[7.355962,48.0797408],[7.3559107,48.079648],[7.3558595,48.0795551],[7.3558082,48.0794622],[7.3557569,48.0793694],[7.3557471,48.0793535],[7.3557008,48.0793297],[7.355677,48.0793231],[7.3556098,48.0793251],[7.3554715,48.0793482],[7.3553333,48.0793712],[7.355195,48.0793942],[7.3550397,48.0794256],[7.3548844,48.079457]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  plaster: ["#cbbfb2","#6f6858"],
  stone: ["#a5897a","#5e5444"],
  dressing: ["#b89c86","#6a5b44"],
  cream: ["#cfc6b3","#736d62"],
  tile: ["#6e5a4a","#352b24"],
  redtile: ["#93503d","#462820"],
  glazed: ["#76695b","#3d3d2e"],
  zinc: ["#75797c","#383b3e"],
  copper: ["#6a5a50","#403028"],
  brick: ["#917465","#3c332d"],
  joint: ["#7a6053","#322a25"],
  glass: ["#4a545a","#c79a58"],
  dark: ["#37332f","#1a1816"],
  wood: ["#5b4838","#2c231b"],
  grass: ["#5f7c47","#2c3a22"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The convent, the small house and the museum buildings north of the square; the canal, its steps and the theatre stay with the base map.",
};
