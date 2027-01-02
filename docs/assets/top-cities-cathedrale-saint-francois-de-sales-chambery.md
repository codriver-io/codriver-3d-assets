# Cathédrale Saint-François-de-Sales

Original procedural exterior, Chambéry, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The cathedral of Chambéry, a Franciscan church of the fifteenth and sixteenth centuries with a flamboyant front of 1522. The model shows the tall gable between stepped piers, the great pointed doorway under a pierced balustrade, the traceried window, the half gables of the aisles with their side doors, the ring of buttressed chapels with small pointed slate roofs, the high choir, and the older bell tower with its octagon and slim spire.

- [Wikipedia: Cathédrale Saint-François-de-Sales de Chambéry](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Fran%C3%A7ois-de-Sales_de_Chamb%C3%A9ry)
- [OSM mapped outline (26543906)](https://www.openstreetmap.org/way/26543906)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Chambéry Cathédrale PA00118223 façade.jpg — Flute73 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale_PA00118223_fa%C3%A7ade.jpg)
- [Cathédrale et Musée Savoisien (Chambéry).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_et_Mus%C3%A9e_Savoisien_%28Chamb%C3%A9ry%29.JPG)
- [Chambéry Cathédrale.JPG — Андрей Романенко — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale.JPG)
- [Chambéry Cathédrale Saint-François-de-Sales 2.JPG — Torsade de Pointes — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale_Saint-Fran%C3%A7ois-de-Sales_2.JPG)
- [Cathédrale Saint-François de Sales de Chambéry (2013).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Fran%C3%A7ois_de_Sales_de_Chamb%C3%A9ry_%282013%29.JPG)
- [Cathédrale Saint-François-de-Sales (Chambéry).jpg — CristianNX — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Fran%C3%A7ois-de-Sales_%28Chamb%C3%A9ry%29.jpg)
- [Arrière Cathédrale Saint-François de Chambéry (2016).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arri%C3%A8re_Cath%C3%A9drale_Saint-Fran%C3%A7ois_de_Chamb%C3%A9ry_%282016%29.JPG)
- [Chambéry Cathédrale Saint-Francois-de-Sales Extérieur Choeur 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale_Saint-Francois-de-Sales_Ext%C3%A9rieur_Choeur_2.jpg)
- [Chambéry Cathédrale Saint-Francois-de-Sales Extérieur Facade 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale_Saint-Francois-de-Sales_Ext%C3%A9rieur_Facade_1.jpg)
- [Chambéry Cathédrale Saint-Francois-de-Sales Extérieur Choeur 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale_Saint-Francois-de-Sales_Ext%C3%A9rieur_Choeur_1.jpg)
- [Chambery Cathedrale Musee Savoisien - panoramio.jpg — rene boulay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chambery_Cathedrale_Musee_Savoisien_-_panoramio.jpg)
- [Chambéry Cathédrale PA00118223 façade partie haute.jpg — Flute73 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chamb%C3%A9ry_Cath%C3%A9drale_PA00118223_fa%C3%A7ade_partie_haute.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.92306, 45.56528]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole building | 77 x 33 m (chapels), axis turned 35.7 degrees | OpenStreetMap outline |
| Nave | ridge 25.2 m, eaves 21.1 m, 13 m wide | measured on LiDAR |
| Aisles and chapels | 9.9 to 14.6 m | measured on LiDAR |
| Tower | 6.9 m square, octagon to 30.4 m, spire tip about 38.6 m | LiDAR up to the eaves, spire scaled from photographs |
| Doors, windows, balustrade |  | scaled from photographs |

Replaced provider ways: 26543906. 

## Modelling choices and limits

The nave axis was read from the roof ridge, because the front is not square to the mapped outline. Each south chapel keeps its own small roof, as on the air photograph.

The museum in the former cloister hides the north aisle, which is therefore plain. LiDAR has no points on the spire, so its height is a photograph estimate. Statues, capitals and tracery patterns are simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-francois-de-sales-chambery`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-francois-de-sales-chambery/cathedrale-saint-francois-de-sales-chambery.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-francois-de-sales-chambery --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10,546 | 10 | 152,856 |
| far | 3,434 | 7 | 57,392 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
