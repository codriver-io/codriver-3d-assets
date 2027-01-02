// Landmarks shown for viewing only (LICENSES.md, docs/adr/0004-landmark-licences.md). The one mark is the
// value of `license` in the catalog entry; manifests, GLBs, scripts, documentation and the site follow it.
export const VIEW_ONLY = 'LicenseRef-Codriver-View-Only';
export const VIEW_ONLY_NOTE = 'Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect.';
export const isViewOnly = (entry) => entry.license === VIEW_ONLY;

// The published catalog names no file of a view-only landmark (scripts/licenses.mjs#publicEntry), so the
// viewer puts the address together itself.
export const modelUrl = (entry, variant) => entry.model.assets[variant].url || `/models/${entry.kind}s/${entry.id}-${variant}.glb`;
