# Saint-Jérôme Cathedral

Original procedural exterior, Saint-Jérôme, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Cathedral of 1899 on Place du Curé-Labelle: grey limestone walls, a single tall front tower with a silver belfry and spire over a columned porch, two round corner turrets with small silver spires, and transepts that end in round apses.

- [Cathédrale de Saint-Jérôme, Wikipédia](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_de_Saint-J%C3%A9r%C3%B4me)
- [Diocese of Saint-Jérôme–Mont-Laurier, Wikipedia](https://en.wikipedia.org/wiki/Roman_Catholic_Diocese_of_Saint-J%C3%A9r%C3%B4me%E2%80%93Mont-Laurier)
- [OSM mapped outline (way 448400660)](https://www.openstreetmap.org/way/448400660)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [NKN-2007-03-11 101450 Saint-Jerome Cathedrale (Yvan Leduc author for Wikipedia) cropped.jpg — Lacessori — CC0; comparison only](https://commons.wikimedia.org/wiki/File:NKN-2007-03-11_101450_Saint-Jerome_Cathedrale_%28Yvan_Leduc_author_for_Wikipedia%29_cropped.jpg)
- [Cathedrale st jerome et statut curé Labelle.jpg — Yvan leduc — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_st_jerome_et_statut_cur%C3%A9_Labelle.jpg)
- [Cathedrale st-jerome pour Wikipedia Yvan Leduc auteur 5 aout 09.jpg — Yvan leduc — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_st-jerome_pour_Wikipedia_Yvan_Leduc_auteur_5_aout_09.jpg)
- [DSC 0019 cathedrale stjerome yvan leduc for wikipedia.jpg — Yvan leduc — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:DSC_0019_cathedrale_stjerome_yvan_leduc_for_wikipedia.jpg)
- [NKN-2007-03-11 101450 Saint-Jerome Cathedrale (Yvan Leduc author for Wikipedia).jpg — Yvan leduc — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:NKN-2007-03-11_101450_Saint-Jerome_Cathedrale_%28Yvan_Leduc_author_for_Wikipedia%29.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-74.00183, 45.778]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 78 × 31 m, transepts 48 m across | OSM way 448400660, LiDAR |
| Nave roof | eaves 17.3 m, flat top 30.6 m | LiDAR sections |
| Tower | 9.6 m square, belfry 33.5 to 45 m, cross 66.5 m | LiDAR 64.5 m, photograph against the measured cornice |
| Corner turrets | centre 12 m from the axis, 47 m high | LiDAR, photographs |
| Chimney | 33 m | LiDAR |

Replaced provider ways: 448400660. 

## Modelling choices and limits

The set-out follows the laser survey, not the slightly leaning map outline.

The carved dormers of the spires are plain gablets. Windows of the choir and of the side walls are counted from two photographs only, the north side is drawn like the south side. The rectory joined to the south side stays the map’s own building.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-jerome`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-jerome/cathedrale-saint-jerome.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-jerome --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15,627 | 8 | 209,448 |
| far | 3,250 | 4 | 48,092 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
