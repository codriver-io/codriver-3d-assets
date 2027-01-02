# Place des Vosges

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The oldest planned square of Paris (1605–1612): thirty-six houses of brick and pale stone over a continuous arcade, each with its own steep slate roof, and the taller King’s and Queen’s pavilions facing each other across the garden.

Attributed to Androuet du Cerceau, Claude Chastillon and Louis Métezeau (all died before 1650).

- [Place des Vosges, Wikipedia (dates, layout)](https://fr.wikipedia.org/wiki/Place_des_Vosges)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Francs-BourgeoisParis.JPG — Marimarina — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Francs-BourgeoisParis.JPG)
- [P1140402 Paris III-IV place des Vosges rwk.JPG — Mbzt — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1140402_Paris_III-IV_place_des_Vosges_rwk.JPG)
- [Lamp-Place des Vosges (8855396719).jpg — Edmir Silvestre from Rio de Janeiro-RJ, Brasil — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lamp-Place_des_Vosges_(8855396719).jpg)
- [Lantern (45667734785).jpg — Rob Oo from NL — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lantern_(45667734785).jpg)
- [France IDF 75 Place des vosges 01.jpg — Calips — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_IDF_75_Place_des_vosges_01.jpg)
- [Buildings around the Place des Vosges.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Buildings_around_the_Place_des_Vosges.jpg)
- [F7503 Paris 3e place des Vosges cote nord rwk.jpg — Mbzt — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:F7503_Paris_3e_place_des_Vosges_cote_nord_rwk.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.36555,48.85565]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Square | 140 m between the west and east fronts, 141 m north to south | LiDAR |
| Ordinary house | eaves 13.6 m, ridge 19.6 m | LiDAR 13.6–14.5 and 19.5 |
| King’s pavilion (south) | eaves 16.6 m, ridge 26 m | LiDAR |
| Queen’s pavilion (north) | ridge 23 m | LiDAR |
| House widths | 14.5–18 m, taken from the roof valleys | LiDAR |

Front strips owned by the model, set out on the LiDAR façades and valleys: none. The back parts of the houses keep their base-map buildings.

## Modelling choices and limits

The passage under each royal pavilion is open from side to side in the near model. The arcade is a real covered walk with shop fronts behind it.

Only the front range of each house is modelled (about 10 m deep); the back wings stay with the base map. All houses share one window rhythm, although a few real ones differ. The garden, its trees, fountains and the statue of Louis XIII are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks place-des-vosges`
- Focused test: `node --test src/peregrine/landmarks/top-cities/place-des-vosges/place-des-vosges.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids place-des-vosges --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 42176 | 8 | 519640 |
| far | 8800 | 6 | 102848 |

**Cityscape: verified. Full 3D world: verified.**
