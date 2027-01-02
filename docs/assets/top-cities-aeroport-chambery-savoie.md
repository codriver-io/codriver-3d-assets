# Aéroport Chambéry Savoie Mont Blanc

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Le Viviers-du-Lac, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The passenger terminal and control tower of the airport between Chambéry and the lake of Le Bourget. The check-in hall lies under one long sloping roof with slanted ends; beside the apron, the departure wing turns its glass front over into the roof between proud steel ribs and starts with a round glazed head. The white tower with its dark cab stands 40 m further south on the control building.

Architect: not identified in the sources read; the terminal looks like a work of the 1980s to 2000s, so probably a recent architect

- [Aéroport Chambéry Savoie Mont Blanc](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Chamb%C3%A9ry-Savoie)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Chamb%C3%A9ry_Airport)
- [OSM mapped outline (105555730, 1313666047, 105555743, 301126209)](https://www.openstreetmap.org/way/105555730)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aerial_image_of_the_Chambéry-Aix-les-Bains_airport.jpg — Carsten Steger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Chamb%C3%A9ry-Aix-les-Bains_airport.jpg)
- [Aéroport_Chambéry_-_Savoie_(73).jpg — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Chamb%C3%A9ry_-_Savoie_%2873%29.jpg)
- [Aéroport_de_Chambéry_-_CMF.jpg — Fabsss — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Chamb%C3%A9ry_-_CMF.jpg)
- [Aéroport_de_Chambéry-Savoie_(+_lac).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Chamb%C3%A9ry-Savoie_%28%2B_lac%29.JPG)
- [Aéroport_de_Chambéry-Savoie_(2016).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Chamb%C3%A9ry-Savoie_%282016%29.JPG)
- [Aéroport_de_Chambéry-Savoie_un_samedi_d'hiver_(2018).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Chamb%C3%A9ry-Savoie_un_samedi_d'hiver_%282018%29.JPG)
- [ChamberyAirport.jpg — Redfive — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:ChamberyAirport.jpg)
- [Chambéry_Airport_Aerial.jpg — Michael — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Airport_Aerial.jpg)
- [Crue_Lac_du_Bourget_2023_-_Aéroport_de_Chambéry-Savoie_(1).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Crue_Lac_du_Bourget_2023_-_A%C3%A9roport_de_Chamb%C3%A9ry-Savoie_%281%29.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.883854, 45.638281]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Sloping roof | 125 m long, 9.9 m high on the apron side, 3.9 to 5.6 m on the road side | mapped outline, plane fitted to LiDAR |
| Departure wing | 60 × 22 m, 7 to 7.5 m high | mapped outline, LiDAR |
| Tower | 17.5 m to the roof of the cab, shaft 7.6 × 9 m | LiDAR; mast about 22 m from photographs |
| Control building | 7.0 and 4.0 m high | LiDAR |

Replaced provider ways: 105555730, 1313666047, 105555743, 301126209. The two parts of the terminal, the control building and the tower (4 OSM ways). The small building north of the terminal and the car park shelters are left to the base map.

## Modelling choices and limits

y=0 is the level of the apron.

The road side of the terminal and the back of the control building were not seen on a photograph: their windows are a plain guess. The heights of the slim masts are estimated. Signs, logos and the regional emblem are left out. The small glazed room that a photograph shows on the control building does not appear in the height survey and is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-chambery-savoie`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-chambery-savoie/aeroport-chambery-savoie.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-chambery-savoie --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4338 | 8 | 67996 |
| far | 1504 | 6 | 30948 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
