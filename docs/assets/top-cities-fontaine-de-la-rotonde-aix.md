# Fontaine de la Rotonde

Original procedural exterior, Place du Général-de-Gaulle, Aix-en-Provence, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The great fountain at the foot of the Cours Mirabeau: a 32 m basin, a stepped upper basin guarded by six pairs of lions, a fluted cast-iron bowl on a pier with dolphins, and three marble figures back to back at the top.

Architect: engineer Théophile de Tournadre, 1860; figures by Joseph-Marius Ramus (1805–1888), Louis-Félix Chabaud (1824–1902) and Hippolyte Ferrat (1822–1882). 

- [Wikipedia: Fontaine de la Rotonde](https://fr.wikipedia.org/wiki/Fontaine_de_la_Rotonde)
- [OSM mapped outline (way 1573412879)](https://www.openstreetmap.org/way/1573412879)
- [OSM mapped outline (way 232486870)](https://www.openstreetmap.org/way/232486870)
- [OSM mapped outline (way 519692029)](https://www.openstreetmap.org/way/519692029)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Fontaine de la Rotonde - Aix-en-Provence.JPG — Rainbow0413 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Fontaine_de_la_Rotonde_-_Aix-en-Provence.JPG)
- ["Aix ist die historische Hauptstadt der Provence". 20.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Aix_ist_die_historische_Hauptstadt_der_Provence%22._20.jpg)
- ["Aix ist die historische Hauptstadt der Provence". 21.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Aix_ist_die_historische_Hauptstadt_der_Provence%22._21.jpg)
- [Aix - Rotunda 1860.JPG — Ballista at en.wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_-_Rotunda_1860.JPG)
- [Aix en Provence Fontaine.jpg — ? — CC BY-SA 1.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence_Fontaine.jpg)
- [Aix en Provence, détail de la rothonde.JPG — Ketounette — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence,_d%C3%A9tail_de_la_rothonde.JPG)
- [Aix en Provence-FR-13-Fontaine Rotonde-01.jpg — François GOGLINS — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence-FR-13-Fontaine_Rotonde-01.jpg)
- [Aix en Provence-FR-13-Fontaine Rotonde-02.jpg — François GOGLINS — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence-FR-13-Fontaine_Rotonde-02.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.44556,43.52639]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Great basin | 32 m across, kerb 0.56 m | BD ORTHO, IGN LiDAR HD; 32 m in the cited article |
| Upper basin | 14.2 m across, wall top 1.96 m | IGN LiDAR HD |
| Bowl | 8 m across, rim 6.75 m | IGN LiDAR HD; 8 m in the cited article |
| Figures | top 11.2 m above the paving | scaled on photograph 9; the article gives 12 m overall |
| Lions | six pairs, 60° apart | BD ORTHO |

Replaced provider ways: 1573412879, 232486870, 519692029. 

## Modelling choices and limits

Twenty-six posts are estimated from photographs 1, 8 and 9.

The water jets are left out. Figures, lions, swans and dolphins are simplified volumes, not portraits of the sculptures; reliefs and masks are suggested. Shrubs are placed by rule in the planted ring.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks fontaine-de-la-rotonde-aix`
- Focused test: `node --test src/peregrine/landmarks/top-cities/fontaine-de-la-rotonde-aix/fontaine-de-la-rotonde-aix.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids fontaine-de-la-rotonde-aix --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16436 | 10 | 262000 |
| far | 4822 | 8 | 91552 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
