# Château de Vizille

Original procedural exterior, Vizille, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The castle of the dukes of Lesdiguières south of Grenoble, now the museum of the French Revolution: two tall wings meet at a square tower under a slate dome, between a round tower and a great corner pavilion. The model shows the crossed outside staircases to the park, the balustraded terrace, the small tower on the street and the long arcaded gallery under the court of honour.

- [Château de Vizille](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Vizille)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Ch%C3%A2teau_de_Vizille)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (104135294)](https://www.openstreetmap.org/way/104135294)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Chateau_de_Vizille.jpg — Bogdanmoisuc — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_de_Vizille.jpg)
- [Château_de_Vizille_(Isère)_2005-08-08.jpg — No machine-readable author provided. ThomasBigot assumed (based on copyright claims). — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vizille_%28Is%C3%A8re%29_2005-08-08.jpg)
- [Château_de_Vizille_et_musée_de_la_Révolution_française,_depuis_l'est,_Vizille,_2026_(2).jpg — Antimuonium — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vizille_et_mus%C3%A9e_de_la_R%C3%A9volution_fran%C3%A7aise%2C_depuis_l'est%2C_Vizille%2C_2026_%282%29.jpg)
- [Château_de_Vizille_et_musée_de_la_Révolution_française,_depuis_le_sud,_Vizille,_2026.jpg — Antimuonium — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vizille_et_mus%C3%A9e_de_la_R%C3%A9volution_fran%C3%A7aise%2C_depuis_le_sud%2C_Vizille%2C_2026.jpg)
- [Château_de_Vizille_et_musée_de_la_Révolution_française,_depuis_le_sud-est,_Vizille,_2026.jpg — Antimuonium — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vizille_et_mus%C3%A9e_de_la_R%C3%A9volution_fran%C3%A7aise%2C_depuis_le_sud-est%2C_Vizille%2C_2026.jpg)
- [Château_de_Vizille_façade_nord_2017-08-25.jpg — User:Jvillafruela — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vizille_fa%C3%A7ade_nord_2017-08-25.jpg)
- [Château_de_Vizille_HDR.jpg — Odchyt kosa — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vizille_HDR.jpg)
- [Château_Vizille_-_Vizille_(FR38)_-_2022-06-05_-_1.jpg — Unknown authorUnknown author — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Vizille_-_Vizille_%28FR38%29_-_2022-06-05_-_1.jpg)
- [Château_Vizille_-_Vizille_(FR38)_-_2022-06-05_-_4.jpg — Unknown authorUnknown author — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Vizille_-_Vizille_%28FR38%29_-_2022-06-05_-_4.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7731, 45.0748]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| North wing | 35.6 × 10.7 m, ridge 34.9 m, eaves 26.6 m | measured on LiDAR, eaves checked on photographs |
| Great pavilion | 11.4 × 19.6 m, ridge 34.6 m | measured on LiDAR |
| West wing and south-west pavilion | 12.4 m wide, ridge 33.8 m; 19.6 × 10.8 m, ridge 35 m | measured on LiDAR |
| Domed tower | 7.9 m square, lantern cap 45.3 m, finial 46.6 m | measured on LiDAR (44.9 m), finial estimated |
| Round tower | 8.6 m across, cone 42.6 m | mapped outline and LiDAR (41.9 m) |
| Small tower | 6.1 m across, cone 31.2 m | mapped outline and LiDAR (30.8 m) |
| Terrace along the wings | 16.1 m | measured on LiDAR |
| Outside stairs | landings at 4.2, 6.6 and 8.3 m, about 26 m wide | measured on LiDAR |
| Gallery | 52.9 × 11.2 m, deck 9.1 m, five arches | mapped outline and LiDAR; arches counted on photographs |

Replaced provider ways: 104135294. The castle and its gallery, mapped as one outline.

## Modelling choices and limits

y=0 is the level of the park and of the forecourt. The court of honour north of the castle is a real terrace 8.9 m higher: SPEC.terrainPad holds the park side at the datum and the court at +8.9 m. On the flat Cityscape map the walls simply run down to y=0, so the north front shows a plain base there. The flat-roofed range on the street, the bastion under the south-west pavilion and the stairs are not in the OSM outline; they are modelled because LiDAR and photographs show them.

The north, west and street fronts follow one photograph and LiDAR, so their window counts are partly estimated. The street climbs about 4 m along the west side and is not modelled. Reliefs, the two reclining statues on the pedestals of the stairs, the gate on the street, the corbelled turrets on the terrace, shutters and drain pipes are left out. The lettering on the gallery is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-vizille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-vizille/chateau-de-vizille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-vizille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14987 | 7 | 198388 |
| far | 3045 | 5 | 44020 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
