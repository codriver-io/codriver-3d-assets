# Paris Charles de Gaulle Airport, Terminal 1

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Roissy-en-France, Paris region, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Terminal 1 of Paris-Charles de Gaulle (1974): a drum of raw concrete on forked pillars over its ramps, with sunken patios in the roof ring, a car deck and an open well at the centre.

Architect: Paul Andreu (died 2018), 1974.

- [Aéroport de Paris-Charles-de-Gaulle](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Paris-Charles-de-Gaulle)
- [OSM mapped outline (way 171883502)](https://www.openstreetmap.org/way/171883502)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroports de Paris Orly CDG - Roissy, Paris, France April 16, 2013.jpg — Luke Ma — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roports_de_Paris_Orly_CDG_-_Roissy%2C_Paris%2C_France_April_16%2C_2013.jpg)
- [Paris Charles de Gaulle Airport Terminal 1.jpg — Arne Müseler — CC BY-SA 3.0 de; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Charles_de_Gaulle_Airport_Terminal_1.jpg)
- [Terminal-1-Paris-Charles-de-Gaulle-Roissy-en-France-02-2018a.jpg — Gunnar Klack — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal-1-Paris-Charles-de-Gaulle-Roissy-en-France-02-2018a.jpg)
- [Terminal1 CDGParisAirport.jpg — Citizen59 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal1_CDGParisAirport.jpg)
- [CDG from the air.jpg — Sdkb — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:CDG_from_the_air.jpg)
- [Airport cdg t1 h20.jpg — No machine-readable author provided. Airlohner assumed (base — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Airport_cdg_t1_h20.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.541837, 49.0144031]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Drum radius | 93 m | IGN LiDAR HD and the mapped outline |
| Roof ring over the sunken road | 35.2 m | IGN LiDAR HD, 28 m over the apron and 7.2 m from the apron to the road |
| Car deck, well | deck at 32 m inside 52 m radius, well of 17 m radius | IGN LiDAR HD |
| Patios | 18 bays of 20 degrees, 2.4 m deep | IGN LiDAR HD and aerial photograph |
| Band | 17 m deep on a clear 18 m | estimated from photographs against the measured roof |

Replaced provider objects: way/171883502, way/401466258, way/401466309, way/401466318, way/401466297, way/401466277, way/401466288, way/401466312, way/401466294. The model also owns the red-roofed shuttle stop south of the drum and the eight small concrete heads round it.

## Modelling choices and limits

The drum stands in a hollow in the ground. The model sets y = 0 at the road in the hollow, so that the ramps of the map enter it at the right height; on the flat map the apron side therefore looks 7 m taller than from an aircraft stand.

The viaducts, the underground ways to the satellites, the seven satellites and the new junction building are the map's. The lift tubes across the well, the vehicles and all airline signs are left out; the terminal keeps its own name on the south side. Forks, ramp levels and course heights are set from photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cdg-terminal-1`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cdg-terminal-1/cdg-terminal-1.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cdg-terminal-1 --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7284 | 14 | 110516 |
| far | 2864 | 8 | 52204 |

**Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the ring road and the seven tunnels of the satellites meet the drum. Full 3D world: checked from afar, near and at street level.**
