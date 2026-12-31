# Château du Haut-Kœnigsbourg

Original procedural exterior, Orschwiller, France, France batch 2026-12-30.

## Identity and evidence

The rose sandstone castle on its 757 m ridge above the Alsace plain, rebuilt for Wilhelm II in 1901–1908: the green-capped keep, the steep brown roofs round a tiny court, the great western bastion with its drum towers, the walled upper garden, the windmill, and long covered walls stepping down to the star bastion.

- [Château du Haut-Kœnigsbourg](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_du_Haut-K%C5%93nigsbourg)
- [OSM mapped outline (way 1467146371)](https://www.openstreetmap.org/way/1467146371)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Chateau Haut Koenigsbourg.JPG — JUNG Brice — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_Haut_Koenigsbourg.JPG)
- [Castello di Haut-Kœnigsbourg - panoramio.jpg — Gregorini Demetrio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Castello_di_Haut-K%C5%93nigsbourg_-_panoramio.jpg)
- [Castle of Haut-Koenigsbourg (6).jpg — Krzysztof Golik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Castle_of_Haut-Koenigsbourg_(6).jpg)
- [Castle of Haut-Koenigsbourg (10).jpg — Krzysztof Golik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Castle_of_Haut-Koenigsbourg_(10).jpg)
- [2021-02-04 - HAUT KOENIGSBOURG - 001.jpg — Paul.schrepfer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2021-02-04_-_HAUT_KOENIGSBOURG_-_001.jpg)
- [StAmeParcMiniature.JPG — No machine-readable author provided. DudeFromFrance assumed (based on copyright claims). — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:StAmeParcMiniature.JPG)
- [Model of Haut-Koenigsbourg 2.jpg — Tangopaso — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Model_of_Haut-Koenigsbourg_2.jpg)
- [Château du Haut-Koenigsbourg (755 m) - Maquette du château (Orschwiller).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_du_Haut-Koenigsbourg_(755_m)_-_Maquette_du_ch%C3%A2teau_(Orschwiller).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.3444, 48.2494]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 262 m from star bastion to west wall | OSM |
| Star bastion ground | 707 m above sea | LiDAR ground model |
| Main court ground | +21 m | LiDAR ground model |
| Keep | 12.2 × 11.6 m shaft, roof top +77 m, vane +83 m | OSM; LiDAR; photographs for the vane |
| Great bastion | +51 m eaves, +62 m cone | LiDAR |
| Castle ridges | +52 to +54 m | LiDAR |
| Lower castle ridges | +30 to +33 m | LiDAR |

Replaced provider ways: 1467146371, 1467146372, 1467146373, 1467146374, 1467146375, 1467146376, 1467146378, 1467146379, 1467146380, 1467146384, 1467146385, 1467146389, 1467147684, 1467147685, 1467147686, 1467229383, 1467229386, 1467229388, 1467229389. All nineteen mapped castle ways are owned, with one plain ring round the foot of the rock so that no generic tree stands in the walls. The ticket hut and the car-park buildings stay as mapped.

## Modelling choices and limits

Zero is the ground at the foot of the eastern star bastion, the lowest corner; every ward stands at its own measured level above it, so the walls climb about 25 m from east to west. Wall heads carry small tiled roofs, as the real covered walks do.

The rock under the walls is a simplified slope: on the flat map the castle stands on its own hill, and in the 3D world the land hides most of that slope. Trees, galleries inside the court, coats of arms and individual ashlar are left out. The star bastion is shown without its restoration scaffolding.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-du-haut-koenigsbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-du-haut-koenigsbourg/chateau-du-haut-koenigsbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-du-haut-koenigsbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15937 | 12 | 225228 |
| far | 6379 | 7 | 93836 |

**Cityscape: verified, on its own rock slope. Full 3D world: verified.**
