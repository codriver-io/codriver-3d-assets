# Opéra de Toulon

Original procedural exterior, place Victor-Hugo, Toulon, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The largest provincial opera house of its time, in cream stone: an arched porch and a loggia with rose columns between two figure niches on the square, a tiled gable and a high curved stage roof behind, and six statues along the back front.

Architect: Léon Feuchère, completed by Charpentier, 1860–1862 (historical). 

- [Wikipedia: Opéra de Toulon](https://fr.wikipedia.org/wiki/Op%C3%A9ra_de_Toulon)
- [OSM mapped outline (way 47895743)](https://www.openstreetmap.org/way/47895743)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Opéra Toulon 13.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_Toulon_13.jpg)
- [Opéra-Toulon.jpg — Baptiste Rossi — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra-Toulon.jpg)
- [Opéra de Toulon - panoramio.jpg — M.Strīķis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Toulon_-_panoramio.jpg)
- [Opéra de Toulon, Place du Théâtre en format paysage.jpg — Gpermant — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Toulon,_Place_du_Th%C3%A9%C3%A2tre_en_format_paysage.jpg)
- [Opéra de Toulon, Toulon, Provence-Alpes-Côte d'Azur, France - panoramio (1).jpg — M.Strīķis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Toulon,_Toulon,_Provence-Alpes-C%C3%B4te_d%27Azur,_France_-_panoramio_(1).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.9325,43.1243]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 27.8 × 60.4 m, turned 15° | IGN LiDAR HD and OSM way 47895743 |
| Front block | 25.4 m wide, stepping in to 21.6 m; 12.6 m deep; balustrade 15.5 m | IGN LiDAR HD |
| Eaves, tiled ridge, stage ridge | 21.3 m, 26.4 m, 31.3 m | IGN LiDAR HD sections |
| Porch arches | 2.6 m wide | Scaled on photographs |

Replaced provider ways: 47895743. 

## Modelling choices and limits

The square front is set out from two frontal photographs, the back from one. The side fronts are seen only at an angle: their thirteen bays are counted, the sizes of the small windows are estimated.

Muses, seated figures and the group over the front are plain silhouettes. Posters, banners and lettering are left out. The land rises almost 3 m towards the back; there the model has a taller plain base, which the ground covers in the 3D world.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks opera-de-toulon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/opera-de-toulon/opera-de-toulon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids opera-de-toulon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12,190 | 11 | 172,492 |
| far | 3,495 | 8 | 56,552 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
