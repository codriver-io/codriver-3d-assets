// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Brossard REM station. Dimensions and their evidence: docs/3d-top-cities-station-brossard-rem.md
export const SPEC = {
  "id": "station-brossard-rem",
  "name": "Brossard REM station",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.431746,
    45.437286
  ],
  "height": 8,
  "padM": 195,
  "frontageBearing": 336
};
export const PALETTES = {
  light: { concrete: '#a9a69e', white: '#dcdfde', frost: '#b9cacb', glass: '#4f6a77', frame: '#4a5054', roof: '#959b9d', timber: '#b98a57' },
  dark: { concrete: '#595853', white: '#737879', frost: '#8b8a72', glass: '#a58a55', frame: '#25282b', roof: '#53585a', timber: '#6b4f32' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "The southern terminus of the Réseau express métropolitain (opened 31 July 2023): two long glazed platform halls with flat roofs, a west entrance block under a frosted-glass upper box, and the covered platforms of the Brossard bus terminus.",
};
