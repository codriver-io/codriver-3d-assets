# Gare de Lille-Europe

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lille, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Lille-Europe, the 1994 high-speed station: two long glass halls under overhanging wave-shaped metal roofs on tubular struts, with a flat glass annex on the road side.

Architect: Jean-Marie Duthilleul (died November 2026) for SNCF, 1994, in the Euralille master plan by OMA.

- [Gare de Lille-Europe](https://fr.wikipedia.org/wiki/Gare_de_Lille-Europe)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lille - Gare Lille-Europe , Tours de Lille & Lilleurope.JPG — JÄNNICK Jérémy — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Lille_-_Gare_Lille-Europe_%2C_Tours_de_Lille_%26_Lilleurope.JPG)
- [Lille Europe (1).jpg — Remi Jouan — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_Europe_(1).jpg)
- [Tour de Lille 2.jpg — kallerna — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_de_Lille_2.jpg)
- [2006 - panoramio (99).jpg — Валерий Дед — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:2006_-_panoramio_(99).jpg)
- [LilleEurope4.jpg — Zolani — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:LilleEurope4.jpg)
- [Gare de Lille-Europe (2026-08-02)-7.jpg — Sneeuwvlakte — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lille-Europe_(2026-08-02)-7.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.0755, 50.6394]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

Terrain pad (Full 3D world): on the mapped outline; y=0 is the street at the doors of the north hall and at the annex (23.8 m in the app's ground, 22.8 m in the survey).

| Element | Dimension | Evidence |
| --- | --- | --- |
| Halls | 92 m and 150 m long, roof 48 m wide, crest 12.5 m, west eave 5.9 m | IGN LiDAR HD profiles |
| Annex | 52 x 25 m, 10 m | IGN LiDAR HD, mapped roof way 84942157 |
| Glazing and struts | mullions every 4.4 m, V struts every 12 m | estimated from photographs |
| Ground | roof heights above the street taken from the LiDAR site datum; the park to the west is lower in reality | IGN LiDAR HD |

Replaced provider objects: none. Ground rings cover the halls and annex except the strip under Tour de Lille's boot, which that model owns; the mapped station building parts whose centre is inside are replaced.

## Modelling choices and limits



Tracks, platforms, the road viaduct and the white-arched bridges, and Tour de Lille and Tour Lilleurope (separate) are left out; the roof is notched where Tour de Lille's core comes down. Station name and company signs are left out. Door positions are approximate.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-lille-europe`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-lille-europe/gare-lille-europe.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-lille-europe --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5954 | 9 | 96268 |
| far | 2212 | 6 | 42168 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
