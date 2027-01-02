// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Olivier-Charbonneau. Dimensions and their evidence: docs/3d-top-cities-pont-olivier-charbonneau.md
export const SPEC = {
  "id": "pont-olivier-charbonneau",
  "name": "Pont Olivier-Charbonneau",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -73.61885,
    45.6364
  ],
  "height": 61.5,
  "padM": 60,
  "frontageBearing": 54,
  "footprintless": true,
  "nearM": 900,
  "rangeM": 3400
};
export const PALETTES = {
  light: { steel: '#7aa3bf', shadow: '#5d7075', concrete: '#c6c4bc', stone: '#a9a69d', barrier: '#cfc6b4', asphalt: '#66696c', path: '#77787a', rail: '#b9c6ca', paint: '#ece9de', cable: '#5a6166', pole: '#9aa3a7', lamp: '#eef0ea' },
  dark: { steel: '#43637a', shadow: '#29343a', concrete: '#74777a', stone: '#53555a', barrier: '#66645f', asphalt: '#32383e', path: '#3a3f44', rail: '#657278', paint: '#a9adae', cable: '#7d878d', pole: '#596268', lamp: '#ffdd9c' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Toll bridge of autoroute 25 over the Rivière des Prairies, opened in 2011: a 510 m cable-stayed section with four free-standing concrete towers, then a steel plate-girder viaduct to Montréal, 1.2 km in all.",
};
