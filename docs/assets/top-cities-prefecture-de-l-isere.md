# Préfecture de l'Isère

Original procedural exterior, Grenoble, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The prefecture of Isère on Place de Verdun in Grenoble. The model shows its long front between two forward pavilions, the middle bays with a balcony and the arms of the state under a round pediment, the busts between the first-floor windows, steep slate roofs with stone dormers and tall chimneys, and on each side a low wing with an arched gate that leads to a three-storey corner pavilion.

Architect: Charles-Auguste Questel, 1861-1866.

- [Wikipedia: Hôtel de préfecture de l'Isère](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_pr%C3%A9fecture_de_l%27Is%C3%A8re)
- [OSM mapped outline (r53331)](https://www.openstreetmap.org/relation/53331)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Prefecture Isère Grenoble.JPG — Rémih — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Prefecture_Is%C3%A8re_Grenoble.JPG)
- [Prefecture Isère Grenoble2.jpg — Rémih — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Prefecture_Is%C3%A8re_Grenoble2.jpg)
- [Grenoble - Prefecture.jpg — Christophe.Finot — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_Prefecture.jpg)
- [GRENOBLE19.JPG — simdaperce — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:GRENOBLE19.JPG)
- [Préfecture de l'Isère.JPG — Milky — FAL; comparison only](https://commons.wikimedia.org/wiki/File:Pr%C3%A9fecture_de_l%27Is%C3%A8re.JPG)
- [Préfecture de l'Isère 2.JPG — Milky — FAL; comparison only](https://commons.wikimedia.org/wiki/File:Pr%C3%A9fecture_de_l%27Is%C3%A8re_2.JPG)
- [Préfecture de l'Isère - 2011.JPG — Matthieu Riegler English : This photo has been taken by Matthieu Riegler (User:Kyro) and released under the li — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pr%C3%A9fecture_de_l%27Is%C3%A8re_-_2011.JPG)
- [Edificio de la prefectura de Isère en Grenoble.jpg — Paul 14 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edificio_de_la_prefectura_de_Is%C3%A8re_en_Grenoble.jpg)
- [Hôtel de la Prefecture depuis la rue Général Marchand.jpg — JPC38 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_la_Prefecture_depuis_la_rue_G%C3%A9n%C3%A9ral_Marchand.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7325, 45.1883]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole front | 134 m between the corner pavilions | measured on LiDAR |
| Main building | 66.6 m long, ridges 22.4 m, chimneys 24.1 m | measured on LiDAR |
| Main cornice | 14.75 m | frontal photograph set against the LiDAR width and ridge |
| Gate wings | 8.7 m, gate pavilions 9.9 m | measured on LiDAR |
| Corner pavilions | flat top 17.5 m | measured on LiDAR |
| Windows, orders and dormers |  | scaled from the frontal photograph |

Replaced provider ways: r53331. 

## Modelling choices and limits

The later office wings behind the east side belong to the same building on the map, so they are included as plain flat-roofed blocks.

No photograph shows the garden front or the outer sides, so they repeat the bays of the front. The office wings have a generic pattern of window strips. Statues, busts and arms are simplified, and flags and lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks prefecture-de-l-isere`
- Focused test: `node --test src/peregrine/landmarks/top-cities/prefecture-de-l-isere/prefecture-de-l-isere.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids prefecture-de-l-isere --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 28,796 | 13 | 389,720 |
| far | 5,900 | 6 | 81,568 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
