# CSS Field Guide — Plan

Static, visual explainer of CSS tips, tricks, properties and techniques, beginner → advanced.
Every tip has a live demo so the difference is *seen*, not described.

Status: **All phases done** (5 levels, 59 chapters, 240 tips, 177 quiz questions, 107 glossary terms).

---

## 1. Principles

| Rule | Why |
|---|---|
| One concept per tip, one demo per tip | The eye can only compare one change at a time |
| Every tip gets a plain-language **Why** | Knowing the consequence (layout breaks, jank, overflow) is what makes it stick |
| Demos are CSS-driven; JS only wires controls | The lesson *is* CSS; JS logic would hide what's happening |
| Motion only on user click (Play) | No surprise movement; respects `prefers-reduced-motion` |
| No build, no framework, no images | Light (~850 KB of text, gzipped by the host), deploy = copy the folder |
| Works offline | Google Fonts optional; system font fallbacks in every stack |
| Works at ~400px and in dark mode | Most people check tips on a second screen or phone |
| Mark non-Baseline features | `data-needs` shows "not in this browser"; unsupported chips get struck through |

## 2. Architecture

```
css-field-guide/
  index.html            all chapters (one <section class="ch"> each)
  kit.html              dev page: every demo widget wired with throwaway examples
  css/styles.css        tokens (light/dark), shell, tip, demo widgets, then per-chapter demo CSS
  js/app.js             theme, toc, highlighter, copy, demo engine, learned, level filter, scrollspy
  templates/tip.html    copy-paste tip + demo markup
  tools/build-artifact.js  inlines css+js into one file for a claude.ai artifact
  PLAN.md  README.md  CLAUDE.md  memory.md
```

### Demo engine (declarative — lessons write markup only)

| Shape | Markup | What the user does |
|---|---|---|
| **play** | `.ctl[data-prop][data-values="a\|b\|c"]` | Click chips; value applied to `.stage` (or `[data-target]`) |
| **class chips** | `.ctl[data-class="none\|a\|b"][data-name][data-labels]` | Click chips; one class swapped on the target (selector / multi-property demos) |
| **slider** | `.ctl[data-var="--x"][data-min][data-max][data-unit]` | Drag; custom property set on the figure, stage reads `var(--x)` |
| **compare** | 2+ `.pane[data-label][data-tone]` | Read side-by-side before/after |
| **animate** | `figure[data-animate]` | ▶ Play / ↻ Replay adds `.is-playing`; Slow-mo sets `--speed: 4`. `data-slowmo` alone = Slow-mo only (chip-driven transitions) |
| **resize** | `figure[data-resize]` | Drag container edge; live px width readout. The box is a size container named `demo`: responsive demos use `@container demo (…)` + `cqi` |
| **view transition** | `figure[data-vt]` + chips | Chip changes run inside `document.startViewTransition()` when supported (else instant); give moving parts a `view-transition-name` |
| **highlight** | `.ctl[data-hl="name"][data-values="word\|word\|none"]`, or static `[data-hl-name][data-hl-match]` | Chips mark every match of a word with `::highlight(name)`; add `data-needs="api: Highlight"` |
| **shadow DOM** | `<x-card><template shadowrootmode="open">…</template></x-card>` | Real shadow root, for `:host` / `::slotted()` / `::part()` demos; no nested `<section>` inside |

Controls combine freely (chips + slider + animate on one figure). A live code **readout** under each
interactive demo shows the exact CSS currently applied.

Helpers: `.stage` (dotted grid canvas), `.box` (auto-numbered coloured blocks), `.ghost` (dashed outline),
`.why`, `.gotcha`, `data-needs` support check: `"prop: value"`, `"selector(:has(a))"`, or `"api: CSSScopeRule"` for at-rules.

### Chapter-specific demo CSS

Lives at the bottom of `css/styles.css` under `/* ch: <id> */`, classes prefixed with the chapter id
(`.bx-`, `.st-`, `.cq-`) so chapters never clash.

## 3. Deploy

No build. Any of these work as-is:

| Target | How |
|---|---|
| Local | Double-click `index.html` |
| Any static host (GitHub Pages, Netlify drop, Azure Static Web Apps, IIS) | Upload the folder |
| claude.ai artifact | `node tools/build-artifact.js` → publish `dist/css-field-guide.artifact.html` |

## 4. Curriculum (5 levels · 59 chapters · 240 tips)

`(ltd)` = not yet Baseline widely available — needs `data-needs` + a fallback note.
Demo type per tip in brackets. Re-check support on caniuse / Baseline when writing each chapter.

