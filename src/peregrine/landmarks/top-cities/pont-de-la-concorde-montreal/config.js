// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de la Concorde. Dimensions and their evidence: docs/3d-top-cities-pont-de-la-concorde-montreal.md
export const SPEC = {
  "id": "pont-de-la-concorde-montreal",
  "name": "Pont de la Concorde",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -73.53819,
    45.50558
  ],
  "height": 27.6,
  "padM": 60,
  "frontageBearing": 152,
  "footprintless": true,
  "nearM": 900,
  "rangeM": 3200
};
export const PALETTES = {
  light: { steel: '#a3b8c0', fascia: '#bccbd0', shadow: '#5f7078', concrete: '#b9b0a2', asphalt: '#6a6d6e', path: '#77756f', rail: '#a9c3cc', paint: '#ece9de', yellow: '#d9b445', pole: '#33383b', lamp: '#eef0ea' },
  dark: { steel: '#4c5d66', fascia: '#5c6c74', shadow: '#28323a', concrete: '#5d5b57', asphalt: '#33393f', path: '#3b3f42', rail: '#5c737d', paint: '#a9adae', yellow: '#94803c', pole: '#4a5156', lamp: '#ffdd9c' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Five-span steel box-girder bridge of 1965 that carries avenue Pierre-Dupuy from Cité du Havre to Île Sainte-Hélène, built for Expo 67: a pale blue girder of constant depth on four concrete piers with raked ice-breaking noses.",
};
