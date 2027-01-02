// Arco da Rua Augusta. Dimensions and their evidence: docs/3d-top-cities-arco-da-rua-augusta.md
export const SPEC = {
  id: 'arco-da-rua-augusta', name: 'Arco da Rua Augusta', kind: 'building', ready: true, origin: [-9.1368, 38.7084], height: 37.8, padM: 24, frontageBearing: 163,
  turn: -17.2, half: 4.2, spring: 15.2, columns: [2, 12.4], cornice: 28, parapet: 29.7, group: 31.9,
};
export const PALETTES = {
  light: { stone: '#ddd4c2', trim: '#e9e2d3', carved: '#cbc1ae', panel: '#d2c8b5', vault: '#b9ae9a', lead: '#8b8f8a', glass: '#5a666c', void: '#3a3835', bronze: '#3f4d3f', dial: '#efeadd' },
  dark: { stone: '#968a74', trim: '#a99d86', carved: '#7d7261', panel: '#8a7f6b', vault: '#6b5f4b', lead: '#454a49', glass: '#c79a58', void: '#3a2f22', bronze: '#263027', dial: '#f6e7bd' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at Praça do Comércio; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; setting-out checked on the 2018 orthophotos of the Direção-Geral do Território',
  note: "The triumphal arch between Praça do Comércio and Rua Augusta in Lisbon, finished in 1875: paired columns and river gods, four statues before the attic, the royal arms towards the square, the great clock towards the street, and Glory crowning Valour and Genius on top. No open elevation model of Lisbon was available, so heights come from photographs scaled on the mapped width, within about a metre. The side arches inside the passage are closed niches. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
