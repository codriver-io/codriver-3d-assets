// Jerónimos Monastery. Dimensions and their evidence: docs/3d-top-cities-mosteiro-dos-jeronimos.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'mosteiro-dos-jeronimos', name: 'Jerónimos Monastery', kind: 'building', ready: true, origin: [-9.2065605, 38.6977652], height: 49, padM: 170, frontageBearing: 162, terrainPad: { rings: FOOTPRINTS, refs: [[-9.206107, 38.697253], [-9.206545, 38.697142]], datum: 'median', featherM: 20 }, turn: -18.24,
  bays: [26.4, 37.3, 47.2, 55.7], nave: [21.6, 24.2], transept: 24.2, tower: [22.6, 33, 36, 44.4], wing: [14.6, 16, 19.6], cloister: 12.6,
};
export const PALETTES = {
  light: { stone: '#e2dac8', trim: '#d3c9b4', carved: '#bfb39c', tile: '#b06e50', terrace: '#cdc7b9', dome: '#8b867a', glass: '#41464c', void: '#312c29', door: '#4b352a' },
  dark: { stone: '#9a907b', trim: '#8b806b', carved: '#786d59', tile: '#5a3628', terrace: '#6a665b', dome: '#524e46', glass: '#d5a35c', void: '#54391f', door: '#2e2119' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the south portal; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; setting-out checked on the 2018 orthophotos of the Direção-Geral do Território',
  note: "The Jerónimos Monastery in Belém: the white Manueline church with its richly carved south portal, crested parapet and domed octagonal tower, the vaulted cloister with cut-off corners behind it, and the 180 m long dormitory range with pointed stair turrets, buttresses and two-light arcades facing the gardens. No open elevation model of Lisbon was available; heights come from photographs scaled on the mapped front. The north and east sides of the cloister ranges are not covered by photographs and are kept plain. The modern annex in the western courtyard and the Casa Pia school behind the monastery are not modelled. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
