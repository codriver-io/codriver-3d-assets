# Pont Jacques-Chaban-Delmas

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The lift bridge of 2013: two pairs of slim concrete towers, 77 m high with a sweeping cut at the top and a glazed stair on the outer nose, carry a 117 m white steel span that rises for cruise ships; the footways run outside the towers across open slots.

Architect: Thomas Lavigne and Christophe Cheron (Lavigne & Cheron Architectes, living), with Michel Virlogeux (engineer, living), 2013; tower lighting by Yann Kersalé (living).

- [Pont Jacques-Chaban-Delmas, Wikipedia (French): 575 m overall, 433 m main bridge, 117 m lifting span, 77 m towers, 32 to 45 m wide](https://fr.wikipedia.org/wiki/Pont_Jacques-Chaban-Delmas)
- [OSM mapped outline (way 440836465)](https://www.openstreetmap.org/way/440836465)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont Jacques-Chaban-Delmas levé 03.JPG — Prométhée33 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Jacques-Chaban-Delmas_lev%C3%A9_03.JPG)
- [Bordeaux - 33100 - 2026.07.04 - Crystal Cruises - « Crystal Serenity » passant sous le Pont Jacques-Chaban-Delmas © Anthony Levrot.jpg — Anthony Levrot — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_33100_-_2026.07.04_-_Crystal_Cruises_-_%C2%AB_Crystal_Serenity_%C2%BB_passant_sous_le_Pont_Jacques-Chaban-Delmas_%C2%A9_Anthony_Levrot.jpg)
- [Bordeaux - Pont Jacques Chaban Delmas - Câbles de levage.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_-_Pont_Jacques_Chaban_Delmas_-_C%C3%A2bles_de_levage.jpg)
- [Bordeaux Pont Jacques-Chaban-Delmas 10.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Pont_Jacques-Chaban-Delmas_10.jpg)
- [Câbles du pont Jacques Chaban-Delmas.jpg — Paul Kocialkowski — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:C%C3%A2bles_du_pont_Jacques_Chaban-Delmas.jpg)
- [Pont Chaban Delmas - Bordeaux (8577301403).jpg — Grand Parc - Bordeaux, France from France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Chaban_Delmas_-_Bordeaux_(8577301403).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5517,44.8585]. Local y=0 is the flat map and, on terrain, sea level (absolute-deck policy): deck crown 12.6 m on the flat map, 15.6 m on terrain. Metres, +X east, +Y up, +Z south.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Towers | 77 m, 9.8 × 5.5 m, 127 m between axes, 28 m apart across the deck | Wikipedia, orthophoto |
| Deck crown | 12.6 m over the river | LiDAR HD |
| Deck width | 34 to 44 m | OSM ways 440836465, 1023463458, 1023463459 |
| Carriageways | two of 10.95 m; 9.2 m in reality | orthophoto; widened for the map's lanes |
| Fenders | four, 18 m across, 2.6 m high | LiDAR HD |
| Side-span piers | 82 m from the towers | photographs, estimated |

Replaced provider ways: 440836465, 1023463458, 1023463459. 

## Modelling choices and limits

Deck and road profile follow the measured heights over the river. The road layer follows the mapped carriageways, whose outer lanes reach 11.3 to 11.8 m from the axis: the white rail beside the road stands at 11.3 m, level with the inner face of the towers, and goes out to 12.8 m at both ends. Its road is fitted and the bridge is switched on.

Shown with the span down, as traffic uses it. The lifting machinery, the counterweights inside the towers, barriers and the tram reservation signs are left out. Tower lighting changes with the tide in reality; here it keeps one colour at night.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-jacques-chaban-delmas`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-jacques-chaban-delmas/pont-jacques-chaban-delmas.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-jacques-chaban-delmas --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15942 | 11 | 500916 |
| far | 4950 | 7 | 177592 |

**Cityscape and Full 3D world: both ends and both sides looked at in the app, with lane details on and off (1 January 2027).**
