# Stade Vélodrome

Original procedural exterior, Marseille, France, France batch 2026-12-30.

## Identity and evidence

Marseille’s stadium under its 2014 roof: a white pleated membrane that rises in two great crests east and west and dips between them, a white skin folding over the rim and lifting into arches above dark louvred stands, blue and white seats, and the pitch open to the sky.

- [Stade Vélodrome](https://fr.wikipedia.org/wiki/Stade_V%C3%A9lodrome)
- [OSM mapped outline (way 258497433)](https://www.openstreetmap.org/way/258497433)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Stade Vélodrome 2013.JPG — Guiguilacagouille — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_V%C3%A9lodrome_2013.JPG)
- [2016 Marseille - Stade Vélodrome.jpg — Ladislaus Hoffner — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2016_Marseille_-_Stade_V%C3%A9lodrome.jpg)
- [Stade Vélodrome.jpg — Randy110912 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_V%C3%A9lodrome.jpg)
- [Stade Vélodrome 5.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_V%C3%A9lodrome_5.jpg)
- [Marseille - Stade Vélodrome (16232049040).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Stade_V%C3%A9lodrome_(16232049040).jpg)
- [Stade Vélodrome en novembre 2021 (2).jpg — Sophie P. — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_V%C3%A9lodrome_en_novembre_2021_(2).jpg)
- [Stade Vélodrome en novembre 2021 (5).jpg — Sophie P. — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_V%C3%A9lodrome_en_novembre_2021_(5).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3959, 43.26984492]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outer rim | 240 × 258 m | LiDAR, 48 sections |
| Roof top | 61 m published, 63.5 m on street level 11.2 m | published; LiDAR |
| Lowest rim | 25 m | LiDAR |
| Opening | 84 × 131 m | LiDAR |
| Pitch | 105 × 68 m, axis 157.5° | published; OSM and aerial photograph |

Replaced provider ways: 258497433, 346503284, 346504071, 346501086. The four mapped stands are owned, with one plain circle round them so that nothing generic stands on the pitch or concourse. The Orange Vélodrome shops and offices to the south stay as mapped.

## Modelling choices and limits

The roof is not a formula: it is a table of 24 measured sections, 7.5° apart, repeated over the second half because opposite sides agreed within about a metre. The hem of the outer skin was read from photographs against those heights.

The lettering in the seats, screens and the shops in the podium are left out. The roof lattice is one layer of bars. The pitch lies about 2 m below the street in reality and is drawn at street level so that the ground does not cover it. The western forecourt stands about 5 m higher than the eastern one; the podium covers that difference.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-velodrome-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-velodrome-marseille/stade-velodrome-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-velodrome-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11604 | 14 | 190440 |
| far | 3092 | 8 | 60760 |

**Cityscape: verified. Full 3D world: verified.**
