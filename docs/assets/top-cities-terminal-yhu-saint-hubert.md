# Terminal YHU, aéroport métropolitain de Montréal (Saint-Hubert)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Longueuil, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Passenger terminal opened in June 2026 at the Saint-Hubert airport: a long low hall with a teal glass frieze under a white band, stone-coloured entrance portals and one long canopy, and nine boarding bridges on the apron side.

Architect and year: Architect not found in the sources read; opened 15 June 2026. A new building: the owner decides about rights before publishing.

- [Aéroport métropolitain de Montréal (Wikipédia)](https://fr.wikipedia.org/wiki/A%C3%A9roport_m%C3%A9tropolitain_de_Montr%C3%A9al)
- [Narcity, visit of the terminal, with a photo of the landside front (viewed as a reference, not copied)](https://www.narcity.com/fr/aeroport-metropolitain-montreal-ouverture-2026)
- [Time Out Montréal, opening of the terminal](https://www.timeout.com/montreal/news/montreals-new-airport-is-officially-opening-on-monday-061226)
- [OSM mapped outline (way 1433546307)](https://www.openstreetmap.org/way/1433546307)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Montréal-Saint-Hubert Airport.jpg — https://www.flickr.com/people/husseinabdallah/ - abdallahh — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Montr%C3%A9al-Saint-Hubert_Airport.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.39934, 45.52081]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 272 m of front, 66 m deep, with a narrow gate arm to 343 m | OSM way 1433546307 |
| Heights | concourse 8.2 m, front hall 10.6 m, plant room 12.2 m | LiDAR of the half already built when it was flown; the other half taken as the same |
| Front | portals about 55 m apart, canopy, teal frieze, white band | proportions scaled from the press photo on the LiDAR height |
| Boarding bridges | nine, 32 m long | OSM ways 1446189117 to 1446189125 |

Replaced provider objects: 1433546307.

## Modelling choices and limits

The front a driver meets on arrival gets the detail: portals, columns, frieze, canopy with its hangers. The airport's old control tower stands far away and is not part of the model.

Only one outside photo of the front could be found; the apron side, the ends and the roof are typical, not photographed. Two of the four portals are placed by the measured spacing of the two in the photo. Name and logo are left out, and so are aircraft.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks terminal-yhu-saint-hubert`
- Focused test: `node --test src/peregrine/landmarks/top-cities/terminal-yhu-saint-hubert/terminal-yhu-saint-hubert.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids terminal-yhu-saint-hubert --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4056 | 8 | 68860 |
| far | 1830 | 7 | 38980 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
