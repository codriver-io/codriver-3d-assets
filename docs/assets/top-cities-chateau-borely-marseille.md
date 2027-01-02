# Château Borély

Original procedural exterior, parc Borély, avenue Clot-Bey, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The eighteenth-century country house of the Borély family in its park by the sea: a long ochre stone block with a pillared porch, balcony and carved pediment in the middle of both fronts, and a balustrade hiding dark hipped roofs.

Architect: Charles-Louis Clérisseau and Marie-Joseph Peyre, executed by Esprit-Joseph Brun, 1767–1778 (historical). 

- [Wikipedia: Château Borély](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_Bor%C3%A9ly)
- [OSM mapped outline (way 154561855)](https://www.openstreetmap.org/way/154561855)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Parc Borély 002.jpg — Arnaud 25 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Parc_Bor%C3%A9ly_002.jpg)
- [Château Borély, Marseille.jpg — Antoniah — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Bor%C3%A9ly,_Marseille.jpg)
- [Marseille-Château Borély(2).jpg — Charliemoon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille-Ch%C3%A2teau_Bor%C3%A9ly(2).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.38202,43.25738]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 42.8 × 21.4 m, turned −24° | IGN LiDAR HD, fitted box, and OSM |
| Cornice and balustrade | 11.9 m and 13.4 m | IGN LiDAR HD |
| Middle gable | 14.4 m wide, eaves 16.1 m, ridge 19 m | IGN LiDAR HD |
| Hipped roofs, chimneys | 17.3 m, 18.1 m | IGN LiDAR HD |

Replaced provider ways: 154561855. 

## Modelling choices and limits

The garden front is set out from two frontal photographs on the measured widths. The court front has no usable photograph and repeats the garden front, which the plan and the height map support.

The carved pediment relief is plain rounded shapes, not a copy. The park, the basin, the chapel and the outbuildings of the forecourt stay as mapped.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-borely-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-borely-marseille/chateau-borely-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-borely-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6,988 | 5 | 100,800 |
| far | 1,320 | 4 | 23,448 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
