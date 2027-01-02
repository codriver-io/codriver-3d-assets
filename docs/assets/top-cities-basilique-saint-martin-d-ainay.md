# Basilique Saint-Martin d’Ainay

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The Romanesque abbey church consecrated in 1107, the oldest in the centre of Lyon. The model shows its west front around the porch tower with the pyramid and four corner horns, the red and white stone patterns, the broad roof over nave and aisles, the square lantern tower with its arcades, the round apse, the tall Gothic chapel beside it, and the low chapels and parish rooms.

- [Wikipedia: Basilique Saint-Martin d'Ainay](https://fr.wikipedia.org/wiki/Basilique_Saint-Martin_d%27Ainay)
- [OSM mapped outline (82254733)](https://www.openstreetmap.org/way/82254733)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basilique Saint-Martin d'Ainay.jpg — +matoz+ — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%27Ainay.jpg)
- [Basilique Saint-Martin d'Ainay - Vue rue Adélaïde Perrin.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%27Ainay_-_Vue_rue_Ad%C3%A9la%C3%AFde_Perrin.jpg)
- [Basilique Saint-Martin d'Ainay - Zoom sur le chevet et la tour.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%27Ainay_-_Zoom_sur_le_chevet_et_la_tour.jpg)
- [Lyon Basilique Saint-Martin-d'Ainay Extérieure Choeur 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Basilique_Saint-Martin-d%27Ainay_Ext%C3%A9rieure_Choeur_2.jpg)
- [Basilique Saint-Martin d’Ainay, chevet-01.jpg — Eagertourist — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%E2%80%99Ainay,_chevet-01.jpg)
- [Basilique Saint-Martin d'Ainay - Côté sud-ouest.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%27Ainay_-_C%C3%B4t%C3%A9_sud-ouest.jpg)
- [Basilique.Saint.Martin.d.Ainay.JPG — Bautsch (talk) 18:59, 2 August 2008 (UTC) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Basilique.Saint.Martin.d.Ainay.JPG)
- [Lyon - Église Saint-Martin-d'Ainay.JPG — This picture belongs to Xavier Caré. Please credit : Xavier Caré / Wikimedia Commons / CC-BY-SA. If you would  — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_%C3%89glise_Saint-Martin-d%27Ainay.JPG)
- [Basilique Saint-Martin d'Ainay - façade et clocher.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%27Ainay_-_fa%C3%A7ade_et_clocher.jpg)
- [Exterior of Basilique Saint-Martin d'Ainay (Lyon) 02.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_Basilique_Saint-Martin_d%27Ainay_%28Lyon%29_02.jpg)
- [Lyon Basilique Saint-Martin-d'Ainay Extérieure Facade 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Basilique_Saint-Martin-d%27Ainay_Ext%C3%A9rieure_Facade_2.jpg)
- [Basilique Saint-Martin d’Ainay, façade ouest, clocher.jpg — Eagertourist — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Martin_d%E2%80%99Ainay,_fa%C3%A7ade_ouest,_clocher.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.827259, 45.753713]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 51 x 51 m with the annexes | mapped outline, checked on the air photograph |
| Porch tower | 8.6 m square, cornice 24.9 m, pyramid 31.2 m | measured on LiDAR (30.7 m read near the tip) |
| Nave | eaves 11.3 m, ridge 14.7 m | measured on LiDAR |
| Lantern tower | 9 m square, eaves 19.8 m, top 21.6 m | measured on LiDAR |
| Gothic chapel | eaves 13.9 m, ridge 15.5 m | measured on LiDAR |
| Chapels and annexes | 3.9 to 10 m | measured on LiDAR |
| Doors, windows, string courses |  | scaled from a frontal photograph |

Replaced provider ways: 82254733. 

## Modelling choices and limits

The model stands on the mapped outline; the annexes are simplified to rectangles.

The carved friezes and the mosaic of the tympanum are not modelled. The street wall of the garden is left out. The windows on the north side are assumed, since no photograph shows them.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-saint-martin-d-ainay`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-saint-martin-d-ainay/basilique-saint-martin-d-ainay.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-saint-martin-d-ainay --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,727 | 10 | 126,524 |
| far | 2,473 | 7 | 41,316 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
