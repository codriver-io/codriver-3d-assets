# Paris-Orly Airport, Orly 4 (former South Terminal)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Orly, Paris region, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Orly 4, the former South Terminal of 1961: a 206 m office slab in teal and white curtain walling over a pale canopy, terraces and gate halls on the runway side, and the 1966 control tower with its splayed legs and radome.

Architect: Henri Vicariot (died 1986), 1961; control tower 1966.

- [Aéroport de Paris-Orly](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Paris-Orly)
- [OSM mapped outline (relation 9712316)](https://www.openstreetmap.org/relation/9712316)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport Orly Sud 2011 10.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Orly_Sud_2011_10.jpg)
- [Orly Sud.JPG — Original uploader was Olivier2000 at fr.wikipedia — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Orly_Sud.JPG)
- [OrlyVal Orly.JPG — No machine-readable author provided. PierreAeroport~commonsw — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:OrlyVal_Orly.JPG)
- [ParisOrly TermSudA.jpg — Bbb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:ParisOrly_TermSudA.jpg)
- [Aéroport Orly Sud 2011 02.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Orly_Sud_2011_02.jpg)
- [Tour Orly.JPG — Olivier2000 — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Orly.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3686382, 48.7280958]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

Terrain pad (Full 3D world): on the mapped outline; y=0 is both ends of the town front (87.9 m). The survey is flat at 86.3 to 86.6 m; the open terrain has a false hump of up to 91 m in front of the middle, and the building is not raised onto it.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Office slab | 206 x 14 m, 26 m to the parapet, attic at 28.4 m | IGN LiDAR HD profiles, aerial setting-out |
| Town-side canopy | 196 x 21 m at 8.7 m | IGN LiDAR HD |
| Terraces and plant storey | 21.2 m and 30 m | IGN LiDAR HD |
| Runway-side extension | 163 x 49 m in steps of 20.4, 16.8 and 14.8 m | IGN LiDAR HD |
| Control tower | crown at 47.7 m, radome top 52.6 m | IGN LiDAR HD; gallery and cab levels from photographs against those |
| Curtain wall | 3 m bays, five storeys | estimated from photographs |

Replaced provider objects: relation/9712316, way/1235215549, way/202441613. The model owns the whole mapped outline of Orly 4, gate rooms and piers included, and the tower block.

## Modelling choices and limits



The hall linking to Orly 3, the airport railway viaduct, footbridges, light masts and boarding bridges stay with the map. Company names and the old roof lettering are left out. Interior courts and roof plant are reduced to blocks.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks orly-terminal-4`
- Focused test: `node --test src/peregrine/landmarks/top-cities/orly-terminal-4/orly-terminal-4.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids orly-terminal-4 --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5411 | 13 | 86816 |
| far | 2239 | 7 | 41028 |

**Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the N7 runs under the terminal with lane details on. Full 3D world: checked from afar, near and at street level.**
