# Cathédrale Notre-Dame-et-Saint-Vaast d’Arras

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Arras, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The white classical cathedral of Arras: a two-storey temple front with giant columns, concave shoulders and pairs of urns, a very tall nave held by flying buttresses, a plain wide transept, and a domed chapel behind the choir.

**Architect:** Pierre Contant d’Ivry (died in 1777), completed in 1833; rebuilt after 1918 by Pierre Paquet (died in 1959).

- [Cathédrale Notre-Dame-et-Saint-Vaast d'Arras (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Notre-Dame-et-Saint-Vaast_d'Arras)
- [OSM mapped outline (way 144278109)](https://www.openstreetmap.org/way/144278109)
- [OSM mapped outline (way 1109781946)](https://www.openstreetmap.org/way/1109781946)
- [OSM mapped outline (way 1111629829)](https://www.openstreetmap.org/way/1111629829)
- [OSM mapped outline (way 1111629828)](https://www.openstreetmap.org/way/1111629828)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Arras Cathédrale R01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras_Cath%C3%A9drale_R01.jpg)
- [0 Arras - Cathédrale Notre-Dame-et-Saint-Vaast d'Arras (1).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Arras_-_Cath%C3%A9drale_Notre-Dame-et-Saint-Vaast_d'Arras_%281%29.JPG)
- [0 Arras - Cathédrale Notre-Dame-et-Saint-Vaast d'Arras (2).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Arras_-_Cath%C3%A9drale_Notre-Dame-et-Saint-Vaast_d'Arras_%282%29.JPG)
- [Arras (62), cathédrale Saint-Vaast, chevet, vue depuis le beffroi 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras_%2862%29%2C_cath%C3%A9drale_Saint-Vaast%2C_chevet%2C_vue_depuis_le_beffroi_1.jpg)
- [Arras Blick vom Belfried auf die Cathédrale Notre-Dame et St. Vaast 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras_Blick_vom_Belfried_auf_die_Cath%C3%A9drale_Notre-Dame_et_St._Vaast_1.jpg)
- [Arras Cathédrale Notre-Dame et St. Vaast Fassade.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras_Cath%C3%A9drale_Notre-Dame_et_St._Vaast_Fassade.jpg)
- [Arras Cathédrale Transept Nord.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras_Cath%C3%A9drale_Transept_Nord.jpg)
- [Cathédrale d'Arras Vue aérienne.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_d'Arras_Vue_a%C3%A9rienne.jpg)
- [Cathédrale Notre-Dame-et-Saint-Vaast d'Arras (01).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame-et-Saint-Vaast_d'Arras_%2801%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.7741, 50.2932]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 121 m | OSM way 144278109 |
| Transept | 61 m | OSM |
| Ridge | 42 m | LiDAR 41 to 43 m |
| Eaves | 34.8 m | LiDAR 34 to 36 m |
| Aisles | 16.5 to 21.7 m | LiDAR 18 to 21 m |
| Pediment | 41 m, cross 45 m | LiDAR 41 to 42 m, photographs |

Replaced provider ways: 144278109, 1109781946, 1111629829, 1111629828, 1111629830.

## Modelling choices and limits

The foot of the model is the threshold of the west front. The stair below it belongs to the slope, so it does not appear on the flat map. The lead domed chapel has no LiDAR reading: its height comes from the photograph taken from the city belfry.

The great stair down to the square, statues inside niches, railings, planting and the abbey next door are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-notre-dame-et-saint-vaast-arras`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-notre-dame-et-saint-vaast-arras/cathedrale-notre-dame-et-saint-vaast-arras.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-notre-dame-et-saint-vaast-arras --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7003 | 7 | 102944 |
| far | 2435 | 6 | 42648 |

**Cityscape: verified. Full 3D world: verified.**
