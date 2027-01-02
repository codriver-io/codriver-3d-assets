# Édifice Aldred

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Art Deco office tower of 1931 on the corner of Place d’Armes: pale limestone piers with rounded tops run up between narrow strips of windows, and the building steps back at 17, 33, 46, 68, 79, 88 and 94 m to a small lantern.

Architect: Ernest Isbell Barott of Barott and Blackader, 1931. Barott died in 1966, less than 70 years ago; the rights decision is the owner's.

- [Édifice Aldred, Wikipédia](https://fr.wikipedia.org/wiki/%C3%89difice_Aldred)
- [Aldred Building, Wikipedia](https://en.wikipedia.org/wiki/Aldred_Building)
- [OSM mapped outline (way 102127875)](https://www.openstreetmap.org/way/102127875)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [L'Édifice Aldred.jpg — The Cosmonaut — CC BY-SA 2.5 ca; comparison only](https://commons.wikimedia.org/wiki/File:L'%C3%89difice_Aldred.jpg)
- [Aldred Building, Montreal, Quebec (29440603454).jpg — Ken Lund from Reno, Nevada, USA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Aldred_Building,_Montreal,_Quebec_%2829440603454%29.jpg)
- [Edifice Aldred 05.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Aldred_05.jpg)
- [Edifice Aldred 16.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Aldred_16.jpg)
- [Edifices New York Life et Aldred 04.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifices_New_York_Life_et_Aldred_04.jpg)
- [J47794 20120709-142116 EdificeAldred - Place d'Armes.jpg — Emdx — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:J47794_20120709-142116_EdificeAldred_-_Place_d'Armes.jpg)
- [MontrealAldredBldg.jpg — Colin Rose from Montreal, Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:MontrealAldredBldg.jpg)
- [Rue Saint-Urbain - 11.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Rue_Saint-Urbain_-_11.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5565, 45.5049]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Steps | 16.4, 32.2, 46.4, 67.6, 78.5, 87.6 and 94.2 m, piers 1 to 1.2 m higher | LiDAR sections every 2 m, OSM part levels |
| Shaft | 19.6 × 37.8 m | OSM parts |
| Upper steps | 14.5 × 32.6, 14.5 × 14.2 and 9 × 9 m | OSM parts, aerial picture |
| East wing | 6.4 × 38 m, 32.2 and 36.2 m high | OSM part 1114785285, LiDAR |
| Window rhythm | three pairs on the square, six along the side street | photographs |

Replaced provider ways: 102127875, 1114785275, 1114785276, 1114785277, 1114785278, 1114785279, 1114785280, 1114785281, 1114785282, 1114785283, 1114785284, 1114785285, 1114785286, 1114785287, 1114785288. 

## Modelling choices and limits

Window strips lie 0.8 m behind the piers, with grey spandrels in the same plane, so nothing is layered. Every pier passes the roof and ends in a smaller block.

The north and west sides are partly hidden on every photograph and repeat the visible rhythm. The carved panels over the windows are plain recessed fields, and the shop fronts carry no signs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks edifice-aldred`
- Focused test: `node --test src/peregrine/landmarks/top-cities/edifice-aldred/edifice-aldred.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids edifice-aldred --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7,659 | 8 | 110,184 |
| far | 2,595 | 5 | 44,072 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
