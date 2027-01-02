# Farine Five Roses — mill and silos

Brick mill, stepped industrial volumes, cylindrical silo banks, open rooftop steelwork and two correctly oriented red FARINE FIVE ROSES signs.

Original procedural geometry and original letter outlines, authored 2026-09-28. OSM-derived footprint © OpenStreetMap contributors (ODbL 1.0). Photos consulted for proportion only; no third-party mesh, font or texture shipped.

Heights other than the 4.572m letters, internal silo arrangement and steel member sizes are estimates. Ground datum y=0, no surveyed terrain. Static restrained red night emission; no flash cycle.

Models: CC BY 4.0. Procedural code: CC BY 4.0. See [licensing](../../LICENSES.md) and [third-party notices](../../THIRD_PARTY_NOTICES.md).

## Geographic frame

Metres; +X east, +Y up, +Z south. Geographic origin: `[-73.55135, 45.49176]`. Heights are visual approximations.

## Build

`pnpm build:five-roses`

Source: [`src/peregrine/landmarks/five-roses-geometry.js`](../../src/peregrine/landmarks/five-roses-geometry.js)

## References

- [Ville de Montréal — protected signs, 15-foot letters and two signs](https://montreal.ca/articles/enseignes-dinteret-patrimonial-dans-ville-marie-7748)
- [OCPM heritage inventory — complex and ten-storey mill](https://ocpm.qc.ca/sites/default/files/pdf/P103/3-4-9_annexe_iii_fiches_4.pdf)
- [OSM industrial footprint](https://www.openstreetmap.org/way/1391560364)
- [Tourisme Montréal — landmark identity](https://www.mtl.org/en/experience/montreal-most-famous-icons)
- [Wikimedia — mill and silo photograph by Chicoutimi](https://commons.wikimedia.org/wiki/File:Montreal_-_Farine_five_roses.jpg)

## QA pass — October 2026

Reviewed against reference photographs and checked with `qa-metrics.mjs` (budgets, far-LOD silhouette, grade, coplanar faces, back faces). Exported cost: near 17,984 triangles / 8 draws / 927,152 bytes; far 6,716 / 8 / 375,796.
