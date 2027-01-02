# Fort Saint-Nicolas

Original procedural exterior, boulevard Charles-Livon, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Vauban-era citadel over the entrance of the Vieux-Port, cut in two by the boulevard: pinkish limestone bastions and a square keep on a white cliff to the south, and the low harbour works with their pentagonal bastion to the north.

Architect: Louis-Nicolas de Clerville, 1660–1664 (historical). 

- [Wikipedia: Fort Saint-Nicolas (Marseille)](https://fr.wikipedia.org/wiki/Fort_Saint-Nicolas_(Marseille))
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Marseille Fort Saint Nicolas.jpg — ? — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_Fort_Saint_Nicolas.jpg)
- [Plan-relief du fort saint Nicolas, réalisé vers 1754.jpg — Plansreliefs — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Plan-relief_du_fort_saint_Nicolas,_r%C3%A9alis%C3%A9_vers_1754.jpg)
- [Marseille Fort Saint-Nicolas Monument aux morts.JPG — Rvalette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_Fort_Saint-Nicolas_Monument_aux_morts.JPG)
- [Marseille Fort Saint-Nicolas entrée.JPG — Rvalette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_Fort_Saint-Nicolas_entr%C3%A9e.JPG)
- [2014 Marseille Fort Saint-Nicolas.JPG — Margarita.lukjanska — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:2014_Marseille_Fort_Saint-Nicolas.JPG)
- [2016 Fort Saint-Nicolas.jpg — Jordiferrer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2016_Fort_Saint-Nicolas.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.36262,43.29196]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole site | 225 × 390 m | IGN LiDAR HD and OSM ways |
| Boulevard level (y = 0) | 8 m above sea level | IGN ground model |
| Lower works | 4–10 m high, bastion 10.7 m | IGN LiDAR HD |
| Star ring, citadel | tops at 34 m and 45 m above the boulevard | IGN LiDAR HD |
| Citadel block | 39 × 55 m round a court of 13 × 35 m | IGN LiDAR HD |

Replaced provider ways: none. 

## Modelling choices and limits

Every work is set out corner by corner on the height map. Walls lean inwards by about one in ten with a pale cordon below the parapet, as in the photographs. The outer works have one height each, although some fall by a metre or two along their length.

The rock and the grass slopes are part of the model, because the flat map has no hill; in the 3D world the real ground hides most of them. The houses inside the works, the garden, masts and the yacht club at the foot are left out or stay as mapped.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks fort-saint-nicolas-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/fort-saint-nicolas-marseille/fort-saint-nicolas-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids fort-saint-nicolas-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3,371 | 7 | 59,436 |
| far | 1,647 | 6 | 33,820 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
