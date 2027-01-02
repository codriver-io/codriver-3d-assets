# Observatoire de Paris

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The oldest working observatory building (Claude Perrault, 1672), set on the Paris meridian: a tall stone block with octagonal corner towers, the white dome of the Arago telescope on the east tower, small copper domes on the roof and low nineteenth-century wings.

Claude Perrault (1613–1688), built 1667–1672; wings and dome of the 19th century.

- [Observatoire de Paris, Wikipedia (Perrault building, Arago dome)](https://fr.wikipedia.org/wiki/Observatoire_de_Paris)
- [OSM mapped outline (79611305)](https://www.openstreetmap.org/way/79611305)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Observatoire de Paris.JPG — Pline — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Observatoire_de_Paris.JPG)
- [Observatoire de Paris, 15 June 2013.jpg — Victor R. Ruiz from Arinaga, Canary Islands, Spain — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Observatoire_de_Paris,_15_June_2013.jpg)
- [Observatoire - Paris XIV (FR75) - 2025-02-15 - 6.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Observatoire_-_Paris_XIV_(FR75)_-_2025-02-15_-_6.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3365,48.8363]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 31 × 27 m, 25.1 m to the parapet | LiDAR 25–26 |
| White dome | 35.9 m, about 13 m across | LiDAR 36 |
| Small dome | 31.5 m | LiDAR 31–32 |
| South terrace | 5.1 m above the north court | LiDAR 5.3 |
| Wings | 10.4–12.6 m | LiDAR 10–13 |

Replaced provider ways: 79611305. 

## Modelling choices and limits

y = 0 is the north court; the garden on the south side is a terrace five metres higher, held by its real wall.

The instruments, aerials and roof cabins are reduced to the shapes that can be seen from the avenues. Trees and the garden stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks observatoire-de-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/observatoire-de-paris/observatoire-de-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids observatoire-de-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10046 | 11 | 124968 |
| far | 2980 | 7 | 40036 |

**Cityscape: verified. Full 3D world: verified.**
