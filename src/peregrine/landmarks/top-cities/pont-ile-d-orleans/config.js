// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de l'Île-d'Orléans. Dimensions and their evidence: docs/3d-top-cities-pont-ile-d-orleans.md
export const SPEC = {
  "id": "pont-ile-d-orleans",
  "name": "Pont de l'Île-d'Orléans",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -71.1341302,
    46.8794745
  ],
  "height": 75,
  "padM": 60,
  "frontageBearing": 196,
  "footprintless": true,
  "nearM": 1000,
  "rangeM": 3800
};
export const PALETTES = {
  light: { steel: '#5b7a6d', concrete: '#bdb09a', asphalt: '#66696c', paint: '#e6cf7a', cable: '#64796f', pole: '#8d979a', lamp: '#eef0ea' },
  dark: { steel: '#3f6456', concrete: '#6b665d', asphalt: '#32383e', paint: '#a8955a', cable: '#a3beb2', pole: '#565f64', lamp: '#ffdd9c' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Green steel suspension bridge of 1935 between Québec City and Île d'Orléans: a 323 m main span between cross-braced towers, with long deck-truss approaches on twin-shaft concrete piers.",
};
