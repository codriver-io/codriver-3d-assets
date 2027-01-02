# Saint-Hyacinthe Cathedral

Original procedural exterior, Saint-Hyacinthe, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Cathedral finished in 1880 with a front of 1906 by Napoléon Bourassa: rough grey stone, two square towers with green copper spires and corner pinnacles, a gable with a round window between them, and three deep entrance arches on paired columns.

- [Cathédrale Saint-Hyacinthe-le-Confesseur, Wikipédia](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Hyacinthe-le-Confesseur_de_Saint-Hyacinthe)
- [St. Hyacinth the Confessor Cathedral, Wikipedia](https://en.wikipedia.org/wiki/Saint-Hyacinthe_Cathedral)
- [OSM mapped outline (way 100562724)](https://www.openstreetmap.org/way/100562724)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Cathedrale sainthyacinthe.jpg — Cephas — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_sainthyacinthe.jpg)
- [Cathedrale sthyacinthe2.jpg — Cephas — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_sthyacinthe2.jpg)
- [QC StHyacinthe1 tango7174.jpg — Tango7174 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:QC_StHyacinthe1_tango7174.jpg)
- [Saint-Hyacinthe (Québec)-Vue arrière de la Cathédrale Saint-Hyacinthe-le-Confesseur (rue Calixa-Lavallée)-2025-05-14.jpg — Veillg1 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Hyacinthe_%28Qu%C3%A9bec%29-Vue_arri%C3%A8re_de_la_Cath%C3%A9drale_Saint-Hyacinthe-le-Confesseur_%28rue_Calixa-Lavall%C3%A9e%29-2025-05-14.jpg)
- [Saint-Hyacinthe - Cathédrale Saint-Hyacinthe-le-Confesseur (2).jpg — SamuelFreli — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Hyacinthe_-_Cath%C3%A9drale_Saint-Hyacinthe-le-Confesseur_%282%29.jpg)
- [Saint-Hyacinthe - Cathédrale Saint-Hyacinthe-le-Confesseur.jpg — SamuelFreli — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Hyacinthe_-_Cath%C3%A9drale_Saint-Hyacinthe-le-Confesseur.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-72.949, 45.6247]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 90 × 34 m | OSM way 100562724, LiDAR |
| Nave | ridge 22.7 m, eaves 18 m, aisles 8.5 to 11.4 m | LiDAR sections |
| Front gable | 24.3 m | LiDAR, photograph |
| Towers | cornice 19.8 m, belfry top 28.5 m, cross 50.4 m | photograph solved against LiDAR; laser top 47.9 m |
| Tower centres | 20.4 m apart | LiDAR |
| Terrace | 1.8 m high | LiDAR |

Replaced provider ways: 100562724. 

## Modelling choices and limits

Tower heights come from one frontal photograph whose camera was worked out from two measured heights.

Carved capitals and tympana are plain. The side walls stand behind trees in every open photograph, so their windows are estimated. The bishop’s house and its link are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-hyacinthe`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-hyacinthe/cathedrale-saint-hyacinthe.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-hyacinthe --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17,312 | 8 | 235,848 |
| far | 3,254 | 5 | 49,892 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
