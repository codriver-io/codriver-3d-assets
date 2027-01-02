# Pont de pierre

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The first bridge of Bordeaux, opened in 1822: seventeen pale stone arches with brick spandrels and white medallions on sixteen round-nosed piers, 487 m long, with black iron parapets and tall candelabra.

Architect: Claude Deschamps (died 1843) and Jean-Baptiste Billaudel (died 1851), engineers, 1822.

- [Pont de pierre (Bordeaux), Wikipedia (French): 487 m, seventeen arches, sixteen piers, 19 m wide since 1954](https://fr.wikipedia.org/wiki/Pont_de_pierre_(Bordeaux))
- [OSM mapped outline (way 119097731)](https://www.openstreetmap.org/way/119097731)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bordeaux - Pont de Pierre vu depuis la flèche Saint Michel V2.jpg — see file page — see file page; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Pont_de_Pierre_vu_depuis_la_fl%C3%A8che_Saint_Michel_V2.jpg)
- [Bordeaux - Pont de pierre 8.jpg — see file page — see file page; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Pont_de_pierre_8.jpg)
- [BurdeosPuentePiedra.jpg — see file page — see file page; comparison only](https://commons.wikimedia.org/wiki/File:BurdeosPuentePiedra.jpg)
- [Pont de pierre - 2015 i.JPG — see file page — see file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_pierre_-_2015_i.JPG)
- [Pont Pierre - Bordeaux (FR33) - 2022-09-10 - 2.jpg — see file page — see file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Pierre_-_Bordeaux_(FR33)_-_2022-09-10_-_2.jpg)
- [Мост Пьер весенним вечером - panoramio.jpg — see file page — see file page; comparison only](https://commons.wikimedia.org/wiki/File:%D0%9C%D0%BE%D1%81%D1%82_%D0%9F%D1%8C%D0%B5%D1%80_%D0%B2%D0%B5%D1%81%D0%B5%D0%BD%D0%BD%D0%B8%D0%BC_%D0%B2%D0%B5%D1%87%D0%B5%D1%80%D0%BE%D0%BC_-_panoramio.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.563,44.8385]. Local y=0 is the flat map and, on terrain, sea level (absolute-deck policy): deck crown 9.6 m on the flat map, 12.8 m on terrain. Metres, +X east, +Y up, +Z south.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 487 m, seventeen arches | Wikipedia; mapped outline |
| Piers | sixteen, 4.2 m wide, axes from the outline vertices | OSM way 119097731 |
| Deck | 19.2 m wide, 9.6 m over the river at the crown, 7.6 m at the quays | LiDAR HD, Wikipedia |
| Arch rise | stone rings under a 1.5 m crown | photographs, estimated |
| Lamps | 5.4 and 7.4 m on 1.4 m pedestals | photographs, estimated |

Replaced provider ways: 119097731. 

## Modelling choices and limits

The bridge has been closed to private cars since 2017 and under repair in 2026, so it carries no road layer: it is finished here as a tram, bus, cycle and foot bridge. The rings of the arches, the medallions, the pedestals and the alternating candelabra are modelled; the brick joints are not. Lamps are slightly stout so that they stay visible.

On the flat map the quays lie at river level, so the deck climbs over the first arches and those stand lower than in reality; on terrain both ends take the height of the quay. The four mooring dolphins of 2004, the inner galleries, the wreath carving and the tram stops are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-pierre-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-pierre-bordeaux/pont-de-pierre-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-pierre-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 41718 | 11 | 1237936 |
| far | 9272 | 7 | 307640 |

**Cityscape: verified. Full 3D world: verified.**
