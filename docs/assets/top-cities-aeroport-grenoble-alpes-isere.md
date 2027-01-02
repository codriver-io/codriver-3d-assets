# Aéroport Grenoble Alpes Isère

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Étienne-de-Saint-Geoirs, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The small airport that serves Grenoble and the ski resorts of Isère. The model shows the departures hall, a glass front behind leaning white columns and a long glass canopy under one roof that falls towards the car park, the low arrival and gate buildings, and the small blue control tower.

Architect: not identified in the sources read; the hall was built in the 2000s or shortly before, so probably a recent architect

- [Aéroport Grenoble Alpes Isère](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Grenoble-Alpes-Is%C3%A8re)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Grenoble-Is%C3%A8re_Airport)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (161758188, 161758224, 161758304, 161758446, 161758524, 161758718, 161759181, 161759322, 161759430, 161759453, 161759715, 161760277, 1039052476, 1248748197)](https://www.openstreetmap.org/way/161758188)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grenoble_airport.jpg — Lite — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_airport.jpg)
- [1991-09-14_Frankreich_Département_Isère_Grenoble_Aéroport_de_Grenoble-Isère.jpg — Lothar Weber — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:1991-09-14_Frankreich_D%C3%A9partement_Is%C3%A8re_Grenoble_A%C3%A9roport_de_Grenoble-Is%C3%A8re.jpg)
- [Aéroport_de_Grenoble-Isère_et_La_Côte-Saint-André.jpg — JPC38 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Grenoble-Is%C3%A8re_et_La_C%C3%B4te-Saint-Andr%C3%A9.jpg)
- [Aéroport_grenoble_isère.JPG — Milky — FAL; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_grenoble_is%C3%A8re.JPG)
- [GrenobleIsereAirport.jpg — Redfive — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:GrenobleIsereAirport.jpg)
- [ENAC_Grenoble_Campus.jpg — YtoSu — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:ENAC_Grenoble_Campus.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.332449, 45.36018]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Departures hall | 83.4 × 34.3 m, roof 10.2 m at the back to 7.7 m at the front | mapped outline, heights measured on LiDAR |
| Glass canopy | about 6 m deep | BD ORTHO and one LiDAR section |
| Front columns | 9, every 10.4 m | counted on photographs |
| Control tower | shaft 9.9 m, cab roof 14.1 m | measured on LiDAR |
| Low wings | 3.3 to 6.4 m | measured on LiDAR |

Replaced provider ways: 161758188, 161758224, 161758304, 161758446, 161758524, 161758718, 161759181, 161759322, 161759430, 161759453, 161759715, 161760277, 1039052476, 1248748197. The departures and arrivals terminals with their gates, the west service block and the control tower (14 OSM ways). Hangars and the fire station are left to the base map.

## Modelling choices and limits

y=0 is the level of the pavement in front of the hall. The ground falls about 1 m towards the tower.

No photograph of the apron side or of the arrivals building was found: their windows are estimated. The tower follows one photograph taken before 2000; its colour may have changed. Names and signs are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-grenoble-alpes-isere`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-grenoble-alpes-isere/aeroport-grenoble-alpes-isere.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-grenoble-alpes-isere --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2753 | 13 | 54388 |
| far | 673 | 8 | 23040 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
