# Colonne Vendôme

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

Bronze column raised between 1806 and 1810 in the middle of Place Vendôme with the metal of captured cannons. A spiral of battle scenes climbs 22 turns to a platform and a statue of Napoleon dressed as a Roman emperor.

Architect: Jean-Baptiste Lepère and Jacques Gondouin (1810). Public domain.

- [Wikipedia: Colonne Vendôme](https://fr.wikipedia.org/wiki/Colonne_Vend%C3%B4me)
- [OSM mapped outline (way 227762241)](https://www.openstreetmap.org/way/227762241)
- [OSM mapped outline (way 1458998019)](https://www.openstreetmap.org/way/1458998019)
- [OSM mapped outline (way 227762240)](https://www.openstreetmap.org/way/227762240)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Place Vendome, Paris 20 April 2011.jpg — Giorgio Galeotti — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_Vendome,_Paris_20_April_2011.jpg)
- [Place Vendôme - Colonne Vendôme (Paris).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_Vend%C3%B4me_-_Colonne_Vend%C3%B4me_(Paris).jpg)
- [Colonne-vendome.jpg — Nicolas barthe — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonne-vendome.jpg)
- [Colonne Vendôme, place Vendôme, Paris 1er.jpg — Polymagou — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonne_Vend%C3%B4me,_place_Vend%C3%B4me,_Paris_1er.jpg)
- [Colonne Vendôme Paris 19.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonne_Vend%C3%B4me_Paris_19.jpg)
- [Colonne Vendôme Paris 18.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonne_Vend%C3%B4me_Paris_18.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3295, 48.8675]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Total height | 44.5 m | published 44.3 m |
| Pedestal | 6.5 m square, 7.3 m high | mapped outline and height |
| Shaft | 3.9 m wide at the foot, 3.2 m at the top | 3.6 m average published |
| Platform | 37.5 m | mapped |

Replaced provider ways: 227762241, 1458998019, 227762240, 227762239, 227762238.

## Modelling choices and limits

The spiral has its real 22 turns, and the shaft narrows as it rises.

The battle scenes are suggested by small raised shapes along the spiral, and the trophies on the pedestal by low mounds.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks colonne-vendome`
- Focused test: `node --test src/peregrine/landmarks/top-cities/colonne-vendome/colonne-vendome.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids colonne-vendome --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10454 | 4 | 136968 |
| far | 1401 | 4 | 28380 |

**Cityscape: verified. Full 3D world: verified.**
