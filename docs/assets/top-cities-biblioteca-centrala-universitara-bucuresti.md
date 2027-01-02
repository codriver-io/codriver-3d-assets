# Central University Library

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bucharest, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The former Royal Foundation of Carol I, now the Central University Library: a pale stone palace of 1893-1914 on Calea Victoriei, with a four-column portico and clock pediment between two concave wings, round corner towers and steep dark roofs with oval dormers.

Architect: Paul Gottereau (d. 1924), 1893-1895 and 1911-1914; rebuilt after the fire of 1989.

- [Central University Library, Bucharest](https://en.wikipedia.org/wiki/Central_University_Library_of_Bucharest)
- [OSM mapped outline (relation 19896250)](https://www.openstreetmap.org/relation/19896250)
- [(6) Bucuresti, Romania. Piata Palatului - Piata Revolutiei. Biblioteca Centrala Universitara - Fundatia Regala Carol I.jpg — Britchi Mirela — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:(6)_Bucuresti%2C_Romania._Piata_Palatului_-_Piata_Revolutiei._Biblioteca_Centrala_Universitara_-_Fundatia_Regala_Carol_I.jpg)
- [Biblioteca Centrală Universitară - Vedere Generala.jpg — Mihai Petre — CC BY-SA 3.0 ro; comparison only](https://commons.wikimedia.org/wiki/File:Biblioteca_Central%C4%83_Universitar%C4%83_-_Vedere_Generala.jpg)
- [Bucharest - Central University Library (28961848676).jpg — Ștefan Jurcă from Munich, Germany — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bucharest_-_Central_University_Library_(28961848676).jpg)
- [Bucuresti, Romania. BIBLIOTECA CENTRALA UNIVERSITARA.(B-II-m-B-18598)(17).jpg — Britchi Mirela — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bucuresti%2C_Romania._BIBLIOTECA_CENTRALA_UNIVERSITARA.(B-II-m-B-18598)(17).jpg)
- [Central University Library of Bucharest (11321192036).jpg — Jorge Láscar from Australia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Central_University_Library_of_Bucharest_(11321192036).jpg)
- [Palatul Fundaţiei Regale Carol I - 4.jpg — Mihai Petre — CC BY-SA 3.0 ro; comparison only](https://commons.wikimedia.org/wiki/File:Palatul_Funda%C5%A3iei_Regale_Carol_I_-_4.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [26.0968, 44.4394]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front with its two towers | 53.7 m | OSM mapped outline |
| Main cornice and parapet | 17.9 m and 20.3 m | estimated from a frontal photograph scaled on the mapped front |
| Central dome | 28.2 m, crest 32.2 m | estimated from the same photograph |
| Corner towers | 11.6 m across, parapet 17.9 m, tip 28.7 m | mapped outline; heights estimated |
| Rear blocks and extension | 13 to 18.5 m | estimated, poorly seen |

Replaced provider objects: relation/19896250. The model owns the library's mapped outline (relation 19896250), rear blocks included.

## Modelling choices and limits



There is no open height survey here: the plan is the mapped outline and the heights are estimated from photographs scaled on it. The rear blocks and the modern extension are plain, because no open photograph shows them well. Carved ornament is suggested, the lettering is left out, and the king's statue in the square stays with the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks biblioteca-centrala-universitara-bucuresti`
- Focused test: `node --test src/peregrine/landmarks/top-cities/biblioteca-centrala-universitara-bucuresti/biblioteca-centrala-universitara-bucuresti.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids biblioteca-centrala-universitara-bucuresti --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13660 | 9 | 182688 |
| far | 3622 | 5 | 51856 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
