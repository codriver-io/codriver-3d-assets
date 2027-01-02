// Palais de Justice de Bruxelles. Dimensions and their evidence: docs/3d-top-cities-palais-de-justice-bruxelles.md
const S = [ // outline in the set-out frame, clockwise from the north corner; front (Place Poelaert) is -Z
  [-69.7, -86.6], [-40.8, -86.6], [-40.8, -61.1], [-9, -61.1], [-9, -50], [9, -50], [9, -61.1], [40.5, -61.1], [40.5, -86.6], [69.5, -86.6],
  [69.5, -41.1], [71.7, -41.1], [71.7, -18.9], [78.9, -18.9], [78.9, -8], [74.9, -8], [74.9, 9.6], [78.9, 9.6], [78.9, 20.5], [72.1, 20.5], [72.1, 42.5], [70.7, 42.5], [70.7, 82.6],
  [46.8, 82.6], [46.8, 98.9], [39.5, 98.9], [39.5, 97.7], [12.4, 97.7], [12.4, 99.9], [-10.3, 99.9], [-10.3, 97.7], [-37.4, 97.7], [-37.4, 98.9], [-45.8, 98.9], [-45.8, 82.3], [-69.2, 82.3],
  [-69.2, 42.4], [-73.9, 42.4], [-73.9, 20.4], [-87.1, 20.4], [-87.1, 9.4], [-83.1, 9.4], [-83.1, -8.1], [-87.2, -8.1], [-87.2, -19.1], [-74.4, -19.1], [-74.4, -41.1], [-69.7, -41.1],
];
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'palais-de-justice-bruxelles', name: 'Palais de Justice de Bruxelles', kind: 'building', ready: true, origin: [4.3517, 50.8367], height: 105, padM: 122, frontageBearing: 41.7, terrainPad: { rings: FOOTPRINTS, refs: [[4.352339, 50.837428], [4.352764, 50.837187]], datum: 'median', featherM: 20 },
  centre: [-6.89, 4.64], axisDeg: 41.7, outline: S,
  // Right-hand courtyards [x0, z0, x1, z1]; the left-hand ones mirror them.
  courts: [[33, -22.5, 54, -7], [33, 6.5, 54, 24.5], [10.5, 42, 54.5, 60], [9.5, 71.5, 31, 85]],
  order: { foot: 2.5, head: 17.5, cornice: 22, roof: 22.6, rail: 25.4 },
};
export const PALETTES = {
  light: { stone: '#bbb1a0', shade: '#7b7264', trim: '#cdc4b4', column: '#b0a89b', base: '#9b9284', roof: '#7d8488', glass: '#444c51', door: '#4a4238', dome: '#3d434e', gold: '#c19a43', bronze: '#4c5249' },
  dark: { stone: '#70695a', shade: '#3c382f', trim: '#7f7665', column: '#665f53', base: '#524d43', roof: '#30353a', glass: '#c79a58', door: '#8a6a3c', dome: '#23272e', gold: '#a07f3a', bronze: '#2c302b' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "Joseph Poelaert’s law courts on Place Poelaert, 1866 to 1883: the giant open portico under its pediment between two long colonnades, front pavilions with windows between paired columns, a balustrade with urns round the whole terrace, the stepped mass in the middle, the square colonnaded stage with four seated bronzes, the round colonnade above it and the dark dome with gilded ribs, garland and crown. The ground falls about 5 m on the flanks and up to 20 m to the Marolles; the model stands on the level of Place Poelaert, so the rusticated ground floor of the other sides and the ramps are not there. The rear front and the courtyard walls are laid out from one aerial photo, the outline and the heights. Reliefs and trophies are suggested, not copied. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
