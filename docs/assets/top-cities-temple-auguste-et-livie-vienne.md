# Temple d'Auguste et de Livie

Original procedural exterior, Vienne, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The Roman temple of Vienne, begun in the last decades of the first century BC and dedicated to Augustus and then Livia. The model shows its podium and front stairs, the sixteen fluted Corinthian columns, the solid back wall with its pilasters, the rebuilt cella, the entablature on modillions, both pediments and the tile roof.

- [Wikipedia: Temple d'Auguste et de Livie](https://fr.wikipedia.org/wiki/Temple_d%27Auguste_et_de_Livie)
- [OSM mapped outline (255566177)](https://www.openstreetmap.org/way/255566177)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vienne - Templo romano de Tito y Livia - Lateral.JPG — ecelan — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Vienne_-_Templo_romano_de_Tito_y_Livia_-_Lateral.JPG)
- [Temple d'Auguste et de Livie (Vienne) 01.JPG — User:Otourly — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_d%27Auguste_et_de_Livie_%28Vienne%29_01.JPG)
- [Temple d'Auguste et de Livie (Vienne) 02.JPG — User:Otourly — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_d%27Auguste_et_de_Livie_%28Vienne%29_02.JPG)
- [Temple d'Auguste et de Livie (Vienne) 03.JPG — User:Otourly — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_d%27Auguste_et_de_Livie_%28Vienne%29_03.JPG)
- [Vienne - Temple d'Auguste et de Livie -1.jpg — Jacques MOSSOT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vienne_-_Temple_d%27Auguste_et_de_Livie_-1.jpg)
- [Isère, Vienne - Temple d'Auguste et de Livie 1.jpg — Aniacra — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Is%C3%A8re,_Vienne_-_Temple_d%27Auguste_et_de_Livie_1.jpg)
- [Temple of Augustus and Livia in Vienne (1).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_of_Augustus_and_Livia_in_Vienne_%281%29.jpg)
- [Temple Auguste Livie - Vienne (FR38) - 2026-05-14 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_Auguste_Livie_-_Vienne_%28FR38%29_-_2026-05-14_-_1.jpg)
- [Temple Auguste Livie - Vienne (FR38) - 2026-05-14 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_Auguste_Livie_-_Vienne_%28FR38%29_-_2026-05-14_-_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.8742, 45.5255]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 20.7 x 15 m, eaves 15.3 m, ridge 18.1 m | measured on LiDAR above the sunken paving round the podium |
| Podium | 2.9 m high | LiDAR; published as 2.75 m |
| Columns | 16, spaced 2.4 m in front and 2.66 m along the sides | counted on photographs, spacing scaled from the roof |
| Total height | 17.36 m | published figure, less than one metre from the LiDAR one |
| Cella | 7.4 x 10.7 m | mapped outline |

Replaced provider ways: 255566177. 

## Modelling choices and limits

The base stands at the level of the paving round the podium, which lies about one metre under the square.

The capitals are turned shapes with a square abacus, not carved leaves. The wear of the stone and the holes of the lost bronze letters are not shown.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks temple-auguste-et-livie-vienne`
- Focused test: `node --test src/peregrine/landmarks/top-cities/temple-auguste-et-livie-vienne/temple-auguste-et-livie-vienne.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids temple-auguste-et-livie-vienne --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6,364 | 7 | 95,916 |
| far | 964 | 6 | 24,824 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
