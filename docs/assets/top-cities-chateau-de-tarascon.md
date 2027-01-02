# Château de Tarascon

Original procedural exterior, boulevard du Roi-René, Tarascon, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Fifteenth-century royal castle on the Rhône: a massive pale stone block with two round towers towards the town and a square one over the river, all under one level machicolated terrace, with an inner court and a lower ward behind a curtain wall and three square towers.

Architect: 1400–1449, for Louis II and King René of Anjou (historical). 

- [Wikipedia: Château de Tarascon](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Tarascon)
- [OSM mapped outline (way 257911170)](https://www.openstreetmap.org/way/257911170)
- [OSM mapped outline (way 257911171)](https://www.openstreetmap.org/way/257911171)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tarascon Le Chateau.jpg — Gérard MARIN — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Tarascon_Le_Chateau.jpg)
- [Chateau de Tarascon.jpg — Wolfgang Staudt — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_de_Tarascon.jpg)
- [Tarascon (Bouches-du-Rhône, Fr) le château.JPG — Havang(nl) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Tarascon_(Bouches-du-Rh%C3%B4ne,_Fr)_le_ch%C3%A2teau.JPG)
- [Tarascon-Château du Roi René-Porte d'entrée-20130617.jpg — Daniel VILLAFRUELA. — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tarascon-Ch%C3%A2teau_du_Roi_Ren%C3%A9-Porte_d%27entr%C3%A9e-20130617.jpg)
- [Le château du Roi René, vue prise du pont Beaucaire-Tarascon - A8130.jpg — Chevalier Georges — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_ch%C3%A2teau_du_Roi_Ren%C3%A9,_vue_prise_du_pont_Beaucaire-Tarascon_-_A8130.jpg)
- [Château à Tarascon.JPG — Vi..Cult... — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_%C3%A0_Tarascon.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.655028,43.806556]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Castle | terrace walk 38 m above the moat (42.7 m above sea level), stair turrets to about 41.5 m | IGN LiDAR HD |
| Round towers | about 14 and 14.6 m across | OpenStreetMap outline and IGN LiDAR HD |
| Lower ward | towers about 25.5 m to the walk, curtain 18.6 m, court 12 m, terrace building 19.4 m | IGN LiDAR HD |
| Ground | moat 4.6 m, town 9.8 m, river 3.5 m above sea level | IGN LiDAR HD |

Replaced provider ways: 257911170, 257911171. 

## Modelling choices and limits

y = 0 is the moat, so the walls keep their full height. Windows on the town side follow the photographs; those on the river and in the court are placed from distant views.

The river water and the moat are not modelled. The bridge is kept and its town end comes down between its own walls to the kerb of the boulevard, because the map has the street at the level of the moat. Banners, signs and carved court fronts are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-tarascon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-tarascon/chateau-de-tarascon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-tarascon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13,928 | 8 | 194,840 |
| far | 5,098 | 6 | 80,424 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
