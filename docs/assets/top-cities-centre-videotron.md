# Centre Vidéotron

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Québec City's arena of 2015: a white drift-shaped drum cut by two irregular ribbons of windows, under a shallow white dome, with a rectangular glazed entrance hall on its south-east side.

Architect and year: Populous with ABCP Architecture (François Moreau) and GLCRM & Associés, 2015; living firms, so the rights question is for the owner before publishing.

- [Centre Vidéotron (Wikipédia)](https://fr.wikipedia.org/wiki/Centre_Vid%C3%A9otron)
- [Wikipedia (fr)](https://fr.wikipedia.org/wiki/Centre_Vid%C3%A9otron)
- [Wikipedia (en)](https://en.wikipedia.org/wiki/Videotron_Centre)
- [Populous project page](https://populous.com/projects/videotron-centre)
- [OSM mapped outline (way 299757371)](https://www.openstreetmap.org/way/299757371)
- [OSM mapped outline (way 299757372)](https://www.openstreetmap.org/way/299757372)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Amphithéâtre de Québec - Juin 2014.JPG — Judicieux — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Amphith%C3%A9%C3%A2tre_de_Qu%C3%A9bec_-_Juin_2014.JPG)
- [Amphithéâtre de Québec Hiver 2014 - 2.jpg — Judicieux — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Amphith%C3%A9%C3%A2tre_de_Qu%C3%A9bec_Hiver_2014_-_2.jpg)
- [Centre Vidéotron - juin 2015.jpg — Judicieux — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Centre_Vid%C3%A9otron_-_juin_2015.jpg)
- [Centre Vidéotron - glace 1.jpg — Bouchecl — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Centre_Vid%C3%A9otron_-_glace_1.jpg)
- [Colisée Pepsi vu du Centre Vidéotron.jpg — Judicieux — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colis%C3%A9e_Pepsi_vu_du_Centre_Vid%C3%A9otron.jpg)
- [Les remparts de Quebec vs Les Cataractes de Shawinigan on Centre Videotron 03.jpg — Wilfredo Rodríguez (Wilfredor) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Les_remparts_de_Quebec_vs_Les_Cataractes_de_Shawinigan_on_Centre_Videotron_03.jpg)
- [Pretzels machine on Videotron Centre.jpg — Wilfredo Rodríguez (Wilfredor) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pretzels_machine_on_Videotron_Centre.jpg)
- [Centre Vidéotron.jpg — Cephas — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Centre_Vid%C3%A9otron.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.24814, 46.82903]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | about 160 x 154 m oval | LiDAR (HRDEM) radii every 10 degrees |
| Drum rim | 33 m above the plaza datum | LiDAR: level at 46.9 m all round |
| Dome apex | 40 m | LiDAR 54.3 m |
| Entrance hall | 16 m high, 82 m front | LiDAR 15-16 m, OSM w299757372, photo |
| Ribbon windows | about 15.5 m and 23 m | photo proportions |

Replaced provider objects: 299757371, 299757372.

## Modelling choices and limits

One continuous surface of revolution-like columns: the drum profile swells to mid-height and tucks in to a recessed dark base, the two ribbons are recessed into it and step in height, the lower skirt lifts in a wide dark mouth on the north-west. y=0 is the plaza level.

No sponsor name, logo or screen. The ground falls about 6 m to a sunken service side on the north, not modelled. Ribbon step positions are read from two photos and placed approximately; the back and south-west sides are inferred. The old Colisée, the brick stair tower and the exhibition halls next door are not included.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks centre-videotron`
- Focused test: `node --test src/peregrine/landmarks/top-cities/centre-videotron/centre-videotron.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids centre-videotron --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6463 | 8 | 106852 |
| far | 1921 | 8 | 43880 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
