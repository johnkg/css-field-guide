# CLAUDE.md — CSS Field Guide

## Scope note

Personal learning project, unrelated to `los-web` / `los-db`. The work-codebase conventions in
`Claude/Code/CLAUDE.md` (`[7139]` markers, `JKG DD/MM/YYYY - AFG-xxxx` changelog, Jira ticket numbers,
`specs/`) **do not apply here**. Write normal comments; don't ask for ticket numbers.

## What it is

Static visual explainer of CSS tips, beginner → advanced. Each tip has a live demo built from
declarative markup. Plan, curriculum and phases: `PLAN.md` (read it before adding chapters).

## Structure

| File | Holds |
|---|---|
| `index.html` | Chapters: `<section class="ch" id="<prefix>" data-level="beg\|int\|adv\|mod\|tool">`, tips as `<article class="tip">` |
| `kit.html` | Dev page exercising every demo shape. Re-check it after any `app.js` / widget CSS change |
| `css/styles.css` | Tokens (light + 2 dark blocks), shell, tip, demo widgets; per-chapter demo CSS at the bottom under `/* ch: <id> */` |
| `js/app.js` | One IIFE: storage, theme, toc (auto-built), CSS highlighter, copy, demo engine (+ Edit CSS playground), learned, level filter, scrollspy, learning tools (search Ctrl K, chapter quiz, glossary card, Study dialog) |
| `js/quizzes.js` | `window.CFG_QUIZ = { <chapter id>: [{ q, options[4], answer, why }] }`, 3 per chapter; text uses backticks for code |
| `js/glossary.js` | `window.CFG_TERMS = [{ term, match[], def, tip }]`; first use of a `match` phrase in each tip's prose becomes a definition button |
| `templates/tip.html` | Copy-paste tip + every demo shape |
| `tools/build-artifact.js` | Inlines css + js into `dist/css-field-guide.artifact.html` |
| `tools/merge-drafts.js` | `node tools/merge-drafts.js <dir> <id>...`: swaps `<dir>/<id>.html` into the chapter's section and `<dir>/<id>.css` into its `/* ch: <id> */` block (writer subagents draft into a scratch dir) |

GitHub: the folder is the repo root. `.github/workflows/pages.yml` publishes `index.html`, `kit.html`, `css/`, `js/` to Pages;
a new top-level site file must be added to its `cp` line. Upload copy: `others/github-uploads/css-field-guide.zip` (rebuild after changes; excludes `dist/` and `.git/`).
No git commands from Claude (root CLAUDE.md rule): the user uploads.

Preview: `css-field-guide` server in `Code/.claude/launch.json` (port 8766). The browser caches `/`; load `/index.html?v=<n>` to see fresh edits.

No build step, no dependencies, no images. Google Fonts optional (system fallbacks).

## Content rules

- Every tip: `<h3>`, lead line, `<p class="why"><b>Why</b>…</p>`, one demo, a `<pre><code class="css">` sample.
- `<h3>` text builds the tip id (`tip-<chapter>-<slug>`); renaming resets "Learned" and breaks links.
- Demo shapes and attributes: see `PLAN.md` §2 and `templates/tip.html`. Lessons write markup only, never new JS per tip
  unless the shape truly doesn't fit (then add a new generic shape to the engine + kit.html).
- Chapter demo classes prefixed with the chapter id (`.bx-`, `.st-`).
- Animations run only after Play: write `.is-playing .x {…}` with durations `calc(Nms * var(--speed))`.
- Non-Baseline features: `data-needs` on the tip (`"prop: value"`, `"selector(…)"`, or `"api: CSSScopeRule"` for at-rules) + a fallback/gotcha note.
- Never a literal colour in component rules; use tokens. `.box` colours are the exception set in tokens.
- Must work at ~400px, light + dark, reduced motion, console clean.
- Fact-check claims and browser support before adding (fresh-eye subagent review).
- Every chapter gets 3 quiz questions in `js/quizzes.js`, answerable from its tips, each with a plain `why`. Vary the correct index; keep the right option from being the longest.
- New jargon in tip prose: add a glossary entry in `js/glossary.js` (`match` = lowercase phrases, longest first; `tip` = the tip that explains it). Avoid phrases with non-CSS meanings ("layer", "track").
- Search indexes h3 text, chapter names and highlighted code tokens automatically; nothing to wire.
- Learner state: `localStorage` keys `cfg.theme`, `cfg.learned`, `cfg.levels`, `cfg.quiz` (`"<chapter>:<n>"` → chosen index). Study → Back up progress exports/imports `learned` + `quiz`.

### Before starting work here

- Read this `CLAUDE.md` and `PLAN.md`.
- In `memory.md`, read the `##` headers only. If the area being worked on already has a header, read its bullets; if not, don't read further.
