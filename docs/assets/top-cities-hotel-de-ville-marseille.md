# Hôtel de Ville de Marseille

Original procedural exterior, quai du Port, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The seventeenth-century town hall on the north quay of the Vieux-Port: a pinkish stone block with two pedimented wings, a middle with a columned door and a long balcony, and a bridge room over the street behind that joins it to the pavilion next door.

Architect: Gaspard Puget and Jean-Baptiste Méolans, 1653–1673; bridge of 1786 (historical). 

- [Wikipedia: Hôtel de ville de Marseille](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Marseille)
- [OSM mapped outline (way 264740428)](https://www.openstreetmap.org/way/264740428)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Marseille-Hôtel de ville-bjs180810-02.jpg — Bjs — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille-H%C3%B4tel_de_ville-bjs180810-02.jpg)
- [IHôtel de ville de Marseille, pont de liaison.JPG — Robert Valette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:IH%C3%B4tel_de_ville_de_Marseille,_pont_de_liaison.JPG)
- [Marseille hotel de ville.jpg — Velvet — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_hotel_de_ville.jpg)
- [Ayuntamiento de Marsella.jpg — Alberto-g-rovi — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Marsella.jpg)
- [Front view of Hôtel de ville de Marseille (town hall, xvii century, by Gaspard Puget, Jean-Baptiste Méolans), Villeneuve de Bargemon Square. Marseille, Southeastern France , Western Europe.jpg — Mstyslav Chernov — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Front_view_of_H%C3%B4tel_de_ville_de_Marseille_(town_hall,_xvii_century,_by_Gaspard_Puget,_Jean-Baptiste_M%C3%A9olans),_Villeneuve_de_Bargemon_Square._Marseille,_Southeastern_France_,_Western_Europe.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.37,43.29625]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 35.2 × 18.5 m, turned 9.5° | IGN LiDAR HD, fitted box |
| Eaves, wing ridges, main ridge | 19.7 m, 22 m, 24 m | LiDAR HD sections |
| Balcony | 8 m above the quay | LiDAR HD and OSM parts (7–10 m) |
| Bridge | 7.8 m wide, 8.4 m span, ridge 21 m | LiDAR HD sections; arch scaled on photographs |
| Pavilion behind | 29 × 34 m, eaves 20.2 m and 17.8 m, ridges 26.6 m and 21.6 m | IGN LiDAR HD and OpenStreetMap way 264740428 |

Replaced provider ways: 264740428. 

## Modelling choices and limits

The quay front is set out from one frontal photograph on the measured widths. The blind windows of the side fronts are real recesses in stone, as built.

The royal bust, the coat of arms and the trophies of flags over the balcony are plain faceted relief, not copies. Flags, bollards and lettering are left out. The pavilion behind the street, which the map draws in one outline with the town hall, is a plain volume with regular windows.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-marseille/hotel-de-ville-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,730 | 6 | 117,800 |
| far | 3,276 | 5 | 43,728 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
