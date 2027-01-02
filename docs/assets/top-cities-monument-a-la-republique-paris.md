# Monument à la République

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The monument of the place de la République (Léopold and François-Charles Morice, 1883): a bronze Marianne raising an olive branch on a tall stone drum, with Liberty, Equality and Fraternity seated round it, twelve bronze scenes and a lion guarding the ballot urn.

Léopold Morice (1843–1899), sculptor, and François-Charles Morice (1848–1908), architect; inaugurated 1883.

- [Monument à la République (Paris), Wikipedia (dates, authors, dimensions)](https://fr.wikipedia.org/wiki/Monument_%C3%A0_la_R%C3%A9publique_(Paris))
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Monument à la République (39).jpg — L-BBE — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_%C3%A0_la_R%C3%A9publique_(39).jpg)
- [Paris, République (24150910511).jpg — Jeanne Menjoulet from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_R%C3%A9publique_(24150910511).jpg)
- [Paris, République (24233458575).jpg — Jeanne Menjoulet from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_R%C3%A9publique_(24233458575).jpg)
- [Monument à la République (34023633873).jpg — Dale Cruse from San Francisco, CA, USA — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_%C3%A0_la_R%C3%A9publique_(34023633873).jpg)
- [Monument à la République (40731563363).jpg — Guillaume Baviere from Stockholm, Sweden — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_%C3%A0_la_R%C3%A9publique_(40731563363).jpg)
- [Monument République - Paris III (FR75) - 2021-06-01 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_R%C3%A9publique_-_Paris_III_(FR75)_-_2021-06-01_-_2.jpg)
- [Monument République - Paris III (FR75) - 2022-12-17 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_R%C3%A9publique_-_Paris_III_(FR75)_-_2022-12-17_-_1.jpg)
- [Monument République - Paris III (FR75) - 2024-04-13 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_R%C3%A9publique_-_Paris_III_(FR75)_-_2024-04-13_-_1.jpg)
- [Monument à la République vandalisé, 30 juin 2024 4.jpg — Artvill — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_%C3%A0_la_R%C3%A9publique_vandalis%C3%A9,_30_juin_2024_4.jpg)
- [Monument à la République during Pride 2023.jpg — Jaykaum — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_%C3%A0_la_R%C3%A9publique_during_Pride_2023.jpg)
- [Monument République - Paris III (FR75) - 2026-05-30 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_R%C3%A9publique_-_Paris_III_(FR75)_-_2026-05-30_-_2.jpg)
- [Monument a la République 03.jpg — HJ Mitchell — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_a_la_R%C3%A9publique_03.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.363834,48.867504]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Statue | 9.5 m with the raised arm | published dimensions |
| Pedestal | 15.5 m | published dimensions |
| Drum | about 14 m across, on a 20 m step | LiDAR and aerial photograph |

Circle fitted to the round step seen in the IGN aerial photograph; the monument is not mapped as a building.: none. 

## Modelling choices and limits

The statue faces across the short side of the square, as in life; its raised branch and the seated group are kept in the far model so the outline stays right.

Faces, drapery and the twelve reliefs are simplified. Inscriptions, graffiti and the flat water mirror of the square are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks monument-a-la-republique-paris`
- Focused test: `node --test src/peregrine/landmarks/top-cities/monument-a-la-republique-paris/monument-a-la-republique-paris.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids monument-a-la-republique-paris --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5582 | 5 | 93732 |
| far | 1797 | 2 | 33904 |

**Cityscape: verified. Full 3D world: verified.**
