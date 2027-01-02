# La Station (Mies van der Rohe service station)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Ludwig Mies van der Rohe's 1969 service station on Nuns' Island, now a community centre: one long thin black steel roof on black columns over a buff brick pavilion, a glass pavilion and the open pump court.

Architect and year: Ludwig Mies van der Rohe, 1969 (dead); converted 2011 by Les architectes FABG (Éric Gauthier, living).

- [La Station (Mies van der Rohe service station) (Wikipédia)](https://en.wikipedia.org/wiki/Nuns'_Island_gas_station)
- [Nuns' Island gas station, Wikipedia](https://en.wikipedia.org/wiki/Nuns%27_Island_gas_station)
- [Domus, Mies van der Rohe gas station reconversion (search summary only)](https://www.domusweb.it/en/news/mies-van-der-rohe-gas-station-reconversion/)
- [OSM mapped outline (way 153101489)](https://www.openstreetmap.org/way/153101489)
- [OSM mapped outline (relation 15812342)](https://www.openstreetmap.org/relation/15812342)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Station essence Ile des Soeurs - Mies.jpg — Montrealais — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_essence_Ile_des_Soeurs_-_Mies.jpg)
- [Mies van der Rohe gas station.jpeg — Kate McDonnell — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mies_van_der_Rohe_gas_station.jpeg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5446, 45.4601]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 50.2 × 22.4 m | OSM w153101489 |
| Roof top | 4.6 m, rooftop units to 5.4 m | LiDAR (4–5 m) |
| Fascia depth | 0.75 m | photo estimate |
| Brick pavilion | 11 × 22.4 m | OSM relation r15812342 |
| Glass pavilion | 11.2 × 13.9 m | OSM relation r15812342 |
| Columns | two rows of three in the court | photo estimate |
| Kiosk | 4.2 × 2.6 m | photo estimate |

Replaced provider objects: 153101489, 15812342.

## Modelling choices and limits

One rigid frame turned 45.9° to the mapped roof. The white geothermal shafts stand on two islands where the pumps were; fluorescent rows run under the soffit as a dim lamp material. No pumps, sign or lettering.

Column positions, mullion spacing, kiosk size, shaft shape and light rows are estimated: no plan or measured drawing was available, and the reference photographs show the station before and during the conversion. Which faces of the brick pavilion are glazed is read from the 2011 photograph.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks la-station-ile-des-soeurs`
- Focused test: `node --test src/peregrine/landmarks/top-cities/la-station-ile-des-soeurs/la-station-ile-des-soeurs.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids la-station-ile-des-soeurs --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 1654 | 7 | 36624 |
| far | 1102 | 7 | 28772 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
