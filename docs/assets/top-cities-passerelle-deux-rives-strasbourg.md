# Passerelle des Deux Rives

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strasbourg, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The footbridge and cycle bridge between the two banks of the Jardin des Deux Rives: one deck arched in elevation, one curved in plan, meeting on a platform over the middle of the Rhine, both hung by fans of cables from a white A-shaped mast near each bank.

**Architect:** Marc Mimram (architect and engineer, living), 2004.

- [Passerelle des Deux Rives, Wikipedia](https://fr.wikipedia.org/wiki/Passerelle_des_Deux_Rives)
- [Marc Mimram, project page (span 180 m, high walkway 400 m, arch 265 m)](https://www.mimram.com/en/projects/passerelle-des-deux-rives/info)
- [OSM mapped outline (way 721585494)](https://www.openstreetmap.org/way/721585494)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Kehl Fussgaengerbruecke.jpg — AlterVista — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Kehl_Fussgaengerbruecke.jpg)
- [Kehl Blick auf Strassburg.jpg — Uwe Barghaan — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Kehl_Blick_auf_Strassburg.jpg)
- [Kehl, Germany - panoramio - georama (4).jpg — georama — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Kehl,_Germany_-_panoramio_-_georama_(4).jpg)
- [Architectural very impressive this footbridge across the Rhine river^ Even my wife is enthousiastic - panoramio.jpg — Henk Monster — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Architectural_very_impressive_this_footbridge_across_the_Rhine_river%5E_Even_my_wife_is_enthousiastic_-_panoramio.jpg)
- [La passerelle Mimram - Passerelle des Deux Rives - Brücke der zwei Ufer photo6.jpg — Sami Mlouhi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_passerelle_Mimram_-_Passerelle_des_Deux_Rives_-_Br%C3%BCcke_der_zwei_Ufer_photo6.jpg)
- [06-2023, Kehl 12.jpg — sergei.gussev — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:06-2023,_Kehl_12.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.80362,48.56919]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Span between mast piers | 180 m | Mimram: 180 m (Structurae 177 m, another source 185 m); piers read on BD ORTHO |
| Curved deck | about 395 m long, 20.5 m out from the arched one at mid-river, 11.1 m high there | OSM ways 264964653 and 159545803; LiDAR HD |
| Arched deck | 273 m from stair foot to stair foot, 11.4 m high (14 m above the water) | OSM way 217931544; LiDAR HD parabola; Mimram: arch 265 m |
| Masts | 40 m to the head, finial 42 m, above the bank | estimated from side photographs and the cable slopes in LiDAR (between 36 and 50 m by method) |
| Deck widths | 4.4 m and 3.8 m | estimated from BD ORTHO |

Replaced mapped objects: way 721585494. Garden ramps beyond the deck ends are left to the base map.

## Modelling choices and limits

y=0 is the bank (138.3 m NGF); the two river piers reach down to the water 2.6 m below. In Full 3D world both banks are held at that level under the abutments and props, and the river 1.5 m lower round each mast pier, where the open terrain is too low. Cables are doubled per tie beam and thinned in the far model.

Estimated: mast height and leg spread, cable count, the tie beams, bank props and deck widths. LiDAR does not record the thin masts, and no source read gives their height. No road: pedestrians and cycles only.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks passerelle-deux-rives-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/passerelle-deux-rives-strasbourg/passerelle-deux-rives-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids passerelle-deux-rives-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15460 | 10 | 228668 |
| far | 3456 | 6 | 62704 |

**Cityscape: not tested. Full 3D world: not tested.**
