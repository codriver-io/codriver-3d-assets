// Cinquantenaire Arcade. Dimensions and their evidence: docs/3d-top-cities-cinquantenaire-arcade.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'cinquantenaire-arcade', name: 'Cinquantenaire Arcade', kind: 'building', ready: true, origin: [4.3928, 50.8403], height: 46.9, padM: 190, frontageBearing: 288.2, terrainPad: { rings: FOOTPRINTS, refs: [[4.392103, 50.840255], [4.392281, 50.840599]], datum: 'median', featherM: 20 },
  centre: [12.75, -20.55], axisDeg: 18.2, // middle of the central bay; the passages run along local X, the arch along local Z
  bay: 15.1, archW: 9.6, spring: 17, half: 29.5, colonnade: { centre: [-43, 26], r: 36.9, depth: 10.6, end: -52.8 },
};
export const PALETTES = {
  light: { stone: '#b2aea5', trim: '#c0bcb3', rough: '#7d7a74', column: '#bcb8ae', vault: '#7d7567', wall: '#a8936a', mosaic: '#7b5a35', bronze: '#6fa391', gold: '#c09a45', roof: '#74777a', glass: '#4d5c64' },
  dark: { stone: '#7c7362', trim: '#8c8370', rough: '#45423c', column: '#938975', vault: '#8a734a', wall: '#a98544', mosaic: '#7a5228', bronze: '#3f6459', gold: '#97773a', roof: '#33363a', glass: '#c79a58' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open elevation model DHMV II and orthophotos of Digitaal Vlaanderen',
  note: "Brussels’ triple triumphal arch of 1905 in the Parc du Cinquantenaire: three equal arches between paired Ionic columns, bronze seated provinces on round pedestals at the foot, eight bronze figures on the attic, the bronze quadriga of Brabant raising the flag on top, and the two curved colonnades with their mosaic back wall that sweep west to the museum pavilions, with the north pavilion’s barrel roof and glass gable. The north pavilion and curved hall are part of the model because OpenStreetMap maps them as one building with the arch; the south pavilion and the two long halls stay the plain map’s, so the two sides of the forecourt differ in detail. The back of the north pavilion was not seen in a photograph and repeats its front. The inscriptions, the royal arms and the mosaic scenes are suggested, not copied. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
