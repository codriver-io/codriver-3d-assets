# Place de la Bourse

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The royal square opened to the Garonne between 1730 and 1755: a half octagon of pale limestone fronts with an arcaded ground floor, tall first-floor windows, balustrades and slate mansard roofs, the Palais de la Bourse on the north side, the Hôtel des Fermes (customs house) on the south side, a small free-standing pavilion in the middle, columned pediments and domed belvederes, and the Three Graces fountain.

Architect: Jacques Gabriel (died 1742) and Ange-Jacques Gabriel (died 1782); fountain by Louis Visconti (died 1853) with figures by Charles Gumery (died 1871).

- [Place de la Bourse (Bordeaux), Wikipedia (French)](https://fr.wikipedia.org/wiki/Place_de_la_Bourse_(Bordeaux))
- [OSM mapped outline (way 79758303)](https://www.openstreetmap.org/way/79758303)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [139 - Place de la Bourse et le miroir d'eau - Bordeaux.jpg — Patrick Despoix — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:139_-_Place_de_la_Bourse_et_le_miroir_d'eau_-_Bordeaux.jpg)
- [Bordeaux 100 07.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_100_07.jpg)
- [Bordeaux 100 53.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_100_53.jpg)
- [Bordeaux 100 75.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_100_75.jpg)
- [Bordeaux 200 100.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_200_100.jpg)
- [Bordeaux Place de la Bourse 09.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Place_de_la_Bourse_09.jpg)
- [Bordeaux Place de la Bourse 08.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Place_de_la_Bourse_08.jpg)
- [Bordeaux Église Saint-Michel Flèche Saint-Michel Vue sur la Place de la Bourse 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_%C3%89glise_Saint-Michel_Fl%C3%A8che_Saint-Michel_Vue_sur_la_Place_de_la_Bourse_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5697,44.8415]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Cornice of the fronts | 17.6 m, balustrade 18.9 m | LiDAR |
| Mansard roofs | break 22.6 m, crown 23.6 m | LiDAR |
| Corner pavilions | 21 m square, roof 25.4 m | OSM steps and LiDAR |
| Belvederes | dome 32 m, needle 36.8 m | estimated from photographs |
| Opening of the square to the river | about 116 m between the pavilions | OSM |
| Fountain | basin 12.6 m across (orthophoto), 9.7 m high (estimated) | orthophoto and photographs |

Replaced provider ways: 79758303, 79757860, 79758733, 79758838. 

## Modelling choices and limits

Walls stand on the mapped outlines, so the slight skew between the fronts is kept. Roof heights are measured, except over the quay wing of the customs house, where the survey caught a temporary works roof: it follows its measured northern twin. Belvederes and fountain are not in the height data; their heights are scaled from photographs against the measured cornice.

The water mirror across the quay road is not part of the model. The carved masks, pediment reliefs, capitals and window ironwork are simplified; the vases are plain; the inner courts and rear walls are plain. The avant-corps of the north front of the Palais are drawn like those of the square.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks place-de-la-bourse-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/place-de-la-bourse-bordeaux/place-de-la-bourse-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids place-de-la-bourse-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 35184 | 10 | 452592 |
| far | 10533 | 6 | 126004 |

**Cityscape: verified. Full 3D world: verified.**
