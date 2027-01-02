# Hôtel de Ville de Rennes

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The town hall of 1743: two slate-roofed pavilions of granite and pale limestone joined by concave wings to a round clock tower with an open belfry, a dark bulb and a gilded spire, above the niche left empty since its royal statue was destroyed.

**Architect:** Jacques Gabriel, built 1734–1743 (died in 1742); north wing restored after the fire of 1910 by Emmanuel Le Ray (died in 1936).

- [Hôtel de ville de Rennes (Wikipédia)](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Rennes)
- [OSM mapped outline (way 19609634)](https://www.openstreetmap.org/way/19609634)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Façade de l'hôtel de ville, Rennes, France.jpg — Édouard Hue (User:EdouardHue) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_l'h%C3%B4tel_de_ville%2C_Rennes%2C_France.jpg)
- [Mairie de Rennes clocher.jpg — Julien Joly — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Mairie_de_Rennes_clocher.jpg)
- [Mairie de Rennes - clocher.jpg — Julien Joly — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Mairie_de_Rennes_-_clocher.jpg)
- [Mairie de Rennes vue clocher.jpg — Julien Joly — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Mairie_de_Rennes_vue_clocher.jpg)
- [Rennes-tram-hdv.jpg — Unknown authorUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Rennes-tram-hdv.jpg)
- [Rennes.Hôtel de Ville.jpg — AnonymousUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Rennes.H%C3%B4tel_de_Ville.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.68015, 48.11145]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole length | 83 m | OSM way 19609634 |
| Eaves | 16.2 m | LiDAR 16 to 16.5 m |
| Pavilion ridges | 23.9 m | LiDAR 23.5 to 24.6 m |
| Clock stage | 28.6 m | LiDAR 28.5 to 29.6 m |
| Belfry | 36.6 m | LiDAR 36.5 to 37.4 m |
| Spire | 49 m | LiDAR 48.4 m, photographs |

Replaced provider ways: 19609634.

## Modelling choices and limits

Only the dial over the square is modelled. The rear and side fronts repeat the rhythm of the street front, since the photographs show only the square side.

Flags, lettering, lamps, the access ramp and the rear details of the courtyard are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-de-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-de-rennes/hotel-de-ville-de-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-de-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23766 | 12 | 301396 |
| far | 4771 | 8 | 65324 |

**Cityscape: verified. Full 3D world: verified.**
