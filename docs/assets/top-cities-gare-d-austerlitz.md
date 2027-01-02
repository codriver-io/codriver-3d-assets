# Gare d'Austerlitz

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The station built for the Orléans railway between 1862 and 1867. A stone front with a clock pavilion looks over the quay, and the metro crosses the building through a turquoise iron arch into the 280 m long iron train hall.

Architect: Pierre-Louis Renaud, with the engineer Ferdinand Mathieu for the hall (1867). Public domain.

- [Wikipedia: Gare d'Austerlitz](https://fr.wikipedia.org/wiki/Gare_de_Paris-Austerlitz)
- [OSM mapped outline (way 62380197)](https://www.openstreetmap.org/way/62380197)
- [OSM mapped outline (way 732347972)](https://www.openstreetmap.org/way/732347972)
- [OSM mapped outline (way 62380200)](https://www.openstreetmap.org/way/62380200)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Paris - Gare d'Austerlitz (23246658931).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Gare_d%27Austerlitz_(23246658931).jpg)
- [P1250363 Paris XIII gare Austerlitz nlle gare rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1250363_Paris_XIII_gare_Austerlitz_nlle_gare_rwk.jpg)
- [P1150806 Paris V-XIII place Valhubert rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1150806_Paris_V-XIII_place_Valhubert_rwk.jpg)
- [Gare d'Austerlitz Façade Seine.jpg — Arthur Weidmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Austerlitz_Fa%C3%A7ade_Seine.jpg)
- [Gare Austerlitz - Paris XIII (FR75) - 2024-07-16 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Austerlitz_-_Paris_XIII_(FR75)_-_2024-07-16_-_1.jpg)
- [Gare Austerlitz - Paris XIII (FR75) - 2024-05-29 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Austerlitz_-_Paris_XIII_(FR75)_-_2024-05-29_-_2.jpg)
- [Gare d'Austerlitz - 2.jpg — Arthur Perrin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Austerlitz_-_2.jpg)
- [Gare d'Austerlitz - 3.jpg — Arthur Perrin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_d%27Austerlitz_-_3.jpg)
- [Paris - Gare d'Austerlitz (22702127043).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Gare_d%27Austerlitz_(22702127043).jpg)
- [Paris - Gare d'Austerlitz (23246670631).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Gare_d%27Austerlitz_(23246670631).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3652, 48.8424]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

y = 0 is the pavement at the clock pavilion on the Seine side (34.2 m on LiDAR, all the way round the station). The terrain pad follows the outline and takes its level there.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Train hall | 282 m long, 53 m wide, 28.6 m to the ridge, lantern to 31 m | LiDAR and mapped outline; 280 by 51.25 m published |
| Clock pavilion | 41 m wide, cornice 19 m, roof 29 m | LiDAR and mapped outline |
| Side ranges | cornice 17.6 m, roof 21.4 m | LiDAR |
| Metro portal | 14 m wide, 21 m high | LiDAR and photograph |
| Window and medallion spacing | 10 m | estimated from photographs |

Replaced provider ways: 62380197, 732347972, 62380200.

## Modelling choices and limits

The metro viaduct itself is not part of the model: both iron openings are left free for it at its real height.

Carved groups, medallions and shields are simple shapes, the building works on the west side are left out, and lettering is not drawn.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-d-austerlitz`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-d-austerlitz/gare-d-austerlitz.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-d-austerlitz --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11023 | 11 | 153392 |
| far | 2131 | 8 | 39284 |

**Cityscape: verified. Full 3D world: verified.**
