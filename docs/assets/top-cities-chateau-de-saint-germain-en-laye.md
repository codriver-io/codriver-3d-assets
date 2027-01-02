# Château de Saint-Germain-en-Laye

Original procedural exterior, Saint-Germain-en-Laye, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The royal château where Louis XIV was born, now the National Archaeology Museum: five unequal ranges round a pentagonal court, a plain lower storey carrying a corbelled wall-walk, two storeys of brick-dressed arched windows between buttresses, terrace roofs lined with balusters and vases, tall brick chimneys, round corner turrets, the old keep with its clock lantern and the Gothic Sainte-Chapelle.

- [Château de Saint-Germain-en-Laye (Wikipédia)](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Saint-Germain-en-Laye)
- [OSM mapped outline (way 1560789210)](https://www.openstreetmap.org/way/1560789210)
- [OSM mapped outline (way 1560755078)](https://www.openstreetmap.org/way/1560755078)
- [OSM mapped outline (way 1560789205)](https://www.openstreetmap.org/way/1560789205)
- [OSM mapped outline (way 1560789209)](https://www.openstreetmap.org/way/1560789209)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Château de Saint-Germain-en-Laye.jpg — EXistenZ — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Saint-Germain-en-Laye.jpg)
- [SchlossStGermainenLayeModell.jpg — http2007 / Thierry from Le Plessis Robinson, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:SchlossStGermainenLayeModell.jpg)
- [Entrée du château de Saint Germain en Laye.jpg — Thierrynet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_du_ch%C3%A2teau_de_Saint_Germain_en_Laye.jpg)
- [Château Saint Germain Laye - Saint-Germain-en-Laye (FR78) - 2024-06-08 - 10.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Saint_Germain_Laye_-_Saint-Germain-en-Laye_%28FR78%29_-_2024-06-08_-_10.jpg)
- [Les toits du Château Vieux de Saint-Germain-en-Laye le 27 mars 2017 - 37.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Les_toits_du_Ch%C3%A2teau_Vieux_de_Saint-Germain-en-Laye_le_27_mars_2017_-_37.jpg)
- [Saint-Germain-en-Laye Château Vieux 2011 008.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_Ch%C3%A2teau_Vieux_2011_008.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.0961, 48.898]. Rigid local ground plane y=0 at the street and parterre level, about 4 m above the bottom of the dry moat; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Court plan | 105 × 88 m, five sides | OSM building parts; orthophoto |
| Terrace roofs | 22 m above the street | LiDAR 113 m on 90.9 m |
| Corner blocks | 24–25 m | LiDAR |
| Old keep | 26.8 m, lantern 39 m | LiDAR 36 m on the drum, vane from photographs |
| Chapel ridge | 19.9 m | LiDAR |

Replaced provider ways: 1560789210, 1560755078, 1560789205, 1560789209, 1560789207, 1560789204, 1560755079, 1560789206, 617904568, 1560789203, 1560789208, 1560755077, 1560756306, 1560756308, 1560756309.

## Modelling choices and limits

Ranges, corner blocks and turrets are separate closed solids whose walls meet inside one another. The arches between buttresses are near only.

The dry moat is left out, so the walls start at street level. Salamander medallions, statues, iron tie rods and the gate’s carved arms are reduced to plain bosses.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-saint-germain-en-laye`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-saint-germain-en-laye/chateau-de-saint-germain-en-laye.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-saint-germain-en-laye --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 50209 | 10 | 645204 |
| far | 10071 | 7 | 125580 |

**Cityscape: verified. Full 3D world: verified.**
