# Bank of Montreal, Place d’Armes

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Historic seat of the Bank of Montreal (1847, rebuilt behind its front by McKim, Mead & White in 1905): six tall Corinthian columns and a pediment with golden-brown sculpture, a high attic behind them, and a broad low copper dome on a stone drum.

- [Siège social de la Banque de Montréal, Wikipédia](https://fr.wikipedia.org/wiki/Si%C3%A8ge_social_de_la_Banque_de_Montr%C3%A9al)
- [Bank of Montreal Head Office, Montreal, Wikipedia](https://en.wikipedia.org/wiki/Bank_of_Montreal_Head_Office,_Montreal)
- [OSM mapped outline (way 126410865)](https://www.openstreetmap.org/way/126410865)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Place d Armes Montreal 62.JPG — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_d_Armes_Montreal_62.JPG)
- [Banque de Montreal Place d Armes Montreal 06.jpg — Jean Gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Banque_de_Montreal_Place_d_Armes_Montreal_06.jpg)
- [Banque de Montreal Place d Armes Montreal 32.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Banque_de_Montreal_Place_d_Armes_Montreal_32.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5576, 45.5052]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 29.5 m wide, attic 22.4 m | OSM way 126410865, LiDAR |
| Portico | six columns 4.2 m apart, 22.8 m wide, 4.4 m deep | photographs, LiDAR sections every 2 m |
| Columns | 12.4 m on plinths of 1.5 m | photographs against the attic height |
| Pediment | tip 20.8 m | photographs, LiDAR |
| Drum and dome | 23 m across, top 31.8 m | OSM part 126410867, LiDAR profile |
| Depth | 25 m | OSM |

Replaced provider ways: 126410865, 126410867. 

## Modelling choices and limits

The portico is open: the wall with its windows and the door stands 4 m behind the columns. The dome follows the measured flat curve in three steps.

The capitals, the relief in the pediment and the cresting of the attic are simplified. The sides stand against other buildings and are plain. The bank tower next door is not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks bank-of-montreal-head-office`
- Focused test: `node --test src/peregrine/landmarks/top-cities/bank-of-montreal-head-office/bank-of-montreal-head-office.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids bank-of-montreal-head-office --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,885 | 11 | 90,772 |
| far | 1,104 | 7 | 28,392 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
