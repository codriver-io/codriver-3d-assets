// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// La Station (Mies van der Rohe service station). Dimensions and their evidence: docs/3d-top-cities-la-station-ile-des-soeurs.md
export const SPEC = {
  "id": "la-station-ile-des-soeurs",
  "name": "La Station (Mies van der Rohe service station)",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.5446,
    45.4601
  ],
  "height": 5.4,
  "padM": 36,
  "frontageBearing": 226
};
export const PALETTES = {
  light: { steel: '#2c2e30', roof: '#323436', brick: '#b49c76', glass: '#40565a', white: '#e6e6e1', paving: '#aaa79f', lamp: '#d9d8cc' },
  dark: { steel: '#1b1e22', roof: '#24272b', brick: '#665943', glass: '#8f7a52', white: '#77787a', paving: '#4e4e4c', lamp: '#efe2b8' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Ludwig Mies van der Rohe's 1969 service station on Nuns' Island, now a community centre: one long thin black steel roof on black columns over a buff brick pavilion, a glass pavilion and the open pump court.",
};
