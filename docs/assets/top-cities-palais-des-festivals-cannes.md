# Palais des Festivals et des Congrès

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Cannes, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The festival palace of Cannes, opened in 1982 and re-clad in white in the 2010s: a white auditorium wedge with a leaning panel over the red-carpet stairs and a tall blue glass box beside them, a second leaning slab over the wide steps on the boulevard, a leaning wing at the corner, and a block of deep white decks on splayed legs over the harbour.

Architect: Sir Hubert Bennett (1909 to 2000) and François Druet, opened 1982; architect of the 2010s re-cladding not found.

- [Palais des Festivals et des Congrès de Cannes, Wikipedia (French)](https://fr.wikipedia.org/wiki/Palais_des_Festivals_et_des_Congr%C3%A8s_de_Cannes)
- [OSM mapped outline (way 64947425)](https://www.openstreetmap.org/way/64947425)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cannes Palais des Festivals et des Congrès.jpg — Timantha102938 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Cannes_Palais_des_Festivals_et_des_Congr%C3%A8s.jpg)
- [Cannes vu du Suquet.JPG — MOSSOT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cannes_vu_du_Suquet.JPG)
- [Palais des Festivals Cannes red carpet stairs 2026.JPG — Mike is Michi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Festivals_Cannes_red_carpet_stairs_2026.JPG)
- [Palais des festivals et des congres de Cannes IMG 1306.jpg — Alexander Migl — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_festivals_et_des_congres_de_Cannes_IMG_1306.jpg)
- [Palais des Festivals et des Congrès (50518103518).jpg — Jorge Láscar from Australia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Festivals_et_des_Congr%C3%A8s_(50518103518).jpg)
- [Palais du festival (Cannes) en période de CANNESERIES (avril 2023).JPG — Benoît Prieur (1975&#8211;) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_du_festival_(Cannes)_en_p%C3%A9riode_de_CANNESERIES_(avril_2023).JPG)
- [Cannes - Promenade de la Pantiero - View ESE on Palais des Festivals et des Congrès.jpg — Txllxt TxllxT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cannes_-_Promenade_de_la_Pantiero_-_View_ESE_on_Palais_des_Festivals_et_des_Congr%C3%A8s.jpg)
- [Cannes - Square du 8 Mai 1945 - View WNW on Palais des Festivals et des Congrès.jpg — Txllxt TxllxT — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cannes_-_Square_du_8_Mai_1945_-_View_WNW_on_Palais_des_Festivals_et_des_Congr%C3%A8s.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.017,43.5505]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 135 × 125 m | OSM way 64947425 and LiDAR |
| Great auditorium | 24.3 m | LiDAR |
| Red-carpet front | roof edge 24.5 m, white panel 25 m wide up to 15.8 m, glass box 18.6 m | LiDAR; foot of the panel, 8 m, from photographs |
| Boulevard slab | 25 m wide, top 18.4 m | LiDAR; foot, about 9 m, from photographs |
| Harbour block | 21 m, penthouses 25.5 m | LiDAR |
| Terraces | 13.4 m, corner pavilion 9.7 m | LiDAR |
| Stairs | 9.4 m wide between the parapets, about 4.4 m high | orthophoto and LiDAR |

Replaced provider ways: 64947425. 

## Modelling choices and limits

Volumes and heights follow the height data. The red-carpet stairs and the steps on the boulevard are placed from the aerial photograph and the height data; the glass between the white parts follows photographs.

The posters that cover the front during events, all lettering, the plants on the terraces and the roof machinery in detail are left out. The footbridge to the Rotonde Lérins and the Rotonde itself are not part of the model. The ground floor of the harbour side is simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-des-festivals-cannes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-des-festivals-cannes/palais-des-festivals-cannes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-des-festivals-cannes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6016 | 9 | 92132 |
| far | 4208 | 7 | 66212 |

**Cityscape: verified. Full 3D world: verified.**
