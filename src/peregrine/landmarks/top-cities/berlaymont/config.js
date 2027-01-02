// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Berlaymont building. Dimensions and their evidence: docs/3d-top-cities-berlaymont.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'berlaymont', name: 'Berlaymont building', kind: 'building', ready: true, origin: [4.3827, 50.8437], height: 57.4, padM: 118, frontageBearing: 143, terrainPad: { rings: FOOTPRINTS, refs: [[4.383647, 50.842976], [4.383306, 50.842813]], datum: 'median', featherM: 20 },
  soffit: 5.4, roof: 50.9, floors: 13, louvres: 36, // y = 0 is the forecourt, about 59.7 m above sea level
};
export const PALETTES = {
  light: { glass: '#46555e', lit: '#5a6a72', slab: '#8f9a9d', louvre: '#a4adaf', frame: '#c6cbca', terra: '#b5714c', slate: '#444a50', roof: '#8d9190', soffit: '#4b4e50', cream: '#d9c795', solar: '#383f47', drum: '#a9adae' },
  dark: { glass: '#3a4045', lit: '#c79a58', slab: '#3c4245', louvre: '#6a7173', frame: '#858988', terra: '#6d4229', slate: '#1e2226', roof: '#464a4b', soffit: '#6b5a3d', cream: '#b08f55', solar: '#171b21', drum: '#5a6063' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "The European Commission’s headquarters above the Schuman roundabout: four wings of unequal length curving out of one core, their long concave fronts screened by rows of silver louvres on white posts, terracotta end walls split by a dark glazed strip, a recessed ground floor under the hanging body, and the elliptical council room standing on the roof of the Schuman wing. The ground falls about five metres from the roundabout to the west; the model stands on one level, the forecourt. The rows of louvres are wider apart than the real blades. Banners, flags, emblems, the name on the wall, gardens and moat are left out; the flagpoles are plain. The north side is set out from aerial and height data only. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