### L1 · Beginner
- **`sel` Selectors & Cascade** — type vs class vs id [play] · source-order tiebreak [play] · inheritance color vs border [compare] · inherit/initial/unset/revert [play]
- **`bx` Box Model** — content-box vs border-box [compare] · padding vs margin [slider] · vertical margins collapse (block vs flex) [compare] · parent swallows child margin + flow-root [compare]
- **`ty` Text & Fonts** — rem vs em compounding [compare] · unitless line-height [compare] · ellipsis trio [resize] · letter-spacing on caps [slider]
- **`un` Units & Sizing** — % / vw / rem / ch [play] · max-width + margin-inline auto [resize] · min-height vs height [compare] · 100vh vs dvh [compare]
- **`dp` Display & Flow** — block/inline/inline-block [play] · none vs visibility vs opacity [play] · inline image gap [compare] · overflow values [play]
- **`cl` Colour & Backgrounds** — hex/rgb/hsl [slider] · cover vs contain [play] · layered backgrounds [class chips] · currentColor [play]
- **`ls` Lists & Counters** — list-style [play] · counters [play] · nested numbering [compare] · @counter-style [play]
- **`lk` Links & Text Decoration** — underline offset & thickness [slider] · :visited limits [compare] · cursor [play]
- **`tb` Tables** — border-collapse [play] · table-layout: fixed [compare] · zebra rows [play] · sticky header [compare]
- **`im` Images & Media** — object-position focal point [slider] · image-set() [play] · images that shrink to fit [class chips + slider] · image-rendering: pixelated [compare]
- **`wf` Web Fonts** — @font-face src list [play] · font-display timeline [animate] · variable font-weight [slider] · tabular-nums [play]
- **`gp` Gradients & Patterns** — linear-gradient angle + stops [slider] · hard stops [compare] · patterns with background-size [class chips + slider] · conic-gradient pie [slider] · gradient text [class chips]

### L2 · Intermediate
- **`fx` Flexbox** — justify/align [play] · flex 1 vs auto vs none [compare] · min-width: 0 [compare] · margin-left: auto push [play] · gap vs margins [compare]
- **`gr` Grid** — fr units [slider] · repeat(auto-fit, minmax()) [resize] · auto-fit vs auto-fill [compare] · template areas [play] · minmax(0, 1fr) [compare]
- **`ps` Positioning** — relative/absolute/fixed/sticky [play] · containing block [compare] · sticky dies in overflow: hidden [compare] · inset shorthand [play]
- **`st` Stacking Context** — z-index needs position [compare] · new context traps children [play] · isolation: isolate [compare]
- **`tr` Transitions** — easing race [animate] · transform not top/left [animate] · hover in vs out timing [animate] · height: auto + 0fr→1fr trick [animate]
- **`rs` Responsive** — clamp() fluid type [resize] · mobile-first min-width [resize] · aspect-ratio [resize] · object-fit [play]
- **`sh` Shadows & Effects** — layered box-shadow [slider] · drop-shadow vs box-shadow [compare] · backdrop-filter [slider]
- **`mc` Multi-column & Floats** — column-count vs column-width [resize] · column-span + column-rule [play] · flow-root contains a float [play] · shape-outside [play + slider]
- **`wm` Writing Modes** — writing-mode axes [play] · dir="rtl" mirrors flex/grid [compare] · :dir(rtl) icons [class chips] · numbers in vertical text [play]
- **`rc` Recipes** — five ways to centre [class chips] · sticky footer [compare] · line-clamp [slider] · full-bleed with named lines [resize] · holy grail layout [resize]
- **`sv` SVG Styling** — CSS vs SVG attributes [class chips] · viewBox [resize] · stroke-dashoffset drawing [animate + slider] · non-scaling-stroke [slider] · paint-order [compare]
- **`iz` Intrinsic Sizing** — min/max/fit-content [play + resize] · fit-content() column [slider] · width: stretch (ltd) [compare] · long word stops a box shrinking [class chips]
- **`ii` Interaction & Input** — user-select · pointer-events: none [compare] · touch-action [class chips] · caret-color + resize [play] · inert [compare]

### L3 · Advanced
- **`sp` Specificity** — :is() takes highest [compare] · :where() is zero [compare] · !important inversion [play] · :not() counts its argument [compare]
- **`cv` Custom Properties** — scoped tokens [play] · fallback chains [code] · invalid at computed time [compare] · space toggle [play]
- **`an` Keyframes** — fill-mode [animate] · negative delay stagger [animate] · steps() [slider] · prefers-reduced-motion [compare]
- **`tf` Transforms** — transform-origin [play] · order matters [compare] · individual translate/rotate/scale [animate] · perspective flip [slider]
- **`sc` Scroll** — scroll-snap [play] · scroll-margin-top [compare] · overscroll-behavior [compare] · scrollbar-gutter (ltd) [compare]
- **`pe` Pseudo-elements** — content required [compare] · ::after overlay [play] · ::marker [play] · ::selection [code]
- **`fm` Forms & UI State** — :focus-visible [compare] · :user-invalid [compare] · accent-color [slider] · appearance: none [compare]
- **`mk` Masks & Clipping** — mask-image edge fade [slider] · clip-path morph [animate] · clip-path cuts clicks and focus rings [compare] · shape() (ltd) [resize]
- **`mt` CSS Maths** — round() [slider] · mod() vs rem() [slider] · cos()/sin() circle [animate] · abs()/sign() (ltd) [slider]
- **`tp` Typography Polish** — hyphens + lang [compare] · initial-letter (ltd) [slider] · hanging-punctuation (ltd) [compare] · font-size-adjust (ltd) [compare]
- **`bf` Blend Modes & Filters** — mix-blend-mode [play] · duotone with background-blend-mode [play] · filter order [compare] · isolation keeps a blend in its card [compare]
- **`mp` Motion Path** — offset-path + offset-distance [slider] · offset-rotate [play] · circle() / ray() (ltd) [play + slider] · items along one curve [animate]

