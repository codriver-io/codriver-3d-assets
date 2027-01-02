// Unionville historic station. Dimensions and their evidence: docs/3d-top-cities-unionville-station.md
export const SPEC = {
  id: 'unionville-station', name: 'Unionville Historic Station', kind: 'building', ready: true, origin: [-79.311190, 43.864527], height: 8.1, padM: 13, frontageBearing: 326,
  turn: -34, half: 9.55, walls: [-4.75, 2.6], roof: [-5.3, 5.15], ridge: [-.85, 6.75],
};
export const PALETTES = {
  light: { siding: '#bdb6ae', batten: '#aaa39c', green: '#55685d', roof: '#85796a', deck: '#8f8475', brick: '#a5573e', glass: '#4d585d', white: '#e6e2d8', iron: '#2b2d2d' },
  dark: { siding: '#69655f', batten: '#5b5752', green: '#26342e', roof: '#443f38', deck: '#4c463e', brick: '#623527', glass: '#dba75c', white: '#8b877e', iron: '#191b1b' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the car park on Station Lane; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on the open HRDEM elevation model of Natural Resources Canada, Open Government Licence – Canada',
  note: "The former railway station of Unionville in Markham: a long board-and-batten building with a green wainscot, tall sashes in green frames, a cedar roof whose deep eave shelters the platform on timber brackets, a brick chimney and the station name on the gable. The openings of the platform wall are only partly visible on the photographs and are laid out by rhythm. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
