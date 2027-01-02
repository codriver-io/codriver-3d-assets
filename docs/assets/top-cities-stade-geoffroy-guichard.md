# Stade Geoffroy-Guichard

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Étienne, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The football ground of Saint-Étienne, opened in 1931 and rebuilt for Euro 2016 with one white roof on four sloping planes round the rectangular pitch. The model shows the grey clad fronts cut by tall deep bays with balconies, the solar panels on the west roof, and the older east stand with its four concrete cylinders and steel cable masts.

Architect: Chaix & Morel et Associés with AAGROUP (rebuild, 2011-2014)

- [Stade Geoffroy-Guichard](https://fr.wikipedia.org/wiki/Stade_Geoffroy-Guichard)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Stade_Geoffroy-Guichard)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (499335247, 499335248, 499335249, 499335250, 499335251, 499335252, 499335254, 499335255, 499335256, 499335257, 499335258, 499335259, 499335260, 499335261, 499335262, 499335263, 499335264)](https://www.openstreetmap.org/way/499335247)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Entrée_du_stade_Geoffoy_Guichard_de_Saint-Étienne_en_2016_.jpg — Julien DROPA — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_du_stade_Geoffoy_Guichard_de_Saint-%C3%89tienne_en_2016_.jpg)
- [Geoffroy-Guichard-lights.jpg — TwoWings — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Geoffroy-Guichard-lights.jpg)
- [KOP_NORD.JPG — The original uploader was Altrensa at French Wikipedia. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:KOP_NORD.JPG)
- [La_tribune_Pierre_Faurand_vue_de_l'extérieur.jpg — Yohann-benmalek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_tribune_Pierre_Faurand_vue_de_l'ext%C3%A9rieur.jpg)
- [Stade_Geoffroy-Guichard_-_Tribune_Charles_Paret_(17-03-2012).JPG — KevFB — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Geoffroy-Guichard_-_Tribune_Charles_Paret_%2817-03-2012%29.JPG)
- [Stade_Geoffroy-Guichard_1.JPG — The original uploader was Altrensa at French Wikipedia. — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Geoffroy-Guichard_1.JPG)
- [Stade_Geoffroy-Guichard_2.JPG — The original uploader was Altrensa at French Wikipedia. — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Geoffroy-Guichard_2.JPG)
- [Stade_Geoffroy-Guichard_vu_de_l'extérieur_en_2017.jpg — PAULMAXWELL — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Geoffroy-Guichard_vu_de_l'ext%C3%A9rieur_en_2017.jpg)
- [Stade-GeoffroyGuichard-RWC2007.JPG — TwoWings — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Stade-GeoffroyGuichard-RWC2007.JPG)
- [Toit_KOP_SUD.JPG — Photo prise par Mickaël Roure (Alias Altrensa pour Wikipédia) Original uploader was Altrensa at fr.wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toit_KOP_SUD.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.39034, 45.46086]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof opening | 79.4 × 120.4 m, turned 12.5° | measured on LiDAR |
| Roof | 32.7 m at the west rim to 28.3 m at the west edge, 29.7-30.2 m to 23.6 m on the east | measured on LiDAR |
| Roof outline | eight corners, about 164 × 217 m | measured on LiDAR and BD ORTHO |
| Masts | four, tops at 39.4 m, cylinders about 22 m high | heights on LiDAR, positions on BD ORTHO, layout of the bars from a photograph |
| West bays | five, about 13 m wide | number and position from the mapped outline, height from photographs |
| Stands | two tiers | estimated from photographs |

Replaced provider ways: 499335247, 499335248, 499335249, 499335250, 499335251, 499335252, 499335254, 499335255, 499335256, 499335257, 499335258, 499335259, 499335260, 499335261, 499335262, 499335263, 499335264. The stands and their corner buildings as mapped (17 OSM ways). The small kiosks round them and the telecom mast to the north are left to the base map.

## Modelling choices and limits

y=0 is the level of the pitch and the west forecourt.

The west bays are drawn with upright sides: the real piers lean a little. The bays on the north and south fronts repeat the west ones, their number is estimated. Seats are one green with a few white blocks. Lettering, club signs, floodlights, screens and roof trusses are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-geoffroy-guichard`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-geoffroy-guichard/stade-geoffroy-guichard.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-geoffroy-guichard --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2362 | 13 | 55088 |
| far | 1138 | 8 | 30896 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
