// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour CIBC. Dimensions and their evidence: docs/3d-top-cities-tour-cibc-montreal.md
export const SPEC = {
  "id": "tour-cibc-montreal",
  "name": "Tour CIBC",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.57107,
    45.4986
  ],
  "height": 184,
  "padM": 55,
  "frontageBearing": 146
};
export const PALETTES = {
  light: { slate: '#7f837a', glass: '#a9c0c4', dark: '#33383a', steel: '#a3a8a6', pale: '#c3c5bf', bronze: '#8f7a58', lobby: '#3d4a4f', roof: '#8b8a84' },
  dark: { slate: '#3c403c', glass: '#c2ab78', dark: '#191d20', steel: '#565c5e', pale: '#6a6e6c', bronze: '#4f4534', lobby: '#c2ab78', roof: '#3d4042' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Office tower of 1962 on boulevard René-Lévesque at Dorchester Square, 45 storeys, faced in green-grey slate with fine steel mullions.",
};
