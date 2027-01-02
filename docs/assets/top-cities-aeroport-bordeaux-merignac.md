# Aéroport de Bordeaux-Mérignac

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Mérignac, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Bordeaux’s airport terminal: the wide dark flat-roofed Hall B of 1996 with its glazed front on the raised departures road, Hall A with six glass roof lanterns, the older office slab, and the white control tower with its tilted ring and dark glass cab.

Architect: control tower Philippe Starck (2000, living); first terminal Raymond Mothe (1959); architect of Hall B (1996) not found.

- [Aéroport de Bordeaux-Mérignac, Wikipedia (French)](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Bordeaux-M%C3%A9rignac)
- [OSM mapped outline (way 326763896)](https://www.openstreetmap.org/way/326763896)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bordeaux-Mérignac Airport.jpg — kallerna — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux-M%C3%A9rignac_Airport.jpg)
- [Tower-Bordeaux 02.JPG — Traumrune — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:Tower-Bordeaux_02.JPG)
- [BOD terminal B.jpg — Kevin PERROTTET — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:BOD_terminal_B.jpg)
- [Tour Bordeaux.jpg — No machine-readable author provided. User:Olivier.jrg assumed (based on copyrigh — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Bordeaux.jpg)
- [Extension tram A - Aéroport Merignac, mai 2023 (1).jpg — Kevin.B — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Extension_tram_A_-_A%C3%A9roport_Merignac,_mai_2023_(1).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.7016,44.831]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall B | 95 × 80 m, roof 15.5 m | LiDAR, OSM way 326763896 |
| Hall A | 38 × 82 m, roof 14.4 m, lanterns 20.3 m | LiDAR |
| Office slab | 19.7 m high | LiDAR |
| Control tower | 47.7 m to the top of the crown rail, ring 17 m wide at 35 to 41 m | LiDAR; ring shape from photographs |
| Technical building | 14.6 m | LiDAR, OSM way 167439659 |

Replaced provider ways: 326763896, 167439659, 167440008, 326763900, 326763907, 326763912. 

## Modelling choices and limits

Volumes and heights follow the laser survey. No airport or airline lettering.

Shows the terminal before the building works between the two halls (planned until 2029). The low-cost terminal, the long regional jetty, the hangars, the jet bridges’ moving parts and the raised departures road are left to the map. Facade divisions are estimated: few street-level photographs are free to use.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-bordeaux-merignac`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-bordeaux-merignac/aeroport-bordeaux-merignac.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-bordeaux-merignac --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12248 | 11 | 168588 |
| far | 4806 | 7 | 73456 |

**Cityscape: verified. Full 3D world: verified.**
