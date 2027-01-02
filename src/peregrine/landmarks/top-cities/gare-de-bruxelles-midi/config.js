// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Brussels-South station (Bruxelles-Midi). Dimensions and their evidence: docs/3d-top-cities-gare-de-bruxelles-midi.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = { id: 'gare-de-bruxelles-midi', name: "Brussels-South station (Bruxelles-Midi)", kind: 'building', ready: true, origin: [4.337006,50.835157], height: 37.4, padM: 260, frontageBearing: 128.6, terrainPad: { rings: FOOTPRINTS, refs: [[4.336997, 50.834976], [4.336287, 50.834411]], datum: 'median', featherM: 20 } };
export const PALETTES = {
  light: { brick: '#cbb07c', brickShade: '#b89c69', stone: '#99958b', trim: '#d3cbb5', glass: '#53636b', glassBrick: '#a7bbbb', frame: '#8f958f', dark: '#46474a', roof: '#76736b', metal: '#d5d6d3' },
  dark: { brick: '#756447', brickShade: '#68573d', stone: '#55534e', trim: '#7b7565', glass: '#bd9353', glassBrick: '#c2a96f', frame: '#4f534f', dark: '#27282a', roof: '#3b3a37', metal: '#75787a' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "Brussels-South's post-war yellow-brick front on Avenue Fonsny: the canopy pavilion with its glass-brick window and flagpoles where the trams turn under the station, the stepped six-storey corner block, the long block with its tall bowed stair bay of glass brick over a grey stone base, the high post-office slab under its dark overhanging lid with a curtain wall and grey end panel, and the lower southern wings. Lettering, logos and banners are left out. No clock or clock tower could be found in the available photographs, so none is modelled. The Eurostar entrance and the large office block on the north-west side of the tracks, the train-hall roofs and the viaduct are left to the map. Rear facades are schematic. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
