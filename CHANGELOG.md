# Changelog

## 0.2.0 — 2026-12-29

### Added

- Local CSV, tab-separated and single-sheet XLSX import with optional column headings, quoted fields and date validation.
- Review groups for duplicate entries, unmatched transactions and possible reversals. Search references and export filtered records across pages.
- Responsive transaction cards, a CSV template, fictional examples and a report showing net movement on each side.
- A Node.js regression suite and Chromium checks covering import, report downloads and mobile layouts. The Pages workflow publishes the app and example screenshots after verification.

### Changed

An original movement with a same-side reversal candidate stays out of suggested pairs. Earlier matching could still suggest the original deposit when a return was present.

## Initial snapshot — 2026-12-29

[Original source](https://github.com/firoj241997-fp/KhataMatch/commit/a4b84476ffdaa6af0755b4137d9873bf883f6cfa) included four-column paste, INR movement totals, a date window and basic tests.
