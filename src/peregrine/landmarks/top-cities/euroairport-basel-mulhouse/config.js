// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// EuroAirport, Saint-Louis (Basel-Mulhouse). Dimensions and their evidence: docs/3d-top-cities-euroairport-basel-mulhouse.md
export const SPEC = {
  id: "euroairport-basel-mulhouse",
  name: "EuroAirport",
  kind: "building",
  ready: true,
  origin: [7.5304,47.599],
  height: 51.5,
  padM: 60,
  frontageBearing: 65,
  nearM: 900,
  terrainPad: {"rings":[[[7.5316167,47.6006311],[7.5329116,47.5987585],[7.531825,47.5984168],[7.5312282,47.5992798],[7.5306125,47.5990862],[7.5303647,47.5994444],[7.5309805,47.5996381],[7.5305301,47.6002894]],[[7.5293609,47.5992695],[7.5305332,47.5995749],[7.530773,47.599018],[7.5298138,47.5987036],[7.5293609,47.5987305],[7.529201,47.598461],[7.529201,47.5973112],[7.528828,47.5976974],[7.5289079,47.5986856],[7.5286682,47.5988653],[7.5273893,47.5998444],[7.5280021,47.5996109],[7.5289079,47.5991078]],[[7.5316389,47.5987664],[7.5321185,47.5987305],[7.5327313,47.5978591],[7.5323983,47.5977513],[7.5317055,47.5986766]]],"refs":[[7.5296007,47.5985958],[7.5286682,47.598461],[7.5296007,47.597922],[7.5284017,47.599539],[7.5298671,47.5996288]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  glow: ["#6b8a91","#d9b880"],
  dark: ["#3d5058","#2b343a"],
  frame: ["#dde2e3","#8f9aa3"],
  soffit: ["#a3aaad","#6f747a"],
  roof: ["#aab0b2","#4d565e"],
  gravel: ["#8d8f8c","#383e44"],
  plant: ["#9a9e9f","#474f56"],
  skylight: ["#bcc8cd","#6f6a5c"],
  concrete: ["#b9b6ad","#676360"],
  steel: ["#8f999e","#4a545b"],
  louvre: ["#c4cbce","#66727b"],
  tower: ["#d5cfbf","#8b8272"],
  cab: ["#4a646c","#b59a62"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "No aircraft, moving jet bridges or lettering; the departures viaduct and the car parks are left to the base map.",
};
