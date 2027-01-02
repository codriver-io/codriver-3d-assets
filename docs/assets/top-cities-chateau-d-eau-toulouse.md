# Château d’eau Laganne

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Toulouse’s brick water tower of the 1820s at the head of the Pont Neuf, now the city’s photography gallery: a round tapering tower with flat window bays, a railed gallery and a small domed lantern, standing on a wide low brick drum.

Architect: Jean-Antoine Raynaud and Jean Abadie (water supply works, 1820s; both died in the 19th century).

- [Le Château d’eau, pôle photographique de Toulouse, Wikipedia (French)](https://fr.wikipedia.org/wiki/Le_Ch%C3%A2teau_d%27eau_-_p%C3%B4le_photographique_de_Toulouse)
- [OSM mapped outline (way 61565556)](https://www.openstreetmap.org/way/61565556)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Toulouse - Château d'eau Laganne - 20110325 (1).jpg — Olybrius — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_-_Ch%C3%A2teau_d'eau_Laganne_-_20110325_(1).jpg)
- [Chateau d'eau Laganne.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_d'eau_Laganne.jpg)
- [Facade avant du chateau d'eau de Toulouse.JPG — Jonathan.chapon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Facade_avant_du_chateau_d'eau_de_Toulouse.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.4369331,43.5986982]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Drum | 18.9 m across, terrace 5.9 m | LiDAR, OSM way 61565556 |
| Tower | about 9 m across at its foot, gallery rail 22 m | LiDAR, photographs |
| Dome | 27 m, finial 28.3 m | LiDAR 27.4 m; finial estimated |
| Small pavilion | 8.9 × 5.1 m | OSM |

Replaced provider ways: 61565556, 483483794, 483489186, 483489187. 

## Modelling choices and limits

The four window bays face the diagonals, as read from two photographs. Lantern windows are shown as dark openings.

The bank behind the tower is higher ground: the footbridge that reaches it ends on a plain brick pier here. Brick joints, lettering, lamps and the garden are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-d-eau-toulouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-d-eau-toulouse/chateau-d-eau-toulouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-d-eau-toulouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5230 | 10 | 82408 |
| far | 1522 | 7 | 30968 |

**Cityscape: verified. Full 3D world: verified.**
