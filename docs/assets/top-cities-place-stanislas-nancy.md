# Place Stanislas

Original procedural exterior, Nancy, Meurthe-et-Moselle, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The royal square of 1752–1755 in Nancy: the town hall with its pediment and clock, the opera and three more pavilions of the same order, the low rows of the north side and Rue Héré, the Arc Héré, the statue of Stanislas, the gilded gates and the two fountains.

**Architect:** Emmanuel Héré (1705–1763), square and arch, 1751–1755; ironwork Jean Lamour (1698–1771); statue Georges Jacquot, 1831 (1794–1874).

- [Place Stanislas, Wikipedia](https://fr.wikipedia.org/wiki/Place_Stanislas)
- [OSM mapped outline (relation 300751)](https://www.openstreetmap.org/relation/300751)
- [OSM mapped outline (relation 300752)](https://www.openstreetmap.org/relation/300752)
- [OSM mapped outline (relation 300753)](https://www.openstreetmap.org/relation/300753)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Fronton hôtel de ville Nancy.JPG — Léna — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fronton_h%C3%B4tel_de_ville_Nancy.JPG)
- [54-Nancy-Hôtel-de-ville.jpg — JC Allin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:54-Nancy-H%C3%B4tel-de-ville.jpg)
- [Hotel de Ville - Place Stanislas IMG 8237 nancy.jpg — Bjoertvedt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_de_Ville_-_Place_Stanislas_IMG_8237_nancy.jpg)
- [2007 Площадь Станислава (Плас-Станислас) в городе Нанси, Франция - panoramio - Валерий Дед (11).jpg — Валерий Дед — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:2007_%D0%9F%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D1%8C_%D0%A1%D1%82%D0%B0%D0%BD%D0%B8%D1%81%D0%BB%D0%B0%D0%B2%D0%B0_(%D0%9F%D0%BB%D0%B0%D1%81-%D0%A1%D1%82%D0%B0%D0%BD%D0%B8%D1%81%D0%BB%D0%B0%D1%81)_%D0%B2_%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B5_%D0%9D%D0%B0%D0%BD%D1%81%D0%B8,_%D0%A4%D1%80%D0%B0%D0%BD%D1%86%D0%B8%D1%8F_-_panoramio_-_%D0%92%D0%B0%D0%BB%D0%B5%D1%80%D0%B8%D0%B9_%D0%94%D0%B5%D0%B4_(11).jpg)
- [Lorraine Nancy Place Stanislas Hotel De Ville 25032013 - panoramio.jpg — rene boulay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lorraine_Nancy_Place_Stanislas_Hotel_De_Ville_25032013_-_panoramio.jpg)
- [City hall of Nancy (3).jpg — Krzysztof Golik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:City_hall_of_Nancy_(3).jpg)
- [City hall of Nancy (4).jpg — Krzysztof Golik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:City_hall_of_Nancy_(4).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.18327,48.69353]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Square | about 124 × 106 m between fronts | OSM; Wikipedia |
| Town hall | 91 m front, 52 m deep; balustrade 18.7 m, clock about 26 m, middle flagpole 29.5 m | OSM relation 300751; LiDAR HD; photographs |
| Pavilions | 29 m, seven bays; balustrade 18.7 m | OSM; LiDAR |
| Low rows | cornice 8 m, balustrade 9.2 m | LiDAR |
| Arc Héré | 18.6 m middle block, attic 13.5 m, wings 8.1 m; 60 m with the wings | OSM way 43159462; LiDAR |

Replaced mapped objects: relation 300751, relation 300752, relation 300753, way 43019893, way 753920206, way 43019905, way 43159462, way 43019896, way 43019897, way 43019898, way 43019901, way 43019902, way 43159448, way 43159450, way 43159451, way 43159452, way 43159453, way 43159454, way 43159455, way 43159456, way 43159457, way 43159459, way 43159460, way 43159461. The buildings on the square, the two blocks of Rue Héré and the arch with its wings. Paving, terraces and trees stay with the base map.

## Modelling choices and limits

The LiDAR was flown while the statue was being restored, so the statue’s height comes from photographs. The arch passages are open.

The rear of the town hall, the park side of the opera and the backs of Rue Héré have no usable photographs and are estimated from LiDAR and the air photo. Lamps, awnings and terrace umbrellas are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks place-stanislas-nancy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/place-stanislas-nancy/place-stanislas-nancy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids place-stanislas-nancy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 59470 | 13 | 768792 |
| far | 9087 | 8 | 116588 |

**Cityscape: not tested. Full 3D world: not tested.**
