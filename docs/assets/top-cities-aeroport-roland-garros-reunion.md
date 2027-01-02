# Aéroport Roland-Garros

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Sainte-Marie, La Réunion, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The airport as a driver meets it: the departures terminal with its long flat road canopy, dark glazed front, vaulted silver gallery and round rotunda; the arrivals hall opened in 2024, two curved roofs on timber soffits either side of an open canyon; and the control tower to the east.

**Architect:** Arrivals hall (competition 2018, delivered 2024): AIA Life Designers with associate architect Olivier Brabant, both practising. The architect and year of the departures terminal and control tower could not be established from the sources consulted.

- [Aéroport Roland-Garros, Wikipedia](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_La_R%C3%A9union_Roland-Garros)
- [AIA Life Designers, Aéroport de La Réunion Roland-Garros (architects, 2024)](https://aialifedesigners.fr/projet/aeroport-de-la-reunion-roland-garros-sainte-marie/)
- [Chroniques d’architecture, Aérogare de l’aéroport La Réunion Roland Garros, par AIA & OBA (article and photographs; comparison only)](https://chroniques-architecture.com/aerogare-de-laeroport-la-reunion-roland-garros-par-aia-oba/)
- [Aéroport Roland Garros, nouvelle aérogare arrivée (renders; comparison only)](https://www.reunion.aeroport.fr/aeroport/nao)
- [OSM mapped outline (way 530620074)](https://www.openstreetmap.org/way/530620074)
- [OSM mapped outline (way 1279578315)](https://www.openstreetmap.org/way/1279578315)
- [OSM mapped outline (way 1279578316)](https://www.openstreetmap.org/way/1279578316)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [55.5118,-20.8921]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Departures gallery | 185 m long; vault from 12 m to 17.9 m over the road level | IGN LiDAR HD |
| Road canopy | roof at 11.4 m, about 17 m deep | LiDAR HD, BD ORTHO; OSM way 1279578315 |
| Rotunda | 24 m across, top 20 m | LiDAR HD, BD ORTHO |
| Arrivals hall | 77 × 89 m; eaves 9.4 m, ridges 14–19.5 m over the road, ground 5.3 m below it | LiDAR HD |
| Canyon | 11 m wide, low roof 8.6 m | LiDAR HD, BD ORTHO |
| Control tower | roof 22.3 m over the road (mast to 26.5 m estimated) | LiDAR HD; OSM way 530620074 |
| Apron | about 4.5 m below the departures road | LiDAR HD ground model |

Replaced mapped objects: way 530620074, way 1279578315, way 1279578316. Boarding bridges, the apron piers, car parks, walkway canopies, the police and service buildings and the north plant building are left to the base map.

## Modelling choices and limits

y=0 is the departures road; a terrain pad with terraces puts the arrivals hall 5.3 m lower and the apron side 4.4 m lower, as surveyed. On flat ground (Cityscape) those storeys are hidden below grade. The tower is included because it stands 55 m from the terminal end and reads with it.

Roof curves are fitted to the LiDAR profiles. Glazing grids, columns, porches, plant, the link gallery, the tower’s windows and gallery, and every colour are estimated from press photographs and renders (no free photographs were found on Wikimedia Commons). The departures building’s apron face is the least documented side.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-roland-garros-reunion`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-roland-garros-reunion/aeroport-roland-garros-reunion.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-roland-garros-reunion --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14192 | 11 | 211864 |
| far | 3284 | 7 | 58212 |

**Cityscape: not tested. Full 3D world: not tested.**
