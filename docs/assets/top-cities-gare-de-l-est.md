# Gare de l'Est

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The Paris terminus for the east of France: a long limestone front with two gabled halls, each pierced by a great semicircular fan window behind an arcade, joined by a lower arcaded range between tall pavilions. The west hall (1849, François Duquesney) carries a statue of Strasbourg; its twin to the east (completed 1931) carries Verdun. The broad train shed runs behind.

Architect: François Duquesney (1849); Jules Bernaut (eastern half, 1931, dates of life not confirmed).

- [Wikipedia: Gare de l'Est](https://fr.wikipedia.org/wiki/Gare_de_l'Est)
- [OSM mapped outline (way 280670907)](https://www.openstreetmap.org/way/280670907)
- [OSM mapped outline (way 591993331)](https://www.openstreetmap.org/way/591993331)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de l'Est Paris 2007 a4.jpg — Gryffindor This panoramic image was created with Autostitch (stitched images may — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_l%27Est_Paris_2007_a4.jpg)
- [Gare de l'Est, Paris 22 August 2016.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_l%27Est,_Paris_22_August_2016.jpg)
- [Gare de l'Est, Paris 25 June 2011.jpg — Doods Dumaguing — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_l%27Est,_Paris_25_June_2011.jpg)
- [Gare de l'Est Rudloff 6.jpg — Pierre Rudloff — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_l%27Est_Rudloff_6.jpg)
- [Gare de l'Est (22265839859).jpg — Jorge Láscar from Melbourne, Australia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_l%27Est_(22265839859).jpg)
- [Paris, Gare de l'Est, Strasbourg (statue) et drapeau russe.jpg — Coyau — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_Gare_de_l%27Est,_Strasbourg_(statue)_et_drapeau_russe.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3593, 48.87683]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole front | 178 m | OSM and LiDAR |
| Gabled halls | 32 m wide, roof ridge 23 m, axes 114 m apart | LiDAR |
| Arcade and terrace | 8.4 m | LiDAR |
| Pavilions | about 20 m | LiDAR |
| Train shed | ridge 18.3 m | LiDAR |
| Fan windows | 18 m span | estimated from photographs |
| Gable apex and statue | 23.6 m, statue to about 27.5 m | estimated from LiDAR and photographs |

Replaced provider ways: 280670907, 591993331.

## Modelling choices and limits

Set out on the axis of symmetry from LiDAR, turned 21.4 degrees. The two halls are drawn identical.

Carving, capitals, lettering and the statues are reduced to simple masses; the fan windows carry plain radial bars. The train shed, platform canopies and rear blocks are schematic at measured heights. Ground differences of a few metres round the station are flattened.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-l-est`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-l-est/gare-de-l-est.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-l-est --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 28308 | 10 | 361124 |
| far | 6222 | 8 | 79780 |

**Cityscape: verified. Full 3D world: verified.**
