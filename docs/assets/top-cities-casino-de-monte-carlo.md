# Casino de Monte-Carlo

Original procedural exterior, place du Casino, Monaco, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Belle Époque casino on its square: a cream front with two golden domes and a clock gable over an iron and glass canopy; towards the sea the opera hall with three great arches, a copper dome and two tall slender towers; and a long wing of gaming rooms with copper roofs.

Architect: Charles Garnier, 1878–1879, and later builders to 1910 (historical). 

- [Wikipedia: Casino de Monte-Carlo](https://fr.wikipedia.org/wiki/Casino_de_Monte-Carlo)
- [OSM mapped outline (way 161769674)](https://www.openstreetmap.org/way/161769674)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Casino de Monte-Carlo et sa place.jpg — Florent Abel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_de_Monte-Carlo_et_sa_place.jpg)
- [Casino de Monaco (50158785856).jpg — Laura Caillebot — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_de_Monaco_(50158785856).jpg)
- [Monte Carlo Casino, Monaco (Riviera)-LCCN2002707976.jpg — Photochrom Print Collection — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Monte_Carlo_Casino,_Monaco_(Riviera)-LCCN2002707976.jpg)
- [Monte Carlo Casino elevation of the Trente-Quarante Gaming Room c1880 - Bonillo 2004 p132.jpg — Charles Garnier — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Monte_Carlo_Casino_elevation_of_the_Trente-Quarante_Gaming_Room_c1880_-_Bonillo_2004_p132.jpg)
- [Casino de Monaco - Décoration de Noël 3.jpg — Zil — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_de_Monaco_-_D%C3%A9coration_de_No%C3%ABl_3.jpg)
- [Façade côté jardin du casino de Monte-Carlo (novembre 2021) - 2.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_c%C3%B4t%C3%A9_jardin_du_casino_de_Monte-Carlo_(novembre_2021)_-_2.jpg)
- [Casino de Montecarlo, Mónaco, 2016-06-23, DD 04.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_de_Montecarlo,_M%C3%B3naco,_2016-06-23,_DD_04.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.428389,43.739104]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main building | 58 × 49 m, turned 37° | IGN LiDAR HD |
| Front cornice, golden domes | 14.3 m, tips about 28.6 m | IGN LiDAR HD and frontal photograph |
| Copper dome | 20.8 m across, crown 27.7 m | IGN LiDAR HD sections |
| Sea towers | 7 m square, balcony 36.7 m, tip about 43 m above the square | Garnier’s elevation scaled by the measured length; IGN LiDAR HD |
| Gaming rooms | 47 × 79 m, 9.6 m high, roofs to 21 m; end block 31 × 24 m | IGN LiDAR HD |

Replaced provider ways: 161769674. 

## Modelling choices and limits

The front, the sea front and the avenue side are each set out from one good photograph, checked against Garnier’s own drawing of the side. The long wing is hardly visible on free photographs: its arched windows are regular and estimated.

Statues, masks, mosaics and the painted tiles are plain silhouettes and flat colours. Lettering, flags, trees, the café terrace and the garden sculptures are left out. The ground falls almost 5 m towards the sea and along the wing; the storey below the square is left out and the ground is brought up to the walls in the 3D world.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks casino-de-monte-carlo`
- Focused test: `node --test src/peregrine/landmarks/top-cities/casino-de-monte-carlo/casino-de-monte-carlo.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids casino-de-monte-carlo --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20,235 | 12 | 271,336 |
| far | 5,929 | 7 | 84,708 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