### L4 · Modern CSS
- **`hs` :has() & Selectors** — parent selector [play] · quantity query [play] · :has() validation [compare] · @scope (ltd) [compare]
- **`cq` Container Queries** — size queries [resize] · cqi units [resize] · style queries (ltd) [play] · missing container-type [compare]
- **`ly` Layers & Nesting** — @layer beats specificity [compare] · unlayered wins [compare] · nesting & [code] · revert-layer [play]
- **`gx` Grid Next** — subgrid [compare] · align-content on block [compare] · masonry / grid-lanes (ltd) [resize]
- **`co` Modern Colour** — oklch vs hsl [slider] · color-mix() [slider] · relative colour (ltd) [slider] · light-dark() [play]
- **`mo` Motion Next** — @starting-style (ltd) · allow-discrete (ltd) · interpolate-size (ltd) · @property (ltd) · view transitions (ltd) [data-vt chips] · scroll-driven (ltd) [own scroller] — rest [class chips + slow-mo / animate]
- **`ux` UI Primitives** — anchor positioning (ltd) [play] · popover + ::backdrop [play] · field-sizing (ltd) [compare] · text-wrap balance [resize] / pretty (ltd) [compare]
- **`fn` CSS Logic & Functions** (ltd) — if() · @function · typed attr() · sibling-index()
- **`nx` Cutting-Edge UI** (ltd) — customizable select · scroll-button / scroll-marker carousel · text-box-trim · corner-shape · scroll-state() · contrast-color()
- **`sd` Shadow DOM Styling** — style boundary · :host · ::slotted() · ::part() + custom properties [shadow DOM + class chips]
- **`hl` Highlights & Easing** — ::highlight() (ltd) [highlight] · linear() bounce [animate] · prefers-contrast [class chips] · hover / pointer queries [class chips]
- **`cx` Cutting-Edge 2** (ltd) — random() · progress() [resize] · scroll-target-group + :target-current [own scroller] · reading-flow · interestfor hover cards

### L5 · Toolbox
- **`dt` DevTools** — computed pane [code] · force :hover [code] · flex/grid overlays [compare] · layout-shift regions [animate]
- **`db` Debugging** — outline everything [play] · find horizontal overflow [compare] · specificity calculator [play] · stacking finder [play]
- **`pf` Performance** — will-change [compare] · contain [compare] · content-visibility (ltd) [compare] · composite-only props [animate]
- **`a11` Accessibility** — contrast pass/fail [slider] · forced-colors [compare] · .sr-only [compare]
- **`rf` Reset & Architecture** — modern reset [code] · logical properties LTR/RTL [play] · @layer architecture [code]
- **`pr` Print CSS** — @page · page breaks · print-only styles (simulated preview)
- **`ar` CSS Architecture** — BEM vs utilities vs CSS modules · design tokens · dark-mode strategies
- **`sb` Scrollbar Styling** — scrollbar-color [play] · scrollbar-width [compare]
- **`cm` Common Mistakes** — sticky :hover on touch · vw font-size vs zoom · height: 100% does nothing · transition: all · symptom finder (links to the fixing tip) [class chips]
- **`tl` Tooling** — Autoprefixer + browser list · Lightning CSS build step · Stylelint · do you still need Sass (real tool output, captured Dec 2026)

### Signature demos (build these with extra care)
1. **Stacking context trap** (`st`) — z-index 9999 still loses, with an exploded 3D layer view
2. **dvh phone mock** (`un`) — fake phone, animated URL bar hiding a `100vh` footer
3. **:has() live form** (`hs`) — whole card reacts to child state, zero JS
4. **Container vs media query** (`cq`) — same card in sidebar and main, resized independently
5. **oklch vs hsl strip** (`co`) — swatches showing perceptual lightness drift

## 5. Phases

| Phase | Scope | Done when |
|---|---|---|
| 0 | Scaffold: shell, engine, kit, template, build tool | ✅ kit.html works light/dark, 400px |
| 1 | L1 Beginner (6 chapters) | ✅ 24 tips, fact-checked, 375px / light / dark checked |
| 2 | L2 Intermediate (7) | ✅ 28 tips, fact-checked, 375px / light / dark checked |
| 3 | L3 Advanced (7) | ✅ 28 tips, fact-checked, 375px / light / dark checked |
| 4 | L4 Modern (7) + support badges / fallbacks | ✅ 29 tips, fact-checked, `data-needs` on every (ltd) tip; engine: `selector()` / `api:` needs, `data-vt` |
| 5 | L5 Toolbox (5) | ✅ 18 tips, fact-checked, 375px / light / dark checked |
| 7 | Expansion: `ls` `lk` `tb` (beg), `fn` `nx` (mod), `pr` `ar` `sb` (tool) | ✅ 31 tips, fact-checked, `data-needs` on every (ltd) tip |
| 6 | Learning extras: search (Ctrl K or /), 3-question quiz per chapter, glossary cards, Study dialog (review quiz, glossary page, cheat sheet, backup), Edit CSS playground on every demo | ✅ fact-checked; data in `js/quizzes.js` + `js/glossary.js` |
| 8 | 11 more chapters: `im` `wf` (beg), `mc` `wm` `rc` (int), `mk` `mt` `tp` (adv), `sd` `hl` (mod), `cm` (tool) | ✅ 46 tips, 33 quiz questions, 21 glossary terms, fact-checked; engine: `data-hl`, declarative shadow DOM; Inter loaded as a variable font |
| 8b | 8 more chapters (§8): `gp` (beg), `sv` `iz` `ii` (int), `bf` `mp` (adv), `cx` (mod), `tl` (tool) | ✅ 36 tips, 24 quiz questions, 17 glossary terms, fact-checked; engine: no Copy button on code shown inside a demo |
| 9 | Navigation upgrade (§9): chapter bar, collapsible contents with progress, previous / next, continue | ✅ checked at 375px and 1280px, light + dark, keyboard, blocked storage |
| 10 | Challenges (§10): write CSS until it matches a target, 10 to start | ✅ self-test on kit.html; checked at 375px and 1280px, light + dark, keyboard, backup, blocked storage |
| 11 | Learning paths (§11): 6 short routes through existing tips and challenges | ✅ checked at 375px and 1280px, light + dark, keyboard, blocked storage, missing step |
| 12 | Load speed (§12): off-screen chapters are not drawn, instant jumps, reading place kept, fonts don't block | ✅ checked at 375px and 1280px, kit, print, find, reload / Back, sandboxed single file |

