# Gare Saint-Jean

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Bordeaux’s main station, opened in 1898: a long pale limestone front with a central departures hall of nine tall arched windows under a steep slate roof with a clock, a glass marquise, two hotel-like pavilions with mansard roofs, low wings, and behind them one iron and glass train shed 298 m long and 56 m wide.

Architect: Marius Toudoire (building, 1898; died 1922); shed by Daydé & Pillé.

- [Gare de Bordeaux-Saint-Jean, Wikipedia (French)](https://fr.wikipedia.org/wiki/Gare_de_Bordeaux-Saint-Jean)
- [OSM mapped outline (way 1163990339)](https://www.openstreetmap.org/way/1163990339)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bordeaux gare st jean.JPG — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_gare_st_jean.JPG)
- [Gare Saint-Jean 2019.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint-Jean_2019.jpg)
- [Hôtel Terminus.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Terminus.jpg)
- [Gare de Bordeaux St-Jean, vue du Nord.jpg — Thomasbr33 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Bordeaux_St-Jean,_vue_du_Nord.jpg)
- [Gare fronton gauche 05741.JPG — No machine-readable author provided. Garitan assumed (based on copyright claims) — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:Gare_fronton_gauche_05741.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5565,44.8259]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Train shed | 298 × 56 m, crown 27.2 m | LiDAR and OSM way 78430339 |
| Departures hall | 67 × 28 m, roof 22.7 m | LiDAR |
| Pavilions | 25 × 42 m, roof 25.7 m | LiDAR |
| Low wings | eaves 12 m, roofs 14 to 17 m | LiDAR |
| Axis | long side at 15° | OSM and orthophoto |

Replaced provider ways: 1163990339, 78429667, 78430339, 1163927217, 1163927226. 

## Modelling choices and limits

The shed roof follows the measured section, with its raised lantern and three bands of glazing. Both ends are glazed fans over dark openings; the tracks inside are not shown.

The carved figures, pilaster capitals, station lettering and the platforms inside the shed are left out. The low glass roof over the tram stop, the free-standing platform canopies and the Belcier hall across the tracks are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-saint-jean-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-saint-jean-bordeaux/gare-saint-jean-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-saint-jean-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10024 | 12 | 141688 |
| far | 3802 | 8 | 57132 |

**Cityscape: verified. Full 3D world: verified.**
