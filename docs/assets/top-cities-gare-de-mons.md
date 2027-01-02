# Mons station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Mons, Belgium, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The new Mons station by Santiago Calatrava: a white gallery about 190 m long that crosses the tracks on piers, with a tent-like roof and ridge light, and at both ends a wide ribbed glass canopy over stairs and escalators.

**Architect:** Santiago Calatrava (living), competition 2006, opened 2025. Recent work: owner to decide on rights before publishing.

- [Mons station, Wikipedia](https://en.wikipedia.org/wiki/Mons_railway_station)
- [Santiago Calatrava: Mons station news](https://calatrava.com/news/reader/santiago-calatrava-arranges-belgian-station-around-monumental-bridge.html)
- [Wikipedia: Mons railway station](https://en.wikipedia.org/wiki/Mons_railway_station)
- [OSM mapped outline (way 550302483)](https://www.openstreetmap.org/way/550302483)
- [OSM mapped outline (way 1342949811)](https://www.openstreetmap.org/way/1342949811)
- [OSM mapped outline (way 600853467)](https://www.openstreetmap.org/way/600853467)
- [Service public de Wallonie, MNS/MNT 2021-2022 and Orthophotos (CC BY 4.0): heights and setting-out](https://geoportail.wallonie.be/)
- [Gare de Mons 01.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mons_01.jpg)
- [Gare de Mons 02.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mons_02.jpg)
- [Gare de Mons en 2024.jpg — Gabrielbiondin — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mons_en_2024.jpg)
- [Station Bergen 2024 03.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_Bergen_2024_03.jpg)
- [Station Bergen 2024 01.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_Bergen_2024_01.jpg)
- [Station Bergen 2024 04.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_Bergen_2024_04.jpg)
- [Gare Mons 2025.jpg — Japplemedia — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Mons_2025.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.941714,50.454133]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Gallery | 192 × 43 m in plan; the hall inside is published as 165 m long | OSM way 550302483; architect |
| End canopies | 24 m beyond the gallery, 44 m wide | OSM ways 1342949811 and 600853467; aerial |
| Ridge | about 20.7 m above the squares | Walloon height model; hall published as 15 m high above its raised floor |
| Eaves | about 9 m above the squares | Walloon height model |
| Platform stairs | 5 on each side | Aerial; OSM roofs |

Replaced mapped objects: way 550302483, way 1342949811, way 600853467. 

## Modelling choices and limits

The long platform roofs are left out: the five covered stairs on each side stop where those roofs begin.

The height data dates from 2021 to 2022, before the canopies were finished, so their height is read from photographs. The places of the piers under the gallery are inferred. The two ends are drawn alike.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-mons`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-mons/gare-de-mons.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-mons --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12,478 | 9 | 186,948 |
| far | 2,442 | 5 | 44,624 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
