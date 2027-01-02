# Le Silo

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, 35 quai du Lazaret, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

A 1924 grain silo on the port, now a concert hall and offices: two rows of faceted concrete cells on an arcaded base, two elevator towers with cornices, bay windows cut into the southern cells, red steel stairs, footbridges and sheet-metal entrance boxes.

Architect: the designer of the 1924 silo is unrecorded; conversion opened in 2011 by Roland Carta (C+T Architecture) for the hall and Eric Castaldi for the offices, both contemporary architects. 

- [Wikipedia: CEPAC Silo](https://fr.wikipedia.org/wiki/CEPAC_Silo)
- [OSM mapped outline (way 124052719)](https://www.openstreetmap.org/way/124052719)
- [OSM mapped outline (way 67716948)](https://www.openstreetmap.org/way/67716948)
- [OSM mapped outline (way 202149211)](https://www.openstreetmap.org/way/202149211)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Silo Marseille en 2011.jpg — PNLL — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Silo_Marseille_en_2011.jpg)
- [Marseille - Le Silo (16436757935).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Le_Silo_(16436757935).jpg)
- [Marseille - Le Silo (16250361529).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Le_Silo_(16250361529).jpg)
- [Marseille - Le Silo (16410761156).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Le_Silo_(16410761156).jpg)
- [Marseille - Le Silo (16410774736).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Le_Silo_(16410774736).jpg)
- [Marseille - Le Silo (16436783365).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Le_Silo_(16436783365).jpg)
- [Marseille - Le Silo (16436795975).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Le_Silo_(16436795975).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.36661,43.31063]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 26 × 103 m, base 12.8 m, cells to 26.9 m, roof 33.5 m | OSM ways 124052719 and 67716948, IGN LiDAR HD |
| Towers | 47.6 m at the north end, 46.4 m on the quay side | IGN LiDAR HD |
| Cells | 6.17 m pitch, 3.45 m radius | IGN LiDAR HD sections |
| Windows | four storeys 2.85 m apart | scaled on photograph 1 |
| Deck | 5.6 m | IGN LiDAR HD |

Replaced provider ways: 124052719, 67716948, 202149211, 202149217, 202149212. 

## Modelling choices and limits

The window columns of the towers and the arches of the base are counted from photographs 1, 7 and 8; the motorway side of the base is simplified.

Signs and posters are left out. The entrance steelwork is reduced to its main frames and boxes; the concrete ramp beyond the south footbridge follows photograph 4, its length is estimated. Bolted fittings and downpipes are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks le-silo-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/le-silo-marseille/le-silo-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids le-silo-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13773 | 9 | 183076 |
| far | 5267 | 6 | 67828 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
