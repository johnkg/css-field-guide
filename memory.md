# CSS Field Guide — Change Memory

Running log of changes, grouped by area. Each change is a short bullet.
Only add entries once a feature is confirmed done.

---

## Site setup
- Scaffold: shell, auto TOC, level filter, theme toggle, demo engine (play / slider / compare / animate / resize), kit.html, tip template, artifact build.
- Class-chip control (`data-class`), transition-safe Replay, `tools/merge-drafts.js` for subagent chapter drafts.
- GitHub Pages: workflow publishing site files only, `.nojekyll`, `.gitignore`, inline favicon; upload zip in `others/github-uploads`.
- Resize box is a `demo` size container (responsive demos use `@container demo` + `cqi`); `data-slowmo` = Slow-mo without Play; zip excludes `.git/`.
- Engine: `data-hl` chips / static `data-hl-name` mark words with `::highlight()`; declarative shadow DOM demos (`<template shadowrootmode>` + fallback). Inter and Bricolage load as variable fonts.
- Copy button only on code samples, not on code shown inside a demo (cheat sheet skips that code too).

## Beginner chapters
- Added sel, bx, ty, un, dp, cl (24 tips, fact-checked); signature demo: 100vh vs 100dvh fake phones.
- Expansion: added ls, lk, tb (lists & counters, links & text decoration, tables; fact-checked).
- Phase 8: added im, wf (images & media, web fonts; 8 tips, fact-checked).
- Phase 8b: added gp (gradients & patterns; 5 tips, fact-checked).

## Intermediate chapters
- Added fx, gr, ps, st, tr, rs, sh (28 tips, fact-checked); signature demo: stacking-context trap with exploded layer view.
- Phase 8: added mc, wm, rc (multi-column & floats, writing modes, recipes; 13 tips, fact-checked).
- Phase 8b: added sv, iz, ii (SVG styling, intrinsic sizing, interaction & input; 14 tips, fact-checked); `data-needs` on width: stretch.

## Advanced chapters
- Added sp, cv, an, tf, sc, pe, fm (28 tips, fact-checked); `data-needs` on scrollbar-gutter.
- Phase 8: added mk, mt, tp (masks & clipping, CSS maths, typography polish; 12 tips, fact-checked); `data-needs` on shape(), abs()/sign(), initial-letter, hanging-punctuation, font-size-adjust.
- Phase 8b: added bf, mp (blend modes & filters, motion path; 8 tips, fact-checked); `data-needs` on circle() paths.

## Modern chapters
- Added hs, cq, ly, gx, co, mo, ux (29 tips, fact-checked, 13 `data-needs`); signature demos: `:has()` live form, container vs media query, oklch vs hsl strip.
- Engine: `data-needs` also takes `selector(…)` / `api: Name`; `figure[data-vt]` runs chip changes in a view transition.
- Expansion: added fn (if(), @function, typed attr(), sibling-index()) and nx (base-select, scroll carousels, text-box-trim, corner-shape, scroll-state(), contrast-color()); `data-needs` on every cutting-edge tip.
- Phase 8: added sd, hl (shadow DOM styling, highlights & easing; 8 tips, fact-checked).
- Phase 8b: added cx (random(), progress(), scroll-target-group, reading-flow, interestfor; 5 tips, fact-checked, all `data-needs`).

## Toolbox chapters
- Added dt, db, pf, a11, rf (18 tips, fact-checked); `data-needs` on content-visibility.
- Expansion: added pr, ar, sb (print CSS, architecture, scrollbar styling); site now 40 chapters, 158 tips.
- Phase 8: added cm (common mistakes + symptom finder; 5 tips, fact-checked); site now 51 chapters, 204 tips.
- Phase 8b: added tl (Autoprefixer, Lightning CSS, Stylelint, Sass vs CSS; 4 tips, fact-checked, real tool output); site now 59 chapters, 240 tips.

## Learning tools
- Phase 6: search (Ctrl K or /), 3-question quiz per chapter (`js/quizzes.js`, 120 Qs), glossary cards (`js/glossary.js`, 69 terms), Study dialog (review quiz, glossary, cheat sheet print, backup), Edit CSS playground on every demo; all fact-checked.
- Fixed highlighter: properties were coloured as selectors (whitespace token missing), which also broke search on property names.
- Phase 8: 33 quiz questions and 21 glossary terms added (now 153 / 90).
- Phase 8b: 24 quiz questions and 17 glossary terms added (now 177 / 107).

## Navigation
- Phase 9: contents as collapsible levels with progress counts, phone chapter bar + contents dialog (up to 860px), previous / next after each quiz, Continue button (`cfg.last`).
- `main` is its own stacking context so demo `z-index` stays below the bar; on phones the contents list lives only in the dialog (avoids page jumps).

## Challenges
- Phase 10: 10 "write CSS until it matches the target" boxes (`bx` `un` `ty` `tb` `fx` `gr` `ps` `st` `rc` `hs`), data in `js/challenges.js`, Study tab, saved in `cfg.chal` and in the backup.
- Checker compares what is drawn, at two sizes, in shadow roots; all panes go in together because each insert lays out the whole page. Run self-test on `kit.html` (117 answers) after any change.

## Learning paths
- Phase 11: 6 paths (`start` `layout` `phone` `broken` `motion` `modern`, 62 steps) through existing tips and challenges, data in `js/paths.js`; Paths button + Study tab, strip under each step, Continue follows the path (`cfg.path`).
- A fresh reader following each path in order found the gaps (words used before they are taught); repeat that after editing a path.
- Open: no tip covers the viewport meta tag (only said in the first `phone` step).

## Load speed
- Phase 12: off-screen chapters are not drawn (`content-visibility` on `.ch`), page jumps are instant, fonts don't block the first text; load about 3.0 s to 0.5 s, Study 552 to 20 ms (`tools/measure-speed.js`).
- Guessed chapter heights break pixel positions: `land` corrects jumps, and the tip on screen is kept in `history.state.at` for reload and Back.
- Setting chapters up in slices was built, measured and left out: same load on a slowed processor, only the longest freeze halved (0.8 to 0.4 s).
- Open: Firefox, Safari and a real phone not tested.

## Lesson check
- 26/12/2026: all 240 tips, 177 quiz questions and 242 code samples re-checked by fresh readers and in Edge; about 30 problems fixed (wrong facts, 7 demos that didn't show their point, support lines for Safari 27.3 and Firefox 162).
- A chip can change its label but not the picture. Check demos by what is drawn, at 1280px and 375px: the misses were too-wide stages and the site's own unlayered CSS beating a demo's `@layer`.
- A fallback line before one that uses `var()` never works; put the new value in `@supports`.
- Support lines age fast: re-check the ones naming a version or "not yet" every few months. Safari and Firefox claims come from release notes and MDN data, not from running them.
