# Brossard REM station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Brossard, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

The southern terminus of the Réseau express métropolitain (opened 31 July 2023): two long glazed platform halls with flat roofs, a west entrance block under a frosted-glass upper box, and the covered platforms of the Brossard bus terminus.

Architect and year: Not named by the sources read (Wikipedia names only the artist David Armstrong VI for the sculptures); recent work by living designers, rights for the owner to decide

- [Brossard REM station (Wikipédia)](https://en.wikipedia.org/wiki/Brossard_station)
- [Wikipedia, Brossard station](https://en.wikipedia.org/wiki/Brossard_station)
- [Wikimedia Commons photos (Jeangagnon, NouvLr, Harrison Keely; CC BY / BY-SA), looked at only](https://commons.wikimedia.org/wiki/File:Brossard_Station.jpg)
- [OSM mapped outline (way 646069074)](https://www.openstreetmap.org/way/646069074)
- [OSM mapped outline (way 1111618571)](https://www.openstreetmap.org/way/1111618571)
- [OSM mapped outline (way 1116096089)](https://www.openstreetmap.org/way/1116096089)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Brossard Station.jpg — NouvLr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brossard_Station.jpg)
- [Inauguration du REM - 32.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Inauguration_du_REM_-_32.jpg)
- [Inauguration du REM - 39.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Inauguration_du_REM_-_39.jpg)
- [Inauguration du REM - 42.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Inauguration_du_REM_-_42.jpg)
- [Alstom Metropolis at REM Brossard station.jpg — Scarlett Kang — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Alstom_Metropolis_at_REM_Brossard_station.jpg)
- [REM Brossard DAT03 2025-02-04.jpg — One of Many Tims — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:REM_Brossard_DAT03_2025-02-04.jpg)
- [Brossard REM 2025-02-12 Portillons accès Porte B 2.jpg — One of Many Tims — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brossard_REM_2025-02-12_Portillons_acc%C3%A8s_Porte_B_2.jpg)
- [REM Brossard 2026-06-11 Les passagers 2.jpg — One of Many Tims — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:REM_Brossard_2026-06-11_Les_passagers_2.jpg)
- [Réseau Express Métropolitain (inauguration) 14.jpg — Lea-Kim Chateauneuf — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:R%C3%A9seau_Express_M%C3%A9tropolitain_(inauguration)_14.jpg)
- [The Réseau express métropolitain (REM) light metro rapid transit in Montreal, Quebec, Canada 03.jpg — Harrison Keely — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:The_R%C3%A9seau_express_m%C3%A9tropolitain_(REM)_light_metro_rapid_transit_in_Montreal,_Quebec,_Canada_03.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.431746, 45.437286]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| platform hall roofs | about 7.9 m above the parking ground | NRCan LiDAR (7 m above the 19.5 m local ground) |
| bus canopies | about 4.3 m | NRCan LiDAR |
| station outline | 127 x 45 m in its own frame | OSM w646069074 |
| bus terminus | about 260 m arms | OSM w1111618571 |
| axis | bearing 66° | OSM outlines |

Replaced provider objects: 646069074, 1111618571, 1116096089.

## Modelling choices and limits

Halls set on a low concrete storey, clear screen doors between white posts on both long sides (the photographs taken inside show a track on either side), a dark header and a clear strip under the eaves; no tracks, trains, buses or lettering.

Few exterior photos: one entrance close-up and one distant aerial. The halls' outer faces are read from photographs taken inside; the screens of the bus canopies are inferred from the aerial. The LiDAR shows the tracks on a low embankment of about 2 m, flattened here, so the halls stand on a plain concrete base.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks station-brossard-rem`
- Focused test: `node --test src/peregrine/landmarks/top-cities/station-brossard-rem/station-brossard-rem.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids station-brossard-rem --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3620 | 7 | 56716 |
| far | 1800 | 6 | 34176 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
