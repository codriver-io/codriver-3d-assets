# Basilique Sainte-Thérèse de Lisieux

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lisieux, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The pilgrimage basilica on the hill above Lisieux, begun in 1929 and consecrated in 1954: a pale stone Latin cross with a great arched porch between two octagonal towers, a stone dome on an arcaded drum, slate roofs, a glazed copper apse and two cloister galleries ending in small domed pavilions.

Architect: Louis-Marie Cordonnier (d. 1940) and his son Louis-Stanislas Cordonnier (d. 1960), 1929-1954.

- [Basilique Sainte-Thérèse de Lisieux](https://fr.wikipedia.org/wiki/Basilique_Sainte-Th%C3%A9r%C3%A8se_de_Lisieux)
- [OSM mapped outline (way 130329454)](https://www.openstreetmap.org/way/130329454)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basilica of Sainte-Thérèse, Lisieux.jpg — Giladtop — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilica_of_Sainte-Th%C3%A9r%C3%A8se%2C_Lisieux.jpg)
- [Basilique Sainte-Thérèse de Lisieux-2878.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Th%C3%A9r%C3%A8se_de_Lisieux-2878.jpg)
- [Lisieux Basilique Sainte-Thérèse Fassade 10.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisieux_Basilique_Sainte-Th%C3%A9r%C3%A8se_Fassade_10.jpg)
- [Lisieux Basilique Sainte-Thérèse Kuppel 3.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisieux_Basilique_Sainte-Th%C3%A9r%C3%A8se_Kuppel_3.jpg)
- [Lisieux Basilique Sainte-Thérèse Nordwest 8.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisieux_Basilique_Sainte-Th%C3%A9r%C3%A8se_Nordwest_8.jpg)
- [Lisieux, Basilique Sainte-Thérèse PM 30646.jpg — PMRMaeyaert — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisieux%2C_Basilique_Sainte-Th%C3%A9r%C3%A8se_PM_30646.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [0.2364, 49.1396]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Nave, choir and transept | 89 m long, 30 m wide, transept 51 m; cornice 35 m, ridge 43 m above the forecourt | IGN LiDAR HD profiles, mapped outline |
| Dome | drum 25.8 m across, foot at 61 m, lantern top about 90 m | IGN LiDAR HD |
| West towers | 24.6 m apart; top 56 m | mapped outline; upper stages estimated from photographs |
| Galleries | 31 m each, ridge 14.4 m; pavilions 27 to 29 m | IGN LiDAR HD |
| Ground | church floor 5.7 m above the forecourt | IGN LiDAR HD |
| Windows, arcades and pinnacles | counted on photographs | sizes estimated |

Replaced provider objects: way/130329454. The model owns the basilica's mapped outline (way 130329454), galleries included.

## Modelling choices and limits



The figures, reliefs, inscriptions and mosaics are suggested as simple raised shapes, not copied. The separate bell tower of 1975, 95 m to the south-west, stays with the map. The published height of the dome is 97 m; the laser model reaches 90.7 m above the forecourt and may miss the thin cross, so the measured figure is used.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-sainte-therese-lisieux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-sainte-therese-lisieux/basilique-sainte-therese-lisieux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-sainte-therese-lisieux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 24235 | 9 | 330280 |
| far | 5528 | 5 | 84364 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
