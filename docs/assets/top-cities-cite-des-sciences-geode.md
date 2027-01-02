# Cité des sciences et de l’Industrie and La Géode

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The science museum of the Parc de la Villette, opened in 1986 by Adrien Fainsilber in the shell of an unfinished cattle hall: a 40 m grey-blue block between granite-clad piers, carried by blue steel trusses, with three glass greenhouses over the moat towards the park and the Géode, a 36 m mirror sphere of steel triangles (1985).

Architect: Adrien Fainsilber (1932-2023).

- [Wikipedia: Cité des sciences et de l’industrie](https://fr.wikipedia.org/wiki/Cit%C3%A9_des_sciences_et_de_l%27industrie)
- [Wikipedia: La Géode](https://fr.wikipedia.org/wiki/La_G%C3%A9ode_(Paris))
- [OSM mapped outline (way 64040845)](https://www.openstreetmap.org/way/64040845)
- [OSM mapped outline (way 64040790)](https://www.openstreetmap.org/way/64040790)
- [OSM mapped outline (way 251644331)](https://www.openstreetmap.org/way/251644331)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Paris Parc de la Villette La Géode 10.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Parc_de_la_Villette_La_G%C3%A9ode_10.jpg)
- [Cité des sciences et de l'industrie 05.jpg — Nicolas Vigier — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Cit%C3%A9_des_sciences_et_de_l%27industrie_05.jpg)
- [Cité des sciences et de I'Industrie in July 2026.jpg — Dev Jadiya — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cit%C3%A9_des_sciences_et_de_I%27Industrie_in_July_2026.jpg)
- [Cité des sciences et de l'industrie 07.jpg — Boklm — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Cit%C3%A9_des_sciences_et_de_l%27industrie_07.jpg)
- [Back of the Cité des sciences et de l'industrie 3.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Back_of_the_Cit%C3%A9_des_sciences_et_de_l%27industrie_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.388, 48.8955]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 108 m wide, 254 m long between end walls, 281 m over the end piers | OSM and LiDAR |
| Hall roof | 40 m | LiDAR |
| Roof drums | two, radius 8.5 m, tops 50 m | OSM and LiDAR |
| Greenhouses | three, 32 m long, 8 m deep, top 33.6 m | LiDAR; size as published |
| Géode | sphere 36 m diameter, top 35.8 m, base 5.3 m | LiDAR; diameter as published |
| Footbridges | deck about 10 m | LiDAR |
| Trusses, facade grid, entrance | proportions | estimated from photographs |

Replaced provider ways: 64040845, 64040790, 251644331, 251644330, 251644329, 251644328.

## Modelling choices and limits

y=0 is the moat level at the foot of the park front. The model is set out on an axis turned 52.5 degrees. The Géode stands on its square base at 5.3 m. Its mirror skin is drawn as triangles coloured by what the mirror shows: sky, haze, the dark line of trees, water.

The curtain wall is a regular grid and window pattern, the roof plant is reduced to a few boxes, the greenhouses are opaque pale glass with their steel frame, the end ramps and the Argonaute submarine are left out, and no lettering or banners are drawn.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cite-des-sciences-geode`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cite-des-sciences-geode/cite-des-sciences-geode.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cite-des-sciences-geode --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20788 | 14 | 323736 |
| far | 4262 | 8 | 75648 |

**Cityscape: verified. Full 3D world: verified.**
