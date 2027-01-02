// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Terminal YHU, aéroport métropolitain de Montréal (Saint-Hubert). Dimensions and their evidence: docs/3d-top-cities-terminal-yhu-saint-hubert.md
export const SPEC = {
  "id": "terminal-yhu-saint-hubert",
  "name": "Terminal YHU, aéroport métropolitain de Montréal (Saint-Hubert)",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.39934,
    45.52081
  ],
  "height": 13,
  "padM": 45,
  "frontageBearing": 133
};
export const PALETTES = {
  light: { white: '#f0f2f1', beige: '#cbb498', panel: '#b9b1a6', teal: '#4f978f', glass: '#3e4c54', slate: '#505558', roof: '#b9bcb9', steel: '#8e9396' },
  dark: { white: '#7f8485', beige: '#6e6050', panel: '#5d5750', teal: '#3b7a73', glass: '#c7a464', slate: '#2a2d30', roof: '#55595a', steel: '#4b4f52' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Passenger terminal opened in June 2026 at the Saint-Hubert airport: a long low hall with a teal glass frieze under a white band, stone-coloured entrance portals and one long canopy, and nine boarding bridges on the apron side.",
};
