# Basilique cathédrale de Saint-Denis

Original procedural exterior, Saint-Denis, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The royal necropolis: Suger's crenellated west front with its single south tower, a Rayonnant vessel under green copper roofs, two great rose windows, flying buttresses and the ring of radiating chapels.

Architect: Abbot Suger's masons (1135 to 1144), Pierre de Montreuil and others (13th century), Viollet-le-Duc (died 1879).

- [Basilique Saint-Denis](https://fr.wikipedia.org/wiki/Basilique_Saint-Denis)
- [OSM mapped outline (way 63986573)](https://www.openstreetmap.org/way/63986573)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basilica di saint Denis esterno 03.JPG — Sailko — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Basilica_di_saint_Denis_esterno_03.JPG)
- [Basilique Saint Denis - Saint-Denis (FR93) - 2026-09-15 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Denis_-_Saint-Denis_(FR93)_-_2026-09-15_-_1.jpg)
- [Garden @ Basilique de Saint-Denis @ Saint-Denis (30623984551).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Garden_%40_Basilique_de_Saint-Denis_%40_Saint-Denis_(30623984551).jpg)
- [Saint-Denis - Basilique - Vue de la maison d'éducation de la Légion d'honneur.JPG — Ordifana75 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis_-_Basilique_-_Vue_de_la_maison_d'%C3%A9ducation_de_la_L%C3%A9gion_d'honneur.JPG)
- [Saint-Denis Basilique Saint-Denis Chor 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis_Basilique_Saint-Denis_Chor_2.jpg)
- [Saint-Denis Basilique Saint-Denis Südliches Langhaus 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis_Basilique_Saint-Denis_S%C3%BCdliches_Langhaus_2.jpg)
- [Saint-Denis Basilique Saint-Denis Südliches Querschiff 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis_Basilique_Saint-Denis_S%C3%BCdliches_Querschiff_1.jpg)
- [Paris, France. BASILICA SAINT-DENIS. (PA00079952)(Detail).jpg — Britchi Mirela — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris%2C_France._BASILICA_SAINT-DENIS._(PA00079952)(Detail).jpg)
- [Saint-Denis - Façade.jpg — Thomas Clouet — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis_-_Fa%C3%A7ade.jpg)
- [Saint-Denis, Kathedrale, Außenansicht (2).jpg — Cmcmcm1 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis%2C_Kathedrale%2C_Au%C3%9Fenansicht_(2).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.359722, 48.935556]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Vessel | eaves 28.4 m, ridge 38.2 m, 13.4 m wide | IGN LiDAR HD profiles |
| Transept | 42.5 m from gable to gable | OpenStreetMap outline, IGN LiDAR HD |
| South tower | 10.3 m square, cornice 46.9 m, slate roof to 57.5 m | IGN LiDAR HD |
| West block | 29 x 14.5 m, terrace at 24.6 m | OpenStreetMap, IGN LiDAR HD |
| Aisles and chapels | terraces at 12.4 m; bays of 5.9 m | IGN LiDAR HD |
| Rose windows | about 10.6 m of glass | estimated from photographs |

Replaced provider objects: way/63986573. The model owns the mapped outline of the basilica.

## Modelling choices and limits



The north tower and spire, taken down in 1847, are being rebuilt from 2025; the model shows the front with the south tower only, as in the aerial survey and the photographs, and will need the new tower when it stands. Portal sculpture is reduced to plain archivolts. The abbey buildings to the south stay with the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-saint-denis`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-saint-denis/basilique-saint-denis.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-saint-denis --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12525 | 9 | 175904 |
| far | 3415 | 5 | 48364 |

**Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly.**
