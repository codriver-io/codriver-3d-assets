# Cathédrale Saint-Pierre de Rennes

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The granite west front with two square towers of five columned stages, the upper one with cut corners, balustrades and urns, a tall arched window and a white relief panel between them; behind, a plain neoclassical nave, transept, low crossing lantern and round apse under slate.

**Architect:** West front built 1541–1704 by several masters; church rebuilt by Mathurin Crucy, Philippe Binet and Louis Richelot, finished in 1845.

- [Cathédrale Saint-Pierre de Rennes (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Pierre_de_Rennes)
- [OSM mapped outline (way 30447530)](https://www.openstreetmap.org/way/30447530)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2012-05-29 16-03-04-Cathédrale Saint-Pierre de Rennes.jpg — Thomas Bresson — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:2012-05-29_16-03-04-Cath%C3%A9drale_Saint-Pierre_de_Rennes.jpg)
- [Cathedral Rennes.jpg — Man vyi — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Rennes.jpg)
- [West facade of Cathédrale Saint-Pierre de Rennes 11.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:West_facade_of_Cath%C3%A9drale_Saint-Pierre_de_Rennes_11.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.68338, 48.11159]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 90 m | OSM way 30447530 |
| Towers | 46.1 m, urns 48.1 m | LiDAR 45 to 48 m |
| Shoulder of the front | 27.8 m | LiDAR 27 to 28.7 m |
| Relief panel | 34.7 m | LiDAR 33.3 to 35.8 m |
| Nave ridge | 23.2 m | LiDAR 22.6 to 23.3 m |
| Aisles | 8.1 rising to 12.2 m | LiDAR 8 to 12.1 m |
| Crossing lantern | 30.4 m | LiDAR 30.3 m |

Replaced provider ways: 30447530.

## Modelling choices and limits

The body of the church is seen in no free photograph from the street, so its windows are a regular suggestion; its walls and roofs follow the surface model.

Carved arms, consoles, inscriptions, bollards and the neighbouring houses are left out; reliefs are plain bosses.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-pierre-de-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-pierre-de-rennes/cathedrale-saint-pierre-de-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-pierre-de-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22443 | 8 | 302384 |
| far | 4186 | 6 | 62452 |

**Cityscape: verified. Full 3D world: verified.**
