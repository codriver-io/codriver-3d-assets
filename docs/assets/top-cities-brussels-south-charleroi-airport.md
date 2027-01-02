# Brussels South Charleroi Airport

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Charleroi, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Charleroi's terminal 1: a very long low gallery glazed in a deep white frame, a set-back upper storey with its sunshade and long blank sign panel, the dark look-out cab hanging in front of that panel, the long thin entrance canopy on leaning steel struts between two timber pylons, and the white peaked tent roofs of the bus stands.

- [Brussels South Charleroi Airport (Wikipedia)](https://en.wikipedia.org/wiki/Brussels_South_Charleroi_Airport)
- [OSM mapped outline (way 98279899)](https://www.openstreetmap.org/way/98279899)
- [OSM mapped outline (way 1180008105)](https://www.openstreetmap.org/way/1180008105)
- [OSM mapped outline (way 1082912702)](https://www.openstreetmap.org/way/1082912702)
- [Service public de Wallonie, LiDAR surface and terrain models 2021-2022 and orthophotos, CC BY 4.0: heights and setting-out](https://geoportail.wallonie.be/)
- [Aérogare (terminal 1) de l'aéroport de Charleroi Bruxelles Sud.jpg — MisterQ — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9rogare_%28terminal_1%29_de_l'a%C3%A9roport_de_Charleroi_Bruxelles_Sud.jpg)
- [Charleroi Airport, 2018 (01).jpg — Draceane — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_Airport%2C_2018_%2801%29.jpg)
- [Aeroport de Charleroi Bruxelles Sud.jpg — Fernandopascullo — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeroport_de_Charleroi_Bruxelles_Sud.jpg)
- [Charleroi Airport 001.JPG — Demeester — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_Airport_001.JPG)
- [Charleroi Airport 002.JPG — Demeester — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_Airport_002.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.470318, 50.469569]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main hall roof | 10 m above the landside street | Walloon LiDAR surface at 190 m, forecourt ground at 180 m |
| Apron ground | 6 m below the street, not modelled | LiDAR terrain 174 m |
| Front gallery | 268 m long, 5.8 m above y=0 | Mapped outline and LiDAR |
| Landside gallery | 323 m long, 10.2 m | Mapped outline and LiDAR |
| Entrance canopy | about 126 x 20 m, 7 to 8 m high | Photograph; position approximate |
| Gate wing | 102 x 19 m, 5 m | Mapped outline and LiDAR |
| Sign panel | 57 m long, top 10.7 m | Photograph of 2018, measured against the gallery bays |
| Look-out cab | About 8 m wide, top 10.3 m | Photograph of 2018, measured against the gallery bays |
| Aerials | Top about 14 m | Photographs, estimate |

Replaced provider outlines: 98279899, 1180008105, 1082912702. Terminal 2, the car parks and neighbouring buildings keep their mapped outlines.

## Modelling choices and limits

The landside street is y=0, so the apron facade starts at the street level and loses its 6 m ground floor. The roof is modelled flat with its two raised roof lights, as measured; no large curved roof shows in the photographs or the surface model.

The apron lies 6 m below the street and the model stands at street level, so the apron front's ground floor, with its grey and orange cladding and gate doors, is left out. Lettering, logos and advertising are left out. The position and extent of the entrance canopy rest on one photograph and the mapped outline, not on a survey. The landside facade is schematic for lack of photographs. Terminal 2, the car parks and the remote control tower are left to the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks brussels-south-charleroi-airport`
- Focused test: `node --test src/peregrine/landmarks/top-cities/brussels-south-charleroi-airport/brussels-south-charleroi-airport.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids brussels-south-charleroi-airport --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8392 | 9 | 121780 |
| far | 1872 | 6 | 31828 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
