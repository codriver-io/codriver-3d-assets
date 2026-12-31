# Aqueduc de Roquefavour

Original procedural exterior, Ventabren, near Aix-en-Provence, France, France batch 2026-12-30.

## Identity and evidence

The largest stone aqueduct in the world, built from 1841 to 1847 to carry the Canal de Marseille over the Arc valley: three tiers of open arches (12, 15 and 53), stepped rusticated buttresses up every pier and a narrow bracketed channel on top.

- [Aqueduc de Roquefavour: dimensions and tiers](https://fr.wikipedia.org/wiki/Aqueduc_de_Roquefavour)
- [OSM mapped outline (way 25261390)](https://www.openstreetmap.org/way/25261390)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Roquefavour Aqueduct 14.jpg — kallerna — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Roquefavour_Aqueduct_14.jpg)
- [Roquefavour Aqueduct 7.jpg — kallerna — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Roquefavour_Aqueduct_7.jpg)
- [Aqueduc de Roquefavour vu du petit parking au Sud Ouest.JPG — Florent Ruyssen — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aqueduc_de_Roquefavour_vu_du_petit_parking_au_Sud_Ouest.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3128, 43.51637]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length and height | 393 m, 82.65 m | Wikipedia; LiDAR deck 161.5 m over 80.6 m valley floor |
| Lower tier | 12 arches of 15 m, 34.1 m high | Wikipedia |
| Middle tier | 15 arches of 16 m, 34.9 m high | Wikipedia |
| Upper tier | 53 arches of 5 m, 13.5 m high | Wikipedia |
| Pier rhythm | 21.1 m | BD ORTHO shadows, LiDAR |
| Channel width | 4.4 m | LiDAR |

Replaced provider ways: 25261390. A plain strip beside the valley piers is owned too: the base map draws three 20 to 30 m blocks there that touch the piers, while OSM has no building and the LiDAR shows only trees and bare ground. The model carries water, not traffic, so it owns no road. The D65, the railway and the Arc pass underneath untouched.

## Modelling choices and limits

y = 0 is the river-side footing and every pier runs down to it, so one rigid model serves both the flat map and the real valley. Pier positions follow the 21.1 m rhythm measured on aerial shadows, which keeps the road, the railway and the river inside real openings. All 80 arches are true openings.

Rustication is suggested by alternating courses. The wooded valley sides are reduced to two narrow rock outcrops under the ends, which follow the LiDAR ground along the deck; the rest of the hills only exists on real terrain. The keeper’s house and the canal beyond the abutments are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aqueduc-de-roquefavour`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aqueduc-de-roquefavour/aqueduc-de-roquefavour.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aqueduc-de-roquefavour --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19410 | 7 | 262152 |
| far | 3742 | 7 | 58672 |

**Cityscape: verified. Full 3D world: verified.**
