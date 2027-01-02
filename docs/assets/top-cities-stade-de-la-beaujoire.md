# Stade de la Beaujoire

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nantes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The Nantes football ground: an oval bowl whose roof undulates from two low ends up to a tall western stand, with a green rim round the pitch, a white rim outside, yellow and green seats and raking concrete blades.

**Architect:** Berdj Agopyan, opened in 1984: a recent design.

- [Stade de la Beaujoire (Wikipédia)](https://fr.wikipedia.org/wiki/Stade_de_la_Beaujoire)
- [OSM mapped outline (way 27581749)](https://www.openstreetmap.org/way/27581749)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Stade de la Beaujoire.jpg — The original uploader was Pirmil at French Wikipedia. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_de_la_Beaujoire.jpg)
- [La Beaujoire en Septembre 2014.jpg — Passion-tango — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Beaujoire_en_Septembre_2014.jpg)
- [Stade de la Beaujoire, vue de la tribune présidentielle.jpg — Sylvain258 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_de_la_Beaujoire%2C_vue_de_la_tribune_pr%C3%A9sidentielle.jpg)
- [Ligue 2 (180218005).jpeg — Jean Pascal Hamida — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ligue_2_%28180218005%29.jpeg)
- [Mylène Farmer Nevermore 2023 - Stade de la Beaujoire (Nantes) - démontage (1).jpg — Skimel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Myl%C3%A8ne_Farmer_Nevermore_2023_-_Stade_de_la_Beaujoire_%28Nantes%29_-_d%C3%A9montage_%281%29.jpg)
- [Mylène Farmer Nevermore 2023 - Stade de la Beaujoire (Nantes) - démontage (3).jpg — Skimel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Myl%C3%A8ne_Farmer_Nevermore_2023_-_Stade_de_la_Beaujoire_%28Nantes%29_-_d%C3%A9montage_%283%29.jpg)
- [Match Football FC Nantes x RC Lens Stade Beaujoire - Nantes (FR44) - 2022-09-18 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Match_Football_FC_Nantes_x_RC_Lens_Stade_Beaujoire_-_Nantes_%28FR44%29_-_2022-09-18_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.52475, 47.25602]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof outline | 172 by 196 m | LiDAR surface and orthophoto |
| West stand roof | 34.2 m inside, 36.8 m outside | LiDAR 34 to 36.7 m |
| East stand roof | 24.2 m inside, 19.5 m outside | LiDAR 19.5 to 24.2 m |
| Ends | 15 to 16 m inside, 11 to 12 m outside | LiDAR the same |
| Opening | 85 by 158 m | LiDAR surface |

Replaced provider ways: 27581749.

## Modelling choices and limits

No free photograph shows the outside, so the blades below the roof follow the ones visible from the stands. The southern part of the west roof was under repair when the surface model was flown and is drawn like the northern part.

Club names, advertising, floodlights, screens, ticket booths and the training ground are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-de-la-beaujoire`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-de-la-beaujoire/stade-de-la-beaujoire.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-de-la-beaujoire --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4656 | 13 | 92560 |
| far | 1948 | 8 | 44976 |

**Cityscape: verified. Full 3D world: verified.**
