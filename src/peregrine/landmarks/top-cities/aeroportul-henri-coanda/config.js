// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Henri Coandă Airport terminal. Dimensions and their evidence: docs/3d-top-cities-aeroportul-henri-coanda.md
export const SPEC = { id: 'aeroportul-henri-coanda', name: "Henri Coandă Airport terminal", kind: 'building', ready: true, origin: [26.077, 44.571], height: 30, padM: 400, frontageBearing: 264 };
export const PALETTES = {
  light: { white: '#e3e4e1', pale: '#c9cbc8', blue: '#2f6796', brace: '#7ba6c4', glass: '#40596b', dark: '#33393e', concrete: '#bdb5a5', roof: '#a3a5a4', metal: '#b7bec2', frame: '#d4d7d8', ground: '#a3a5a4' },
  dark: { white: '#63666a', pale: '#54575a', blue: '#1c3c58', brace: '#3d5a70', glass: '#c79a58', dark: '#8a6c40', concrete: '#565149', roof: '#434547', metal: '#4d5256', frame: '#5b5e61', ground: '#434547' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright",
  "note": "Bucharest's main airport at Otopeni: the arrivals hall under ten white scallop-like shells, the stepped control tower, the blue departures building with its crossed braces, and the long pier under a waving silver roof. There is no open height survey here: the plan is the mapped outline and the heights are estimated from photographs scaled on it. The upper-level road, the car park, the station and the aircraft stay with the map; the moving boarding bridges, lettering and logos are left out. The rear of the departures building and the annexes are plain because no open photograph shows them well. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};
