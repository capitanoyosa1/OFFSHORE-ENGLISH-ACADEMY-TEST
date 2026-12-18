# OEA — reconciliation of the reported 94 pending image assignments

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Decision

The historical 94-item summary is not reproducible against the current course source. It is superseded by the item-level reconciliation rebuilt from the current 16 course-data files, effective visual map, Git tree, master approval register and service-worker CORE.

## Current verified state

- **731 unique course terms**: 640 lesson vocabulary entries plus 91 module glossary entries.
- **602** have an approved image, an existing path and a service-worker CORE entry.
- **129** have no current approved map key.
- **0** broken mapped paths.
- **0** mapped routes use an unapproved, HOLD or REWORK image.
- The current itemized record is `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.csv`.

The previous CSV incorrectly listed 496 approved mappings and 231 missing keys. Source inspection found 184 mapping lines (143 unique normalized keys) placed inside the `meaningObserver` callback instead of the `TERM_IMAGES` object, which made the JavaScript invalid and the mappings inactive. These were restored to `TERM_IMAGES`; 83 restored keys match current course terms and 60 are legacy aliases. Six ineligible routes were removed. A further 16 terms were assigned unused approved images and one duplicate assignment was improved, producing the verified 593/138 split, followed by nine further approved unique assignments to reach 602/129.

## Excluded routes

The following routes were removed from the map and from service-worker CORE:
- `crew rank`, `rudder angle indicator`, `engine telegraph`, and `wheelhouse`: their referenced image paths are not listed as approved in the master register.
- `service due date` and `rest hour record`: their images were reopened as REWORK_PENDING after full-resolution review (embedded Spanish translation / unrelated project-status stamp).

`squat effect` remains REWORK_PENDING and is not mapped. The owner-confirmation HOLD for `professional-reference.png` remains separate.

## Approved asset use and duplicates

The 593 approved term routes use 501 unique image paths. There are 92 additional term uses across 80 repeated-path groups; the latest pass did not add repeated paths. The approved register contains 621 approved paths; 120 approved paths are not currently used by the 731 current term records.

## Protection and limitations

- All changes remain on `image-inventory-audit-2026-12-15`.
- Production `main` was not modified.
- Original image binaries were not deleted or overwritten.
- REWORK and HOLD remain separate and are not promoted.
- The historical 94-item split (78 no key, 11 broken, 5 unapproved) is not treated as closed because its item-level manifest was not recovered.
- The current 880 target is not certified: the present source files reconstruct 731 unique terms, not 880.
- Static repository checks do not prove browser rendering, PWA installation or offline reopening.

## Next action

Continue with the 129 terms lacking an approved map key. Use only clearly representative, unused approved assets; do not force semantic substitutions or reuse an image already assigned to another term. Keep unresolved terms pending new artwork or explicit rework.
