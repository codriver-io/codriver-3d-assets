# Cathédrale Saint-Pierre de Lisieux

Original procedural exterior, Lisieux, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The early Gothic cathedral of golden stone: two unequal west towers, the northern one an open lantern under a low pyramid and the southern one with a tall stone spire, a square crossing tower and long roofs of brown tiles with a round apse.

**Architect:** Unknown master builders, about 1170 to 1250; southern spire rebuilt in the sixteenth century.

- [Cathédrale Saint-Pierre de Lisieux (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Pierre_de_Lisieux)
- [OSM mapped outline (way 130311744)](https://www.openstreetmap.org/way/130311744)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Saint Pierre - Lisieux (FR14) - 2021-11-12 - 6.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint_Pierre_-_Lisieux_%28FR14%29_-_2021-11-12_-_6.jpg)
- [Cathédrale Saint-Pierre de Lisieux 15.JPG — Chatsam — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Pierre_de_Lisieux_15.JPG)
- [Cathédrale Saint-Pierre de Lisieux-2846.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Pierre_de_Lisieux-2846.jpg)
- [Cathédrale Saint-Pierre de Lisieux-2862.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Pierre_de_Lisieux-2862.jpg)
- [Lisieux - Cathédrale Saint-Pierre - 19.jpg — This illustration was made by Peter Potrowl. Please credit this with : © Peter P — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisieux_-_Cath%C3%A9drale_Saint-Pierre_-_19.jpg)
- [Lisieux - Cathédrale Saint-Pierre - 2.jpg — This illustration was made by Peter Potrowl. Please credit this with : © Peter P — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lisieux_-_Cath%C3%A9drale_Saint-Pierre_-_2.jpg)
- [Chevet Cathédrale de Lisieux au matin (juillet 2025).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chevet_Cath%C3%A9drale_de_Lisieux_au_matin_%28juillet_2025%29.JPG)
- [Normandie Calvados Lisieux3 tango7174.jpg — Tango7174 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Normandie_Calvados_Lisieux3_tango7174.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [0.22695, 49.14655]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 112 m with the lady chapel | OSM way 130311744 |
| Spire | 62 m, cross 64 m | LiDAR 59 m beside its tip; front photograph against the 40 m tower stage |
| Tower stages | 38.6 and 40 m | LiDAR 39 to 41 m |
| Northern pyramid | 45 m | LiDAR 45 m |
| Roof ridge | 27.3 m | LiDAR 26.6 to 27.8 m |
| Crossing tower | 31 m, roof 38.6 m | LiDAR 36 to 37 m |

Replaced provider ways: 130311744.

## Modelling choices and limits

The northern flank stands against the bishop’s palace and its windows repeat the southern ones. The ribs of the spire are left out. The two transept turrets have one simple form.

Statues, gargoyles, crockets, railings and lamps are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-pierre-de-lisieux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-pierre-de-lisieux/cathedrale-saint-pierre-de-lisieux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-pierre-de-lisieux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16596 | 8 | 226556 |
| far | 5880 | 5 | 83240 |

**Cityscape: verified. Full 3D world: verified.**
