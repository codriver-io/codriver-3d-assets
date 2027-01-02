# Brussels-South station (Bruxelles-Midi)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Brussels-South's post-war yellow-brick front on Avenue Fonsny: the canopy pavilion with its glass-brick window and flagpoles where the trams turn under the station, the stepped six-storey corner block, the long block with its tall bowed stair bay of glass brick over a grey stone base, the high post-office slab under its dark overhanging lid with a curtain wall and grey end panel, and the lower southern wings.

Architect: Adrien Blomme (died 1940), Yvan Blomme and Fernand Petit (years of death not found), built 1939 to 1954. The owner decides about rights before publication.

- [Brussels-South railway station (Wikipedia)](https://en.wikipedia.org/wiki/Brussels-South_railway_station)
- [OSM mapped outline (way 1025503540)](https://www.openstreetmap.org/way/1025503540)
- [OSM mapped outline (way 264074907)](https://www.openstreetmap.org/way/264074907)
- [OSM mapped outline (way 1025503539)](https://www.openstreetmap.org/way/1025503539)
- [OSM mapped outline (way 1184375343)](https://www.openstreetmap.org/way/1184375343)
- [Digitaal Hoogtemodel Vlaanderen II (1 m surface and terrain models) and orthophotos, Digitaal Vlaanderen, model licence for free reuse (Modellicentie voor gratis hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-diensten-en-platformen/digitaal-hoogtemodel-vlaanderen)
- [20160216 Gare du Midi Avenue Fonsny.JPG — Jacquesverlaeken — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20160216_Gare_du_Midi_Avenue_Fonsny.JPG)
- [Brussels-South railway station - panoramio.jpg — Николай Максимович — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussels-South_railway_station_-_panoramio.jpg)
- [Brussel Zuid foto7 2.jpg — Jaronax — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussel_Zuid_foto7_2.jpg)
- [BrusselZuid.jpg — Skaldis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:BrusselZuid.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.337006, 50.835157]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Street front | about 370 m, facing south-east | Mapped outlines |
| Canopy pavilion | 12 m, canopy at 5 m | DHMV II and photograph |
| Corner block | 24.5 m | DHMV II |
| Long block | 28.5 m, stair tower 32 m | DHMV II and photograph |
| Post-office slab (Tri Postal) | 36 m | DHMV II |
| Southern wings | 16 to 26 m | DHMV II |

Replaced provider outlines: 1025503540, 264074907, 1025503539, 1184375343. The South Tower, the train-hall roofs and the north-west blocks keep their mapped outlines.

## Modelling choices and limits

One straight street line fitted to the mapped outlines; storeys and window rhythm follow the photographs; the slab's curtain wall is shown with fins and floor bands.

Lettering, logos and banners are left out. No clock or clock tower could be found in the available photographs, so none is modelled. The Eurostar entrance and the large office block on the north-west side of the tracks, the train-hall roofs and the viaduct are left to the map. Rear facades are schematic.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-bruxelles-midi`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-bruxelles-midi/gare-de-bruxelles-midi.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-bruxelles-midi --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18724 | 10 | 242468 |
| far | 2834 | 7 | 39856 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
