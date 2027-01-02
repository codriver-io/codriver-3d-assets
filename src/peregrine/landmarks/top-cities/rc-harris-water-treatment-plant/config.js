// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// R.C. Harris Water Treatment Plant. Dimensions and their evidence: docs/3d-top-cities-rc-harris-water-treatment-plant.md
/** Metres from the frame of the filter building ([east along the building, south]) to [lng, lat]. */
const ORIGIN = [-79.27882, 43.67322], CENTRE = [-9.6, -21.8], TURN = -24.8, M = 111319.4908;
const at = (u, v) => { const a = TURN * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = CENTRE[0] + u * c - v * s, z = CENTRE[1] + u * s + v * c; return [ORIGIN[0] + x / (M * Math.cos(ORIGIN[1] * Math.PI / 180)), ORIGIN[1] - z / M]; };
const box = (u0, u1, v0, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
export const SPEC = {
  id: 'rc-harris-water-treatment-plant', name: 'R.C. Harris Water Treatment Plant', kind: 'building', ready: true, origin: ORIGIN, height: 33, padM: 60, frontageBearing: 155,
  centre: CENTRE, turn: TURN, wing: [11.4, 119, 24], parapet: 10.5, block: 14.6, tower: [20.4, 22.3], lowerFromV: 70, lowerOffset: -12.6,
  // The filter building stands on the hillside, the other two on the shore 12.6 m below its forecourt.
  terrainPad: { rings: [box(-8, 8, 30, 44)], refs: [at(-4, 38), at(4, 38), at(0, 42)], datum: 'median', featherM: 4, terraces: [{ ring: box(-120, -27, 106, 136), offsetM: -12.6, featherM: 5 }, { ring: box(-111, -23, 84, 104), offsetM: -12.6, featherM: 3 }] },
};
export const PALETTES = {
  light: { stone: '#cfc5b0', trim: '#dcd4c2', brick: '#cfae66', panel: '#cfae66', pattern: '#b98f4a', gravel: '#8d857b', copper: '#6c8075', metal: '#4d4b47', glass: '#3d4a50', skylight: '#8fb1bd', door: '#2f5f55', lamp: '#d9cda8' },
  dark: { stone: '#877d68', trim: '#978e7a', brick: '#8a7140', panel: '#8a7140', pattern: '#765a2e', gravel: '#4f4a43', copper: '#46554e', metal: '#2b2a28', glass: '#c79a58', skylight: '#d9b97a', door: '#1f3f38', lamp: '#ffe2a0' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid y=0 at the forecourt of the filter building; the service building and the pumping station are authored on the same plane and carry terrainOffsets of -12.6 m, their measured level below it, in Full 3D world only. Metres, +X east, +Y up, +Z south. Mapped rotation baked once.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on the open HRDEM elevation model of Natural Resources Canada, setting-out checked on public orthophotos of the City of Toronto',
  note: "Toronto's Art Deco 'Palace of Purification', opened in 1941 on the shore of Lake Ontario: the long filter building with its two entrance towers and glazed lantern, the service building with its tall tower and chimney, and the pumping station. The planted terrace and fountain below the forecourt are left out: they lie under the plane of the flat map. The north side of the filter building repeats the lake side, no photograph of it was found. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
