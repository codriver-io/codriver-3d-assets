# Gara de Nord

Original procedural exterior, Bucharest, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Bucharest's main station: the ochre 1930s front with its GARA DE NORD portal block, the square clock tower and the great portico of dark columns, and the older five-storey arm under a grey mansard with a corner dome.

Architect: First station 1868-1872; 1930s front and portico by Victor Stefanescu (died 1950).

- [Bucharest North railway station](https://en.wikipedia.org/wiki/Gara_de_Nord)
- [OSM mapped outline (relation 18184857)](https://www.openstreetmap.org/relation/18184857)
- [Bucharest - Gara de Nord (2023) - img 04.jpg — Chainwit. — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bucharest_-_Gara_de_Nord_(2023)_-_img_04.jpg)
- [Bucuresti, Romania, Gara de Nord; B-II-m-B-18803 (8).JPG — Britchi Mirela — CC BY-SA 3.0 ro; comparison only](https://commons.wikimedia.org/wiki/File:Bucuresti%2C_Romania%2C_Gara_de_Nord%3B_B-II-m-B-18803_(8).JPG)
- [Bucuresti, Romania, Imagine de ansamblu din Gara de Nord (3); B-II-m-B-18803.JPG — Britchi Mirela — CC BY-SA 3.0 ro; comparison only](https://commons.wikimedia.org/wiki/File:Bucuresti%2C_Romania%2C_Imagine_de_ansamblu_din_Gara_de_Nord_(3)%3B_B-II-m-B-18803.JPG)
- [Gara de Nord - casele de bilete.jpg — DanPlaton — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gara_de_Nord_-_casele_de_bilete.jpg)
- [Gara de Nord - vedere dinspre str.Gara de Nord.jpg — claudiu nh from BUCURESTI, ROMANIA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gara_de_Nord_-_vedere_dinspre_str.Gara_de_Nord.jpg)
- [Gara de Nord, Bucuresti -b.jpg — Gabriel — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gara_de_Nord%2C_Bucuresti_-b.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [26.0742, 44.44636]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole station | about 154 x 212 m | OSM mapped outline |
| Portal block | 20.2 m wide, cornice 15.1 m, crest 17.8 m | mapped outline; heights estimated from a frontal photograph |
| Clock tower | 8.8 x 7.9 m, 24.9 m high | mapped outline; height estimated from two photographs |
| Portico | 46 x 12.5 m, columns 10.2 m, top 14.2 m | OSM outline and heights |
| Older arm | cornice 16.2 m, mansard 19 m, dome 25.4 m | OSM height 20 m; the rest estimated |

Replaced provider objects: relation/18184857. The model owns the station's mapped outline (relation 18184857). The platforms' roofs, the fountain and the square stay with the map.

## Modelling choices and limits



There is no open height survey here: the plan is the mapped outline and the heights are estimated from photographs scaled on it. The platforms and tracks are left out; the concourse roofs and the south-west side are plain because no open photograph shows them well. Lettering, shop signs and operator names are left out; the winged wheels and the eagle are suggested.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gara-de-nord-bucuresti`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gara-de-nord-bucuresti/gara-de-nord-bucuresti.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gara-de-nord-bucuresti --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13140 | 14 | 182708 |
| far | 3474 | 8 | 51500 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
