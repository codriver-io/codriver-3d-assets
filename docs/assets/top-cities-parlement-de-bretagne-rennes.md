# Parlement de Bretagne

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The seventeenth-century parliament house: seven arched bays of white tufa over a brown granite ground floor, two pavilions with steep truncated slate roofs and gilded figures, a sundial attic over the door and a rectangular court behind.

**Architect:** Germain Gaultier and Salomon de Brosse, built 1618–1655.

- [Palais du Parlement de Bretagne (Wikipédia)](https://fr.wikipedia.org/wiki/Palais_du_Parlement_de_Bretagne)
- [OSM mapped outline (relation 4027)](https://www.openstreetmap.org/relation/4027)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [FRANCE Bretagne 35 Rennes Parlement de Bretagne 01.jpg — Calips — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:FRANCE_Bretagne_35_Rennes_Parlement_de_Bretagne_01.jpg)
- [FRANCE Bretagne 35 Rennes Parlement de Bretagne 02.jpg — Calips — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:FRANCE_Bretagne_35_Rennes_Parlement_de_Bretagne_02.jpg)
- [FRANCE Bretagne 35 Rennes Parlement de Bretagne 03.jpg — Calips — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:FRANCE_Bretagne_35_Rennes_Parlement_de_Bretagne_03.jpg)
- [Rennes - palais du Parlement de Bretagne 05.jpg — Fab5669 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_palais_du_Parlement_de_Bretagne_05.jpg)
- [Rennes - Parlement de Bretagne.jpg — Eusebius — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_Parlement_de_Bretagne.jpg)
- [Parlement de Bretagne Detail cadran solaire.JPG — Abujoy — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Parlement_de_Bretagne_Detail_cadran_solaire.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.67781, 48.11282]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Block | 63.4 by 62.3 m | OSM relation 4027 |
| Court | 25.9 by 19.1 m | OSM inner ring |
| Parapet | 16.8 m | LiDAR 16.5 to 17.6 m, photographs |
| Front ridge | 24.5 m | LiDAR 24.1 to 25.6 m |
| Side ridges | 26.1 m | LiDAR 25.8 to 26.4 m |
| Rear corner roofs | 29.8 m | LiDAR 30 to 32 m |

Replaced provider ways: r4027, 19609632.

## Modelling choices and limits

The gilded allegories are plain draped figures. The two tall roofs at the rear corners follow the surface model only, since no photograph shows them. Side and rear fronts repeat the pavilion bays.

Lettering, the sundial numerals, lamps, planting, carved trophies and the vaulted court gallery are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks parlement-de-bretagne-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/parlement-de-bretagne-rennes/parlement-de-bretagne-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids parlement-de-bretagne-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16749 | 11 | 216088 |
| far | 2418 | 8 | 40504 |

**Cityscape: verified. Full 3D world: verified.**
