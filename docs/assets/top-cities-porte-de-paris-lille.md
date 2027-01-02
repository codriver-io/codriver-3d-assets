# Porte de Paris

Original procedural exterior, Lille, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The triumphal gate of 1692 on its roundabout: a great niched arch between two column pavilions with trophies and a crowning group towards the south, and a plainer arcaded front with slate roofs towards the town.

Architect: Simon Vollant (1622-1694); built 1685-1692..

- [Porte de Paris (Lille)](https://fr.wikipedia.org/wiki/Porte_de_Paris_(Lille))
- [OSM mapped outline (relation 11372135)](https://www.openstreetmap.org/relation/11372135)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lille Porte de Paris & Belfried.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_Porte_de_Paris_%26_Belfried.jpg)
- [Lille, Porte de Paris (Fiche Mérimée PA00107723).jpg — PIERRE ANDRE LECLERCQ — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille%2C_Porte_de_Paris_(Fiche_M%C3%A9rim%C3%A9e_PA00107723).jpg)
- [Porte de Paris, Lille J2.jpg — Jamain — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_de_Paris%2C_Lille_J2.jpg)
- [Porte de Paris - face nord.jpg — Redant666 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_de_Paris_-_face_nord.jpg)
- [Porte Paris Lille 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Paris_Lille_1.jpg)
- [Lille Belfried Blick auf die Porte de Paris 3.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_Belfried_Blick_auf_die_Porte_de_Paris_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.0687975, 50.6296585]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| plan outline | OSM relation 11372135 | measured |
| roof and body heights (about 16 m to 23 m) | IGN LiDAR HD | measured |
| top of crowning group, 26 m (LiDAR shows about 23 m; some sources say higher) | proportions in front photograph | estimated from photographs |
| arch, columns, niche, town front openings | proportions in photographs | estimated from photographs |

Replaced provider objects: relation/11372135, way/835132681, way/835132682, way/1497584841, way/1497584842, way/1497584843, way/1497584846, way/1497584848. The model replaces the gate's OSM building and its parts.

## Modelling choices and limits



Sculpture is suggested with simple masses; no lettering; the moat garden, bridge and balustrades round it are left to the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-de-paris-lille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-de-paris-lille/porte-de-paris-lille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-de-paris-lille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7377 | 8 | 120576 |
| far | 2524 | 5 | 46696 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
