# ADR-0004: Landmark scripts follow their model, and some landmarks are shown for viewing only

- Status: Accepted (owner's decision)
- Date: 2027-01-02
- Related: [licences](../../LICENSES.md), [contributor product license](0003-contributor-product-license.md), [pipeline decision](0001-open-landmark-pipeline.md)

## Context

The collection's models were CC BY 4.0 and everything else MIT, the scripts that draw the models included. A script is the model in another form, so the two licences said different things about one work. And 180 landmarks added on 2 January 2027 have architects who are living, died less than 70 years ago or are not known, whose own rights in the building no licence of ours covers.

## Decision

1. **A landmark's script has the licence of its model, CC BY 4.0**, where Codriver is its only author. Viewer, build tools, shared helpers, builder skill and documentation stay MIT. Copies already taken under MIT stay MIT. An outside contributor's script stays MIT, as the contributor agreement says; that agreement is unchanged.
2. **The 180 landmarks are shown in the viewer and not offered for download**, and no licence is granted for them or their scripts. Their files stay in this public repository, because the viewer needs them, and the site does not claim otherwise. Landmarks published earlier stay as they are.
3. **One mark says it:** `license: "LicenseRef-Codriver-View-Only"` in the catalog entry. `pnpm build` writes the manifest, the GLB's metadata, the heads of the scripts, the note on the documentation page, the mark in the collection's table and the list in LICENSES.md from it, and publishes the catalog without the addresses of these landmarks' files. `scripts/licenses.test.mjs` and `pnpm check` fail where one of them disagrees.

## Consequences

- Marking or unmarking a landmark is one change in the catalog and a build.
- A new shared helper must be named in `scripts/licenses.mjs` and in LICENSES.md, or its licence would be that of a landmark.
- The mark is not a technical protection: whoever wants the files can take them from the viewer or from the repository.
