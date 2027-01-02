# Fontaine Saint-Michel

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The great wall fountain of the Latin Quarter (Gabriel Davioud, 1860): Saint Michael over the demon in a round-headed niche, four red marble columns with bronze figures, an inscription block under a curved pediment, stepped basins and two winged dragons.

Gabriel Davioud (1824–1881), built 1858–1860; statue by Francisque Duret (d. 1865).

- [Fontaine Saint-Michel, Wikipedia (history, size)](https://fr.wikipedia.org/wiki/Fontaine_Saint-Michel)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [FontaineSaint-Michel01.jpg — User Kmlz on fr.wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:FontaineSaint-Michel01.jpg)
- [FontaineSaintMichelle.JPG — Wflorrain — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:FontaineSaintMichelle.JPG)
- [Fontaine Saint-Michel (Paris), rinceaux, Noémie Constant 01.jpg — Coyau — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint-Michel_(Paris),_rinceaux,_No%C3%A9mie_Constant_01.jpg)
- [Fontaine Saint-Michel 3, Paris, France 2011.jpg — Daniel Stockman from Seattle, WA, USA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint-Michel_3,_Paris,_France_2011.jpg)
- [Fontaine de Saint-Michel, Paris 15 June 2014.jpg — Connie Ma from Chicago, United States of America — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_de_Saint-Michel,_Paris_15_June_2014.jpg)
- [Fontaine Saint Michel. Fortepan 28306.jpg — FOTO:Fortepan — ID 28306: Adományozó/Donor: MZSL/Ofner Károly. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint_Michel._Fortepan_28306.jpg)
- [Fontaine Saint-Michel de Paris (53).jpg — Павел Котов — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint-Michel_de_Paris_(53).jpg)
- [Fontaine Saint Michel - Paris - panoramio.jpg — randreu — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint_Michel_-_Paris_-_panoramio.jpg)
- [Fontaine Saint-Michel (5987324436).jpg — Erik Drost — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint-Michel_(5987324436).jpg)
- [Fontaine Saint-Michel, Paris (7994053647).jpg — Larry from Charlottetown, PEI, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint-Michel,_Paris_(7994053647).jpg)
- [Fontaine St Michel Paris 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_St_Michel_Paris_3.jpg)
- [Boulevard Saint-Michel, Paris 6e, Ukraine 2.jpg — Polymagou — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Boulevard_Saint-Michel,_Paris_6e,_Ukraine_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.34375,48.8532]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Width | 16 m | LiDAR 15.5–16; published 15 m |
| Height | 25.9 m | LiDAR 25–25.6 at the pediment; published 26 m |
| Attic | 18.4 m | LiDAR 17.7 at the sides |
| Basin | front edge 6 m before the wall | LiDAR |
| Niche | 5.4 m wide, 9.6 m high | photographs, in proportion |

Ground owned by the model: the fountain and the depth of its façade: none. 

## Modelling choices and limits

The niche is a real hollow with a quarter dome, so the bronze group stands in shade as it does on site.

Statues are simplified figures of our own; the inscription is a plain panel. The house behind stays with the base map; the model only carries its first six metres and its curved roof.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks fontaine-saint-michel`
- Focused test: `node --test src/peregrine/landmarks/top-cities/fontaine-saint-michel/fontaine-saint-michel.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids fontaine-saint-michel --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3403 | 12 | 70608 |
| far | 1836 | 8 | 41692 |

**Cityscape: verified. Full 3D world: verified.**
