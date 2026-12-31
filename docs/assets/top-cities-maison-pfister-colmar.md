# Maison Pfister

Original procedural exterior, Colmar, France, France batch 2026-12-30.

## Identity and evidence

Colmar’s most famous house, built in 1537 for the hatter Ludwig Scherer: a two-storey corner oriel under a green tiled spire, a dark timber gallery with turned balusters wrapping both streets, painted first-floor panels, shop arches and an octagonal stair tower with a half-timbered lookout.

- [Maison Pfister](https://fr.wikipedia.org/wiki/Maison_Pfister)
- [OSM mapped outline (way 47576071)](https://www.openstreetmap.org/way/47576071)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Maison Pfister Colmar 2011-04.jpg — Eric Gaba (Sting - fr:Sting) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Maison_Pfister_Colmar_2011-04.jpg)
- [Bay window Maison Pfister Colmar.jpg — Marie-Lan Nguyen — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Bay_window_Maison_Pfister_Colmar.jpg)
- [Colmar-Maison Pfister.jpg — A1AA1A — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar-Maison_Pfister.jpg)
- [Colmar 40.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_40.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.35814984, 48.07673648]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| House | 9.4 × 12.2 m | OSM way 47576071 |
| Ridge | 18.4 m | LiDAR, on ground 193.1 m |
| Eaves over the gallery | 9.9 m | LiDAR |
| Stair tower | 3.2 m wide, lookout from 13.7 to 16.4 m, finial 20.7 m | OSM outline; LiDAR and photographs |
| Oriel | spire tip about 15.3 m | photographs scaled on the ridge |

Replaced provider ways: 47576071. Only the mapped house is owned; the green half-timbered house to its left and the buildings of Rue Mercière stay as mapped.

## Modelling choices and limits

The corner of the two streets is the setting-out point, and the oriel, gallery and stair tower are placed from it. Balusters, posts and brackets are separate pieces near and one screen far away.

The biblical and imperial wall paintings are reduced to plain painted colour fields. The signboard, flower tubs and lettering are left out. The party walls to the neighbours are blank.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks maison-pfister-colmar`
- Focused test: `node --test src/peregrine/landmarks/top-cities/maison-pfister-colmar/maison-pfister-colmar.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids maison-pfister-colmar --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4321 | 13 | 80620 |
| far | 1344 | 8 | 31028 |

**Cityscape: verified. Full 3D world: verified.**
