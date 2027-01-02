# Brussels Town Hall

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The Gothic town hall on the Grand-Place: an arcaded front with a frieze of figures and steep slate roofs full of dormers, ringed corner turrets and stepped gables, and the off-centre 96 m tower whose octagon and openwork spire carry a gilded Saint Michael.

- [Brussels Town Hall (Wikipedia)](https://en.wikipedia.org/wiki/Brussels_Town_Hall)
- [OSM mapped outline (way 1228487152)](https://www.openstreetmap.org/way/1228487152)
- [OSM mapped outline (way 23770973)](https://www.openstreetmap.org/way/23770973)
- [OSM mapped outline (way 13494346)](https://www.openstreetmap.org/way/13494346)
- [OSM mapped outline (way 721672322)](https://www.openstreetmap.org/way/721672322)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [Facade of the Brussels Town Hall on the Grand-Place - June 2024.jpg — Tetiana Stepanets — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Facade_of_the_Brussels_Town_Hall_on_the_Grand-Place_-_June_2024.jpg)
- [Brussels Town Hall - Detail of a Gothic corner turret and openwork spire.jpg — iMahesh — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussels_Town_Hall_-_Detail_of_a_Gothic_corner_turret_and_openwork_spire.jpg)
- [Brussels town hall 2017.jpg — Steven Lek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussels_town_hall_2017.jpg)
- [Belgium-6474 - Brussels City Hall (13934860428).jpg — Dennis G. Jarvis — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Belgium-6474_-_Brussels_City_Hall_%2813934860428%29.jpg)
- [BEL Brussels, Hôtel de Ville de Bruxelles 002.jpg — -wuppertaler — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:BEL_Brussels%2C_H%C3%B4tel_de_Ville_de_Bruxelles_002.jpg)
- [Belgique - Bruxelles - Hôtel de ville - Cour - 01.jpg — EmDee — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Belgique_-_Bruxelles_-_H%C3%B4tel_de_ville_-_Cour_-_01.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.3517, 50.8464]. Rigid local ground plane y=0 at the Grand-Place; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front to the Grand-Place | 60.4 m between the corner turrets, facing north-east | mapped outline |
| Tower | shaft 10.4 m square, 7.4 m off the middle of the front, 96 m to the top of Saint Michael | mapped tower part; published height |
| Tower stages | galleries at 37, 52 and 65 m, spire from 75.6 to 91.4 m | measured on photograph 5 against the measured ridge |
| Front roof | eave 21 m, ridge 34 m | open elevation model DHMV II |
| Corner turrets | 36 m | elevation model and photographs 4 and 6 |
| Rear wings | eave 12.6 m, ridges 20.6 to 27.6 m round the courtyard | elevation model |

Replaced provider outlines: 1228487152, 23770973, 13494346, 721672322. 

## Modelling choices and limits

The hundreds of statues are a repeated simplified figure under a canopy, the frieze between the storeys is a row of blocks, and the four rows of dormers follow the photographs in rhythm, not in number. The spire is a closed cone with dark lights between its ribs.

The facades to the side streets and to the courtyard are schematic; flags and lamps are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-de-bruxelles`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-de-bruxelles/hotel-de-ville-de-bruxelles.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-de-bruxelles --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 41322 | 12 | 543364 |
| far | 8049 | 7 | 110556 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
