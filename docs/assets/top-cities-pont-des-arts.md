# Pont des Arts

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The footbridge between the Institut de France and the Louvre: seven shallow steel arches of slender ribs on long stone piers, with a plank deck, lattice railings and lanterns. Rebuilt in 1981–1984 after the first iron bridge of 1804.

Louis Arretche (1905–1991), rebuilt 1981–1984 after the bridge of Louis-Alexandre de Cessart and Jacques Dillon, 1804. Architect dead less than 70 years: rights to be decided by the owner.

- [Pont des Arts, Wikipedia (dates, dimensions, architects)](https://fr.wikipedia.org/wiki/Pont_des_Arts)
- [OSM mapped footway of the bridge](https://www.openstreetmap.org/way/176396893)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont des Arts, Paris 1er 009.JPG — Moonik — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_des_Arts,_Paris_1er_009.JPG)
- [Passerelle des Arts tsj.jpg — Jean-Christophe Windland — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Passerelle_des_Arts_tsj.jpg)
- [Paris, France. Pont des Arts (2). (PA00085998).jpg — Britchi Mirela — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_France._Pont_des_Arts_(2)._(PA00085998).jpg)
- [Paris-Seine-116-Pont des Arts-Institut de France-Tour Eiffel-2017-gje.jpg — Gerd Eichmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris-Seine-116-Pont_des_Arts-Institut_de_France-Tour_Eiffel-2017-gje.jpg)
- [Pont des Arts, Paris, France.jpg — Formulavee — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_des_Arts,_Paris,_France.jpg)
- [Paris 6e Pont des Arts 519.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_6e_Pont_des_Arts_519.jpg)
- [Paris 1er Pont des Arts Louvre 529.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_1er_Pont_des_Arts_Louvre_529.jpg)
- [Paris - Pont des Arts - 2025-10-08 17-42-13 001.jpg — User:Rkieferbaum — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Pont_des_Arts_-_2025-10-08_17-42-13_001.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3375,48.85835]. Local y=0 is the low quay; the Seine is about 2.6 m below and the deck 6 m above. Metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | about 152 m between the abutments | LiDAR and aerial photograph |
| Width | 10.4 m over the railings | LiDAR |
| Arches | seven, about 22 m each | published dimensions and LiDAR |
| Deck | about 6 m above the low quay | LiDAR |

Deck and abutments along OSM way 176396893: none. 

## Modelling choices and limits

Pedestrians only, so the bridge has no road layer and is finished here. The abutments carry their own steps so the ends read well on flat ground.

The glass panels that replaced the love locks are left out, and only the railing lattice is drawn. River and quay levels are set out on LiDAR; the steps at both ends come down to flat ground.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-des-arts`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-des-arts/pont-des-arts.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-des-arts --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11946 | 7 | 185144 |
| far | 3068 | 4 | 51368 |

**Cityscape: verified. Full 3D world: verified.**
