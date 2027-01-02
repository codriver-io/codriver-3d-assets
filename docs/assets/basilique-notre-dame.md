# Basilique Notre-Dame de Montréal

Twin square Gothic towers, a recessed triple-arch portico, crenellated façade, long nave and rear Sacré-Cœur chapel complex.

Original procedural exterior authored 2026-09-27; OSM way 4320792 footprint © OpenStreetMap contributors (ODbL 1.0). Official/heritage photographs inform proportions only; no captured model or third-party texture is distributed.

66 m towers and 77 × 41 m nave from heritage reference; mapped overall complex about 109 m. Ground-relative flat map, no survey elevation. Roof heights, chapel massing, tracery and statues simplified; excludes temporary scaffolding and interiors. No road surface or plaza replacement. Tesla hardware unmeasured.

Models: CC BY 4.0. Procedural code: CC BY 4.0. See [licensing](../../LICENSES.md) and [third-party notices](../../THIRD_PARTY_NOTICES.md).

## Geographic frame

Metres; +X east, +Y up, +Z south. Geographic origin: `[-73.55659905, 45.50465125]`. Heights are visual approximations.

## Build

`pnpm build:basilique-notre-dame`

Source: [`src/peregrine/landmarks/basilique-notre-dame-geometry.js`](../../src/peregrine/landmarks/basilique-notre-dame-geometry.js)

## References

- [Québec religious heritage · dimensions and history](https://www.patrimoine-religieux.lieuxdeculte.qc.ca/fr/pdf/documents/Notre-Dame_de_Montreal.pdf)
- [Official basilica · annotated exterior restoration drawing](https://www.basiliquenotredame.ca/en/our-notre-dame-basilica)
- [Parks Canada · character-defining exterior and photographs](https://www.historicplaces.ca/en/rep-reg/place-lieu.aspx?id=13533)
- [Québec heritage inventory · identity](https://www.patrimoine-culturel.gouv.qc.ca/rpcq/detail.do?id=100116&methode=consulter&type=bien)
- [OSM building footprint · way 4320792](https://www.openstreetmap.org/way/4320792)
- [Tourisme Montréal · starting reference](https://www.mtl.org/en/experience/montreal-most-famous-icons)

## QA pass — October 2026

Reviewed against reference photographs and checked with `qa-metrics.mjs` (budgets, far-LOD silhouette, grade, coplanar faces, back faces). Far LOD keeps the towers with corner pinnacles, portico holes, nave window rhythm and roofs; crenellations, buttress pinnacles and statuary are near-only; stone darkened to #706e67. Exported cost: near 29,382 triangles / 6 draws / 2,018,440 bytes; far 2,608 / 6 / 125,500.
