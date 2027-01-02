# Gibeau Orange Julep

Truncated orange shell with curved service windows and canopy, recessed entrance and a separate lettered orange-slice roadside sign.

Original procedural geometry authored 2026-09-27 from operator history and public photo references. Mapped footprint © OpenStreetMap contributors (ODbL 1.0). No third-party mesh, font, reference photograph or texture is shipped.

18.3m sphere follows operator near-60ft account; secondary 40ft reports conflict. Mapped envelope ~21.1m. Height, facade bearing and roadside sign offset are photo estimates; flat-map grade y=0. No Tesla hardware measurements.

Models: CC BY 4.0. Procedural code: CC BY 4.0. See [licensing](../../LICENSES.md) and [third-party notices](../../THIRD_PARTY_NOTICES.md).

## Geographic frame

Metres; +X east, +Y up, +Z south. Geographic origin: `[-73.65678575, 45.49571015]`. Heights are visual approximations.

## Build

`pnpm build:orange-julep`

Source: [`src/peregrine/landmarks/orange-julep-geometry.js`](../../src/peregrine/landmarks/orange-julep-geometry.js)

## References

- [Official operator](https://orangejulep.ca/)
- [Operator history · nearly 60ft current orange](https://orangejulep.ca/our-history/)
- [OSM footprint · way 364067316](https://www.openstreetmap.org/way/364067316)
- [Photographic references · Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gibeau_Orange_Julep)

## QA pass — October 2026

Reviewed against reference photographs and checked with `qa-metrics.mjs` (budgets, far-LOD silhouette, grade, coplanar faces, back faces). shell is red-orange; the frontage is an orange wall with discrete framed windows rather than a continuous glass band. Exported cost: near 13,792 triangles / 8 draws / 539,608 bytes; far 3,052 / 7 / 156,268.
