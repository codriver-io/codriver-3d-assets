# CNIT

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris La Défense, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The CNIT of 1958 at La Défense: a white concrete shell in three fluted sectors standing on three points, the widest vault of its kind, over glazed fronts, with two curved glass aprons on the sides away from the square.

Architect: Robert Camelot (died 1992), Jean de Mailly (died 1975), Bernard Zehrfuss (died 1996); engineer Nicolas Esquillan (died 1989); façades Jean Prouvé (died 1984); 1958.

- [Cnit](https://fr.wikipedia.org/wiki/Centre_des_nouvelles_industries_et_technologies)
- [OSM mapped outline (way 628760501)](https://www.openstreetmap.org/way/628760501)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2010-09-28 - CNIT Paris 22.jpg — Paul.schrepfer — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2010-09-28_-_CNIT_Paris_22.jpg)
- [Details in Paris in October 1991 12.jpg — Szilas — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Details_in_Paris_in_October_1991_12.jpg)
- [La Défense 2011-12-30 (7491425236).jpg — KimonBerlin — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_D%C3%A9fense_2011-12-30_(7491425236).jpg)
- [La Défense, April 2011 001.jpg — Cristian Bortes from Cluj-Napoca, Romania — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_D%C3%A9fense%2C_April_2011_001.jpg)
- [Paris La Défense - panoramio (2).jpg — Nikolai Karaneschev — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_La_D%C3%A9fense_-_panoramio_(2).jpg)
- [Puteaux - Centre des nouvelles industries et technologies - 2025-10-08 17-14-11 001.jpg — User:Rkieferbaum — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Puteaux_-_Centre_des_nouvelles_industries_et_technologies_-_2025-10-08_17-14-11_001.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2395206, 48.8927614]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

Terrain pad (Full 3D world): on the mapped outline; y=0 is the parvis at both ends of the front (61.6 m in the app's ground, 62.4 m in the survey).

| Element | Dimension | Evidence |
| --- | --- | --- |
| Side of the triangle | about 212 m between the feet | IGN LiDAR HD and aerial setting-out; published span 218 m |
| Crown over the square | 38.4 m | IGN LiDAR HD, 100.8 m on a square at 62.4 m |
| Arch | fall of 12.4 m at 53 m from the ridge, 26.7 m at 80 m | IGN LiDAR HD profiles along all three edges and the three axes |
| Glass aprons | 18.4 m high, outer arcs of the mapped outlines | IGN LiDAR HD and OpenStreetMap |
| Glazing grid | 4.05 m bays, 4.6 m floors | estimated from photographs |

Replaced provider objects: way/628760501, way/628760505, way/628583334, way/628760503, way/68850701, way/109227987, way/628591476, way/628593230, way/628760511, way/628760514, way/628802332, way/628591474, way/628802336, way/628591480. The model owns the whole triangle and both aprons, which the map draws as a dozen building pieces under the shell.

## Modelling choices and limits

Every half sector is built as a cylinder parallel to the ridge it meets, which is what the LiDAR profiles show: heights along the edges and along the axes agree with one curve within 0.7 m.

The shell carries nine flutes per half sector; the real corrugation divides further towards the feet. Shop signs, banners, the terrace stairs down to the lower level and the interior building are left out. The feet stop at the level of the square, because on the north side the real ones go down past the deck.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cnit-la-defense`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cnit-la-defense/cnit-la-defense.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cnit-la-defense --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10601 | 9 | 173540 |
| far | 2841 | 8 | 60880 |

**Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the shell stands clear of the esplanade and its neighbours. Full 3D world: checked from afar, near and at street level.**
