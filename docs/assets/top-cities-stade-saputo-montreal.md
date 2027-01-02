# Stade Saputo

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Montréal’s open-air soccer stadium of 2008, enlarged in 2012: a long blue stand wrapped round three sides of the pitch under a flat white roof with triangular trusses on exposed steel, a separate west stand under its sloped canopy, the white club building, and tall floodlight masts.

Architect and year: Zinno Zappitelli Architectes (2008); Provencher_Roy (2012 expansion). Both are practising firms.

- [Stade Saputo (Wikipédia)](https://fr.wikipedia.org/wiki/Stade_Saputo)
- [Stade Saputo (Wikipedia)](https://en.wikipedia.org/wiki/Saputo_Stadium)
- [Provencher_Roy: Stade Saputo](https://provencherroy.ca/en/projects/stade-saputo)
- [OSM mapped outline (way 427693628)](https://www.openstreetmap.org/way/427693628)
- [OSM mapped outline (way 427693633)](https://www.openstreetmap.org/way/427693633)
- [OSM mapped outline (way 519453569)](https://www.openstreetmap.org/way/519453569)
- [OSM mapped outline (way 1299817869)](https://www.openstreetmap.org/way/1299817869)
- [OSM mapped outline (way 1299817870)](https://www.openstreetmap.org/way/1299817870)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Saputo Stadium.jpg — Colin from Los Angeles, USA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Saputo_Stadium.jpg)
- [Stade Saputo.27.06.12.jpg — FRED — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Saputo.27.06.12.jpg)
- [Stade Saputo Impact Montreal scoreboard 2012-08-07.jpg — Gates of Ale — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Saputo_Impact_Montreal_scoreboard_2012-08-07.jpg)
- [Imfc-dc-drapeau2.jpg — Gates of Ale — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Imfc-dc-drapeau2.jpg)
- [2012-07-28 Impact Montreal New York stade saputo.jpg — Gates of Ale — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:2012-07-28_Impact_Montreal_New_York_stade_saputo.jpg)
- [Montreal Impact players celebrates goal vs Chicago Fire 2013-04-27.jpg — Gates of Ale — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal_Impact_players_celebrates_goal_vs_Chicago_Fire_2013-04-27.jpg)
- [Di Vaio banner 2 Montreal 2013-10-19.jpg — Gates of Ale — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Di_Vaio_banner_2_Montreal_2013-10-19.jpg)
- [The North Star at the Olympic Stadium.jpg — Hakimsheriff — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:The_North_Star_at_the_Olympic_Stadium.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.55245, 45.5629]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| pitch | 105 × 68 m, long axis bearing about 191° | OSM pitch outline |
| wrapping stand | outer about 114 × 200 m | OSM grandstand outline |
| its roof | about 20 m above the pitch | NRCan HRDEM LiDAR |
| west canopy | about 15 m at the front edge falling to 10 m | LiDAR with its sloping ground |
| floodlight masts | 52 m | LiDAR spike at the north-east corner; the others assumed equal from photos |

Replaced provider objects: 427693628, 427693633, 519453569, 1299817869, 1299817870.

## Modelling choices and limits

Seats as stepped rows with darker risers and concrete aisles (sloped planes in far); open steel frame with cross bracing behind the stand; white roof with soffit and triangular trusses; no advertising, lettering or screen content.

The ground rises about 7 m west of the west stand (the pitch datum is y=0, so that stand stands on a flat plane here). Seat counts, truss geometry, suite glazing and mast positions are estimated from photos and aerial imagery. The stadium grounds, training fields and the nearby Olympic chimneys are not part of the model. In Full 3D world the whole stadium is levelled at the south entrance, which is the level of the pitch; the natural slope is taken up in a bank just outside the west stand (up to 4 m) and at the east side (up to 2 m).

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-saputo-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-saputo-montreal/stade-saputo-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-saputo-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13494 | 14 | 194728 |
| far | 5750 | 8 | 91268 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
