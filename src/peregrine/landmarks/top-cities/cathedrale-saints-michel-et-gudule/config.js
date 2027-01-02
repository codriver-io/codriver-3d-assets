// Cathedral of St Michael and St Gudula, Brussels. Dimensions and their evidence: docs/3d-top-cities-cathedrale-saints-michel-et-gudule.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'cathedrale-saints-michel-et-gudule', name: 'Cathedral of St Michael and St Gudula', kind: 'building', ready: true, origin: [4.3603, 50.8478], height: 71, padM: 78, frontageBearing: 268,
  axis: { z: -2.85, turn: 1.58 }, eave: 30.5, ridge: 39.2,
  // The ground climbs 3 m from the west front to the choir; the model stands on the level of the west terrace.
  terrainPad: { rings: FOOTPRINTS, refs: [[4.35918, 50.84784], [4.35973, 50.84764], [4.35973, 50.84805]], datum: 'median', featherM: 10 },
};
export const PALETTES = {
  light: { stone: '#cfc7b4', trim: '#ded7c6', carved: '#b0a791', slate: '#54585e', lead: '#7f8f97', glass: '#4a5560', void: '#34363b', door: '#4a3d31', gold: '#c9a13b' },
  dark: { stone: '#8f8468', trim: '#a69a7a', carved: '#746a52', slate: '#2c3138', lead: '#414c54', glass: '#b98a4c', void: '#54452f', door: '#2b2520', gold: '#d9b045' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 on the terrace before the west front; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling. Full 3D world levels the ground under the church through terrainPad.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "Brabantine Gothic cathedral: two square 60 m west towers without spires round a great window and gabled portal, seven gabled chapels under flying buttresses, transept fronts with porches, tall flanking chapels, domed east chapel and a needle flèche. The flight of steps down to the park, the terrace wall and the balustrade along the south street are left to the terrain and the base map. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
