// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Passerelle du Palais de Justice, Lyon. Dimensions and their evidence: docs/3d-top-cities-passerelle-palais-de-justice-lyon.md
const ORIGIN = [4.83, 45.7615], M = 111195, K = Math.cos(ORIGIN[1] * Math.PI / 180);
const disc = (x, z, r, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i * 2 * Math.PI / n; return [ORIGIN[0] + (x + r * Math.cos(t)) / (111320 * K), ORIGIN[1] - (z + r * Math.sin(t)) / M]; });
const LANDINGS = [[-61.5, -18.4], [76.5, 14], [74.6, 23.6]];
export const SPEC = {
  "id": "passerelle-palais-de-justice-lyon", "name": "Passerelle du Palais de Justice", "kind": "bridge", "ready": true,
  "origin": ORIGIN, "height": 28.6, "padM": 112, "frontageBearing": 195,
  // The rigid deck rests at quay level: small pads under the landings, the mast pier and the cable anchorage.
  // Two points, not three: three or more are also read as the ground that clears trees. The second landing has the middle height in the smoothed ground the app reads.
  "terrainPad": { "rings": [...LANDINGS.map(([x, z]) => disc(x, z, 3)), disc(59.5, 14, 5.5), disc(97, 23.8, 4.5)], "refs": [1, 1].map((i) => disc(...LANDINGS[i], 0)[0]), "datum": "median", "featherM": 4 }
};
export const PALETTES = {
  "light": { "steel": "#8d3d34", "shade": "#70312b", "concrete": "#bdb8ab", "walk": "#80605f", "rail": "#d2c08f", "cable": "#d5d8d7", "bronze": "#4c4a45", "lamp": "#dccb9c" },
  "dark": { "steel": "#7d3a33", "shade": "#5a2c27", "concrete": "#6f7069", "walk": "#5b4344", "rail": "#9b8450", "cable": "#8f979c", "bronze": "#2f3134", "lamp": "#ffd17c" }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The cable-stayed footbridge of 1983 between quai Saint-Antoine and the old law courts of Lyon, officially passerelle Pierre Truche since 2024. The model shows its single red mast, an inverted Y on two concrete feet near the east bank, the fan of stays, the gently cambered red deck and the sculpted anchorage on the quay. Only the top of the mast's concrete feet shows, since the map has no lower water level. In the Full 3D world the river lies 6.3 m lower: a small pad of ground is raised under the mast's feet. The east stairs are drawn as a slope. The anchorage lies outside the mapped outline. Lamp posts are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};
