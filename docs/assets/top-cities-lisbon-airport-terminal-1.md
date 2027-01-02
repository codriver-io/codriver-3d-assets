# Lisbon Airport Terminal 1

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lisbon, Portugal, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Lisbon airport Terminal 1: the round arrivals hall in green glass between two blank limestone walls, metal-clad service towers around its rim, the crossed bridges on its roof, the low white canopy and the red metro entrance in front, the departures roof on branching white columns, and the kilometre of low halls and piers towards the runway.

- [Lisbon Airport (Wikipedia)](https://en.wikipedia.org/wiki/Lisbon_Airport)
- [OSM mapped outline (relation 17651166)](https://www.openstreetmap.org/relation/17651166)
- [OSM mapped outline (way 679256558)](https://www.openstreetmap.org/way/679256558)
- [OSM mapped outline (way 437856754)](https://www.openstreetmap.org/way/437856754)
- [OSM mapped outline (way 760867884)](https://www.openstreetmap.org/way/760867884)
- [OSM mapped outline (way 760850529)](https://www.openstreetmap.org/way/760850529)
- [OSM mapped outline (way 760854387)](https://www.openstreetmap.org/way/760854387)
- [Direção-Geral do Território, orthophotos 2018, public map service, licence of this year not stated there: setting-out](https://www.dgterritorio.gov.pt/)
- [Lisbon Humberto Delgado Airport 2026.jpg — ほっきー — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lisbon_Humberto_Delgado_Airport_2026.jpg)
- [Lisbon Humberto Delgado Airport 2.jpg — Shahen books — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisbon_Humberto_Delgado_Airport_2.jpg)
- [Lisbon Humberto Delgado Airport.jpg — Shahen books — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisbon_Humberto_Delgado_Airport.jpg)
- [Aeroporto Humberto Delgado (53756119338).jpg — Elliott Bledsoe from Brisbane, Australia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeroporto_Humberto_Delgado_%2853756119338%29.jpg)
- [Lisbon, Portugal (Humberto Delgado Airport) (51977964286).jpg — Sharon Hahn Darlin — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisbon%2C_Portugal_%28Humberto_Delgado_Airport%29_%2851977964286%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-9.1286, 38.769]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Arrivals rotunda | 37 m across | Mapped outline |
| Rotunda height | 27.6 m | Estimated from photographs against its mapped width |
| Limestone walls | 21 m high, 13 to 14 m long | Mapped outline and photographs |
| Departures roof | 31 x 125 m, 18 m high | Mapped outline; height estimated |
| Entrance canopy | About 1000 m2, 6.5 m high | Mapped outline and photographs |
| Halls and piers | 8 to 16 m high, about 1000 m long | Plan from the mapped outline and orthophoto, heights estimated |

Replaced provider outlines: 17651166, 679256558, 437856754, 760867884, 760850529, 760854387. The south pier under construction, the car parks, the bus shelters and the cargo sheds keep their mapped outlines.

## Modelling choices and limits

The halls are flat blocks set out on the 2018 orthophoto inside the mapped outline. Gate houses keep their pointed plan.

No open elevation data covers Lisbon, so all heights are estimates. The operator's name, lettering, clocks and signs are left out, and so are the raised departures road, the covered walkway to the car park, aircraft and loading bridges. The new south pier is under construction and is not modelled. Window rhythm away from the forecourt is schematic.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks lisbon-airport-terminal-1`
- Focused test: `node --test src/peregrine/landmarks/top-cities/lisbon-airport-terminal-1/lisbon-airport-terminal-1.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids lisbon-airport-terminal-1 --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 24888 | 12 | 291776 |
| far | 4071 | 8 | 57516 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
