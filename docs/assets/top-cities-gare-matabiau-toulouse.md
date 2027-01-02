# Gare de Toulouse-Matabiau

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Toulouse’s main station, opened in 1905: a long front in pale Saintonge stone between two projecting end pavilions with square slate domes, a third slate dome over the clock in the middle, tall arched windows, coloured coats of arms between the upper windows, a glass canopy, brick walls towards the tracks and two parallel gabled train sheds.

Architect: Marius Toudoire (1852 to 1922).

- [Gare de Toulouse-Matabiau, Wikipedia (French)](https://fr.wikipedia.org/wiki/Gare_de_Toulouse-Matabiau)
- [OSM mapped outline (way 76327514)](https://www.openstreetmap.org/way/76327514)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vue de trois quarts de l'intégralité de la façade du bâtiment voyageurs de la gare de Toulouse-Matabiau.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_de_trois_quarts_de_l'int%C3%A9gralit%C3%A9_de_la_fa%C3%A7ade_du_b%C3%A2timent_voyageurs_de_la_gare_de_Toulouse-Matabiau.jpg)
- [Gare de Toulouse-Matabiau HDR.jpg — Pierre-Selim — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Toulouse-Matabiau_HDR.jpg)
- [Gare de Toulouse-Matabiau - Facade et le Parvis Canal.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Toulouse-Matabiau_-_Facade_et_le_Parvis_Canal.jpg)
- [Marquise de la gare de Toulouse Matabiau direction Tarbes Narbonne.jpg — Raphael2307 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marquise_de_la_gare_de_Toulouse_Matabiau_direction_Tarbes_Narbonne.jpg)
- [Gare de Toulouse-Matabiau - Facade.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Toulouse-Matabiau_-_Facade.jpg)
- [Toulouse Gare Toulouse Matabiau Extérieure Face Ouest 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_Gare_Toulouse_Matabiau_Ext%C3%A9rieure_Face_Ouest_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.4537,43.6112]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main building | 111 × 42 m, main cornice 17 m | LiDAR and OSM way 76327514 |
| End pavilions | 12.6 × 11 m, dome tops 25 m | LiDAR |
| Clock pavilion | 18 m wide, dome top 25 m | LiDAR |
| Train sheds | 159 × 21 m and 110 × 26 m, ridges 12 m | LiDAR and OSM way 76312887 |
| North annex | 48 × 35 m, roofs 11 to 15 m | LiDAR |
| Facade storeys and openings | arches 10.5 m, upper windows 13 to 16 m | estimated from photographs against the measured cornice |
| Finials | about 2 m over the domes | estimated from photographs |

Replaced provider ways: 76327514, 76312887, 875491797, 875491798, 654453710, 1203506883. 

## Modelling choices and limits

The three slate domes are square in plan with a measured convex section. The train sheds are open at both ends, on iron columns and trusses, with their dark rooflight bands.

The coats of arms are plain coloured shields; the city names, carved cartouches, lettering and the war memorial are left out. The separate platform canopies, the tracks, the Marengo hall and the metro entrance are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-matabiau-toulouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-matabiau-toulouse/gare-matabiau-toulouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-matabiau-toulouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13469 | 14 | 191792 |
| far | 4935 | 8 | 73852 |

**Cityscape: verified. Full 3D world: verified.**
