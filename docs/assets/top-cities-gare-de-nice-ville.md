# Gare de Nice-Ville

Original procedural exterior, Nice, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Nice’s main station, opened in 1867 in a Louis XIII manner: a brick and pale stone front with a taller central pavilion of three great arches, a clock gable, a balustrade and a curved slate roof, a green iron and glass marquise, low slate-roofed links and corner blocks, and behind it an iron train shed of two parallel vaults, 187 m long, white on top and glazed on the flanks.

Architect: Louis-Jules Bouchot (1867; died 1907).

- [Gare de Nice-Ville, Wikipedia (French)](https://fr.wikipedia.org/wiki/Gare_de_Nice-Ville)
- [OSM mapped outline (way 144130778)](https://www.openstreetmap.org/way/144130778)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Nice train Station.JPG — DV — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_train_Station.JPG)
- [Vue de face du bâtiment voyageurs de la gare de Nice-Ville.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_de_face_du_b%C3%A2timent_voyageurs_de_la_gare_de_Nice-Ville.jpg)
- [Le bâtiment voyageurs de la gare de Nice et l'immeuble commercial Iconic à droite (1).jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_b%C3%A2timent_voyageurs_de_la_gare_de_Nice_et_l'immeuble_commercial_Iconic_%C3%A0_droite_(1).jpg)
- [Nice Gare SNCF 2025 6.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_Gare_SNCF_2025_6.jpg)
- [Nice-Ville Station 2014.jpg — Adzhanoev — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Nice-Ville_Station_2014.jpg)
- [La halle de la gare de Nice-Ville vue depuis le quai des voies D et E en direction de Marseille.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_halle_de_la_gare_de_Nice-Ville_vue_depuis_le_quai_des_voies_D_et_E_en_direction_de_Marseille.jpg)
- [La halle de la gare de Nice-Ville vue depuis le quai des voies D et E avec la passerelle et ses ascenseurs.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_halle_de_la_gare_de_Nice-Ville_vue_depuis_le_quai_des_voies_D_et_E_avec_la_passerelle_et_ses_ascenseurs.jpg)
- [Gare de Nice-Ville P1000610.jpg — Jesmar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Nice-Ville_P1000610.jpg)
- [Gare de Nice-Ville P1000613.jpg — Jesmar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Nice-Ville_P1000613.jpg)
- [NIKAIA-Thiers GareSNCF1.jpg — Patrice Semeria — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:NIKAIA-Thiers_GareSNCF1.jpg)
- [Nice train station.JPG — DV — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nice_train_station.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.262,43.7046]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Train shed | 187 × 52 m, crowns 17.1 and 16.1 m | LiDAR and OSM way 144130781 |
| Central pavilion | 22.6 × 18 m, balustrade 11.2 m, domed roof 16.7 m, clock gable about 15.4 m | LiDAR; gable from photographs |
| Small pavilions | 14 m wide, eaves 8.6 m, roofs 13.6 m | LiDAR |
| Links | eaves 8 m, ridge 12 m | LiDAR |
| Corner blocks | eaves 9.6 m, roofs 13.5 to 14.4 m | LiDAR |
| Axis | front faces 148° | OSM and orthophoto |

Replaced provider ways: 144130778, 144130781. 

## Modelling choices and limits

The shed is open at both ends and along the tracks below its arched lights, so it can be seen through. The vaults follow the measured section. The marquise is estimated from photographs, because the survey passes through its glass.

Carving is reduced to plain bosses. The station lettering, the flag, the footbridge and lifts, tracks and platforms inside the shed, and the two small kiosks on the forecourt are left out. The glass and steel Iconic building east of the station (2019) is a separate building and is not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-nice-ville`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-nice-ville/gare-de-nice-ville.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-nice-ville --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19844 | 14 | 277680 |
| far | 4184 | 8 | 66568 |

**Cityscape: verified. Full 3D world: verified.**
