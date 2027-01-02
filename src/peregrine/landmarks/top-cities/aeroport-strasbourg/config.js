// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport de Strasbourg, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-aeroport-strasbourg.md
export const SPEC = {
  id: "aeroport-strasbourg",
  name: "Aéroport de Strasbourg",
  kind: "building",
  ready: true,
  origin: [7.62763,48.54443],
  height: 19.5,
  padM: 20,
  frontageBearing: 320,
  corner: [0,8],
  turnDeg: -40,
  nearM: 600,
  rangeM: 2000,
};
// Material: [day, night].
const COLOURS = {
  white: ["#d9dad6","#6f6f6b"],
  metal: ["#aeb3b2","#54585a"],
  roof: ["#584640","#241e1d"],
  fin: ["#7d6e4f","#4d422b"],
  glass: ["#56807c","#c9a968"],
  pane: ["#3f4b4a","#9a7f4e"],
  gravel: ["#6b6a67","#2b2c2f"],
  stone: ["#a9a59b","#4b4945"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The footbridge to the railway station, the jet bridges and the main control tower stay out of the model.",
};
