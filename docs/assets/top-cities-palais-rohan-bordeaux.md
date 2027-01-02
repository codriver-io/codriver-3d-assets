# Palais Rohan

Original procedural exterior, Bordeaux, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The former archbishop’s palace, Bordeaux’s town hall since 1835: a sober neoclassical block of fifteen bays with a curved clock pediment on its court and a triangular one on its garden, low wings, and an arcaded stone screen with a columned portal on Place Pey-Berland.

**Architect:** Joseph Étienne, then Richard-François Bonfin, 1771–1784 (public domain).

- [Palais Rohan, Wikipedia](https://fr.wikipedia.org/wiki/Palais_Rohan_(Bordeaux))
- [OSM mapped outline (relation 1203269)](https://www.openstreetmap.org/relation/1203269)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bordeaux Palais Rohan R02.jpg — Marc Ryckaert (MJJR) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Palais_Rohan_R02.jpg)
- [Façade arrière, palais Rohan Bordeaux.jpg — Symac / Sylvain Machefert — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_arri%C3%A8re,_palais_Rohan_Bordeaux.jpg)
- [Hotel de Ville, Bordeaux, July 2014 (02).JPG — Ardfern — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_de_Ville,_Bordeaux,_July_2014_(02).JPG)
- [00 2676 Hôtel de ville de Bordeaux (Palais Rohan).jpg — W. Bulach — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:00_2676_H%C3%B4tel_de_ville_de_Bordeaux_(Palais_Rohan).jpg)
- [Bordeaux Hôtel de Ville.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_H%C3%B4tel_de_Ville.jpg)
- [Bordeaux Palais Rohan 2024.jpg — Benreis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Palais_Rohan_2024.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.579437,44.837872]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 58 × 17 m; balustrade 19 m, roof ridge about 21 m | IGN LiDAR HD, BD ORTHO |
| Court | 47 × 41 m clear | LiDAR HD, BD ORTHO |
| Wings and screen | 8.1 m to the roof, 9.2 m to the balustrade; screen 5 m deep | LiDAR HD |
| Side pavilions | 11.6 m wide, eaves 9 m, ridges 12.4 m | LiDAR HD |
| Bays | 15 on both long fronts | counted on photographs |

Replaced mapped objects: relation 1203269. The annexe to the south-east and the museum wings in the garden are separate mapped buildings and stay in the base map.

## Modelling choices and limits

The screen’s arches are open, so the court is seen through them as it is on the square. The rings follow the surveyed walls; the mapped relation is listed for reference.

Storey heights, column spacing, chimney positions, the side pavilions’ windows and all colours are estimated from photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-rohan-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-rohan-bordeaux/palais-rohan-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-rohan-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20,808 | 8 | 271,480 |
| far | 3,244 | 6 | 47,432 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
