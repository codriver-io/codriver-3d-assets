# Windsor Station

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

The Canadian Pacific's Romanesque Revival terminus and head office in rusticated grey Montreal limestone, with tiers of round-arched windows, a gabled porte-cochère, green copper turrets and a tall tower wing.

Architect and year: Bruce Price (1887–1889); enlarged by Edward Maxwell (1900–1903), W. S. Painter and Barott & Blackader (1910–1913), and Edward and W. S. Maxwell (tower wing); all dead.

- [Windsor Station (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_Windsor)
- [Windsor Station (Montreal), Wikipedia](https://en.wikipedia.org/wiki/Windsor_Station_(Montreal))
- [OSM mapped outline (relation 2998015)](https://www.openstreetmap.org/relation/2998015)
- [OSM mapped outline (way 1111887983)](https://www.openstreetmap.org/way/1111887983)
- [OSM mapped outline (way 1111887984)](https://www.openstreetmap.org/way/1111887984)
- [OSM mapped outline (way 1111887985)](https://www.openstreetmap.org/way/1111887985)
- [OSM mapped outline (way 1111887986)](https://www.openstreetmap.org/way/1111887986)
- [OSM mapped outline (way 1111887987)](https://www.openstreetmap.org/way/1111887987)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [A view of Windsor Station Montreal.JPG — Skeezix1000 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A_view_of_Windsor_Station_Montreal.JPG)
- [Gare Windsor 04.jpg — Jean Gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Windsor_04.jpg)
- [Gare Windsor 06.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Windsor_06.JPG)
- [Gare Windsor 13.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Windsor_13.JPG)
- [Gare Windsor 14.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Windsor_14.jpg)
- [Gare Windsor 18.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Windsor_18.JPG)
- [Chateau Windsor.JPG — Taylor C. Noakes — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_Windsor.JPG)
- [Estación de Windsor, Montreal, Canadá, 2017-08-11, DD 31.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Windsor,_Montreal,_Canad%C3%A1,_2017-08-11,_DD_31.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.56827, 45.49707]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | about 150 m along rue Peel, 100 m on the La Gauchetière side | OSM relation r2998015 |
| Eaves of the main wings | 22 m above the street | LiDAR (20–31 m above the sloping streets), one value on the flat map |
| Roof ridges | 29 m | LiDAR |
| Corbelled square tower | 38 m | LiDAR |
| Tower wing roof | about 63 m | LiDAR (64–66 m above the lower streets, 55 m above La Gauchetière) |
| Concourse glass roof | 13 m | LiDAR (about 11 m above La Gauchetière) |
| Ground fall | about 12 m from La Gauchetière to Saint-Antoine | LiDAR ground model |

Replaced provider objects: 2998015, 1111887983, 1111887984, 1111887985, 1111887986, 1111887987, 1111887988.

## Modelling choices and limits

One rigid frame turned 34.1° to the Peel façade. Real arched openings in the near model, separate flat panes in the far one. Four-arch porte-cochère with three gables, corner pavilions, turrets, the glazed concourse roof and the tower wing are modelled.

The real site falls about 12 m, so lower façades have extra storeys downhill. The model stands on one flat y=0 with a median terrain pad: eaves are one height (a compromise between the La Gauchetière and Saint-Antoine sides) and the porte-cochère stands at y=0. Bay counts and window sizes are read from photographs by proportion. The south-west side towards the Bell Centre is simplified. Stone carving, lettering and flags are omitted.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-windsor-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-windsor-montreal/gare-windsor-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-windsor-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 31309 | 9 | 398096 |
| far | 5677 | 5 | 83820 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
