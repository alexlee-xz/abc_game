# ABC English Game Project Rules

## Before content updates

- Start by loading this file and the current `js/content/data.js`, `js/content/art.js`, `tests/test_srs.js`, `README.md`, and `index.html`; do not rely only on earlier session summaries.
- When adding a lesson/unit, verify the lesson PDFs and existing neighboring units before editing.
- Preserve Chinese for brief progress updates and use the repository's existing static app patterns.
- Do not commit or push unless the user explicitly says `提交`, `提交推送`, or `推送`. `提交推送` means commit and push; `提交` means commit only; `推送` means push only.

## Data and stories

- Every story id must be globally unique. Check existing `STORIES` ids before choosing a new one.
- Add story-only lines to `STORY_LINES`; then add the line ids to `STORIES`.
- Keep valid, normalized JS formatting: add commas between story objects and do not start an object with a leading comma.
- Story pages must prefer a dedicated SVG from `ART` via `artFor(id)`, not raw emoji, for story-sensitive pictures. Add `ART` entries for every story-only line that is defined as a picture and is reused as a story card.
- Keep `LESSONS`, `STORY_LINES`, `STORIES`, `ACTS`, `CONFUSE`, and `TIPS` consistent. Sentence items do not enter the review pool.
- The pool deduplicates by lower-case English text and excludes `game:false`; update every hard-coded pool count in `tests/test_srs.js` after lesson changes.
- Update `STORY_LINES`-based art usage in `tests/test_srs.js` if the test's `ART` bookkeeping is changed.

## Illustrations

- Use the existing inline SVG helpers and `kid(...)` pattern in `js/content/art.js`.
- Keep strokes, rays, feet, line caps, and other drawn edges at least 3 canvas units inside the 100x100 viewBox.
- Every `ART` key must correspond to a lesson item or story line, except explicitly allowed `icon_<unit id>` keys.
- Every new lesson art set must pass `tests/art_check.html`: valid XML, no scripts/external refs, coverage 0.14-0.85, and at least 30% difference from every other art key in shape or color.
- Do not use emoji as the primary picture for new story cards. In particular, verify story cards in Edge or WeChat-style rendering rather than assuming emoji appearance is consistent.

## Audio and cache

- Run `tools/gen_audio.py` after adding lesson words, sentences, acts, or story lines.
- It skips existing mp3 files, so a new/changed text should have a missing or explicitly regenerated target.
- After generation, check every mp3 with `Length -lt 1000`; delete undersized/corrupt files and rerun generation. Decode-check story mp3 files when story sound is reported.
- Preload story clips before starting a story sequence and keep the existing `playSeq` fallback behavior.
- Verify every story line has both text and `audio/en/<id>.mp3`.
- Bump every `?v=N` reference in `index.html` by one whenever data, art, audio behavior, CSS, or JS changes. Replacing all occurrences is preferred.
- Write text files with BOM-less UTF-8 where the project already uses that convention.

## Testing and release

- Update README story/unit counts and add the new unit to the unit list.
- Run the complete test command for the project and require `ALL OK`.
- Render and visually inspect a contact sheet for new unit and story pictures.
- Before finishing, check for missing, 0-byte, or tiny mp3 files and for changed line references.
- Commit and push only if explicitly requested. A failed push `NativeCommandError` is possible; verify the `a..b main -> main` success line and retry network failures.
