// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Charles-De Gaulle. Dimensions and their evidence: docs/3d-top-cities-pont-charles-de-gaulle-montreal.md
export const SPEC = {
  "id": "pont-charles-de-gaulle-montreal",
  "name": "Pont Charles-De Gaulle",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -73.5088,
    45.7023
  ],
  "height": 27,
  "padM": 60,
  "frontageBearing": 89,
  "footprintless": true,
  "nearM": 800,
  "rangeM": 3000
};
export const PALETTES = {
  light: { girder: '#a5895a', shadow: '#5f5440', parapet: '#a3aaa5', concrete: '#9a917f', asphalt: '#66696c', paint: '#ece9de', pole: '#9aa3a7', lamp: '#eef0ea' },
  dark: { girder: '#5d5038', shadow: '#2f2a22', parapet: '#555c5b', concrete: '#575249', asphalt: '#32383e', paint: '#a9adae', pole: '#596268', lamp: '#ffdd9c' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Kilometre-long bridge of autoroute 40 over the Rivière des Prairies at the eastern tip of the island of Montréal, 1967: ochre steel plate girders on concrete walls with four tapered columns.",
};
