# Lion’s Mound (Butte du Lion)

Original procedural exterior, Braine-l’Alleud, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The steep grass cone of the Waterloo battlefield with its straight flight of 226 steps, the railed lookout and the cast-iron lion striding south on a tall blue-stone pedestal, right paw on the globe.

- [Lion's Mound (Wikipedia)](https://en.wikipedia.org/wiki/Lion's_Mound)
- [Service public de Wallonie, LiDAR surface and terrain models 2021-2022 and orthophotos, CC BY 4.0: heights and setting-out](https://geoportail.wallonie.be/)
- [Belgium-Waterloo-Butte-du-Lion-statue.jpg — Johan's-brother-in-law — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Belgium-Waterloo-Butte-du-Lion-statue.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.40472, 50.67833]. Rigid local ground plane y=0 at the foot of the mound; metres, +X east, +Y up, +Z south. No sea level, DEM or Mercator scaling. Full 3D world levels the ground under the model through terrainPad, because the open terrain already contains the hill.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Mound | 160.8 m across the foot, 40.6 m to the lookout | open LiDAR terrain model 2021-2022, 40 points; published 169 m and 43 m with the lookout wall |
| Lookout | 10.6 x 14 m terrace with cut corners | orthophoto |
| Steps | 75 m in plan from the north-east, 4.2 m wide with three rails | orthophoto and LiDAR |
| Pedestal | 7.5 m high, die 7.9 x 5 m | LiDAR surface (10.4 m to the lion's back) and photograph 1 |
| Lion | 4.45 m high, about 7 m from paw to tail | published height; length from photograph 1 |
| Top | 52.8 m above the fields at the foot | sum of the above |

Replaced provider outlines: none. The Panorama rotunda and the Memorial stay on the base map.

## Modelling choices and limits

The 226 steps are drawn as 113; the pedestal inscription, telescopes and signs are left out.

The Panorama rotunda and the visitor buildings at the foot stay with the base map. In Full 3D world the open terrain already contains the hill, so a terrain pad levels the ground under the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks butte-du-lion-waterloo`
- Focused test: `node --test src/peregrine/landmarks/top-cities/butte-du-lion-waterloo/butte-du-lion-waterloo.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids butte-du-lion-waterloo --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6118 | 6 | 101128 |
| far | 928 | 4 | 21656 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
