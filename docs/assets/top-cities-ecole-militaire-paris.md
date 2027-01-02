# École militaire

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The royal military school by Ange-Jacques Gabriel (1751-1780) closing the Champ de Mars: a long stone front with a pediment on giant Corinthian columns under a square slate dome with a clock, and behind it the Cour d’honneur between two-storey colonnades and low galleries.

- [Wikipédia: École militaire (Paris)](https://fr.wikipedia.org/wiki/École_militaire_(Paris))
- [OSM mapped outline (way 249542888)](https://www.openstreetmap.org/way/249542888)
- [OSM mapped outline (way 249542891)](https://www.openstreetmap.org/way/249542891)
- [OSM mapped outline (way 249542893)](https://www.openstreetmap.org/way/249542893)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Ecole-militaire-from-place-de-fontenoy.jpg — Edal Anton Lefterov — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ecole-militaire-from-place-de-fontenoy.jpg)
- [École Militaire from Champ-de-Mars, May 2012.jpg — Alexander Baranov from Montpellier, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89cole_Militaire_from_Champ-de-Mars,_May_2012.jpg)
- [Champ de Mars and École Militaire from the Eiffel Tower.jpg — Matt01273 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Champ_de_Mars_and_%C3%89cole_Militaire_from_the_Eiffel_Tower.jpg)
- [École Militaire, Paris 2014.jpg — RymB from France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89cole_Militaire,_Paris_2014.jpg)
- [École Militaire à Paris.JPG — user:LPLT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89cole_Militaire_%C3%A0_Paris.JPG)
- [École Militaire, Avenue de La Motte-Picquet, Paris (4871615845).jpg — Elliott Brown from Birmingham, United Kingdom — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89cole_Militaire,_Avenue_de_La_Motte-Picquet,_Paris_(4871615845).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.30373, 48.85235]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front length | 99 m | OSM |
| Main cornice | 18 m | LiDAR |
| Wing ridge | 22.8 m | LiDAR |
| Dome top | 36-37 m | LiDAR |
| Colonnaded gallery | 14.4 m | LiDAR |
| Low galleries | 6.8 m | LiDAR |
| Flagpole | 44 m | estimated from photographs |

Replaced provider ways: 249542888, 249542891, 249542893, 249542903, 249542906, 249542908, 249542911, 249542913, 249542916, 249542918, 249542920, 249542923, 249542925, 249542927, 249542929, 249542933, 249542935, 249542936, 249542937, 249542939, 249542942, 249542944, 249542946, 249556953, 249556954, 249556955, 249556956, 249556957, 249556958, 249557837, 249557838, 249557839, 249557840, 249557842, 249557844, 249557845, 249557847, 249557849, 249557850, 249557852, 249557854, 249557856, 249557857, 249557859, 249557862, 249557863, 249557865, 249557867, 249557868, 249570461, 249570462, 249570463, 249570464, 249570465, 249570466, 249570467, 249570468, 249570469, 249570470, 249570471, 249570472, 249570473. The lower side wings beyond the end pavilions, the riding schools, stables and barracks around the château are left to the map.

## Modelling choices and limits

The château block, its courtyard pavilions, the colonnaded galleries and the low galleries of the Cour d’honneur are modelled.

Sculpture is reduced to simple figures, Corinthian capitals to flared bells, window bays are regularised. Side wings and outbuildings are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks ecole-militaire-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/ecole-militaire-paris/ecole-militaire-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids ecole-militaire-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22677 | 10 | 301060 |
| far | 4757 | 8 | 72632 |

**Cityscape: verified. Full 3D world: verified.**
