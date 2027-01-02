# Palais des Beaux-Arts de Lille

Original procedural exterior, Lille, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The fine-arts museum on the Place de la République: a richly columned front with great arched windows between two steep-roofed pavilions, domed corner rotundas, and long wings with glazed ridges round a glass-roofed atrium.

**Architect:** Édouard Bérard and Fernand Delmas, 1885–1892.

- [Palais des Beaux-Arts de Lille (Wikipédia)](https://fr.wikipedia.org/wiki/Palais_des_Beaux-Arts_de_Lille)
- [OSM mapped outline (way 152835085)](https://www.openstreetmap.org/way/152835085)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais des Beaux-Arts de Lille.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Beaux-Arts_de_Lille.jpg)
- [Façade du Palais des Beaux-Arts de Lille.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_du_Palais_des_Beaux-Arts_de_Lille.jpg)
- [Palais des Beaux-Arts depuis le bâtiment-lame.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Beaux-Arts_depuis_le_b%C3%A2timent-lame.jpg)
- [Le Palais des Beaux-Arts et le bâtiment-lame ensoleillé.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Le_Palais_des_Beaux-Arts_et_le_b%C3%A2timent-lame_ensoleill%C3%A9.jpg)
- [Palais des Beaux-Arts de Lille 01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Beaux-Arts_de_Lille_01.jpg)
- [Boulevard de la Liberté (Lille) et musée des beaux-arts.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Boulevard_de_la_Libert%C3%A9_%28Lille%29_et_mus%C3%A9e_des_beaux-arts.jpg)
- [Palais des Beaux-Arts de Lille - 2012-04-04.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Beaux-Arts_de_Lille_-_2012-04-04.JPG)
- [Lille palais des beaux arts face 2.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille_palais_des_beaux_arts_face_2.jpg)
- [Palais des Beaux-Arts de Lille 2.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Palais_des_Beaux-Arts_de_Lille_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.0626, 50.6305]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 95 m with the rotundas | OSM way 152835085 |
| Depth | 88 m | OSM |
| Front pavilions | 36.4 m, 39 m with the finials | LiDAR 37 m |
| Centre roof | 29.4 m | LiDAR 28 to 30 m |
| Wings | 30.8 m | LiDAR 30 to 33 m |
| Atrium roof | 18.6 to 22.8 m | LiDAR 19 to 22 m |

Replaced provider ways: 152835085.

## Modelling choices and limits

Only the front, one side street and the roofs are well photographed; the side bays follow the pier positions of the mapped outline. The three centre windows keep their dark red blinds.

Statues, carved friezes, the forecourt pond and gardens, and the separate glass office blade of 1997 behind the museum are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-des-beaux-arts-de-lille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-des-beaux-arts-de-lille/palais-des-beaux-arts-de-lille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-des-beaux-arts-de-lille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19504 | 11 | 273532 |
| far | 4250 | 8 | 66240 |

**Cityscape: verified. Full 3D world: verified.**
