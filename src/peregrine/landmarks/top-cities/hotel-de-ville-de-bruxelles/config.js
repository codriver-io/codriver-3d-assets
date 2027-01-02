// Brussels Town Hall. Dimensions and their evidence: docs/3d-top-cities-hotel-de-ville-de-bruxelles.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'hotel-de-ville-de-bruxelles', name: 'Brussels Town Hall', kind: 'building', ready: true, origin: [4.3517, 50.8464], height: 96, padM: 66, frontageBearing: 39, terrainPad: { rings: FOOTPRINTS, refs: [[4.352033, 50.846834], [4.352298, 50.846697]], datum: 'median', featherM: 15 },
  axis: { x: 18.5, z: -27.5, turn: 51 }, eave: 21, ridge: 34, gallery: [37.2, 52.4, 65], spire: [75.6, 91.4],
};
export const PALETTES = {
  light: { stone: '#c6bda9', trim: '#d8d0bd', carved: '#aca28d', porch: '#7f7664', rear: '#c4b492', slate: '#595b5f', lead: '#8b9197', glass: '#4b5660', void: '#33343a', lace: '#8b9095', door: '#43392f', gold: '#c9a13b' },
  dark: { stone: '#8d8063', trim: '#a3946f', carved: '#73684f', porch: '#6a5836', rear: '#6d634c', slate: '#2e343c', lead: '#454b52', glass: '#c79a58', void: '#5b4a30', lace: '#4d483e', door: '#2b2520', gold: '#d9b045' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the Grand-Place; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "The Gothic town hall on the Grand-Place: an arcaded front with a frieze of figures and steep slate roofs full of dormers, ringed corner turrets and stepped gables, and the off-centre 96 m tower whose octagon and openwork spire carry a gilded Saint Michael. The facades to the side streets and to the courtyard are schematic; flags and lamps are left out. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
