# Hôtel Lutetia

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The great hotel of the Left Bank on boulevard Raspail and rue de Sèvres (Louis-Hippolyte Boileau and Henri Tauzin, 1910): waving stone bays with iron balconies, round-headed gables with loggias, and a round prow under a carved arched gable at the crossroads.

Louis-Hippolyte Boileau (1878–1948) and Henri Tauzin (1879–1918), completed 1910; refurbished by Jean-Michel Wilmotte, 2018 (interiors and courtyard, not modelled).

- [Hôtel Lutetia, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/H%C3%B4tel_Lutetia)
- [OSM mapped outline (63454000)](https://www.openstreetmap.org/way/63454000)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lutetia Hotel, July 4, 2007.jpg — Steve Cadman — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lutetia_Hotel,_July_4,_2007.jpg)
- [Paris 6e Hôtel Lutetia 564.jpg — GFreihalter — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_6e_H%C3%B4tel_Lutetia_564.jpg)
- [Paris 6e Hôtel Lutetia 567.jpg — GFreihalter — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_6e_H%C3%B4tel_Lutetia_567.jpg)
- [Hôtel Lutetia, Paris 6e 2.jpg — Celette — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Lutetia,_Paris_6e_2.jpg)
- [Hôtel Lutetia - Paris VI (FR75) - 2022-01-22 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Lutetia_-_Paris_VI_(FR75)_-_2022-01-22_-_1.jpg)
- [Hotel Lutetia Avril 2021.jpg — Arthur Weidmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_Lutetia_Avril_2021.jpg)
- [Hôtel Lutetia, Paris 6e 4-3.jpg — Polymagou — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Lutetia,_Paris_6e_4-3.jpg)
- [Hôtel Lutetia, Paris 6e 5-2.jpg — Polymagou — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Lutetia,_Paris_6e_5-2.jpg)
- [Hôtel Lutetia, Paris 6e 6-3.jpg — Polymagou — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Lutetia,_Paris_6e_6-3.jpg)
- [Hotel Lutetia Facade Wilmotte.jpg — Wilmotteetassocies — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_Lutetia_Facade_Wilmotte.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3273,48.8511]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Boulevard front | about 74 m | OSM way |
| Cornice | about 22 m | photographs and LiDAR |
| Roof | about 29 m | LiDAR 28.4–29.4 |
| Prow gable | about 30.6 m | LiDAR 30.8 |

Replaced provider ways: 63454000. 

## Modelling choices and limits

The waving bays and round gables are real relief because they are what sets the hotel apart from its neighbours.

The sign, vines and other carving are reduced to plain swags; no lettering. The rebuilt glass roof over the inner bar is a flat zinc roof here.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-lutetia`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-lutetia/hotel-lutetia.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-lutetia --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17291 | 13 | 229108 |
| far | 4853 | 6 | 58400 |

**Cityscape: verified. Full 3D world: verified.**
