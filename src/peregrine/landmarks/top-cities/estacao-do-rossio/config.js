// Rossio station. Dimensions and their evidence: docs/3d-top-cities-estacao-do-rossio.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'estacao-do-rossio', name: 'Rossio Station', kind: 'building', ready: true, origin: [-9.1407475, 38.7144437], height: 29.6, padM: 150, frontageBearing: 56,
  // Level of the square at the two front corners; the hill behind meets the hall walls within a few metres.
  terrainPad: { rings: FOOTPRINTS, refs: [[-9.1409822, 38.714089], [-9.1406006, 38.7142796]], datum: 'median', featherM: 8 },
  front: 45.4, floors: [7.2, 7.9, 19.6], cornice: 20.6, parapet: 22.1, shed: [17, 24, 26.2],
};
export const PALETTES = {
  light: { stone: '#e4d6ba', trim: '#cfbf9f', carved: '#bfaf90', frame: '#75222d', glass: '#454a52', void: '#322c2c', tile: '#b75a3c', shed: '#d3d6d3', seam: '#a9adab', sky: '#7f8a90', dial: '#f3f0e6' },
  dark: { stone: '#978b75', trim: '#887c67', carved: '#73685a', frame: '#451720', glass: '#d8a45b', void: '#4a3620', tile: '#5e3225', shed: '#575c5d', seam: '#45494a', sky: '#a08a5e', dial: '#f8ebc6' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the entrance on Praça Dom João da Câmara; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; setting-out checked on the 2018 orthophotos of the Direção-Geral do Território',
  note: "Lisbon’s Rossio station of 1890: a Neo-Manueline limestone front with two interlaced horseshoe portals, triple round windows under rich mouldings, an openwork parapet with twisted pinnacles and a small clock turret; behind it the long wing along Calçada do Carmo and the wide train hall on the upper level. No open elevation model of Lisbon was available. The heights of the train hall and its far end are estimates, and the openings of the wing repeat one bay seen on photographs 4 and 5. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
