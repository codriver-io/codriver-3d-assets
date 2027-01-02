# Aéroport de Rennes-Bretagne

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Jacques-de-la-Lande, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The passenger terminal: two square halls under broad metal roofs that bow down towards the outer corners, green glazing below and louvred clerestories above, joined by a lower white link facing the apron.

- [Aéroport de Rennes-Bretagne (Wikipédia)](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Rennes-Bretagne)
- [OSM mapped outline (way 96480519)](https://www.openstreetmap.org/way/96480519)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport de Rennes - Saint-Jacques - tours de contrôle.JPG — Serge Ottaviani — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Rennes_-_Saint-Jacques_-_tours_de_contr%C3%B4le.JPG)
- [AeroportdeRennes.jpg — Strot — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:AeroportdeRennes.jpg)
- [L'aeroport de rennes st jacques - panoramio.jpg — chisloup — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L'aeroport_de_rennes_st_jacques_-_panoramio.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.72602, 48.06833]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal | 122 by 42 m | OSM way 96480519 |
| Hall roofs | 12.45 m at the middle, 9 and 7.4 m at the outer corners | LiDAR 12.5, 9.1 and 7.5 m |
| Link | 7.5 m, rooflights 8.4 m | LiDAR 7 to 8.8 m |
| Road canopy | 4.8 m | LiDAR 4.5 to 4.8 m |

Replaced provider ways: 96480519.

## Modelling choices and limits

Glazing bars and the braces of the clerestory are regular suggestions after the two close photographs. The end walls are plain glass.

The airport name, airlines, aircraft, vehicles, planting and the control tower, which stands more than 100 m away, are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-de-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-de-rennes/aeroport-de-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-de-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3070 | 7 | 55440 |
| far | 724 | 4 | 18604 |

**Cityscape: verified. Full 3D world: verified.**
