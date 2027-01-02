# Cathédrale Saint-Maurice

Original procedural exterior, Vienne, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The former cathedral of Vienne, built between the twelfth and the sixteenth century. The model shows the flamboyant west front with its three deep portals, pierced galleries and great window, the two square towers under wide low roofs, the long nave with its aisles and two tiers of flying buttresses, and the apse with its tall windows.

- [Wikipedia: Cathédrale Saint-Maurice de Vienne](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Maurice_de_Vienne)
- [OSM mapped outline (116991409)](https://www.openstreetmap.org/way/116991409)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Saint-Maurice (Vienne, 2022).jpg — SashiRolls — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Maurice_%28Vienne,_2022%29.jpg)
- [Place Saint-Maurice (Vienne).jpg — SashiRolls — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_Saint-Maurice_%28Vienne%29.jpg)
- [Cathedral of Vienne (1).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_of_Vienne_%281%29.jpg)
- [VcVienneCathédraleStMaurice5.jpg — Ziegler175 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:VcVienneCath%C3%A9draleStMaurice5.jpg)
- [Isère, Vienne - Cathédrale Saint-Maurice 2.jpg — Aniacra — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Is%C3%A8re,_Vienne_-_Cath%C3%A9drale_Saint-Maurice_2.jpg)
- [Vienne Mont Pipet Vue panoramique 07.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vienne_Mont_Pipet_Vue_panoramique_07.jpg)
- [Vienne Mont Pipet Vue sur la Cathédrale Notre-Dame.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vienne_Mont_Pipet_Vue_sur_la_Cath%C3%A9drale_Notre-Dame.jpg)
- [Vienne Cathédrale Saint-Maurice Extérieur Coeur 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vienne_Cath%C3%A9drale_Saint-Maurice_Ext%C3%A9rieur_Coeur_1.jpg)
- [Vienne - Catedral - Lateral derecho.JPG — ecelan — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Vienne_-_Catedral_-_Lateral_derecho.JPG)
- [Cathédrale Saint Maurice - Vienne (FR38) - 2026-05-14 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint_Maurice_-_Vienne_%28FR38%29_-_2026-05-14_-_1.jpg)
- [Cathédrale Saint Maurice - Vienne (FR38) - 2026-05-14 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint_Maurice_-_Vienne_%28FR38%29_-_2026-05-14_-_3.jpg)
- [Cathédrale Saint Maurice - Vienne (FR38) - 2026-05-14 - 7.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint_Maurice_-_Vienne_%28FR38%29_-_2026-05-14_-_7.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.87306, 45.52417]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 94 x 38 m | mapped outline, checked on the air photograph; published length of the nave 90 m |
| Towers | walls 37 m, roofs 38.9 to 39.3 m | measured on LiDAR |
| Nave | eaves 27.8 m, ridge 31 m | measured on LiDAR above the west terrace |
| Aisles | 16.3 to 18.4 m | measured on LiDAR |
| Portals, galleries, windows |  | scaled from a frontal photograph set against the LiDAR heights |
| Bays | 11, 6.9 m apart | read from the flying buttresses on LiDAR |

Replaced provider ways: 116991409. The buildings against the south-east flank keep their own outlines.

## Modelling choices and limits

The ground is taken as level with the west terrace. The aisles run at one width for their whole length.

The broad stairs that climb about three metres to the west terrace are left out, because they start below the ground plane of the model. The sculpture of the portals is reduced to stepped mouldings. The ground rises about two metres towards the apse, which the model does not follow.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-maurice-vienne`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-maurice-vienne/cathedrale-saint-maurice-vienne.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-maurice-vienne --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19,638 | 9 | 264,752 |
| far | 5,534 | 7 | 87,272 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
