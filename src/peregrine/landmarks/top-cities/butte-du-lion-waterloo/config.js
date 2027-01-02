// Lion's Mound, Waterloo. Dimensions and their evidence: docs/3d-top-cities-butte-du-lion-waterloo.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'butte-du-lion-waterloo', name: "Lion's Mound, Waterloo", kind: 'building', ready: true, origin: [4.40472, 50.67833], height: 52.8, padM: 86, frontageBearing: 33,
  mound: { toe: [5, -12.5, 80.4], top: [7.9, -13.2, 8.4], y: 40.6 }, plinth: 7.5,
  // The land here already rises to the mound: the pad takes the fields round its foot and holds them level under the model.
  terrainPad: { rings: FOOTPRINTS, refs: [[4.4051,50.67945],[4.4047,50.6774]], datum: 'median', featherM: 10 },
};
export const PALETTES = {
  light: { grass: '#76904f', stone: '#a8a294', cornice: '#8d887c', step: '#b0a797', iron: '#5d4a3b', rail: '#5d7371' },
  dark: { grass: '#33402c', stone: '#66655e', cornice: '#55544e', step: '#615d55', iron: '#2d2824', rail: '#39464a' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the foot of the mound; metres, +X east, +Y up, +Z south. No sea level, DEM or Mercator scaling. Full 3D world levels the ground under the model through terrainPad, because the open terrain already contains the hill.',
  attribution: 'Original procedural geometry for Codriver; setting-out and heights measured on the open orthophotos and LiDAR elevation models 2021-2022 of the Service public de Wallonie',
  note: "The steep grass cone of the Waterloo battlefield with its straight flight of 226 steps, the railed lookout and the cast-iron lion striding south on a tall blue-stone pedestal, right paw on the globe. The Panorama rotunda and the visitor buildings at the foot stay with the base map. In Full 3D world the open terrain already contains the hill, so a terrain pad levels the ground under the model. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
