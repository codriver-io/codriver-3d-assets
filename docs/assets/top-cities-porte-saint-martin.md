# Porte Saint-Martin

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The triumphal arch of Louis XIV on the Grands Boulevards (Pierre Bullet, 1674): one tall arch between two small ones, wrapped in deeply bossed stone, with four relief panels and an attic.

Pierre Bullet (1639–1716), built 1674.

- [Porte Saint-Martin, Wikipedia (dates, size)](https://fr.wikipedia.org/wiki/Porte_Saint-Martin)
- [OSM mapped outline (236262715)](https://www.openstreetmap.org/way/236262715)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Paris Porte Saint-Martin 214.JPG — GFreihalter — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Porte_Saint-Martin_214.JPG)
- [Vermiculures.JPG — Pascal3012 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Vermiculures.JPG)
- [P1220264 Paris X rue du Faubourg-Saint-Martin rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1220264_Paris_X_rue_du_Faubourg-Saint-Martin_rwk.jpg)
- [Paris Porte Saint-Martin north.jpg — Jean Marc Olivier Tisseuil — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Porte_Saint-Martin_north.jpg)
- [Arche de triomphe, Strasbourg Saint Denis - panoramio.jpg — Jean-Michel FAYARD — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arche_de_triomphe,_Strasbourg_Saint_Denis_-_panoramio.jpg)
- [Porte Saint-Martin, Paris 22 August 2006.jpg — Metro Centric — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint-Martin,_Paris_22_August_2006.jpg)
- [Portes St-Martin et St-Denis (40602795105).jpg — Arthur Weidmann from Paris, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Portes_St-Martin_et_St-Denis_(40602795105).jpg)
- [Manifestations du 17 octobre 0025.jpg — Jules* — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Manifestations_du_17_octobre_0025.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.35575,48.86917]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Width | 17 m | OSM 16.9 m; published 17 m |
| Height | 17.35 m | LiDAR 17–17.5 m; published 18 m |
| Central arch | 5.2 m wide, 10.4 m high | photographs, in proportion |
| Side arches | 2.7 × 5.4 m | photographs, in proportion |
| Depth | 4.6 m | photographs; the mapped part is 3.6 m deep |

Replaced provider ways: 236262715. 

## Modelling choices and limits

All three passages are open. The bossed courses stand proud of a darker joint, so the arch keeps its rough texture at driving distance.

The worm-track carving of the stone is drawn as plain bossed courses. The four reliefs are groups of simple figures, and the inscription is three blank bars.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-saint-martin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-saint-martin/porte-saint-martin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-saint-martin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6842 | 4 | 107376 |
| far | 1462 | 3 | 27932 |

**Cityscape: verified. Full 3D world: verified.**
