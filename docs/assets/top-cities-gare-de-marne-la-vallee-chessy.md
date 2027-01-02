# Gare de Marne-la-Vallée – Chessy

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Chessy, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The rail gateway to the Disneyland parks: a long metal-roofed hall over the high-speed tracks, a low rounded concourse on granite columns, and an arched glass entrance vault between two pink towers with pointed caps.

**Architect:** RER terminus opened in 1992 and high-speed station in 1994, designed by the architects of the RATP and the SNCF. The high-speed hall is commonly credited to the agency led by Jean-Marie Duthilleul (living); this credit was not confirmed from a primary source.

- [Gare de Marne-la-Vallée - Chessy (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Marne-la-Vall%C3%A9e_-_Chessy)
- [OSM mapped outline (way 1241317785)](https://www.openstreetmap.org/way/1241317785)
- [OSM mapped outline (way 1165411503)](https://www.openstreetmap.org/way/1165411503)
- [OSM mapped outline (way 619389750)](https://www.openstreetmap.org/way/619389750)
- [OSM mapped outline (way 1165411504)](https://www.openstreetmap.org/way/1165411504)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Marne-la-Vallée Chessy.jpg — Wikiliz972 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Marne-la-Vall%C3%A9e_Chessy.jpg)
- [Accès Gare Marne Vallée Chessy Esplanade François Truffaut - Chessy (FR77) - 2025-09-06 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Acc%C3%A8s_Gare_Marne_Vall%C3%A9e_Chessy_Esplanade_Fran%C3%A7ois_Truffaut_-_Chessy_%28FR77%29_-_2025-09-06_-_3.jpg)
- [Gare Marne Vallée Chessy RER IdF - Chessy (FR77) - 2025-08-03 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Marne_Vall%C3%A9e_Chessy_RER_IdF_-_Chessy_%28FR77%29_-_2025-08-03_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.7828, 48.8703]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main hall | 49.7 by 118.7 m | OSM way 1165411503 |
| Hall roof | 8 m eaves, 9.4 m middle, two cross vaults to 11.4 m | LiDAR 8, 9.3 and 11.3 m |
| Concourse | 96.6 m long, 6.1 m high | OSM, LiDAR 6 m |
| Entrance vault | 11.4 m wide, 9.7 m high | LiDAR 9.6 m, photograph |
| Towers | 8.6 m shaft, 12 m tip | photograph scaled on the vault |
| RER pavilion | 27.6 by 30 m, 12.5 m high | OSM, LiDAR 12.4 m |

Replaced provider ways: 1241317785, 1165411503, 619389750, 1165411504, 78039858.

## Modelling choices and limits

The clock pediment of the bus-station front is set at the north end of the hall; its exact position was read from one photograph. The tracks lie about 6 m below the esplanade, which is the zero level.

Station and brand lettering, tracks, platforms, bus shelters and the planted car park over the northern tracks are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-marne-la-vallee-chessy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-marne-la-vallee-chessy/gare-de-marne-la-vallee-chessy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-marne-la-vallee-chessy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4455 | 8 | 74484 |
| far | 1363 | 7 | 29944 |

**Cityscape: verified. Full 3D world: verified.**