Each phase = one session. Order inside a phase: one chapter at a time, top to bottom.

## 6. Subagent workflow per phase

`index.html` and `styles.css` are single files, so subagents **draft, never write** them:

1. **Writers (parallel, 1 per chapter):** each gets the chapter outline above + `templates/tip.html` + the class-prefix rule, returns `{ html, css }` text.
2. **Fact-checker (fresh eyes):** checks claims, browser support, and that each demo actually shows the stated difference.
3. **Main session merges** into `index.html` / `styles.css`, then verifies in the browser pane: light, dark, ~400px, reduced motion, console clean.

## 7. Open decisions

- ~~Quizzes / search in Phase 6, or skip to keep it lighter?~~ Built.
- Site features offered, not planned: offline, load speed (set demos up only when scrolled near).
- Publish target: claude.ai artifact (like dotnet-field-guide) or a static host?

## 8. Phase 8b plan (built 24/12/2026)

8 chapters, 36 tips, 24 quiz questions. Kept for its overlap and browser-support notes.
Support = Chrome / Firefox / Safari from MDN compat data dated 3 Dec 2026; re-check when building. `(ltd)` = needs `data-needs` + a fallback note.
Class prefix = chapter id; all 8 are free.

| Level | Id | Chapter | Tips [demo] | Already covered: link, don't repeat |
|---|---|---|---|---|
| beg | `gp` | Gradients & Patterns | linear-gradient angle and colour stops [slider] · hard stops make stripes [compare] · patterns from repeating gradients + background-size [class chips + slider] · conic-gradient pie chart [slider] · gradient text with background-clip: text [play] | layered backgrounds (`cl`), mask fade (`mk`), animating a gradient with @property (`mo`), oklch (`co`) |
| int | `sv` | SVG Styling | CSS properties beat SVG attributes, inline style beats both [class chips] · viewBox scales, width/height don't distort [resize] · line drawing with stroke-dasharray + dashoffset [animate] · vector-effect: non-scaling-stroke [slider] · paint-order for outlined text [compare] | currentColor icons (`cl`), drop-shadow (`sh`), hidden labels (`a11`) |
| int | `iz` | Intrinsic Sizing | min-content / max-content / fit-content side by side [play] · fit-content(limit) grid column [slider] · width: stretch vs 100% with margins (ltd, Safari 27) [compare] · auto minimum size: why boxes refuse to shrink [compare] | min-width: 0 (`fx`), minmax(0, 1fr) (`gr`), interpolate-size + calc-size() (`mo`) |
| int | `ii` | Interaction & Input | user-select none / text / all [play] · pointer-events: none on overlays [compare] · touch-action on a swipe strip [class chips, needs a touch screen] · caret-color + resize on a textarea [slider + play] · inert turns off a whole panel [compare] | visibility vs opacity (`dp`), cursor (`lk`), hover / pointer queries (`hl`), sticky hover (`cm`) |
| adv | `bf` | Blend Modes & Filters | mix-blend-mode on text over a picture [play] · background-blend-mode duotone [play] · filter chain: order matters [compare] · isolation keeps a blend inside its card [compare] | backdrop-filter + drop-shadow (`sh`), stacking and isolation basics (`st`) |
| adv | `mp` | Motion Path | offset-path: path() + offset-distance [slider] · offset-rotate auto / reverse / fixed [play] · circle() and ray() paths [play] · items spread along a curve with staggered offset-distance [animate] | cos() / sin() circle (`mt`), stagger by negative delay (`an`) |
| mod | `cx` | Cutting-Edge 2 | random() (Chrome 156, Firefox 161, Safari 26.2) [compare] · progress() (Chrome 138, Firefox 155, Safari 26) [resize] · scroll-target-group + :target-current contents list (ltd, Chrome 140) [own scroller] · reading-flow tab order (ltd, Chrome 137) [compare] · interestfor hover cards (ltd, Chrome 142) [play] | sibling-index() / if() (`fn`), scroll-state() + carousels (`nx`), popover (`ux`) |
| tool | `tl` | Tooling | Autoprefixer + a browser list: source vs output [compare] · Lightning CSS / PostCSS: what a build step changes [class chips] · Stylelint catches a typo [compare] · do you still need Sass: nesting, variables, maths in plain CSS [class chips] | nesting + @layer (`ly`), custom properties (`cv`), BEM / utilities (`ar`) |

