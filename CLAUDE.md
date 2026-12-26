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
| `js/app.js` | One IIFE: storage, theme, contents (auto-built: levels, progress, phone dialog + chapter bar), previous / next, continue, CSS highlighter, copy, demo engine (+ Edit CSS playground), learned, level filter, scrollspy, learning tools (search Ctrl K, chapter quiz, challenges, learning paths, glossary card, Study dialog) |
| `js/quizzes.js` | `window.CFG_QUIZ = { <chapter id>: [{ q, options[4], answer, why }] }`, 3 per chapter; text uses backticks for code |
| `js/challenges.js` | `window.CFG_CHALLENGES = { <chapter id>: { title, task, hint, tip, html, base, start, answers[], names, ok[], bad[], … } }`; fields explained at the top of the file |
| `js/paths.js` | `window.CFG_PATHS = [{ id, title, for, then, steps: [[tip or cha id, why now]] }]`: learning paths through existing tips |
| `js/glossary.js` | `window.CFG_TERMS = [{ term, match[], def, tip }]`; first use of a `match` phrase in each tip's prose becomes a definition button |
| `templates/tip.html` | Copy-paste tip + every demo shape |
| `tools/build-artifact.js` | Inlines css + js into `dist/css-field-guide.artifact.html` |
| `tools/measure-speed.js` | `node tools/measure-speed.js [folder] [slowdown]`: load and dialog timings in a hidden Edge. Compare two copies in turns |
| `tools/merge-drafts.js` | `node tools/merge-drafts.js <dir> <id>...`: swaps `<dir>/<id>.html` into the chapter's section and `<dir>/<id>.css` into its `/* ch: <id> */` block (writer subagents draft into a scratch dir) |

GitHub: the folder is the repo root. `.github/workflows/pages.yml` publishes `index.html`, `kit.html`, `css/`, `js/` to Pages;
a new top-level site file must be added to its `cp` line. Upload copy: `others/github-uploads/css-field-guide.zip` (rebuild after changes; excludes `dist/` and `.git/`).
No git commands from Claude (root CLAUDE.md rule): the user uploads.

Preview: `css-field-guide` server in `Code/.claude/launch.json` (port 8766). The browser caches `/`; load `/index.html?v=<n>` to see fresh edits.

No build step, no dependencies, no images. Google Fonts optional (system fallbacks).

## Content rules

- Every tip: `<h3>`, lead line, `<p class="why"><b>Why</b>…</p>`, one demo, a `<pre><code class="css">` sample.
- `<h3>` text builds the tip id (`tip-<chapter>-<slug>`); renaming resets "Learned" and breaks links and learning paths (the console warns `paths.js: no step`).
- Demo shapes and attributes: see `PLAN.md` §2 and `templates/tip.html`. Lessons write markup only, never new JS per tip
  unless the shape truly doesn't fit (then add a new generic shape to the engine + kit.html).
- Chapter demo classes prefixed with the chapter id (`.bx-`, `.st-`).
- Animations run only after Play: write `.is-playing .x {…}` with durations `calc(Nms * var(--speed))`.
- Non-Baseline features: `data-needs` on the tip (`"prop: value"`, `"selector(…)"`, or `"api: CSSScopeRule"` for at-rules) + a fallback/gotcha note.
- Never a literal colour in component rules; use tokens. `.box` colours are the exception set in tokens.
- Must work at ~400px, light + dark, reduced motion, console clean.
- Chapters off screen are not drawn (`.ch { content-visibility: auto }`). So: nothing may stick out of its chapter (it is clipped); no smooth scrolling of the page (jumps would miss); script that measures a demo must wait until it is on screen; `ResizeObserver` fires only then. To jump, use `jumpTo(id)`, which corrects the landing (`land`).
- Fact-check claims and browser support before adding (fresh-eye subagent review).
- Every chapter gets 3 quiz questions in `js/quizzes.js`, answerable from its tips, each with a plain `why`. Vary the correct index; keep the right option from being the longest.
- `<pre>` inside a demo gets no Copy button or highlighter; style it with a chapter class. Links inside a demo: `inert` on the nav, or they scroll the page.
- Tool output shown in `tl` is real, captured by running the tools. Re-run them before editing it.
- Challenge (optional, one per chapter): `start` must look different from the target; list 3+ other right answers in `ok` and the likely mistakes in `bad`, then press Run self-test on `kit.html`: every line must say pass. The checker compares what is drawn, so never test for the typed text.
- Learning path: 8 to 12 steps, no `data-needs` tips. Each step's sentence explains any word no earlier step in that path covered. After editing one, read it in order as the person in `for`.
- New jargon in tip prose: add a glossary entry in `js/glossary.js` (`match` = lowercase phrases, longest first; `tip` = the tip that explains it). Avoid phrases with non-CSS meanings ("layer", "track").
- Search indexes h3 text, chapter names and highlighted code tokens automatically; nothing to wire.
- Learner state: `localStorage` keys `cfg.theme`, `cfg.learned`, `cfg.levels`, `cfg.last` (tip id for Continue), `cfg.quiz` (`"<chapter>:<n>"` → chosen index), `cfg.chal` (chapter id → `{ css, ok }`), `cfg.path` (id of the learning path that is on). Study → Back up progress exports/imports `learned` + `quiz` + `chal`.

### Before starting work here

- Read this `CLAUDE.md` and `PLAN.md`.
- In `memory.md`, read the `##` headers only. If the area being worked on already has a header, read its bullets; if not, don't read further.
