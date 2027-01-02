# Palais Rohan

Original procedural exterior, Strasbourg, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The former palace of the prince-bishops beside the cathedral: a concave gate between two pavilions with mansard roofs, a wide court, and a long front over the Ill with four giant columns under a pediment.

**Architect:** Robert de Cotte, built by Joseph Massol, 1732 to 1742 (public domain).

- [Palais Rohan, Wikipedia](https://fr.wikipedia.org/wiki/Palais_Rohan_(Strasbourg))
- [OpenStreetMap relation 3575](https://www.openstreetmap.org/relation/3575)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [France Alsace, Strasbourg, Le Palais de Rohan et la flèche de la Cathédrale du dernier plan - A15193.jpg — Chevalier Georges — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:France_Alsace,_Strasbourg,_Le_Palais_de_Rohan_et_la_fl%C3%A8che_de_la_Cath%C3%A9drale_du_dernier_plan_-_A15193.jpg)
- [France Alsace, Strasbourg, La Cathédrale et le Palais de Rohan - A15194.jpg — Chevalier Georges — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:France_Alsace,_Strasbourg,_La_Cath%C3%A9drale_et_le_Palais_de_Rohan_-_A15194.jpg)
- [Strasbourg (67) Palais Rohan 455.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Strasbourg_(67)_Palais_Rohan_455.jpg)
- [Strasbourg (67) Palais Rohan 457.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Strasbourg_(67)_Palais_Rohan_457.jpg)
- [Strasbourg (67) Palais Rohan Cathédrale 458.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Strasbourg_(67)_Palais_Rohan_Cath%C3%A9drale_458.jpg)
- [Palais Rohan - Strasbourg (FR67) - 2026-09-29 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Rohan_-_Strasbourg_(FR67)_-_2026-09-29_-_1.jpg)
- [Palais Rohan - Strasbourg (FR67) - 2026-09-29 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Rohan_-_Strasbourg_(FR67)_-_2026-09-29_-_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.752203,48.581027]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 78 × 76 m | OSM building parts |
| Court | 29.6 × 38.5 m | OSM building parts |
| Main roofs | cornice 13.4 m, ridge 20 to 21 m above the court | IGN LiDAR HD; proportion from the photographs |
| River terrace | 3.2 m below the court | IGN LiDAR HD |

Replaced mapped objects: none. 

## Modelling choices and limits

The court is y = 0; the river front runs 3.2 m lower, on the side of the river only. The flat map shows that lower part too, as a quay wall in front of the water.

Bay counts on the river front follow a 1920s photograph; the side wings and courtyard fronts are partly inferred. Trophies, statues and the pediment relief are suggested as simple shapes. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-rohan-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-rohan-strasbourg/palais-rohan-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-rohan-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 40,316 | 12 | 536,136 |
| far | 8,685 | 8 | 117,048 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
