# Tour To-Lyon

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lyon, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The 171 m black glass office tower beside Lyon Part-Dieu station, completed in 2023. The model shows the slab with its floors of folded panes, the ribbed crown, the wider eight-storey base it rises from and the Pullman hotel round its court.

Architect: Dominique Perrault, 2023

- [Tour To-Lyon](https://fr.wikipedia.org/wiki/Tour_To-Lyon)
- [Focus sur To-Lyon, PSS](https://www.pss-archi.eu/article-142.html)
- [Photo reports of the finished tower, PSS forum](https://www.pss-archi.eu/forum/viewtopic.php?id=32627&p=5)
- [OSM mapped outline (1050637866, 1087460439)](https://www.openstreetmap.org/way/1050637866)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tour_To-Lyon_(2026,_2).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_To-Lyon_%282026%2C_2%29.jpg)
- [Gare_de_Lyon-Part-Dieu,_infogare_et_tour_To-Lyon.jpg — TCY — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lyon-Part-Dieu%2C_infogare_et_tour_To-Lyon.jpg)
- [Tour_To-Lyon_(Lyon,_2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_To-Lyon_%28Lyon%2C_2026%29.jpg)
- [Gare_de_Lyon-Part-Dieu,_entrée_Vilette.jpg — TCY — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lyon-Part-Dieu%2C_entr%C3%A9e_Vilette.jpg)
- [Gare_de_Lyon-Part-Dieu,_façade.jpg — TCY — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lyon-Part-Dieu%2C_fa%C3%A7ade.jpg)
- [Vue_des_rails_Gare_de_Lyon-Part-Dieu_(juin_2023).JPG — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_des_rails_Gare_de_Lyon-Part-Dieu_%28juin_2023%29.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.8588, 45.7592]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Top of the tower | 171 m | published (170.95 m on the building permit) |
| Base and hotel roof | 34.6 m | published on the building permit (34.59 m) |
| Base and hotel plan | 50.2 x 87.7 m with a court of 30 x 21.5 m | mapped, south and west edges confirmed on LiDAR taken during construction |
| Tower plan | 44 x 32 m | estimated from the orthophoto (roof seen leaning) and photographs |
| Setbacks | 7 m south, 6 m east, 7 m north, none west | estimated from photographs |
| Storeys | 34 office floors of 3.74 m above the base | from the published heights and storey count |
| Crown screen | 8.6 m | estimated from photographs |

Replaced provider ways: 1050637866, 1087460439. The tower with its base, and the hotel wing of the same complex

## Modelling choices and limits

Each pane is folded in plan and every floor folds the other way, which gives the glitter the architect wanted. The station gallery beside it is not part of the model.

The LiDAR predates the tower's completion, so its plan and setbacks are read from photographs. The window module is 1.57 m, slightly coarser than the real one. Signs of the owner and hotel are left out. The ground around falls from about +1 m on the boulevard to -2.6 m on the station side; the model stands on y = 0. The hotel court has no floor of its own.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-to-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-to-lyon/tour-to-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-to-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 40191 | 10 | 534588 |
| far | 7615 | 8 | 97808 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