**Swap-ins for `cx`** if one disappoints: border-shape (Chrome 147), text-fit (Chrome 150), gap rules with row-rule (Chrome 149).

### Risks to settle while building
- **`cx`**: three of five demos run only in Chrome / Edge. Each needs a fallback line that still teaches something.
- **`random()`**: whether it re-rolls on chip clicks must be tested before writing the caption.
- **`scroll-target-group`**: its links change the page address and could scroll the page or clash with tip links. Prototype first; swap out if it does.
- **`touch-action`**: nothing to see with a mouse. The demo must say so and show the rule another way.
- **`tl`**: tools can't run in the page. Panes show real output, pasted in from the tool's docs or playground, never invented.
- **`bf`**: multiply and screen look very different in dark mode. Put blends on a fixed backdrop built from tokens.

### Build order
1. Stubs + prototype `random()`, `scroll-target-group` and `interestfor` in `kit.html`. No engine change expected.
2. 4 writer subagents: `gp` + `sv` · `iz` + `ii` · `bf` + `mp` · `cx` + `tl`. Each also drafts 3 quiz questions per chapter and glossary terms.
3. Safety scan → merge → quiz + glossary.
4. Fresh-eye fact-check, then fixes.
5. Browser check: 375px dark, desktop light, every chip, console.
6. Docs, zip, `/list`. `memory.md` after confirmation.

## 9. Phase 9 plan: navigation upgrade (built 25/12/2026)

**Changed while building:** up to 860px wide the contents list lives only in the dialog (levels opening above the reader would shift the page), with a Chapters button in the header. Everything is built by `app.js`; `index.html` needed no edit. `main` is its own stacking context so demo `z-index` values stay under the bar.

**Problem, measured 25/12/2026:** at 375px the page is ~450,000px tall (~550 screens). The contents list is 59 links, 2,069px tall, sits at the top only and scrolls away. Search needs a keyboard shortcut or a trip back to the top. On desktop the list is sticky but long, and nothing shows progress or where you stopped.

| # | Part | What the reader gets | How |
|---|---|---|---|
| 1 | **Chapter bar** (phone width only) | Thin bar stuck to the top: current chapter name, Chapters button, Search button | New `#nav-bar` in `index.html`; shows once the header has scrolled away; Chapters opens the contents list in a `<dialog>` like Search does |
| 2 | **Collapsible levels** | Contents shows 5 levels; only the one being read is open | `<details>` per level, built by the existing contents code; the current level opens by itself, levels opened by hand stay open for the visit |
| 3 | **Progress** | "3/5" beside each chapter, a tick when complete, a total per level | Counted from the existing `cfg.learned`; updates when Learned is clicked or a backup is imported |
| 4 | **Previous / Next** | Two links at the end of each chapter, after the quiz | Built in `app.js`; skips levels hidden by the filter; first and last chapter show one link |
| 5 | **Continue** | Button in the header: "Continue: Flexbox · min-width: 0" | New key `cfg.last` = tip id, saved after a tip has been on screen for 2 seconds; never jumps by itself; hidden on a first visit |

### Decisions taken (say so to change them)
- Progress counts tips marked Learned, not quiz answers. One number is easier to trust.
- The bar is for narrow screens only: on desktop the sticky contents list already does the job.
- No new keyboard shortcuts; Ctrl K and / stay.
- `cfg.last` stays out of the Study backup: it belongs to the device, not to the progress.

### Watch out for
- **The sticky bar covers headings** after a jump: give the page `scroll-padding-top` equal to the bar height, and check links, search, glossary and Study jumps.
- **One contents list, two homes**: move the same `#toc` into the dialog and back at the breakpoint. Two copies would mean duplicate links for screen readers and double updates.
- **Current chapter tracking** has to work inside a closed level: open the level first, then mark the link.
- **Reduced motion and keyboard**: dialog closes on Esc and returns focus to its button; the jump moves focus to the chapter.
- **`ps`, `sc`, `cx` demos** use sticky and their own scrollers: confirm the bar doesn't overlap or trap them.

### Files
`js/app.js` (~100 lines), `css/styles.css` (~40 lines), `index.html` (bar + Continue button), `kit.html` (must still run without them). No chapter content changes, no subagents.

### Build order
1. Progress + collapsible levels (desktop gain first).
2. Chapter bar + dialog on phones.
3. Previous / Next, then Continue.
4. Check at 375px and desktop, light and dark: all jump types, level filter on and off, backup import, blocked storage, keyboard only, kit page.
5. Docs, zip, `/list`. `memory.md` after confirmation.

## 10. Phase 10 plan: challenges (built 25/12/2026)

**Changed while building:** all four gaps below are fixed and covered by the self-test. All panes of one check are inserted together: one by one, each made the browser lay out the whole page (~330ms per check, now ~120ms on the PC used for testing). On top of the plan: typo messages (unknown property, selector that matches nothing), a button that shows the second check, and the self-test. Restoring a backup from before challenges keeps the solved ones. A fresh reviewer wrote 91 tricky answers; 17 came out wrong at first, all fixed and now in the self-test (117 lines).

