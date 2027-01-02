// Cathedral Church of St. James. Dimensions and their evidence: docs/3d-top-cities-st-james-cathedral-toronto.md
export const SPEC = {
  id: 'st-james-cathedral-toronto', name: 'Cathedral Church of St. James', kind: 'building', ready: true, origin: [-79.37389, 43.65028], height: 92.9, padM: 72, frontageBearing: 164,
  turn: -16.4, eave: 19.5, ridge: 27.5, spire: [46.6, 61.7, 73.7, 89],
};
export const PALETTES = {
  light: { stone: '#c9b48a', trim: '#ab997a', copper: '#70b195', roof: '#7fae97', metal: '#454b48', glass: '#4a545b', void: '#2f3032', door: '#4a3627', dial: '#eceae0' },
  dark: { stone: '#7a6c52', trim: '#665b49', copper: '#4b7566', roof: '#4a6257', metal: '#282d2c', glass: '#c79a58', void: '#33291f', door: '#2d231b', dial: '#f6e7bd' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the south porch; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint, parts and heights © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; setting-out checked on the City of Toronto orthophoto, Open Government Licence – Toronto',
  note: "Toronto’s Gothic Revival cathedral of St. James on King Street: yellow brick with sandstone trim, a buttressed tower with three tall louvres and a gabled clock on every side, and a slender green copper spire of 93 m with two galleries; behind it the copper-roofed nave with its aisles, side gables, turrets and polygonal apse. The apse and the vestry are laid out from the orthophoto and the mapped parts, not from photographs. The fountain monument in the garden and the parish house next door are not part of the model. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};
