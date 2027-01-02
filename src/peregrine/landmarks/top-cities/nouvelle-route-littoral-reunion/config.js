// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Nouvelle Route du Littoral, La Réunion. Dimensions and their evidence: docs/3d-top-cities-nouvelle-route-littoral-reunion.md
export const SPEC = {
  id: "nouvelle-route-littoral-reunion",
  name: "Nouvelle Route du Littoral",
  kind: "bridge",
  ready: true,
  origin: [55.404527,-20.882112],
  height: 31,
  padM: 2800,
  frontageBearing: 20,
  rangeM: 9000,
  nearM: 3000,
  belowGradeM: 0,
};
// Material: [day, night].
const COLOURS = {
  concrete: ["#c3c0b7","#60666a"],
  pier: ["#bdbab0","#585e62"],
  asphalt: ["#54585b","#2a3137"],
  walk: ["#7f7d77","#40474b"],
  paint: ["#dedcd2","#8f989c"],
  barrier: ["#aeaca4","#565c60"],
  rail: ["#8d9498","#646f76"],
  bearing: ["#55534e","#2b2d2e"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "y = 0 at mean sea level; metres, +X east, +Y up, +Z south. Curve and long vertical profile baked in. Piers run down to -0.4 m; the first and last 460 m come down to the road.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The whole 5.4 km viaduct. Level and plan are measured; the box, piers and barriers follow the engineers’ published sections.",
};
