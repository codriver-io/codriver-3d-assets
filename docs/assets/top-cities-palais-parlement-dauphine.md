# Palais du Parlement du Dauphiné

Original procedural exterior, Grenoble, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The old seat of the Dauphiné parliament on place Saint-André: a cream Gothic wing begun about 1500 with the chapel corbelled out over the square, a blue-grey Renaissance wing beside it, and the wings that tripled the palace on the quay in the 1890s. The model shows the two-coloured front with its cross windows, dormers, gates and spirelet, and the whole block round its two courts.

- [Palais du Parlement du Dauphiné](https://fr.wikipedia.org/wiki/Palais_du_parlement_du_Dauphin%C3%A9)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Palais_du_parlement_du_Dauphin%C3%A9)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (relation 105588)](https://www.openstreetmap.org/way/relation 105588)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais_du_parlement_du_Dauphiné_-_2012.jpg — English : This photo has been taken by Matthieu Riegler (User:Kyro) and released under the licenses stated bel — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_du_parlement_du_Dauphin%C3%A9_-_2012.jpg)
- [Grenoble_-_Palais_de_justice_2.jpg — Christophe.Finot — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_Palais_de_justice_2.jpg)
- [Fr_Grenoble_Ancien_palais_de_justice_Facade_in_morning_light_2.jpg — Pethrus — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fr_Grenoble_Ancien_palais_de_justice_Facade_in_morning_light_2.jpg)
- [Grenoble_-_Palais_de_justice_3.jpg — Christophe.Finot — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_Palais_de_justice_3.jpg)
- [Grenoble_Palais_du_Parlement_du_Dauphiné_1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Palais_du_Parlement_du_Dauphin%C3%A9_1.jpg)
- [Grenoble_Palais_du_Parlement_du_Dauphiné_2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Palais_du_Parlement_du_Dauphin%C3%A9_2.jpg)
- [Grenoble_Palais_du_Parlement_du_Dauphiné_4.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Palais_du_Parlement_du_Dauphin%C3%A9_4.jpg)
- [Palais_du_parlement_du_Dauphiné_(Grenoble)_01.jpg — Mongolo1984 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_du_parlement_du_Dauphin%C3%A9_%28Grenoble%29_01.jpg)
- [Palais_du_parlement_du_Dauphiné_(Grenoble)_03.jpg — Mongolo1984 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_du_parlement_du_Dauphin%C3%A9_%28Grenoble%29_03.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7285, 45.1931]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Block | about 85 × 60 m, irregular | mapped outline |
| Cornice | 12 m | measured on LiDAR |
| Ridge of the two old wings | 20.9 m | measured on LiDAR |
| Crowns of the 1890s wings | 18.2–18.4 m | measured on LiDAR |
| Chimneys of the old wings | 22.4 m | measured on LiDAR (22.0–22.1) with the cap estimated |
| Chapel | about 4.9 m wide, 2.1 m proud of the wall, foot at 2.9 m | width and height measured on LiDAR, foot estimated from photographs |
| Spirelet | roof tip 21.9 m, finial 24.6 m | roof measured on LiDAR, finial estimated from photographs |
| Dormers of the front | 4 on each old wing, 1 on each pavilion | counted on photographs, placed on LiDAR |
| Bays of the front | 6 cross windows on the cream wing; 1 + 3 cross windows, 2 single windows and the gate on the grey wing | counted on photographs, widths estimated |
| Courts | 16 × 12 m and 10 × 14 m, low roofs 9–11 m | measured on LiDAR |

Replaced provider ways: relation 105588. The whole palace, mapped as one multipolygon with two courts.

## Modelling choices and limits

y=0 is the paving of place Saint-André; the quay is about 0.7 m lower, so the walls run down to −0.8 m.

The carving is only suggested: arms, statue, niches, medallions, pinnacles and capitals are simple shapes. Window counts on the quay, on rue du Palais and on the west side are estimated from two photographs, and the walls inside the courts are plausible, not surveyed. The red window frames, roof lights and small vents are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-parlement-dauphine`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-parlement-dauphine/palais-parlement-dauphine.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-parlement-dauphine --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11952 | 10 | 169196 |
| far | 3382 | 6 | 50260 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
