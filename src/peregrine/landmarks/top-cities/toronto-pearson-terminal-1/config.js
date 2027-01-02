// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Toronto Pearson Airport Terminal 1. Dimensions and their evidence: docs/3d-top-cities-toronto-pearson-terminal-1.md
export const SPEC = { id: 'toronto-pearson-terminal-1', name: "Toronto Pearson Airport Terminal 1", kind: 'building', ready: true, origin: [-79.6122,43.6813], height: 70, padM: 580, frontageBearing: 358, centre: [53.2, -199.2], front: 193.9 };
export const PALETTES = {
  light: { roof: '#aab1b2', panel: '#b9bfc0', deck: '#aeb0aa', glass: '#5d8586', sky: '#4e6c74', frame: '#dfe2e0', concrete: '#c3c2ba', low: '#83898b', plant: '#8d9294', dark: '#2f3a3e' },
  dark: { roof: '#51544f', panel: '#676c6d', deck: '#464844', glass: '#c79a58', sky: '#8f7a52', frame: '#8d908e', concrete: '#7b7a73', low: '#4a4e50', plant: '#494d4f', dark: '#b58a4e' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open HRDEM elevation model of Natural Resources Canada and public orthophotos',
  note: "Toronto Pearson Terminal 1: the great hall as a slice of a ring under one shallow curved metal roof, eleven glazed strips fanned across it, tall glass towards the kerb with tall white props that lean slightly inwards, arched glazed ends, the round apron control tower with its two-storey drum and flared cab behind, and the curving concourse with its long piers. Signs, airline names, aircraft and loading bridges are left out. The raised departures road, its kerb canopies, the two footbridges, the parking garage and the people-mover station stay as mapped. Ground level is taken at the apron; the landside road lies about 5 m lower in reality. The round ends of the south pier are simplified and their height is assumed, because the surface model has a gap there. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
