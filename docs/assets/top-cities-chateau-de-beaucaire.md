# Château de Beaucaire

Original procedural exterior, place Raimond-VII, Beaucaire, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Ruined royal castle on a cliff over Beaucaire: a tall keep on a triangular plan with a corbelled crown, a long crenellated curtain along the rock, a round tower to the north and a chapel with a twin-arched bell tower.

Architect: Eleventh to fourteenth century (historical); dismantled in 1632. 

- [Wikipedia: Château de Beaucaire](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Beaucaire_(Gard))
- [OSM mapped outline (way 130182421)](https://www.openstreetmap.org/way/130182421)
- [OSM mapped outline (way 130188149)](https://www.openstreetmap.org/way/130188149)
- [OSM mapped outline (way 130192319)](https://www.openstreetmap.org/way/130192319)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Chateau de Beaucaire donjon 1.JPG — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_de_Beaucaire_donjon_1.JPG)
- [Château de Beaucaire vue de tarascon.JPG — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Beaucaire_vue_de_tarascon.JPG)
- [Château de Beaucaire (Gard) vue côté Nord.jpg — Davidbascunana — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Beaucaire_(Gard)_vue_c%C3%B4t%C3%A9_Nord.jpg)
- [Beaucaire - Chateau 2.jpg — Véronique PAGNIER — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Beaucaire_-_Chateau_2.jpg)
- [Beaucaire - Chateau 3.jpg — Véronique PAGNIER — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Beaucaire_-_Chateau_3.jpg)
- [Chateau de Beaucaire porte 1.JPG — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_de_Beaucaire_porte_1.JPG)
- [Château de Beaucaire (Gard) chapelle saint louis 4.JPG — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Beaucaire_(Gard)_chapelle_saint_louis_4.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.645085,43.809752]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Keep | triangular plan about 14 by 14 by 10 m, merlons at about 74 m above sea level, 25 m over the court | OpenStreetMap outline and IGN LiDAR HD |
| Round tower | 7.4 m across, top at 57.9 m above sea level | OpenStreetMap outline and IGN LiDAR HD |
| Chapel | roof at 57 m, bell tower at about 64.5 m above sea level | IGN LiDAR HD |
| Great curtain | about 10 m over the court | scaled from photographs; the height map leaves free-standing walls out |
| Hill | court 48 to 49 m, cliff foot 12.5 m above sea level | IGN LiDAR HD |

Replaced provider ways: 130182421, 130188149, 130192319, 997565796, 997565797, 997251788. 

## Modelling choices and limits

y = 0 is the foot of the cliff, so the whole rock is kept. Free-standing walls are missing in the height map; their heights come from photographs scaled on the keep.

The hill is a simplified rock body of its own: in Cityscape it stands on the flat map, in the 3D world the real hill covers most of its park side. The western outer walls, the cistern, the park and its trees are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-beaucaire`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-beaucaire/chateau-de-beaucaire.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-beaucaire --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5,276 | 8 | 88,048 |
| far | 2,404 | 5 | 41,128 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
