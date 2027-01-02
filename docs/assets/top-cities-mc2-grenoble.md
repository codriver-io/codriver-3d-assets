# MC2, Maison de la culture de Grenoble

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Grenoble, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The arts centre of Grenoble, built for the Olympic year 1968. The model shows its long white hull with a rounded prow on slender columns above a terrace, the black drum of the round theatre and the black stage tower on the roof, the window bands of the long sides, and the white north building joined to it by two glazed footbridges.

Architect: André Wogenscky, 1968; renovation and extension by Antoine Stinco, 2004.

- [Wikipedia: Maison de la culture de Grenoble](https://en.wikipedia.org/wiki/Maison_de_la_culture_de_Grenoble)
- [Carthalia, postcards of the Maison de la culture](https://andreas-praefcke.de/carthalia/france/f_grenoble_maison.htm)
- [OSM mapped outline (22981922, 23973760, 690693612, 690693614)](https://www.openstreetmap.org/way/22981922)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7337, 45.1723]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main building | 106 x 41 m, roof 17.5 m | OpenStreetMap outline and LiDAR |
| Drum | 40.8 x 32 m, wall 25.2 m, crown 26.8 m | measured on LiDAR |
| Stage tower | 16 x 40 m, 28.4 m | measured on LiDAR |
| Terrace | 4.2 m | measured on LiDAR |
| North building | 11.6 to 18.3 m | measured on LiDAR |
| Prow, columns and window bands |  | scaled from photographs of 1970 and 2016 |

Replaced provider ways: 22981922, 23973760, 690693612, 690693614. 

## Modelling choices and limits

The black boxes stand on a white hull, as on every picture from 1970 to 2016. The low annexe on the south and the roofs follow LiDAR as they are today.

Few open photographs exist. The south side follows postcards from around 1970, before the renovation of 2004, because no recent picture of it was found. The north and east sides of the north building are not pictured, so their window bands are simple guesses under measured roofs. The planted slopes round the terrace are drawn as long low steps, and lettering is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks mc2-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/mc2-grenoble/mc2-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids mc2-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11,887 | 13 | 152,872 |
| far | 1,271 | 8 | 29,284 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
