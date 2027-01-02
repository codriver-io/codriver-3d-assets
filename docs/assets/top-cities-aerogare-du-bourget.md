# Le Bourget historic terminal (1937)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Le Bourget, Paris region, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The 1937 terminal of Le Bourget airport, now the Musée de l'Air et de l'Espace: a 233 m bar with louvred glazing between concrete claustra, a bowed centre with a stone pylon of stacked figures, terraces and a small faceted control cab on the apron side, with the museum halls behind it as plain sheds.

Architect: Georges Labro (died 1981), 1937.

- [Musée de l'Air et de l'Espace](https://fr.wikipedia.org/wiki/Mus%C3%A9e_de_l'Air_et_de_l'Espace)
- [OSM mapped outline (way 81190183)](https://www.openstreetmap.org/way/81190183)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Panorama in the Musée de l'Air et de l'Espace - Terminal Entrance 2.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Panorama_in_the_Mus%C3%A9e_de_l'Air_et_de_l'Espace_-_Terminal_Entrance_2.jpg)
- [Old Terminal at the Le Bourget Airport.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Old_Terminal_at_the_Le_Bourget_Airport.jpg)
- [Viewing Platform on the Le Bourget Terminal 2.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Viewing_Platform_on_the_Le_Bourget_Terminal_2.jpg)
- [Old ATC on the Le Bourget Terminal.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Old_ATC_on_the_Le_Bourget_Terminal.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.4359392, 48.9484432]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

Terrain pad (Full 3D world): on the mapped outline; y=0 is the forecourt at the middle doors (45.2 m in the app's ground, 44.8 m in the survey).

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main bar | 233 x 18 m, eave 12.2 m, crown 13.2 m | IGN LiDAR HD profiles |
| Apron-side steps | 10.9, 7.2 and 4.1 m above the forecourt | IGN LiDAR HD |
| Centre | 42 m wide, 12.9 m; glazed roof 13.7 m; pylon 15.2 m | IGN LiDAR HD, aerial; pylon top estimated from photographs |
| Control cab | roof at 19.9 m over rounded terraces of 14, 9.6 and 6.4 m radius | IGN LiDAR HD; storey levels from photographs |
| Front openings | glazing 3.9 to 9.7 m, runs of about 15.5 m between claustra of 3.5 m | estimated from photographs |
| Museum halls | 94 m hall, eave 15.8 m, crown 16.7 m; second hall with two vaults of 14.7 m; link 3.5 m | IGN LiDAR HD profiles |

Replaced provider objects: way/81190183, way/81191118. The model owns both mapped outlines it stands in for (ways 81190183 and 81191118), the two museum halls included.

## Modelling choices and limits



The map draws the south-west half of the terminal and the two museum halls beyond it as one building, so the halls are part of this model: their heights are measured, their windows and roof lights are simplified. The museum's aircraft and the lettering on the façade are left out. The three figures on the pylon are suggested as faceted relief, not copied.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aerogare-du-bourget`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aerogare-du-bourget/aerogare-du-bourget.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aerogare-du-bourget --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9202 | 13 | 130992 |
| far | 1651 | 8 | 33304 |

**Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
