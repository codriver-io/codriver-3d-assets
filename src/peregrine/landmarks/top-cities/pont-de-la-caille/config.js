// Pont de la Caille (pont Charles-Albert), 1839. Dimensions and their evidence: docs/3d-top-cities-pont-de-la-caille.md
const ORIGIN = [6.111284, 46.011755], M = 111195, K = Math.cos(ORIGIN[1] * Math.PI / 180), T = -78.95 * Math.PI / 180;
const disc = (u, w, r, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i * 2 * Math.PI / n, a = u + r * Math.cos(t), b = w + r * Math.sin(t); return [ORIGIN[0] + (a * Math.cos(T) - b * Math.sin(T)) / (111320 * K), ORIGIN[1] - (a * Math.sin(T) + b * Math.cos(T)) / M]; });
const box = (u0, u1, w) => [[u0, -w], [u1, -w], [u1, w], [u0, w], [u0, -w]].map(([a, b]) => [ORIGIN[0] + (a * Math.cos(T) - b * Math.sin(T)) / (111320 * K), ORIGIN[1] - (a * Math.sin(T) + b * Math.cos(T)) / M]);
export const SPEC = {
  id: 'pont-de-la-caille', name: 'Pont de la Caille', kind: 'bridge', ready: true, origin: ORIGIN, height: 26, padM: 170, frontageBearing: 101, nearM: 700,
  // The two gate towers stand on the rims of the gorge: a small pad under each pair, nothing under the deck.
  // The map's coarse ground keeps the south rim up to 35 m too far out, over the deck: two steps cut it back towards the surveyed slope.
  terrainPad: { rings: [disc(97, 0, 8.5, 14), disc(-97, 0, 8.5, 14), disc(135, -5.2, 5), disc(135, 4.6, 5)], refs: [disc(101, 0, 0)[0], disc(-101, 0, 0)[0]], datum: 'median', featherM: 4, terraces: [{ ring: box(-84, -67, 11), offsetM: -7, featherM: 5 }, { ring: box(-66, -42, 11), offsetM: -17, featherM: 6 }] },
};
export const PALETTES = {
  light: { stone: '#cdc7b6', band: '#b0aa9b', rock: '#b3ad9d', dark: '#2f2e2b', deck: '#9b8a75', rail: '#e3e5e2', truss: '#6e5a4c', cable: '#6b4a3f', red: '#54443b' },
  dark: { stone: '#8b8577', band: '#726d62', rock: '#4c4a43', dark: '#100f0e', deck: '#4d453b', rail: '#8c8f8d', truss: '#372e28', cable: '#8d857d', red: '#2c2420' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The suspension bridge opened on 11 July 1839 over the gorge of the Usses, named after King Charles-Albert of Sardinia: two gates of paired round towers with battlements, cables slung over 193 m and a light timber deck about 147 m above the stream. The model includes both gates, the iron stairs round two of the towers, the white lattice parapets, every hanger bundle, and the two stone blocks that hold the cables on the north side. On the south side the back stays run into the rock across the road; a small piece of rock face, simplified, holds them on the flat map. The road bridge beside it (Pont Caquot, 1928) is left to the base map. The footings of the towers below the ground of the gates are not modelled. The bridge is closed for works until June 2027 according to OpenStreetMap; it is shown in its usual state. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};
