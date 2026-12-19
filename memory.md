# CSS Field Guide — Change Memory

Running log of changes, grouped by area. Each change is a short bullet.
Only add entries once a feature is confirmed done.

---

## Site setup
- Scaffold: shell, auto TOC, level filter, theme toggle, demo engine (play / slider / compare / animate / resize), kit.html, tip template, artifact build.
- Class-chip control (`data-class`), transition-safe Replay, `tools/merge-drafts.js` for subagent chapter drafts.
- GitHub Pages: workflow publishing site files only, `.nojekyll`, `.gitignore`, inline favicon; upload zip in `others/github-uploads`.
- Resize box is a `demo` size container (responsive demos use `@container demo` + `cqi`); `data-slowmo` = Slow-mo without Play; zip excludes `.git/`.

## Beginner chapters
- Added sel, bx, ty, un, dp, cl (24 tips, fact-checked); signature demo: 100vh vs 100dvh fake phones.
- Expansion: added ls, lk, tb (lists & counters, links & text decoration, tables; fact-checked).

## Intermediate chapters
- Added fx, gr, ps, st, tr, rs, sh (28 tips, fact-checked); signature demo: stacking-context trap with exploded layer view.

## Advanced chapters
- Added sp, cv, an, tf, sc, pe, fm (28 tips, fact-checked); `data-needs` on scrollbar-gutter.

## Modern chapters
- Added hs, cq, ly, gx, co, mo, ux (29 tips, fact-checked, 13 `data-needs`); signature demos: `:has()` live form, container vs media query, oklch vs hsl strip.
- Engine: `data-needs` also takes `selector(…)` / `api: Name`; `figure[data-vt]` runs chip changes in a view transition.
- Expansion: added fn (if(), @function, typed attr(), sibling-index()) and nx (base-select, scroll carousels, text-box-trim, corner-shape, scroll-state(), contrast-color()); `data-needs` on every cutting-edge tip.

## Toolbox chapters
- Added dt, db, pf, a11, rf (18 tips, fact-checked); `data-needs` on content-visibility.
- Expansion: added pr, ar, sb (print CSS, architecture, scrollbar styling); site now 40 chapters, 158 tips.

## Learning tools
- Phase 6: search (Ctrl K or /), 3-question quiz per chapter (`js/quizzes.js`, 120 Qs), glossary cards (`js/glossary.js`, 69 terms), Study dialog (review quiz, glossary, cheat sheet print, backup), Edit CSS playground on every demo; all fact-checked.
- Fixed highlighter: properties were coloured as selectors (whitespace token missing), which also broke search on property names.
