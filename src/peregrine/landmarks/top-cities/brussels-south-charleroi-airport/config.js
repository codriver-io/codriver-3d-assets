// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Brussels South Charleroi Airport. Dimensions and their evidence: docs/3d-top-cities-brussels-south-charleroi-airport.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = { id: 'brussels-south-charleroi-airport', name: "Brussels South Charleroi Airport", kind: 'building', ready: true, origin: [4.470318,50.469569], height: 14.2, padM: 250, frontageBearing: 155.6, terrainPad: { rings: FOOTPRINTS, refs: [[4.471123, 50.469088], [4.470352, 50.468864]], datum: 'median', featherM: 25 } };
export const PALETTES = {
  light: { glass: '#4f6678', white: '#ccccc5', clad: '#9b9fa1', roof: '#93969a', roofRib: '#aeb1b3', metal: '#b4b9bd', dark: '#4a4e52', wood: '#b07b52', tent: '#dcdad2', concrete: '#a8a49b' },
  dark: { glass: '#a8844f', white: '#7c7c76', clad: '#55595e', roof: '#414446', roofRib: '#585c5e', metal: '#74787c', dark: '#26292c', wood: '#6a4b35', tent: '#8b877b', concrete: '#57554f' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open LiDAR elevation models 2021-2022 and orthophotos of the Service public de Wallonie',
  note: "Charleroi's terminal 1: a very long low gallery glazed in a deep white frame, a set-back upper storey with its sunshade and long blank sign panel, the dark look-out cab hanging in front of that panel, the long thin entrance canopy on leaning steel struts between two timber pylons, and the white peaked tent roofs of the bus stands. The apron lies 6 m below the street and the model stands at street level, so the apron front's ground floor, with its grey and orange cladding and gate doors, is left out. Lettering, logos and advertising are left out. The position and extent of the entrance canopy rest on one photograph and the mapped outline, not on a survey. The landside facade is schematic for lack of photographs. Terminal 2, the car parks and the remote control tower are left to the map. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
