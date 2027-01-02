# Grande Bibliothèque

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

The national library on boulevard De Maisonneuve and rue Berri (2005): a long low volume clad in thousands of pale green glass slats between dark vertical joints, cut by bands of windows, with a tall open entrance under the overhanging south-east corner.

Architect: Patkau Architects with Croft Pelletier and Gilles Guité, 2005. The rights decision is the owner's.

- [Grande Bibliothèque, Wikipédia](https://fr.wikipedia.org/wiki/Grande_Biblioth%C3%A8que)
- [Bibliothèque et Archives nationales du Québec, Wikipedia](https://en.wikipedia.org/wiki/Biblioth%C3%A8que_et_Archives_nationales_du_Qu%C3%A9bec)
- [OSM mapped outline (way 23028929)](https://www.openstreetmap.org/way/23028929)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Grande Bibliotheque 13.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Bibliotheque_13.JPG)
- [Bixi Grande Bibliotheque.JPG — Yanik Crépeau — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bixi_Grande_Bibliotheque.JPG)
- [Grande Bibliotheque 43.JPG — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Bibliotheque_43.JPG)
- [Grande Bibliotheque 65.JPG — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Bibliotheque_65.JPG)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5624, 45.5156]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 158 × 49 m, L-shaped at the south-east | OSM way 23028929 |
| Roof | 21.3 m | LiDAR sections every 6 m |
| Upper storey | 100 × 28 m, 27.3 m | LiDAR |
| Entrance corner | 13.7 m wide, 11.3 m high | photographs against the 21.3 m wall |
| Panel joints | every 4.6 m | photographs |

Replaced provider ways: 23028929. 

## Modelling choices and limits

The slat courses stand 10 cm proud and stop at every opening, so the wall reads striped near and plain green far away.

The slats are drawn as broad courses, not one by one. The lane side is plain because no picture shows it. The library banner, the sculpture and the ground planting are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grande-bibliotheque-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grande-bibliotheque-montreal/grande-bibliotheque-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grande-bibliotheque-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3,262 | 9 | 59,000 |
| far | 530 | 6 | 18,348 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
