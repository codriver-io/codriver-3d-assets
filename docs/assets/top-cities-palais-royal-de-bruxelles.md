# Royal Palace of Brussels

Original procedural exterior, Brussels, Belgium, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Royal Palace of Brussels: a long neoclassical stone front with a columned portico and carved pediment below a square slate dome, two end pavilions with steep roofs, wings round three courts, and curved garden galleries.

**Architect:** Tilman-François Suys, 1820s; Alphonse Balat, 1860s to 1880s; front rebuilt by Henri Maquet, 1904 to 1913 (Maquet died in 1909; public domain).

- [Royal Palace of Brussels, Wikipedia](https://en.wikipedia.org/wiki/Royal_Palace_of_Brussels)
- [Wikipedia: Royal Palace of Brussels](https://en.wikipedia.org/wiki/Royal_Palace_of_Brussels)
- [Inventaire du patrimoine architectural, Brussels](https://monument.heritage.brussels/)
- [OSM mapped outline (relation 3299902)](https://www.openstreetmap.org/relation/3299902)
- [Digitaal Vlaanderen, DHMV II surface and terrain models and orthophotos (Modellicentie Gratis Hergebruik): heights and setting-out](https://www.vlaanderen.be/digitaal-vlaanderen/onze-oplossingen/earth-observation-data-science-eodas/het-digitaal-hoogtemodel/digitaal-hoogtemodel-vlaanderen-ii)
- [Central Pavillion.JPG — No machine-readable author provided. Carolus assumed (based on copyright claims) — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Central_Pavillion.JPG)
- [Bruxels April 2012-4.jpg — Alvesgaspar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxels_April_2012-4.jpg)
- [Brusel, královský palác.jpg — I would appreciate being notified if you use my work outside Wikimedia. More of  — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Brusel,_kr%C3%A1lovsk%C3%BD_pal%C3%A1c.jpg)
- [Brussel The Royal Palace - panoramio.jpg — Nikolai Karaneschev — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussel_The_Royal_Palace_-_panoramio.jpg)
- [Brussel Koninklijk paleis.jpg — Sally V — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussel_Koninklijk_paleis.jpg)
- [Belgique Palais Royal de Bruxelles.jpg — Anusha Shirly — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Belgique_Palais_Royal_de_Bruxelles.jpg)
- [Bruxelles - Palais Royal de Bruxelles (46385678045).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bruxelles_-_Palais_Royal_de_Bruxelles_(46385678045).jpg)
- [Brussel Koninklijk paleis.jpg — Sally V — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Brussel_Koninklijk_paleis.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.362137,50.841694]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main front | 136 m between the end pavilions | OSM relation 3299902 |
| Portico | 30 m wide pediment, balcony at 6.8 m | OSM; Flemish height model |
| Parapet | about 21 m; wing roofs 26 m | Flemish height model and photograph |
| End roofs | about 32 m | Flemish height model |
| Dome | about 38.5 m with its crown | Flemish height model |

Replaced mapped objects: relation 3299902. 

## Modelling choices and limits

The flagpoles are bare. The carved pediment is simplified to a few rounded forms.

The garden side and the courts are inferred from the aerial photograph and the height model. The part of the east annex past the edge of the height data is drawn at the height of the part next to it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-royal-de-bruxelles`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-royal-de-bruxelles/palais-royal-de-bruxelles.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-royal-de-bruxelles --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 37,570 | 10 | 467,732 |
| far | 8,841 | 4 | 91,156 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