**Problem:** the guide shows CSS and quizzes it, but never asks the reader to write any. Edit CSS is free play: one selector, loose declarations, no goal.

**What the reader gets:** a "Challenge" box at the end of 10 chapters, between the quiz and Previous / Next.

| Part | What it does |
|---|---|
| Target and Yours | Two small panes, side by side when there is room, stacked on a phone |
| HTML and starting CSS | Read-only, so the reader knows the class names |
| Editor | Plain text box for real CSS rules, selectors included. Checked by itself shortly after typing stops |
| Result line | "Matches", or what is still off: "Not yet: the badge is in the wrong place" |
| Hint, then Show answer | Hint links to the tip that teaches it. Showing the answer never marks it solved |
| Reset | Back to the starting CSS |
| Solved mark | Tick on the box; a "Challenges" tab in Study lists all 10 with a link to each |

### First 10

| Chapter | Task | Tip behind it |
|---|---|---|
| `bx` | Space inside the card, not outside | Padding vs margin |
| `un` | Centre a column that shrinks on narrow screens | max-width + margin-inline: auto |
| `ty` | Cut a long name to one line with dots | Ellipsis needs all three |
| `tb` | Stripe every second row | Zebra rows |
| `fx` | Push "Log in" to the far end | margin-left: auto push |
| `gr` | Cards that wrap by themselves | repeat(auto-fit, minmax()) |
| `ps` | Pin a badge to the card's corner | Containing block for absolute |
| `st` | Bring the back card to the front | z-index needs position |
| `rc` | Put the dot in the exact centre | Five ways to centre a box |
| `hs` | Highlight the option that is ticked | Parent selector |

### How the check works
Compare what is drawn, not what was typed, so any correct answer passes. Each version lives in its own shadow root, so typed rules cannot reach the page. For each element compare: box position and size (0.75px tolerance), text position, a short list of paint properties, and which element is on top at its centre.

It runs on a throwaway pair at the top of the window, added and removed before the browser paints. The result then doesn't depend on screen size or scroll position.

**Every check runs twice**, the second time narrower. This is what catches fixed pixels.

**Tried in Chromium, 25/12/2026** (rough version; all of the table except `bx` and `un`): about 12ms per check.
- Centring passed five ways: grid, flexbox, `margin: auto`, absolute + `inset: 0`, `translate`.
- Three fixed columns matched at full width and failed at the narrow one, as wanted.
- Every empty answer failed. Wrong answers failed too, except where listed below.

**Gaps found, to fix in build step 1** (fixes not tried yet):

| Gap | Fix |
|---|---|
| Ellipsis passed without `overflow: hidden` | Add `overflow` to the compared properties |
| Naming rows one by one (`li:nth-child(2), li:nth-child(4)`) passed as stripes | A challenge can give different HTML for the second check: two more rows, or another box ticked |
| A `<style>` element inside the pane counts as a sibling, so `:first-child` missed the first item | Attach the CSS with `adoptedStyleSheets`, no `<style>` element |
| A `:host` rule can resize its own pane | Clip and size the pane from a wrapper outside the shadow root |

Known limit: a rare valid answer can still fail, e.g. `-webkit-line-clamp: 1` for the ellipsis. A challenge can list extra accepted answers.

### Decisions taken (say so to change them)
- Boxes sit in the chapters, not on a separate page: practise right after reading.
- Only 10 to start. More are data only, once these prove useful.
- Solved challenges are counted separately from Learned; the contents list stays as it is.
- No timer, score or streak.
- The reader's CSS is saved with the solved mark in a new key `cfg.chal`, and goes into the Study backup. Older backups must still import.

