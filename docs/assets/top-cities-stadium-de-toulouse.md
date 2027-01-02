# Stadium de Toulouse

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The Stadium de Toulouse on the Île du Ramier: an oval white concrete wall ringed by slender columns, a floating roof ring of small white membrane vaults over a single bowl of dark violet seats, a flat-roofed main stand that breaks the oval, a long grey screened building on the side of the training pitches, and lighting frames that lean in over the pitch.

Architect: Jean Montariol (1892 to 1966), stadium of 1937 to 1949; renovated for 1998 by Pierre Ferret, Francis Cardete and Gérard Huet, and for 2016 by Cardete Huet and Atelier Ferret (living, as far as known).

- [Stadium de Toulouse, Wikipedia (French)](https://fr.wikipedia.org/wiki/Stadium_de_Toulouse)
- [OSM mapped outline (way 534217395)](https://www.openstreetmap.org/way/534217395)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Stadium-Lory.jpg — Laurie Laberinto — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stadium-Lory.jpg)
- [StadiumToulouse3.JPG — Luc-Éric Manneville Lucio fr — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:StadiumToulouse3.JPG)
- [Aerial Toulouse 01.JPG — Caroline Léna Becker — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_Toulouse_01.JPG)
- [Aerial view of Stadium Toulouse.jpg — PierreSelim — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Stadium_Toulouse.jpg)
- [Overview Stadium September, 10 2011.jpg — Léna — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Overview_Stadium_September,_10_2011.jpg)
- [Piscine Nakache Stadium Toulouse 2015.jpg — Handelsgeselschaft — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Piscine_Nakache_Stadium_Toulouse_2015.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.4341,43.5831]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof ring outside | 217 × 147 m | LiDAR and orthophoto |
| Roof opening | 171 × 91 m | LiDAR and orthophoto |
| Roof ring height | 19.5 to 21.3 m | LiDAR |
| Main stand | 73 × 38 m, roof 19.1 to 20.2 m | LiDAR |
| Side building | 122 × 20 m, roof 13.9 m | LiDAR and OSM way 534217395 |
| Corner lighting frames | tops 30 to 36 m | LiDAR |
| Outer wall | about 13.4 m, 52 bays | photographs, scaled on the measured roof |

Replaced provider ways: 534217395. 

## Modelling choices and limits

The real pitch lies about 1.3 m below the ground outside. The model keeps it just above ground level and starts the seating a little higher, so that nothing sinks below the map.

Seats are drawn as rows with aisles, not one by one. Advertising, club letters, screens, goals and fences are left out. No close photograph of the forecourt side of the main stand was found, so its windows, canopy and front bay are approximate inside measured limits.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stadium-de-toulouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stadium-de-toulouse/stadium-de-toulouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stadium-de-toulouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20136 | 11 | 299668 |
| far | 6432 | 7 | 101128 |

**Cityscape: verified. Full 3D world: verified.**
