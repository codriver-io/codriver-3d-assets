# Montpellier Méditerranée Airport

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Aéroport Montpellier Méditerranée, Mauguio, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The terminal of 1990 with its roof falling to a round pipe eave above planted terraces, the glass-walled older hall with a remnant of its concrete veil and the painted Occitan cross, the panelled second hall, the boarding fan and the control tower.

Architect: Paul Andreu (1938–2018) for the terminal extension opened in 1990 (pss-archi.eu); designer of the 2019 hall not found. Recent work of unnamed architects: the owner decides about rights before publishing.

- [Wikipedia: Aéroport de Montpellier-Méditerranée](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Montpellier-M%C3%A9diterran%C3%A9e)
- [Panoramax street-level pictures (StephaneP and others, CC BY-SA 4.0)](https://panoramax.openstreetmap.fr/)
- [OSM mapped outline (way 112739536)](https://www.openstreetmap.org/way/112739536)
- [OSM mapped outline (way 112735567)](https://www.openstreetmap.org/way/112735567)
- [OSM mapped outline (way 697575615)](https://www.openstreetmap.org/way/697575615)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Montpellier airport.JPG — Lécuyer-couqueberg — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_airport.JPG)
- [Airbus A300B2-1C, Air Inter AN2230591.jpg — Andy kennaugh — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:Airbus_A300B2-1C,_Air_Inter_AN2230591.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.959285,43.578873]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal | 233 m long with hall 2, 4 to 14 m high | OpenStreetMap outline and IGN LiDAR HD |
| Boarding fan | 117 m across | OpenStreetMap outline |
| Control tower | 31 m to the cab roof | IGN LiDAR HD |

Replaced provider ways: 112739536, 112735567, 697575615. 

## Modelling choices and limits

The road side is read from open street-level pictures; the apron side is read from the orthophoto and LiDAR only.

Seen from the forecourt road as a driver arrives. Shrubs, window strips and roof plant follow a simple rule. No lettering, gate letters, airline or aircraft; the car parks with solar roofs and the offices are left to the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-montpellier/aeroport-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4273 | 11 | 78780 |
| far | 1903 | 8 | 40700 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
