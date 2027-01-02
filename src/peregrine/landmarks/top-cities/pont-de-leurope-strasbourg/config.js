// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de l'Europe, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-pont-de-leurope-strasbourg.md
export const SPEC = {
  id: "pont-de-leurope-strasbourg",
  name: "Pont de l'Europe",
  kind: "bridge",
  ready: true,
  origin: [7.8013,48.5736],
  height: 20.4,
  padM: 200,
  frontageBearing: 158,
  rangeM: 2500,
  nearM: 900,
  belowGradeM: 0,
};
// Material: [day, night].
const COLOURS = {
  asphalt: ["#585c5e","#2b3238"],
  walk: ["#a19d94","#565a5c"],
  verge: ["#7d8660","#353d33"],
  concrete: ["#969389","#4c5256"],
  steel: ["#66655f","#34383a"],
  flange: ["#52514c","#2a2e30"],
  stone: ["#a1968a","#4b4a48"],
  cap: ["#b2aba0","#595a59"],
  joint: ["#857b70","#383836"],
  rail: ["#a9aeab","#687477"],
  pole: ["#9aa09f","#58636a"],
  lamp: ["#e6e0ca","#ffd999"],
  paint: ["#dcdad0","#8e979b"],
  mark: ["#c39d2e","#8a7128"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Local y=0 is the Strasbourg river bank (137.6 m NGF); metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Girder, pier and deck of the 1960 road bridge. Walled ramps along the mapped streets bring the road down from the abutments; the real ones are planted embankments.",
};