### Watch out for
- `tools/build-artifact.js` stops if the JS contains a closing style tag: never write one, not even in a comment.
- Tab must leave the editor, not indent: keyboard users would be trapped.
- Announce the result politely, and only when it changes, not on every key.
- Typed CSS can load remote files through `url()` or `@import`. Strip both; no challenge needs them.
- `hs` needs `:has()`: use the same "not supported here" note as the tips.
- Search and copy buttons must skip the challenge code. Ctrl K and / must not fire while typing (/ already doesn't).
- Colours come from tokens, so target and answer both work in dark mode.

### Files
New `js/challenges.js` (data: html, base css, answer, hint, tip id, second html). `js/app.js` (~150 lines), `css/styles.css` (~40 lines), one script tag in `index.html` and `kit.html`, plus one sample challenge in kit. The build tool and Pages workflow pick up the new file without changes. No subagents to write; one fresh-eyes check at the end that tries to break each challenge.

### Build order
1. Checker with the four gaps fixed, proved in the kit: for each challenge, the answer and at least two other correct ways pass; the starting CSS and two near misses fail.
2. Challenge box with one challenge (`rc`), at 375px and desktop, light and dark.
3. The other nine.
4. Study tab, saving, backup and restore.
5. Fresh-eyes check, keyboard only, blocked storage, docs, zip, `/list`. `memory.md` after confirmation.

## 11. Phase 11 plan: learning paths (built 25/12/2026)

**Changed while building:** a fresh reader followed all 6 paths and found steps that used words or ideas not taught yet. Fixed by rewording, one reorder (First steps: padding before box-sizing) and 5 added tips, so paths are 8 to 12 steps, 62 in total. `js/paths.js` is the current list; the table below is the draft. Skipped steps are offered one by one by the strip instead of as a list. Opening any step from a path's list switches to that path.

**Content gap found:** no tip covers the viewport meta tag, which phones need before any of the phone tips work. For now the first step of Works on a phone says it.

**Slow, not caused by this:** opening Study or Search took 0.6 to 1.1 s on the PC used for testing with the Browser pane hidden, because a modal dialog makes the browser restyle the whole page. A reason to do load speed next.

**Problem:** 240 tips in 59 chapters. The contents list says what exists, not where to begin or what to skip. Many readers also arrive with a goal ("make it work on a phone"), and the tips for one goal are spread over several chapters.

**What the reader gets:** 6 short routes of 8 to 11 steps. Each step is an existing tip or challenge. No new tips.

### The paths

| Path | For | Steps (▶ = challenge) |
|---|---|---|
| **First steps** (10) | New to CSS | Type vs class vs id → Source order breaks ties → content-box vs border-box → Padding vs margin → ▶ `bx` → rem vs em compounding → Unitless line-height → block vs inline vs inline-block → max-width + margin-inline: auto → ▶ `un` |
| **Page layout** (11) | "I can style, but not place things" | justify-content vs align-items → margin-left: auto push → ▶ `fx` → fr units → repeat(auto-fit, minmax()) → ▶ `gr` → grid-template-areas → Header, sidebars and footer that reflow → position values → Containing block for absolute → ▶ `ps` |
| **Works on a phone** (10) | Site looks wrong on small screens | Mobile-first with min-width → Images that shrink to fit → ▶ `un` → aspect-ratio → Fluid type with clamp() → 100vh vs 100dvh on phones → min-width: 0 on flex items → Find horizontal overflow → Sticky :hover on touch → Size queries |
| **Why doesn't my CSS work?** (10) | Stuck on a bug | Computed pane → Source order breaks ties → Parent swallows child margin → height: 100% does nothing → Containing block for absolute → ▶ `ps` → z-index needs position → ▶ `st` → z-index 9999 still loses → Symptom finder |
| **Movement that feels right** (8) | Adding hover effects and animation | Easing curves → Hover in vs hover out → Animate transform, not top/left → transform-origin → animation-fill-mode → Negative delay stagger → prefers-reduced-motion → Composite-only properties |
| **Modern CSS you can use now** (9) | Knows CSS from a few years ago | Scoped tokens → Native nesting → Parent selector → ▶ `hs` → Size queries → subgrid → color-mix() → light-dark() → @layer beats specificity |

58 steps. Steps shared by two paths count in both once done.

### How it works

| Part | What it does |
|---|---|
| **Paths button** in the header | Opens Study on a new first tab, "Paths": each path with who it is for, its progress ("3 of 11") and Start or Continue |
| **Path strip** under the current step | "Page layout · step 4 of 11", one line on what comes next and why, then two buttons: **Learned, next** and **Next** |
| **Leave path** | On the strip and in the tab. Keeps all progress |
| **Continue** in the header | While a path is on, it shows and opens the next unfinished step of that path. Otherwise it works as today |
| **End of a path** | Lists skipped steps, or says it is complete and suggests one next path |

A step is done when its tip is Learned or its challenge is solved. Nothing new is counted, so reading outside a path fills it in too.

### Decisions taken (say so to change them)
- One path on at a time.
- Any step can be opened in any order; nothing is locked.
- Every step carries one plain sentence saying why it comes now.
- Only tips that work in all current browsers: none of the picked tips has a support badge.
- The choice of path is kept in `cfg.path` on this device only and stays out of the backup. The progress behind it is already in there.

### Watch out for
- **Steps are found by tip id**, and renaming a tip changes its id. A missing step must be skipped, with a console warning so the usual console check catches it.
- **Hidden levels**: a path crosses levels. The existing jump already switches a hidden level on; check it from the strip too.
- **Knowledge gaps between steps**, found while drafting:
  - the reflowing page layout needs `grid-template-areas` first (added)
  - Containing block needs `position values` first (added in Page layout; the bug path gets it in the step's sentence)
  - `animation-fill-mode` assumes `@keyframes`: the step's sentence must explain it in plain words
- **Strip and Previous / Next look alike**: the strip sits inside the tip, in another style, and always names the path.
- **Header on phones** already has 4 buttons plus Continue: check it stays within the current number of rows, or move Theme.
- **`hs` without `:has()` support** can't be solved: leave that step out of the total there.
- Focus moves to the next step on a jump, as with other jumps. `kit.html` has none of these tips: no button, no tab.

### Files
New `js/paths.js` (data: title, who it is for, steps with one sentence each). `js/app.js` (~90 lines), `css/styles.css` (~15 lines), one script tag in `index.html` and `kit.html`. The build tool and Pages workflow pick up the new file without changes.

### Build order
1. Data for all 6 paths. Read each path's tips in order, start to end, and write the sentences; fix any gap found.
2. Paths tab and header button.
3. Strip, then Continue.
4. Check at 375px and desktop, light and dark, keyboard only: start, skip, finish and leave a path; hidden levels; blocked storage; missing step; kit page.
5. A fresh reader follows each path as its target person and reports any step that uses something not explained yet.
6. Docs, zip, `/list`. `memory.md` after confirmation.

---

## 12. Phase 12 plan: load speed (built 25/12/2026)

**Result** (`tools/measure-speed.js`, middle of 3 runs, before → after): loaded 3,009 → 536 ms, longest freeze 1,308 → 306 ms, open Study 552 → 20 ms, open Search 359 → 26 ms, change theme 1,084 → 29 ms. With Google Fonts answering after 1.5 s: first text about 1,900 → 400 ms.

**Changed while building**
- **Step 4 (chapters in slices) was built on a copy, measured and left out.** Processor slowed 4x, six runs each in turns: load about the same (1.9 s), longest freeze about 0.8 → 0.4 s. It touched every builder in `app.js` for that, and the rule below was to drop it unless it halved the load.
- **New: the reading place is kept.** Skipped chapters have a guessed height, so after a reload or Back the browser's pixel position was about a tip off. The history entry now stores the tip on screen and its offset.
- **Chapters got 6px of side room**, because a skipped chapter also clips focus outlines.
- The slowed-processor targets below: load met, "no freeze over 0.5 s" not met (about 0.8 s).

**Not tested:** Firefox, Safari, a real phone.

**Why:** the page is one file with 20,893 elements and about 375,000 px tall on a phone. The browser lays out all of it before the page is ready, and again each time Study, Search or the theme changes.

### Measured 25/12/2026
Headless Edge, 375px wide, local server, fonts blocked. Runs vary by up to 2x, so read these as sizes, not exact times.

| | Today | With step 1 (tried on a copy) |
|---|---|---|
| Page loaded | 3.1 s | 0.7 s |
| First text on screen | 1.7 s | 0.7 s |
| Open Study | 373 ms | 27 ms |
| Open Search | 261 ms | 35 ms |
| Change theme | 482 ms | 96 ms |
| Slow network (1.6 Mbps), first text | 1.9 to 2.8 s | 1.1 to 1.5 s |
| Processor slowed 4x, loaded | two loads did not finish in 45 s | 6 to 9 s |

Download size is not the main problem: about 250 KB compressed, half of it the HTML. On the slowed processor about 5.5 s is our own script. The biggest named parts are demos 1.9 s, quizzes 0.9 s, code colours 0.7 s and glossary 0.7 s.

### Steps
1. **Skip off-screen chapters.** `.ch { content-visibility: auto; contain-intrinsic-size: auto <typical height> }`. The browser leaves a chapter undrawn until it is near the screen. Per chapter, not per tip: per tip was tried and saved less (load 1.2 s, Study 162 ms).
2. **Instant jumps.** Remove `scroll-behavior: smooth`. Needed by step 1: with animated jumps 8 of 9 test jumps stopped thousands of pixels away, because chapters grow to their real height as the page scrolls past. With instant jumps all landed exactly (27 test jumps, contents links, path steps, Back, a deep link; phone and desktop).
3. **Check the landing.** After a jump, look once more on the next frame and correct if the target moved. For Firefox, which has an open bug report about anchors landing wrong with this property.
4. **Set chapters up in slices.** Today demos, code colours, copy buttons, quizzes, challenges and glossary links are built for all 59 chapters before the page responds. Instead: the chapter on screen first, a chapter just before a jump lands in it, the rest one at a time while the browser is idle. Tip ids, Learned state and the contents list stay up front.
5. **Fonts don't hold up the first text.** Load the Google Fonts stylesheet without blocking. Effect not measured (fonts were blocked in the tests).
6. **Measure again** with the same script, kept as `tools/measure-speed.js` (needs Edge, no installs).

Stop after step 3 and measure. If step 4 doesn't at least halve the slowed-processor load, leave it out: it is the only step that adds real complexity.

### Targets
Normal speed: loaded under 1 s, Study and Search under 50 ms. Slowed 4x: loaded under 4 s, no single freeze over 0.5 s.

### Watch out for
- **Everything that needs all chapters ready** (step 4): search index, cheat sheet, challenge list, "x of y" counts, kit self-test. They read the data files or finish the remaining chapters first.
- **Ctrl F**: text in skipped chapters is findable in Chromium by design. Apple's release notes say Safari finds it only from version 26. Quiz text appears once its chapter is set up.
- **Clipping**: a skipped chapter also clips what sticks out of it. Checked: nothing does, and all 309 tip, quiz and challenge boxes keep their size. Re-check for new chapters.
- **Printing** and **reload position** are not tested yet.
- **Scrollbar** length shifts a little while scrolling, since undrawn chapters use a guessed height.
- Browsers without the property ignore it and work as today.

### Not doing
- **Splitting into pages**: breaks the single-file build, Ctrl F across the guide and existing links.
- **Minifying**: adds a build step for a small gain after compression.

### Files
`css/styles.css` (steps 1, 2), `js/app.js` (3, 4), `index.html` and `kit.html` (5), new `tools/measure-speed.js`, `CLAUDE.md` (rule for new chapters).

### Checks
Jumps from contents, search, paths, Continue, Previous / Next, glossary, Study; deep link, Back, reload; print; Ctrl F; levels off and on; every demo shape on `kit.html` and its self-test; phone and desktop, light and dark, keyboard, reduced motion, blocked storage; tip sizes unchanged; console clean. Then docs, zip, `/list`. `memory.md` after confirmation.
