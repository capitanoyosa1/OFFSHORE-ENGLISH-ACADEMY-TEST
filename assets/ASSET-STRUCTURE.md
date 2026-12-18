# OFFSHORE ENGLISH ACADEMY — Asset structure

This inventory applies to branch `image-inventory-audit-2026-12-15`.

## Folders
- `portada/`: main cover image.
- `modulos/Modulo-01` through `Modulo-16`: one module photo per module.
- `assistant/instructores/`: reserved for 10 approved instructor images in distinct shipboard areas.
- `assistant/felicitaciones/`: congratulations artwork.
- `Términos/Modulo-01` through `Modulo-16`:
  - `Vocabulary-principal/`: module glossary images and `IMAGE-REGISTER.csv`.
  - `Leccion-01/Vocabulary/` through `Leccion-08/Vocabulary/`: lesson vocabulary images and `IMAGE-REGISTER.csv`.

## Inventory status
- Cover photos placed: 1.
- Module photos placed: 16 of 16.
- Lesson vocabulary terms in course data: 640 across 128 lessons.
- Lesson vocabulary images copied into the organized folders: 472.
  - 175 use existing explicit entries from `js/oea-visual-map.js`.
  - 297 were matched by exact filename/term slug and are marked `CANDIDATE_FILENAME`; they still require visual review before approval.
  - 168 remain unresolved or ambiguous and are marked in the lesson registers.
- Module glossary data found in course data: 91 terms, all in modules 1–6.
- Module glossary images copied: 22; 69 remain unresolved.
- Modules 7–16 currently have no `glossary` array in their respective `course-dataN.js` files. Their glossary folders and registers exist, but there are no principal vocabulary terms to populate yet.
- Instructor images found in the current assets tree: 0 of the required 10. The instructor inventory records ten pending slots; shipboard scene images have not been misrepresented as instructor portraits.
- Congratulations images copied: 1 existing `encouragement.jpg`.

## Important
The organized term folders contain copies that reuse the existing Git blobs. Existing source assets and current term-image routing were preserved; the app's term mappings were not redirected wholesale because some terms are unresolved or ambiguous. The 297 filename candidates are not declared visually approved.
