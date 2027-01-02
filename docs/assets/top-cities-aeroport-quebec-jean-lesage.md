# Aéroport international Jean-Lesage

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Passenger terminal of Québec City Jean Lesage International Airport: a long glazed hall with a north-east pier and boarding bridges, the landside canopies, and the control tower beside the forecourt.

Architect and year: Not established by the sources read (modernisation 2006–2008, extension 2011–2019); living firms likely, so the owner decides about rights before publishing.

- [Aéroport international Jean-Lesage (Wikipédia)](https://fr.wikipedia.org/wiki/A%C3%A9roport_international_Jean-Lesage_de_Qu%C3%A9bec)
- [Wikipedia (en)](https://en.wikipedia.org/wiki/Qu%C3%A9bec_City_Jean_Lesage_International_Airport)
- [Wikipedia (fr)](https://fr.wikipedia.org/wiki/A%C3%A9roport_international_Jean-Lesage_de_Qu%C3%A9bec)
- [OSM mapped outline (way 27924249)](https://www.openstreetmap.org/way/27924249)
- [OSM mapped outline (way 301560009)](https://www.openstreetmap.org/way/301560009)
- [OSM mapped outline (way 373710947)](https://www.openstreetmap.org/way/373710947)
- [OSM mapped outline (way 1358270834)](https://www.openstreetmap.org/way/1358270834)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Jean Lesage Airport 2.jpg — Harfang — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Jean_Lesage_Airport_2.jpg)
- [Aéroport Jean Lesage2.jpg — Harfang — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Jean_Lesage2.jpg)
- [The Tempest 21336.jpg — Phylyp — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:The_Tempest_21336.jpg)
- [Aeropuerto de Quebec 2.jpg — LBM1948 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeropuerto_de_Quebec_2.jpg)
- [Aeropuerto de Quebec 1.jpg — LBM1948 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeropuerto_de_Quebec_1.jpg)
- [Aeropuerto de Quebec 3.jpg — LBM1948 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeropuerto_de_Quebec_3.jpg)
- [YQB (47631330641).jpg — Andrew Scheer — CC0; comparison only](https://commons.wikimedia.org/wiki/File:YQB_(47631330641).jpg)
- [YQB (32646941127).jpg — Richard Eriksson from Toronto, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:YQB_(32646941127).jpg)
- [N756YX EMBRAER 175 United express in Quebec International Airport.jpg — Wilfredo Rodríguez (Wilfredor) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:N756YX_EMBRAER_175_United_express_in_Quebec_International_Airport.jpg)
- [Diversity of trafic in CYQB.jpg — Zavierpl — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Diversity_of_trafic_in_CYQB.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.38319, 46.79228]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal outline | about 213 × 443 m | OSM w27924249 |
| Hall roofs | 12 m landside, 15–17 m airside and central | LiDAR |
| North-east pier | about 22 m wide, 15 m high | LiDAR |
| Control tower | 43 m, cab about 15 m across | LiDAR |
| Front canopy | 5 m high | LiDAR |

Replaced provider objects: 27924249, 301560009, 373710947, 1358270834.

## Modelling choices and limits

Roof levels cut into zones read off the LiDAR; landside faces in frosted glass over a dark ground floor with a canopy, airside faces in clear curtain wall over a concrete base with a white eave. y=0 is the apron and forecourt level (the ground is flat within 1 m).

No lettering, screens, airline names, aircraft, parking structure or hotel. The control tower's shaft and cab are inferred from its LiDAR outline and height: no free photo of it was found. Boarding bridges are drawn in the position OSM maps them. The airside and pier glazing rhythm is typical, from one photo of one face.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-quebec-jean-lesage`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-quebec-jean-lesage/aeroport-quebec-jean-lesage.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-quebec-jean-lesage --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5554 | 9 | 80116 |
| far | 3134 | 7 | 52300 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
