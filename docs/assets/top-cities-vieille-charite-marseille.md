# Vieille Charité

Original procedural exterior, rue de la Charité, Le Panier, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The old almshouse of the Panier quarter: three storeys of open arcades in pink and cream stone round a long courtyard, closed to the streets by plain walls, with Pierre Puget’s oval domed chapel behind a columned porch in the middle.

Architect: Pierre Puget, 1671–1749; porch of the chapel 1863 (historical). 

- [Wikipedia: Vieille Charité](https://fr.wikipedia.org/wiki/Vieille_Charit%C3%A9)
- [OSM mapped outline (way 67714675)](https://www.openstreetmap.org/way/67714675)
- [OSM mapped outline (way 67716081)](https://www.openstreetmap.org/way/67716081)
- [OSM mapped outline (way 265246702)](https://www.openstreetmap.org/way/265246702)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [L'hospice de La Vieille Charité qui abrite le Musée de la Vieille Charité.jpg — ? — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27hospice_de_La_Vieille_Charit%C3%A9_qui_abrite_le_Mus%C3%A9e_de_la_Vieille_Charit%C3%A9.jpg)
- [Chapelle de la Vieille Charité Marseille 2017.jpg — Alexrk2 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chapelle_de_la_Vieille_Charit%C3%A9_Marseille_2017.jpg)
- [Vieille Charité, quartier du Panier.JPG — Charlotte Noblet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Vieille_Charit%C3%A9,_quartier_du_Panier.JPG)
- [Chapelle de la Vieille Charité.jpg — 0gust1 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chapelle_de_la_Vieille_Charit%C3%A9.jpg)
- [Chapelle et hospice de la Vieille Charité(1).jpg — Charliemoon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chapelle_et_hospice_de_la_Vieille_Charit%C3%A9(1).jpg)
- [Chapelle et hospice de la Vieille Charité(2).jpg — Charliemoon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chapelle_et_hospice_de_la_Vieille_Charit%C3%A9(2).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.36797,43.30062]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Wings | outer ring 74 × 107 m, 15.4 m deep, turned 9° | IGN LiDAR HD sections |
| Eaves and ridges | 16.4 m and 18.5 m above the courtyard | LiDAR HD |
| Chapel | dome top 27 m, oval drum 12.6 × 15.6 m, porch 17.4 m wide | LiDAR HD sections |
| Arcades | 21 bays on the long sides, 12 on the north side | pitch scaled on photographs |

Replaced provider ways: 67714675, 67716081, 265246702, 265246704. 

## Modelling choices and limits

The bay count follows from the measured length and the pitch in photographs; it is close, not surveyed.

The galleries are recesses 1.6 m deep, not walkable vaults. The ground is the level of the courtyard; the streets outside fall by up to 6 m on the west side and are not modelled. The pelicans of the pediment are plain relief.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks vieille-charite-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/vieille-charite-marseille/vieille-charite-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids vieille-charite-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14,645 | 8 | 192,204 |
| far | 5,219 | 5 | 64,208 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
