# Cathédrale Saint-Pierre-et-Saint-Paul de Nantes

Original procedural exterior, Nantes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The white tufa west front with three splayed portals, red doors, openwork gables and two square towers with corner pinnacles; behind, a very tall nave, transept and choir with flying buttresses, pierced parapets and five radiating chapels.

**Architect:** Begun in 1434 by Guillaume de Dommartin and Mathelin Rodier; finished in 1891. Roof rebuilt in concrete after the fire of 1972.

- [Cathédrale Saint-Pierre-et-Saint-Paul de Nantes (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Pierre-et-Saint-Paul_de_Nantes)
- [OSM mapped outline (way 28379422)](https://www.openstreetmap.org/way/28379422)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Kathedrale von Nantes Hauptfassade.jpg — Gregor2806 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Kathedrale_von_Nantes_Hauptfassade.jpg)
- [Cathédrale Saint-Pierre de Nantes - façade.jpg — Eusebius — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Pierre_de_Nantes_-_fa%C3%A7ade.jpg)
- [Cathédrale Nantes arrière.JPG — No machine-readable author provided. Jibi44 assumed (based on copyright claims). — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Nantes_arri%C3%A8re.JPG)
- [Nantes Cathedral - HDR.jpg — Nicolas Raymond — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes_Cathedral_-_HDR.jpg)
- [Exterior of Cathédrale Saint-Pierre de Nantes 10.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_Cath%C3%A9drale_Saint-Pierre_de_Nantes_10.jpg)
- [Photo depuis la tour LU - 2022 - 007.jpg — François de Dijon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Photo_depuis_la_tour_LU_-_2022_-_007.jpg)
- [Cathédrale de Nantes.JPG — see file page — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Nantes.JPG)
- [Nantes cathedrale.JPG — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes_cathedrale.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.5502, 47.21837]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 109 m, nave 42 m wide with chapels | OSM way 28379422 |
| Towers | 53.4 m, pinnacles 62.6 m | LiDAR 51 to 55 m; published height 63 m |
| Roof ridge | 47.3 m | LiDAR 47 m |
| Parapet of the nave | 38 m | LiDAR 37.5 to 39 m |
| Aisles | 19 m, choir 20.4 m | LiDAR 18.5 to 21 m |
| Chapel roofs | 28 m | LiDAR 24 to 28 m |

Replaced provider ways: 28379422.

## Modelling choices and limits

The north side and the lower walls of the choir are hidden by trees and houses in the photographs, so their windows follow the bays of the south side.

Statues, carved arches, gargoyles, crockets and lettering are left out; the great window tracery is simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-de-nantes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-de-nantes/cathedrale-de-nantes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-de-nantes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17321 | 9 | 238784 |
| far | 4517 | 4 | 70140 |

**Cityscape: verified. Full 3D world: verified.**
