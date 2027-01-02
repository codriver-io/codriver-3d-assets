# Grand Théâtre de Bordeaux

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Victor Louis’s theatre of 1780: a long pale stone block fronted by a portico of twelve giant Corinthian columns, each with a statue above it on the balustrade, open arcades and pilasters along both sides, a balustraded attic, and above the low slate roofs the high rounded roof over the auditorium and stage.

Architect: Victor Louis (1731-1800); statues after Pierre-François Berruer (1733-1797).

- [Grand Théâtre de Bordeaux, Wikipedia (French)](https://fr.wikipedia.org/wiki/Grand_Théâtre_de_Bordeaux)
- [OSM mapped outline (way 79734107)](https://www.openstreetmap.org/way/79734107)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grand Theatre Bordeaux.JPG — http://nl.wikipedia.org/wiki/Gebruiker:Chrisus — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_Bordeaux.JPG)
- [Bordeaux 200 09.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_200_09.jpg)
- [Bordeaux Grand Théâtre Vue n°5.jpg — Aubry Françon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Grand_Th%C3%A9%C3%A2tre_Vue_n%C2%B05.jpg)
- [Grand Théatre, Bordeaux, July 2014 (01).JPG — Ardfern — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Th%C3%A9atre,_Bordeaux,_July_2014_(01).JPG)
- [Bordeaux 200 17.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_200_17.jpg)
- [Bordeaux Grand Théatre Extérieur 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Grand_Th%C3%A9atre_Ext%C3%A9rieur_1.jpg)
- [Grand Théâtre - Bordeaux (FR33) - 2022-09-10 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Th%C3%A9%C3%A2tre_-_Bordeaux_(FR33)_-_2022-09-10_-_5.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5742,44.8427]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Block | 81 × 46 m, 85 m with the portico | OSM and LiDAR (Wikipedia: 88 × 47 m) |
| Portico | 12 columns 4.0 m apart, terrace 14.4 m | count from photographs, LiDAR |
| Statues | 2.3 m | Wikipedia |
| Attic balustrade | 19 m | LiDAR |
| Front roofs | 22.6 m | LiDAR |
| High roof | eaves 24.7 m, ridge 32.9 m | LiDAR |
| Side bays | 20, estimated from photographs | photographs |

Replaced provider ways: 79734107. 

## Modelling choices and limits

The plan follows the mapped outline with its recess at the back. The portico depth and the attic step are read from the height data; the bay width of the sides repeats the column spacing of the front.

The capitals, the statues (nine Muses and three goddesses), the coffered portico ceiling and the arms over the entrance are simplified. The side galleries are dark recesses, not walkable passages. The ground falls about 2.6 m towards the river; the model stands on the level of the front square.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grand-theatre-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grand-theatre-bordeaux/grand-theatre-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grand-theatre-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16597 | 8 | 233580 |
| far | 4953 | 6 | 70784 |

**Cityscape: verified. Full 3D world: verified.**
