# Théâtre antique d'Orange

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, rue Madeleine-Roch, Orange, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Roman theatre of the first century: a closed ochre wall more than a hundred metres long and thirty-six metres high towards the town, with arches at its foot and two rows of stone brackets, tiled side blocks, a modern glazed roof over the stage and a half round of stone seats cut into the hill.

Architect: First century (historical); seats rebuilt in the nineteenth century; stage roof of 2006 by Didier Repellin (living), a recent addition. The stage roof of 2006 is by a living architect; the owner decides before publishing.

- [Wikipedia: Théâtre antique d'Orange](https://fr.wikipedia.org/wiki/Th%C3%A9%C3%A2tre_antique_d%27Orange)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Roman Theatre in Orange 2008.jpg — Benh LIEU SONG (Flickr) — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Roman_Theatre_in_Orange_2008.jpg)
- [Théâtre antique d'Orange, Orange.jpg — Suwannee.payne — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_antique_d%27Orange,_Orange.jpg)
- [Estatua de Augusto - Teatro Romano de Orange - panoramio.jpg — pichuneke — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Estatua_de_Augusto_-_Teatro_Romano_de_Orange_-_panoramio.jpg)
- [TheatreOrangeTravaux.jpg — LicornePinata — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:TheatreOrangeTravaux.jpg)
- [Orange theatre mur.JPG — Fagairolles 34 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Orange_theatre_mur.JPG)
- [Theatre Antique Orange Ouest.jpg — Jeanlouiszimmermann — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Theatre_Antique_Orange_Ouest.jpg)
- [967 ORG2006.jpg — Culturespaces / Les chorégies — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:967_ORG2006.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.80884,44.13576]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Great wall | 104.6 m long, 36 m high over the street | OpenStreetMap outline and IGN LiDAR HD (about 103 m and 37 m published) |
| Stage building | 19 m deep, side blocks 19 m wide with roofs from 29 to 33 m | OpenStreetMap parts and IGN LiDAR HD |
| Seats | three tiers to radii of 33, 41.6 and 49.4 m, rising to about 21.6 m | IGN LiDAR HD sections |
| Stage roof | 66 m wide at about 34.5 to 35.5 m | IGN LiDAR HD |

Replaced provider ways: none. 

## Modelling choices and limits

The wall front has nineteen bays with three square doors. Brackets, blind arches and the ruined stage wall are regular simplifications of worn stonework.

The remains of the arch beside the west end, the ruins further west and the park on the hill are not part of the model. The rock behind the seats is a short bank; in the 3D world the real hill stands there.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks theatre-antique-d-orange`
- Focused test: `node --test src/peregrine/landmarks/top-cities/theatre-antique-d-orange/theatre-antique-d-orange.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids theatre-antique-d-orange --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14,027 | 13 | 203,840 |
| far | 3,507 | 7 | 58,328 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
