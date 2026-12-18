# OEA — Semantic image replacements

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Replacements integrated

| Course term | Previous image | Replacement | Visual reason |
|---|---|---|---|
| Sound signal interval (Module 10, Lesson 5) | `assets/Términos/Modulo-10/Leccion-05/Vocabulary/sound-signal-interval.png` | `assets/Términos/_ALTERNATIVAS/Modulo-10/sound-signal-interval--alternativa-025.png` | The previous image depicted an attention hand signal, not an interval. The replacement shows a sound-signalling horn and a visible 2-minute interval timer. |
| Command endorsement (Module 15, Lesson 8) | `assets/Términos/Modulo-15/Leccion-08/Vocabulary/command-endorsement.png` | `assets/Términos/_ALTERNATIVAS/Modulo-15/command-endorsement--alternativa-051.png` | The replacement clearly depicts a command endorsement certificate, with the term legible and no personal data. |

## Verification

- Both replacement files exist in the TEST branch and were visually inspected from the committed image blobs.
- All occurrences of the previous paths were removed from `js/oea-visual-map.js`; each replacement is now referenced in both relevant map definitions.
- Both replacement assets were added to the service-worker `CORE` precache.
- The service-worker cache name was incremented so clients can install the updated cache.
- The Module 10 and Module 15 `IMAGE-REGISTER.csv` files were updated.
- The 731-term route audit was refreshed for these two terms.
- Original image files were preserved; no image source was deleted.

## Quality note

Both replacements are compact 300 × 200 illustrations. They are acceptable as vocabulary-learning visual cues because the named concept is directly represented. They are not technical reference documents or operational instructions.

## Remaining caution

This is static repository validation. A real Chrome/Android render and offline reopen test has not been performed in this pass. Other older assets were not changed unless an exact, semantically matching replacement was found; similar-looking but non-equivalent images were deliberately left untouched.
