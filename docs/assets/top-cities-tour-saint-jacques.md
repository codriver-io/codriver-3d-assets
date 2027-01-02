# Tour Saint-Jacques

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The flamboyant Gothic bell tower, finished in 1522, that is all that remains of the church of Saint-Jacques-de-la-Boucherie. It stands alone in its square, open at the foot, with a statue of Saint James on its stair turret.

Architect: Jean de Felin and others (1509-1522); restored by Théodore Ballu (1855). Public domain.

- [Wikipedia: Tour Saint-Jacques](https://fr.wikipedia.org/wiki/Tour_Saint-Jacques)
- [OSM mapped outline (way 20326709)](https://www.openstreetmap.org/way/20326709)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tour St-Jacques des quais.jpg — Siren-Com — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_St-Jacques_des_quais.jpg)
- [Tour Saint-Jacques BLS.jpg — Benh LIEU SONG — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Saint-Jacques_BLS.jpg)
- [Tour Saint-Jacques 2008.jpg — Siren-Com — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Saint-Jacques_2008.jpg)
- [Tour Saint-Jacques 070508 01.jpg — Vassil — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Saint-Jacques_070508_01.jpg)
- [Évangélistes de la Tour Saint-Jacques à Paris.JPG — Wikinade — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89vang%C3%A9listes_de_la_Tour_Saint-Jacques_%C3%A0_Paris.JPG)
- [Tour Saint-Jacques-chef.jpg — Sammyday — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Saint-Jacques-chef.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3489, 48.858]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terrace | 53.6 m | LiDAR; 54 m published |
| Statue of Saint James | top at 63 m | photographs scaled on the terrace; 62 m published |
| Foot with buttresses | 12.6 m across | mapped outline |
| Window stages | 25 to 31 m and 36 to 46 m | photographs scaled on the terrace |

Replaced provider ways: 20326709.

## Modelling choices and limits

The buttress steps, window stages and corner beasts follow the photographs; the plan and terrace height follow LiDAR and the mapped outline.

The lace of canopies, crockets and blind tracery is reduced to its main ribs, and the nineteen statues are simple figures.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-saint-jacques`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-saint-jacques/tour-saint-jacques.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-saint-jacques --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9671 | 5 | 143924 |
| far | 2172 | 5 | 39688 |

**Cityscape: verified. Full 3D world: verified.**
