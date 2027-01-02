# Philharmonie de Paris

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The concert hall opened in 2015 on the edge of the Parc de la Villette: a faceted aluminium hill one can walk on, cut by a tall tilted wall 100 m long and 52 m high, with a swirl of mirror-bright steel under its canopy.

Architect: Jean Nouvel (2015). Architect living: rights to be decided by the owner.

- [Wikipedia: Philharmonie de Paris](https://fr.wikipedia.org/wiki/Philharmonie_de_Paris)
- [OSM mapped outline (way 21502894)](https://www.openstreetmap.org/way/21502894)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Sur la terrasse de la Philharmonie de Paris, 2015.jpg — Jean-François Gornet from Paris, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Sur_la_terrasse_de_la_Philharmonie_de_Paris,_2015.jpg)
- [Philharmonie Novembre 2022.jpeg — Arthur Weidmann — CC-BY-SA-3.0; comparison only](https://fr.wikipedia.org/wiki/Fichier:Philharmonie_Novembre_2022.jpeg)
- [Belvédère @ Philharmonie de Paris @ La Villette @ Paris (33804013881).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Belv%C3%A9d%C3%A8re_@_Philharmonie_de_Paris_@_La_Villette_@_Paris_(33804013881).jpg)
- [Paris-Philharmonie1.jpg — BastienM — CC-BY-SA-4.0; comparison only](https://en.wikipedia.org/wiki/File:Paris-Philharmonie1.jpg)
- [Philharmonie de Paris.jpg — Silva Florindo — CC-BY-4.0; comparison only](https://en.wikipedia.org/wiki/File:Philharmonie_de_Paris.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.394, 48.8915]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

y = 0 lies between the foot of the long ramp on the avenue and the park side of the hall. The terrain pad follows the outline and takes the middle of those two levels. In reality the park lies about 6 m below the avenue; the open terrain has about 1 m of that, and the model ends its ramp at y = 0.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Upright wall | 100 m long, 46 to 52 m high, 4 to 10 m thick | LiDAR and OSM |
| Hill | 37.5 m on top, 30 to 33 m at its edges | LiDAR |
| Terrace | 10 to 12.5 m | LiDAR |
| Entrance ramp | 185 m long | LiDAR |
| Canopy and mirror swirl | 60 m wide, 13 to 33 m high | photographs scaled on the measured wall |

Replaced provider ways: 21502894.

## Modelling choices and limits

The hill is a triangulated surface through heights read on LiDAR, so its ridges stand where the real ones do. The long entrance ramp is included because it carries the building down to the street.

The bird-shaped panels are suggested by small dark tiles, the mirror swirl is one ribbed mound, and the interior and the park pavilions are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks philharmonie-de-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/philharmonie-de-paris/philharmonie-de-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids philharmonie-de-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2123 | 9 | 44800 |
| far | 486 | 6 | 18984 |

**Cityscape: verified. Full 3D world: verified.**
