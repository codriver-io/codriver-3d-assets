// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aga Khan Museum. Dimensions and their evidence: docs/3d-top-cities-aga-khan-museum.md
export const SPEC = {
  id: 'aga-khan-museum', name: 'Aga Khan Museum', kind: 'building', ready: true, origin: [-79.33222, 43.72528], height: 19.8, padM: 56, frontageBearing: 213,
  // Frame: +u south-east along the entrance front, +v south-west towards the park. Folded walls: inset at the ground, the fold and the roof edge.
  centre: [17.7, -1.7], turn: 33.2, half: [29.25, 42.4], inset: [1, 2.3, 0], fold: 6.6, roof: 12.5, edge: 13, auditorium: [-12.95, 23.6], court: [-3.4, -6.5],
};
export const PALETTES = {
  light: { stone: '#e9e8e3', joint: '#c9c9c5', shade: '#dbdad4', metal: '#bdb9ad', seam: '#96938a', gravel: '#b3aca0', glass: '#3b454a', lattice: '#8fa5a4', soffit: '#77756f', dark: '#2e2f30', court: '#d5d2c8' },
  dark: { stone: '#a3a39e', joint: '#82827e', shade: '#92918b', metal: '#8b8677', seam: '#726d60', gravel: '#6a655c', glass: '#d0a868', lattice: '#c9b27c', soffit: '#5a5448', dark: '#1d1d1e', court: '#8a867b' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the forecourt; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on the open HRDEM elevation model of Natural Resources Canada, setting-out checked on public orthophotos of the City of Toronto',
  note: "Fumihiko Maki's museum of 2014 in Toronto: a white granite box whose walls fold in at mid height and flare out again, a wedge cut before the faceted hexagon of the auditorium, a deep entrance under a thin metal wing and a glazed courtyard in the middle. The north-east and north-west fronts were not found on photographs; their openings are plain. The depth of the entrance recess is estimated. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
