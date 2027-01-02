# Casino de Deauville

Original procedural exterior, Deauville, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The white seaside casino of 1912: two round corner pavilions and a columned bow look over a flowered terrace to the sea, with tall arched windows all round under a balustrade with urns.

**Architect:** Georges Wybo (died 1943), 1912.

- [Casino de Deauville (Wikipédia)](https://fr.wikipedia.org/wiki/Casino_de_Deauville)
- [OSM mapped outline (way 63615054)](https://www.openstreetmap.org/way/63615054)
- [OSM mapped outline (way 63616601)](https://www.openstreetmap.org/way/63616601)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Casino of Deauville 2024.jpg — Derbrauni — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_of_Deauville_2024.jpg)
- [Casino of Deauville.jpg — Avi1111 dr. avishai teicher — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_of_Deauville.jpg)
- [Casino - Deauville - panoramio.jpg — minishooter — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_-_Deauville_-_panoramio.jpg)
- [Casino de Deauville2009.JPG — Hajotthu — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_de_Deauville2009.JPG)
- [Deauville-Casino-20120915.jpg — Daniel VILLAFRUELA. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Deauville-Casino-20120915.jpg)
- [Deauville 2008 PD 11.JPG — Kamel15 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Deauville_2008_PD_11.JPG)
- [Casino de Deauville.JPG — No machine-readable author provided. Arnaud 25 assumed (based on copyright claim — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Casino_de_Deauville.JPG)
- [France-000638 - Grand Casino (14974258481).jpg — Dennis G. Jarvis — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:France-000638_-_Grand_Casino_%2814974258481%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [0.06994, 49.3592]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Block | 82 by 84 m | OSM way 63615054 |
| Balustrade | 12.7 m | LiDAR 12.6 to 13 m |
| Corner pavilions | 13.3 m, 15.6 m across | LiDAR 12.8 to 13.2 m, OSM |
| Theatre roof | 17 m | LiDAR 16.2 to 17 m |
| Round hall | 16.6 to 17 m | LiDAR 16.6 m |
| Terrace | 3.6 m | LiDAR 3.3 m |

Replaced provider ways: 63614679, 63615054, 63616601.

## Modelling choices and limits

Planting on the terrace is reduced to a few boxes. The number of windows on the long sides is estimated from oblique photographs. The roof plant is simplified.

The casino name, flags, banners, shop signs, statues and furniture are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks casino-de-deauville`
- Focused test: `node --test src/peregrine/landmarks/top-cities/casino-de-deauville/casino-de-deauville.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids casino-de-deauville --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 21682 | 9 | 293956 |
| far | 3596 | 5 | 52768 |

**Cityscape: verified. Full 3D world: verified.**
