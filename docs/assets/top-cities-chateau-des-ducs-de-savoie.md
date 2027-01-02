# Château des ducs de Savoie

Original procedural exterior, Chambéry, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The hilltop castle of the counts and dukes of Savoy in Chambéry, today the prefecture and the departmental council of Savoie. The model shows the Sainte-Chapelle with its baroque front, Gothic apse and bell tower, the ochre palace wings round the court of honour, the half-round tower, the machicolated gatehouse, and the Archives and Treasury towers.

- [Château des ducs de Savoie](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_des_ducs_de_Savoie)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Ch%C3%A2teau_des_ducs_de_Savoie)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (237985591, 237985594, 237985593, 237985592, 237985590, 101971080, 101968404)](https://www.openstreetmap.org/way/237985591)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Panorama Château de Chambéry (2014).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Panorama_Ch%C3%A2teau_de_Chamb%C3%A9ry_%282014%29.JPG)
- [La Sainte-Chapelle du Château de Chambéry sous la neige (2011).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Sainte-Chapelle_du_Ch%C3%A2teau_de_Chamb%C3%A9ry_sous_la_neige_%282011%29.JPG)
- [L'Aile du Midi du Château de Chambéry sous la neige (2011).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27Aile_du_Midi_du_Ch%C3%A2teau_de_Chamb%C3%A9ry_sous_la_neige_%282011%29.JPG)
- [Château de Chambéry - Conseil général.JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chamb%C3%A9ry_-_Conseil_g%C3%A9n%C3%A9ral.JPG)
- [Panorama Chambéry - Rotonde + TGV.JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Panorama_Chamb%C3%A9ry_-_Rotonde_%2B_TGV.JPG)
- [Panorama Chambéry-le-Vieux au printemps (avril 2024).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Panorama_Chamb%C3%A9ry-le-Vieux_au_printemps_%28avril_2024%29.JPG)
- [Sainte-Chapelle (Chambéry).jpg — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Sainte-Chapelle_%28Chamb%C3%A9ry%29.jpg)
- [Esplanade du château de Chambéry (2014).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Esplanade_du_ch%C3%A2teau_de_Chamb%C3%A9ry_%282014%29.JPG)
- [Sainte-Chapelle de Chambéry (mai 2017).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Sainte-Chapelle_de_Chamb%C3%A9ry_%28mai_2017%29.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.9178, 45.5644]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Court of honour | y = 0 at 281.9 m NGF; garden and parvis of the chapel +2.7 m; Place du Château and lanes −10 to −11.5 m | measured on LiDAR |
| South wing | about 103 × 18 m, eaves 16.9 m, ridge 23.1 m | mapped outline and LiDAR |
| Central pavilion | 16.6 m wide, crown 24.4 m, garden block 19.1 m | measured on LiDAR |
| West and east wings | 18 m and 10.4 m wide, ridges 23.1 and 20.6 m | mapped outline and LiDAR |
| Half-round tower | 18 m across, parapet 28 m | mapped outline and LiDAR; bell turret from photographs |
| Sainte-Chapelle | nave 16 m wide, ridge 33.7 m; front 22.4 m wide, pediment 35 m | mapped outline and LiDAR (34.9 m); cross estimated |
| Bell tower | eaves 28.5 m, ridge 32.3 m | measured on LiDAR |
| Gatehouse | long range eaves 12.4 m, ridge 16 m; corner block 16.3 and 19.4 m | measured on LiDAR |
| Archives tower | 15.1 × 10.5 m, eaves 26.4 m, roof 35.6 m, watch turret 43.4 m, stair cone 44.6 m | mapped outline and LiDAR |
| Treasury tower | eaves 13.3 m, roof 25 m | mapped outline and LiDAR |

Replaced provider ways: 237985591, 237985594, 237985593, 237985592, 237985590, 101971080, 101968404. The seven castle buildings mapped separately: chapel, gatehouse, south wing, west wing, half-round tower, Archives tower and Treasury tower.

## Modelling choices and limits

y=0 is the court of honour on top of the castle hill. The lanes and the Place du Château outside lie 10 to 11.5 m lower, so on the flat Cityscape map the retaining walls and the lowest storeys of the gatehouse, with its pointed gate, are below the ground and not modelled. SPEC.terrainPad holds the hill at the court's level and the chapel garden at +2.7 m. The parvis steps and the carriage porch follow LiDAR and photographs.

The garden front, the west and east fronts of the wings and the inner fronts of the gatehouse follow LiDAR for their volumes and the photographed fronts for their window rhythm. Heights of openings and mouldings are scaled from photographs. Reliefs, coats of arms, capitals and tracery are suggested. The place's statue, stairs and ramps, the hedges and the flags are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-des-ducs-de-savoie`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-des-ducs-de-savoie/chateau-des-ducs-de-savoie.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-des-ducs-de-savoie --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23414 | 12 | 309284 |
| far | 7486 | 8 | 96888 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
