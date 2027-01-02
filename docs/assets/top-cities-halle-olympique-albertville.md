# Halle Olympique d’Albertville

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Albertville, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The ice hall built for figure skating and short track at the 1992 Winter Olympics. The model shows the roof in square fields at five levels, the blue tubular space frame that carries it from above, the four great corner legs and the slighter pairs on the long sides, each on a white ball foot, the white sheet walls over a sloping skirt, and the lower halls added beside it.

Architect: Jacques Kalisz, 1991 (named by one source only).

- [Wikipedia: La halle de glace Olympique](https://en.wikipedia.org/wiki/La_halle_de_glace_Olympique)
- [OSM mapped outline (89531407, 866066461, 1361227918)](https://www.openstreetmap.org/way/89531407)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [1992 Winter Olympics Albertville halle olympique 01.JPG — Rémih — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1992_Winter_Olympics_Albertville_halle_olympique_01.JPG)
- [1992 Winter Olympics Albertville halle olympique 02.JPG — Rémih — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1992_Winter_Olympics_Albertville_halle_olympique_02.JPG)
- [Mât du Théâtre des Cérémonies Halle olympique @ Conflans.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:M%C3%A2t_du_Th%C3%A9%C3%A2tre_des_C%C3%A9r%C3%A9monies_Halle_olympique_@_Conflans.jpg)
- [Halle olympique @ Conflans.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_olympique_@_Conflans.jpg)
- [Halle olympique @ Fort de Tamié.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_olympique_@_Fort_de_Tami%C3%A9.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.373952, 45.663633]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main hall | about 110 x 81 m, 25 m high | published; OpenStreetMap height |
| Grid of the roof | fields of 21 m, turned 9.6 degrees | measured on LiDAR |
| Roof levels | 25.0, 21.2, 20.0, 17.3 and 15.4 m, each with a slight fall | measured on LiDAR |
| Space frame | top nodes 21.4 to 22.1 m, feet 76 m from the centre | measured on LiDAR and aerial photograph |
| Low halls | 4 to 11 m | measured on LiDAR |
| Tube sizes and bracing |  | simplified from photographs |

Replaced provider ways: 89531407, 866066461, 1361227918. 

## Modelling choices and limits

The space frame is drawn with its main trusses, a lighter square grid and the legs; the real frame has about three times as many tubes. The hall is taken as identical after half a turn, as measured.

Only five photographs show it, all from a distance. The north leg is missing from the LiDAR and repeats the west one. Doors and windows of the low halls, added after the photographs, are guesses. The Olympic cauldron near the road, signs and rings are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks halle-olympique-albertville`
- Focused test: `node --test src/peregrine/landmarks/top-cities/halle-olympique-albertville/halle-olympique-albertville.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids halle-olympique-albertville --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,120 | 8 | 145,588 |
| far | 2,780 | 5 | 52,128 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
