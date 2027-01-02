// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Luxembourg station, Luxembourg. Dimensions and their evidence: docs/3d-top-cities-gare-de-luxembourg.md
export const SPEC = {
  id: "gare-de-luxembourg",
  name: "Luxembourg station",
  kind: "building",
  ready: true,
  origin: [6.134021,49.599992],
  height: 48.5,
  padM: 78,
  frontageBearing: 289.8,
  belowGradeM: 0,
  terrainPad: {"rings":[[[6.1334174,49.5994359],[6.1340466,49.6005684],[6.1345682,49.6004467],[6.1339391,49.5993141]]],"refs":[[6.1336402,49.5998899],[6.1339011,49.6003064]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#a79478","#5f4f37"],
  trim: ["#b6a68c","#6b5b42"],
  relief: ["#95836a","#554630"],
  glass: ["#4c5a63","#c79a58"],
  slate: ["#434850","#1e2126"],
  zinc: ["#858d92","#393e42"],
  copper: ["#6b9c86","#33493f"],
  steel: ["#4f565b","#24282b"],
  dial: ["#d5d2c4","#d0bd8c"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; setting-out measured on Luxembourg open geodata (ACT, CC0)",
  note: "The station building, its clock tower and the glass hall on the square. Platforms, their roofs, the small domed pavilion to the north and the tram stop stay with the base map.",
};
