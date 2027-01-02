// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Saint-Jean, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-pont-saint-jean-bordeaux.md
export const SPEC = {
  id: "pont-saint-jean-bordeaux",
  name: "Pont Saint-Jean",
  kind: "bridge",
  ready: true,
  origin: [-0.5538,44.832637],
  height: 16.4,
  padM: 260,
  frontageBearing: 304,
  rangeM: 2500,
  nearM: 900,
  belowGradeM: 17.8,
  laneMaterials: ['mark'], // its own dashes step aside for the mapped lanes
  road: {"centre":[0.38,0.26],"turnDeg":-54.9,"halfLengthM":237,"deckWidthM":26.5,"walkWestM":4.2,"walkEastM":1.4,"crownM":8.45,"crownXM":20,"curve":0.000033,"piersXM":[-192.5,-115.5,-38.5,38.5,115.5,192.5],"profile":"y = 8.45 - 0.000033 (x - 20)^2"},
};
// Material: [day, night].
const COLOURS = {
  concrete: ["#8f8b82","#45484b"],
  asphalt: ["#55595b","#2a3035"],
  walk: ["#aaa69c","#565a5c"],
  shade: ["#6b665d","#33363a"],
  rail: ["#7f93a3","#4c5a66"],
  pole: ["#9aa09f","#58636a"],
  lamp: ["#e6e0ca","#ffd999"],
  mark: ["#d8d6cc","#8e979b"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Deck, ribs, columns and railings of the 1965 road bridge. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river.",
};
