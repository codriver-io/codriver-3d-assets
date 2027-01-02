# Château de Fontainebleau

Original procedural exterior, Fontainebleau, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The palace of the French kings from François I to Napoleon III, a chain of ranges round four courts: the Cour du Cheval Blanc with its horseshoe stair, tall slate pavilions and brick wing, the gallery of François I, the Cour de la Fontaine with the Belle Cheminée stair, the old Cour Ovale with its keep, ballroom, chapel and Porte Dorée, and the gallery of Diana to the north.

- [Château de Fontainebleau (Wikipédia)](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Fontainebleau)
- [OSM mapped outline (relation 23171593)](https://www.openstreetmap.org/relation/23171593)
- [OSM mapped outline (relation 23153615)](https://www.openstreetmap.org/relation/23153615)
- [OSM mapped outline (relation 23171588)](https://www.openstreetmap.org/relation/23171588)
- [OSM mapped outline (relation 23171589)](https://www.openstreetmap.org/relation/23171589)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aerial image of Château de Fontainebleau (view from the southeast).jpg — Carsten Steger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_image_of_Ch%C3%A2teau_de_Fontainebleau_%28view_from_the_southeast%29.jpg)
- [Fontainebleau, aerial view of the castle.jpg — Nathan Hughes Hamilton from Sacramento, California, USA — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontainebleau%2C_aerial_view_of_the_castle.jpg)
- [Château de Fontainebleau, 2013 (26) - Cour du Cheval blanc panoramique.jpg — Draceane — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Fontainebleau%2C_2013_%2826%29_-_Cour_du_Cheval_blanc_panoramique.jpg)
- [CourOvaleFontainebleau.jpg — Mikaelbuhe — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:CourOvaleFontainebleau.jpg)
- [Fontainebleau - Château - Etang aux Carpes.jpg — Jean-Christophe BENOIST — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontainebleau_-_Ch%C3%A2teau_-_Etang_aux_Carpes.jpg)
- [Seine-et-Marne Fontainebleau Chateau Etang Carpes - panoramio.jpg — rene boulay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Seine-et-Marne_Fontainebleau_Chateau_Etang_Carpes_-_panoramio.jpg)
- [Château vu Jardin Diane Fontainebleau 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_vu_Jardin_Diane_Fontainebleau_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.6999, 48.402]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 336 × 226 m | OSM relations 23171593 and 23153615 |
| Great south pavilion | 28.2 m, chimneys 31 m | LiDAR |
| Central pavilion | 27.6 m | LiDAR |
| Keep of Saint Louis | 30.6 m | LiDAR 31.5 m with chimneys |
| Porte Dorée | 33 m | LiDAR 34.3 m with chimneys |
| South wing | 19.6 m ridge, 132 m long | LiDAR |
| Clock turret | 37.8 m | LiDAR 35.9 m, vane from photographs |

Replaced provider ways: r23171593, 1596572874, 1598088585, 1598088596, 1598088595, 1598088594, 1598088593, 1598088592, 1598088591, 1598088590, 1056101740, 1598088589, 1598088588, 1598088587, 1598088574, 655065721, 1598088577, 655065726, 1598088575, 1598088586, 1056101734, 1598088579, 1596572868, r23153615, 1597230242, 1597230241, 1597230240, 1597230239, 1597230238, 1597230237, 1597230236, 1597230235, 655065730, 1596572882, 1596572881, 1597230233, 1597230245, 1598088584, 1597230244, 1597230243, r23171588, 655065721, 1598088578, r23171589, 655065726, 1598088576, 655065734, 655065735, 655065731, 655065736, 1056101737, 1056101738, 1056101739, r23153612, 1597230229, 39428807. The gate of the Baptistery is a separate mapped relation and is owned as well.

## Modelling choices and limits

Every range is its own closed solid with a slate roof, and the brick chimneys stand in measured rows. The horseshoe stair is built as two solid curling flights with parapets, stepped near and sloped in long treads far.

The ministers’ wing on the north side of the Cour du Cheval Blanc, the Henri IV quarter, gates and railings stay with the map, which draws them. Carved salamanders, statues and the painted loggias of the Porte Dorée are left out, and windows follow the photographed rhythm, not a survey.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-fontainebleau`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-fontainebleau/chateau-de-fontainebleau.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-fontainebleau --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 58697 | 13 | 660756 |
| far | 11868 | 8 | 125664 |

**Cityscape: verified. Full 3D world: verified.**
