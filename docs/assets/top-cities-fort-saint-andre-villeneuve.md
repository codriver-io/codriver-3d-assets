# Fort Saint-André

Original procedural exterior, montée du Fort, Villeneuve-lès-Avignon, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Fourteenth-century royal fortress on a hill opposite Avignon: a long crenellated wall climbing in steps from a gate between two great round-fronted towers to a lone round tower, with an abbey and gardens inside.

Architect: Fourteenth century, for the kings of France (historical). 

- [Wikipedia: Fort Saint-André](https://fr.wikipedia.org/wiki/Fort_Saint-Andr%C3%A9_(Villeneuve-l%C3%A8s-Avignon))
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vue sur le château fort Saint André.JPG — Vi..Cult... — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_sur_le_ch%C3%A2teau_fort_Saint_Andr%C3%A9.JPG)
- [Villeneuve avignon fort entree 2.jpg — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Villeneuve_avignon_fort_entree_2.jpg)
- [Fort St Andre P1010390mod.jpg — JYB Devot — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fort_St_Andre_P1010390mod.jpg)
- [Villeneuve-lès-Avignon Fort saint André3.jpg — Jacquym — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Villeneuve-l%C3%A8s-Avignon_Fort_saint_Andr%C3%A93.jpg)
- [Fort Saint-André.JPG — ? — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fort_Saint-Andr%C3%A9.JPG)
- [Villeneuve-lès-Avignon by JM Rosier.JPG — Jean-Marc Rosier http://www.cjrosier.com + http://www.gordes-immobilie — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Villeneuve-l%C3%A8s-Avignon_by_JM_Rosier.JPG)
- [Villeneuve les avignon palais des papes depuis fort st andre.JPG — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Villeneuve_les_avignon_palais_des_papes_depuis_fort_st_andre.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.8009,43.9662]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Gate | about 37 by 19 m, walk at 68 m and merlons at 70.2 m above sea level, 21 m over the path | OpenStreetMap outline and IGN LiDAR HD |
| Round tower | 13.2 m across, walk at 76 m above sea level | IGN LiDAR HD |
| Wall | about 700 m round the hill, crest from 79 m in the west to 51 m in the east | OpenStreetMap line, IGN LiDAR HD and photographs |
| Ground | 73 m inside the western wall, 45 m at the eastern end | IGN LiDAR HD terrain |

Replaced provider ways: none. 

## Modelling choices and limits

y = 0 is the lowest ground at the eastern wall, 44 m above sea level, so the climb of the wall is kept. Trees hide parts of the crest in the height map; those heights are drawn between the clear places.

The slope outside the walls is a short bank of its own; in the 3D world the real hill stands there. The eastern wall stands on the edge of the rock. Gardens, most trees, ruins and small houses are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks fort-saint-andre-villeneuve`
- Focused test: `node --test src/peregrine/landmarks/top-cities/fort-saint-andre-villeneuve/fort-saint-andre-villeneuve.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids fort-saint-andre-villeneuve --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11,039 | 11 | 155,328 |
| far | 4,788 | 8 | 77,036 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
