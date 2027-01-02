# Église Saint-Sulpice

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The great church of the Left Bank, begun in 1646 (Gamard, Le Vau, Gittard, Oppenord); its west front by Giovanni Servandoni (from 1733) sets an open Ionic loggia on a Doric portico. The two towers differ: the taller north one was rebuilt by Jean-François Chalgrin (from 1777), the south one was never finished.

- [Wikipedia: Église Saint-Sulpice de Paris](https://fr.wikipedia.org/wiki/Église_Saint-Sulpice_de_Paris)
- [OSM mapped outline (way 16077204)](https://www.openstreetmap.org/way/16077204)
- [OSM mapped outline (way 561766178)](https://www.openstreetmap.org/way/561766178)
- [OSM mapped outline (way 664222021)](https://www.openstreetmap.org/way/664222021)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Saint-Sulpice from Rue Servandroni.JPG — Taks — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Sulpice_from_Rue_Servandroni.JPG)
- [Paris Saint-Sulpice Fassade 4-5 A.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Saint-Sulpice_Fassade_4-5_A.jpg)
- [P1000718 Paris VI Eglise Saint-Sulpice reductwk1.JPG — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1000718_Paris_VI_Eglise_Saint-Sulpice_reductwk1.JPG)
- [Fontaine Saint-Sulpice Paris 2008-03-14.jpg — Coyau — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_Saint-Sulpice_Paris_2008-03-14.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3348, 48.851]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| North tower top | 71 m | LiDAR HD; OSM part 70.3 m |
| South tower top | 67.5 m | LiDAR HD; OSM part 66.4 m |
| West front balustrade | 40 m | LiDAR HD |
| Nave ridge / eave | 42 m / 34.3 m | LiDAR HD |
| Aisles / side chapels | 19.5 m / 13.5 m | LiDAR HD |
| Lady Chapel dome | 31 m | LiDAR HD |
| Front width | 56 m | OSM outline |
| Column spacing and order heights | — | estimated from photographs |

Replaced provider ways: 16077204, 561766178, 664222021, 1432780454, 1460464639, 1460464640, 1460464641, 1460464642, 1460464643, 1460464644, 1460464645, 1460464646, 1460464647, 1460464648, 1460464649, 1460576471, 1460576472, 1460576473, 1460576474, 1460576475, 1460576476, 1460576477, 1460576478, 1460576479, 1460576480, 1460576481, 1460576482, 1460576483, 1460576484, 1460576485, 1460576486, 1460576487, 1460576488, 1460576489, 1460576490, 1460576491, 1460576492, 1460576493, 1460576494, 1460806294, 1462076266, 1462076267, 1462076268, 1462076269, 1462076270, 1462076271, 1462076272, 1462076273, 1462076274, 1462076275, 1462076276, 1462076277, 1462076278, 1462076279, 1462076280, 1462076281, 1462076282, 1462076283, 1462076284, 1462076285, 1462076286, 1462103126, 1462103127, 1462103128, 1462103129, 1462103130, 1462103131, 1462103132, 1462103133, 1462103134, 1462103135, 1462149545, 1462149546, 1462149547, 1462149549, 1462149550, 1462149551, 1462149555, 1462149556, 1462149557, 1462149558, 1462149559, 1462149560, 1462149561, 1462149562, 1462149563, 1462149564, 1462149565, 1462149566, 1462149567, 1462149568, 1462149569, 1462149570, 1462149571. The Fontaine Saint-Sulpice in the square is a separate monument and is not modelled.

## Modelling choices and limits

Set out in a frame turned 7.3 degrees. The loggia arches are real openings onto a back wall; the south end bay is open through to the sky, as seen from the square. The fountain in the square is a separate monument and is left out.

Capitals, reliefs, balusters and statues are simplified; side chapels, sacristies and roofs behind the transept are regularised; interiors are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-sulpice`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-sulpice/eglise-saint-sulpice.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-sulpice --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23133 | 8 | 318800 |
| far | 7259 | 6 | 105696 |

**Cityscape: verified. Full 3D world: verified.**
