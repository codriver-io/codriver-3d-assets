# Cathédrale Saint-Étienne de Meaux

Original procedural exterior, Meaux, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Gothic cathedral of Bossuet (12th to 16th centuries): a flamboyant west front with three gabled portals and a great rose, the finished north tower with its pinnacled crown beside the low slate-hung “black tower” that was never replaced in stone, a short tall nave, a wide transept and a choir ringed with flying buttresses, with the old chapter house next to it.

- [Cathédrale Saint-Étienne de Meaux (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-%C3%89tienne_de_Meaux)
- [OSM mapped outline (way 112060042)](https://www.openstreetmap.org/way/112060042)
- [Cathédrale Saint-Etienne de Meaux..JPG — Toine77 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Etienne_de_Meaux..JPG)
- [Façade Ouest de la Cathédrale de Meaux cropped.jpg — Façade_Ouest_de_la_Cathédrale_de_Meaux.jpg: Haltar derivative work: Coyau (talk) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Ouest_de_la_Cath%C3%A9drale_de_Meaux_cropped.jpg)
- [Meaux (77) Cathédrale Saint-Étienne Chevet 389.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Meaux_%2877%29_Cath%C3%A9drale_Saint-%C3%89tienne_Chevet_389.jpg)
- [2026-03-03 14-53-15 - Meaux - Cathédrale Saint-Étienne.jpg — Baidax — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2026-03-03_14-53-15_-_Meaux_-_Cath%C3%A9drale_Saint-%C3%89tienne.jpg)
- [Exterior of Cathédrale Saint-Étienne de Meaux 01.jpg — GualdimG — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_Cath%C3%A9drale_Saint-%C3%89tienne_de_Meaux_01.jpg)
- [2026-03-03 14-43-41 - Meaux - Vue d'ensemble.jpg — Baidax — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2026-03-03_14-43-41_-_Meaux_-_Vue_d'ensemble.jpg)
- [Jardin Cathédrale de Meaux.jpg — Angelsansailes — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Jardin_Cath%C3%A9drale_de_Meaux.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.8787, 48.9603]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 92 × 41 m | OSM way 112060042 |
| North tower | 47.4 m platform, 54.4 m pinnacles | 48 m on OSM; pinnacles scaled from photographs |
| Main ridge | 38 m | photographs scaled on the tower |
| Black tower | eaves 33.6 m, apex 40.6 m | photographs scaled on the tower |
| Chapter house | 26.6 × 13.4 m, ridge 19.8 m | OSM outline; height from photographs |

Replaced provider ways: 112060042.

## Modelling choices and limits

Two flights of flying buttresses near, one far. The north tower is written as a shaft with solid angle buttresses; its belfry openings are deep and dark rather than see-through.

Portal sculpture, gargoyles and the tracery of the gables are reduced to plain shapes. Heights are photographic estimates, because the open LiDAR survey has no data here.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-etienne-de-meaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-etienne-de-meaux/cathedrale-saint-etienne-de-meaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-etienne-de-meaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16743 | 11 | 209344 |
| far | 3934 | 8 | 60736 |

**Cityscape: verified. Full 3D world: verified.**
