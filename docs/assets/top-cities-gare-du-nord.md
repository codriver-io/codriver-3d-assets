# Gare du Nord

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The northern railway terminus of Paris, built in 1861-1866 to designs by Jacques Ignace Hittorff: a broad gabled stone front with three great arched windows, giant paired pilasters, nine crowning statues and two gabled end pavilions, before a wide iron train shed.

- [Wikipedia: Gare du Nord](https://fr.wikipedia.org/wiki/Gare_de_Paris-Nord)
- [OSM mapped outline (way 63195471)](https://www.openstreetmap.org/way/63195471)
- [OSM mapped outline (way 63197091)](https://www.openstreetmap.org/way/63197091)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare-de-Paris-Nord-2026-06-msu--2418.jpg — Matthias Süßen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare-de-Paris-Nord-2026-06-msu--2418.jpg)
- [Gare du Nord gare de lEst P1180996.jpg — David.Monniaux — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_du_Nord_gare_de_lEst_P1180996.jpg)
- [P1320803 Paris X rue de Compiegne gare Nord rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:P1320803_Paris_X_rue_de_Compiegne_gare_Nord_rwk.jpg)
- [Paris gare nord.JPG — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_gare_nord.JPG)
- [Paris gare du nord 4 bis.JPG — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_gare_du_nord_4_bis.JPG)
- [Gare du Nord à Paris le 17 juillet 2015 - 35.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_du_Nord_%C3%A0_Paris_le_17_juillet_2015_-_35.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.355, 48.88]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

y = 0 is the square before the middle doors (52.8 m on LiDAR). The terrain pad follows the outline and takes its level there. The open terrain is about 9 m too high over this whole district, square and streets alike, so the station follows the drawn square. The real platforms lie 5 m above the square; the open terrain falls towards them instead, so the north end of the shed stands on a low bank.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole front | 161 m | OSM and LiDAR |
| Middle gable | 74 m wide, 19 m at the ends, 30 m at the peak | LiDAR |
| Link wings | 18.4 m | LiDAR |
| End pavilions | eaves 20 m, ridge 24 m | LiDAR |
| Shed nave | 72 m wide, eaves 19.5 m, ridge 32 m | LiDAR |
| Arched windows | middle 19 m wide, sides 7.4 m | estimated from photographs scaled on the measured front |

Replaced provider ways: 63195471, 63197091.

## Modelling choices and limits

The front is set out from LiDAR on its own axis, turned 17.4 degrees; the middle gable is one continuous slope from 19 m to 30 m as measured.

Capitals, friezes and statues are simplified and the lettering is left out. The shed is closed on the track side by plain glazing. The suburban hall on the east side is a simplified glass and steel block.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-du-nord`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-du-nord/gare-du-nord.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-du-nord --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13244 | 12 | 193264 |
| far | 4623 | 5 | 68168 |

**Cityscape: verified. Full 3D world: verified.**
