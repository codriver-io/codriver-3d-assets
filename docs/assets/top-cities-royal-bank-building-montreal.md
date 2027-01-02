# Royal Bank Building

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

The Royal Bank of Canada's 1928 head office at 360 Saint-Jacques: a rusticated limestone banking palace with tall arched windows and a colonnade, a sheer set-back tower, and an attic under a green pyramidal roof with an octagonal lantern.

Architect and year: York and Sawyer with Sumner Godfrey Davenport, completed 1928; all dead.

- [Royal Bank Building (Wikipédia)](https://fr.wikipedia.org/wiki/Tour_de_la_Banque_royale)
- [OSM mapped outline (way 38911498)](https://www.openstreetmap.org/way/38911498)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Royal Bank Tower 01.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Royal_Bank_Tower_01.jpg)
- [Royal Bank Tower 04.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Royal_Bank_Tower_04.JPG)
- [Banque Royale - 360 rue Saint-Jacques - Montreal - 04.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Banque_Royale_-_360_rue_Saint-Jacques_-_Montreal_-_04.jpg)
- [Tour Banque Royale, Montréal 02.jpg — Thomas1313 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Banque_Royale,_Montr%C3%A9al_02.jpg)
- [Banque Royale - 360 rue Saint-Jacques - Montreal - 07.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Banque_Royale_-_360_rue_Saint-Jacques_-_Montreal_-_07.JPG)
- [Royal Bank Tower 12.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Royal_Bank_Tower_12.JPG)
- [Desks and cubicles (Unsplash).jpg — Crew crew — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Desks_and_cubicles_(Unsplash).jpg)
- [L'Édifice de la Banque Royale.jpg — The Cosmonaut — CC BY-SA 2.5 ca; comparison only](https://commons.wikimedia.org/wiki/File:L%27%C3%89difice_de_la_Banque_Royale.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.55914, 45.50226]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Base block | 31 m, about 54 × 53 m | LiDAR; OSM outline w38911498 |
| Tower shaft | to 92 m, about 38 × 37 m | LiDAR; OSM building part |
| Attic | to 102.5 m, about 30 × 29 m | LiDAR |
| Pyramidal roof | 102.5 to 112 m | LiDAR |
| Lantern | to 121 m | LiDAR; English Wikipedia 121 m, 22 storeys |
| Windows | 8 bays on each tower face, 5 great arches on each base face | counted on photographs |

Replaced provider objects: 38911498.

## Modelling choices and limits

One rigid frame turned 29° to the mapped walls; the base follows the mapped outline, including its slightly skewed north-east side. Tower windows are real shallow openings, the base arches are recessed with bronze glazing bars and voussoir rings, and the base colonnade is free-standing in front of a recessed wall.

All four base faces are given the same composition; photographs show only some of them. Carved crests, heads and cornice dentils are suggested by plain blocks, and the rustication is drawn as raised courses on the base only.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks royal-bank-building-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/royal-bank-building-montreal/royal-bank-building-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids royal-bank-building-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18989 | 10 | 256224 |
| far | 3322 | 6 | 51416 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
