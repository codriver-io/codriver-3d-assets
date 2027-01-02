# Tour Magne

Original procedural exterior, mont Cavalier, jardins de la Fontaine, Nîmes, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The ruined Roman tower above the gardens of Nîmes: an irregular octagonal base with two tall blind recesses, a pale octagonal shaft faced in small stone with a tier of shallow pilasters, and the broken north-west side where the hollow inner wall and its rubble core stand open to the sky.

Architect: Roman, time of Augustus, round an older dry-stone tower; no recent author. 

- [Wikipedia: Tour Magne](https://fr.wikipedia.org/wiki/Tour_Magne)
- [OSM mapped outline (way 193001249)](https://www.openstreetmap.org/way/193001249)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [281 Tour Magne NIM 1008.jpg — Culturespaces/C.Recoura — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:281_Tour_Magne_NIM_1008.jpg)
- [Tour Magne - Nîmes (FR30) - 2021-07-11 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Magne_-_N%C3%AEmes_(FR30)_-_2021-07-11_-_1.jpg)
- [Tour Magne - Nîmes (FR30) - 2021-07-11 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Magne_-_N%C3%AEmes_(FR30)_-_2021-07-11_-_2.jpg)
- [Tour Magne - Nîmes (FR30) - 2021-07-11 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Magne_-_N%C3%AEmes_(FR30)_-_2021-07-11_-_5.jpg)
- [Tour Magne - Nîmes (FR30) - 2021-07-11 - 6.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Magne_-_N%C3%AEmes_(FR30)_-_2021-07-11_-_6.jpg)
- [Tour Magne - Nîmes (FR30) - 2021-07-11 - 7.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Magne_-_N%C3%AEmes_(FR30)_-_2021-07-11_-_7.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.34944444,43.84305556]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Top | 31.5 m above the ground on the south | IGN LiDAR HD; Wikipedia gives 32.50 m today and 36 m in Roman times |
| Base | 10.4 m high, 24 × 26 m | LiDAR HD and OpenStreetMap way 193001249 |
| Shaft | octagon of 8.15 m corner radius | LiDAR HD height steps |
| Tiers | strings at 15.3, 20.4 and 26.3 m | photographs scaled on LiDAR heights |
| Recesses | 3.5 m wide, 5.3 m high | scaled on photographs |

Replaced provider ways: 193001249. 

## Modelling choices and limits

The facing, the rubble core and the shadowed recesses are three separate colours, because that contrast is what makes the ruin readable from the city below.

The outline of the ruin follows LiDAR heights on a 1 m grid, so ragged crests are typical, not stone for stone. The hill rises about 2.5 m on the north; the model stands on the lower south level, so the entrance steps there are left out. The lower north side of the base was partly hidden by trees in the height data. Modern stairs and the viewing platform are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-magne-nimes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-magne-nimes/tour-magne-nimes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-magne-nimes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9930 | 5 | 139772 |
| far | 575 | 4 | 16828 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
