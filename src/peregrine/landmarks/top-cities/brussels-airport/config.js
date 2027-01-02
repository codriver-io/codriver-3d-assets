// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Brussels Airport (Zaventem). Dimensions and their evidence: docs/3d-top-cities-brussels-airport.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = { id: 'brussels-airport', name: "Brussels Airport (Zaventem)", kind: 'building', ready: true, origin: [4.483,50.898], height: 31.6, padM: 345, frontageBearing: 241.7, terrainPad: { rings: FOOTPRINTS, refs: [[4.481259, 50.897097], [4.480854, 50.897574]], datum: 'median', featherM: 25 }, deck: 9.5, hall: 21, spine: 30 };
export const PALETTES = {
  light: { glass: '#4b5b67', frame: '#bbbebb', stone: '#cbc4b3', clad: '#969b9e', roof: '#84837d', metal: '#dcdedc', concrete: '#aaa69c', asphalt: '#6c6e6f', dark: '#5a5e62', soffit: '#6d7073' },
  dark: { glass: '#a8844f', frame: '#6e706f', stone: '#7b766a', clad: '#55595e', roof: '#3e3f3e', metal: '#7d8082', concrete: '#5a5852', asphalt: '#33363a', dark: '#2c2f33', soffit: '#6b5d45' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "The Brussels Airport departures terminal at Zaventem: a glass front with an older stone wing beside it, 200 m together, over an elevated drop-off deck on round columns, a long projecting canopy hung with repeated white inclined struts from dark brackets, white entrance pods, a glazed ridge roof behind and the octagonal stone-and-blue-glass pavilion at the north end. Lettering, logos, signs and advertising are left out, the sign on the stone wing included. The deck stops at the kerb, because the departures road itself is drawn by the map and a model deck would cover it and the car on it. The control tower (about a kilometre away), the piers and the connector are left to the map. Window rhythm on the side and back walls is schematic. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
