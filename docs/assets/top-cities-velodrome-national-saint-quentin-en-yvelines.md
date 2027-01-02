# Vélodrome national de Saint-Quentin-en-Yvelines

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montigny-le-Bretonneux, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Olympic cycling track of 2024: a copper-coloured oval drum 130 m long under a shallow curved roof, with a deep overhang sheltering its glazed entrance.

**Architect:** Christophe Gulizzi (living), opened in 2014.

- [Vélodrome de Saint-Quentin-en-Yvelines (Wikipédia)](https://fr.wikipedia.org/wiki/V%C3%A9lodrome_de_Saint-Quentin-en-Yvelines)
- [OSM mapped outline (way 112525618)](https://www.openstreetmap.org/way/112525618)
- [OSM mapped outline (way 405977549)](https://www.openstreetmap.org/way/405977549)
- [OSM mapped outline (way 405977550)](https://www.openstreetmap.org/way/405977550)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vélodrome de Saint-Quentin-en-Yvelines 2013 01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:V%C3%A9lodrome_de_Saint-Quentin-en-Yvelines_2013_01.jpg)
- [Vélodrome de Saint-Quentin-en-Yvelines 2013 03.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:V%C3%A9lodrome_de_Saint-Quentin-en-Yvelines_2013_03.jpg)
- [Vélodrome de Saint-Quentin-en-Yvelines 2013 08.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:V%C3%A9lodrome_de_Saint-Quentin-en-Yvelines_2013_08.jpg)
- [Rue Laurent Fignon Montigny-le-Bretonneux 03.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Rue_Laurent_Fignon_Montigny-le-Bretonneux_03.jpg)
- [Rue Laurent Fignon Montigny-le-Bretonneux 06.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Rue_Laurent_Fignon_Montigny-le-Bretonneux_06.jpg)
- [Rue Laurent Fignon Montigny-le-Bretonneux 10.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Rue_Laurent_Fignon_Montigny-le-Bretonneux_10.jpg)
- [140201 Velodrome.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:140201_Velodrome.jpg)
- [2024 Summer Paralympics - Cycling 05.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:2024_Summer_Paralympics_-_Cycling_05.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.0349, 48.788]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 130 by 100 m | OSM and LiDAR |
| Crown | 13.8 m above the plaza | LiDAR 25.8 m less 12 m |
| Roof edge on the long sides | 10.9 m | LiDAR 23 m less 12 m |
| Lower storey | down to 9 m below the plaza | LiDAR |

Replaced provider ways: 112525618, 405977549, 405977550.

## Modelling choices and limits

Ground level is the entrance plaza. On the motorway side the land lies 7 to 9 m lower; the concrete storey there is modelled below ground level, so it shows in Full 3D world and stays hidden in Cityscape, which is flat.

Name, sponsor and Games lettering, the temporary coloured film on the glass, the BMX stadium and the parking are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks velodrome-national-saint-quentin-en-yvelines`
- Focused test: `node --test src/peregrine/landmarks/top-cities/velodrome-national-saint-quentin-en-yvelines/velodrome-national-saint-quentin-en-yvelines.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids velodrome-national-saint-quentin-en-yvelines --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2116 | 8 | 44724 |
| far | 424 | 6 | 18104 |

**Cityscape: verified. Full 3D world: verified.**
