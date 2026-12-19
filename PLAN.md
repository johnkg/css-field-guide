# CSS Field Guide — Plan

Static, visual explainer of CSS tips, tricks, properties and techniques, beginner → advanced.
Every tip has a live demo so the difference is *seen*, not described.

Status: **All phases done** (5 levels, 40 chapters, 158 tips, 120 quiz questions, 69 glossary terms).

---

## 1. Principles

| Rule | Why |
|---|---|
| One concept per tip, one demo per tip | The eye can only compare one change at a time |
| Every tip gets a plain-language **Why** | Knowing the consequence (layout breaks, jank, overflow) is what makes it stick |
| Demos are CSS-driven; JS only wires controls | The lesson *is* CSS; JS logic would hide what's happening |
| Motion only on user click (Play) | No surprise movement; respects `prefers-reduced-motion` |
| No build, no framework, no images | Light (< ~300 KB total target), deploy = copy the folder |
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

## 4. Curriculum (5 levels · 40 chapters · ~155 tips)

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

### L2 · Intermediate
- **`fx` Flexbox** — justify/align [play] · flex 1 vs auto vs none [compare] · min-width: 0 [compare] · margin-left: auto push [play] · gap vs margins [compare]
- **`gr` Grid** — fr units [slider] · repeat(auto-fit, minmax()) [resize] · auto-fit vs auto-fill [compare] · template areas [play] · minmax(0, 1fr) [compare]
- **`ps` Positioning** — relative/absolute/fixed/sticky [play] · containing block [compare] · sticky dies in overflow: hidden [compare] · inset shorthand [play]
- **`st` Stacking Context** — z-index needs position [compare] · new context traps children [play] · isolation: isolate [compare]
- **`tr` Transitions** — easing race [animate] · transform not top/left [animate] · hover in vs out timing [animate] · height: auto + 0fr→1fr trick [animate]
- **`rs` Responsive** — clamp() fluid type [resize] · mobile-first min-width [resize] · aspect-ratio [resize] · object-fit [play]
- **`sh` Shadows & Effects** — layered box-shadow [slider] · drop-shadow vs box-shadow [compare] · backdrop-filter [slider]

### L3 · Advanced
- **`sp` Specificity** — :is() takes highest [compare] · :where() is zero [compare] · !important inversion [play] · :not() counts its argument [compare]
- **`cv` Custom Properties** — scoped tokens [play] · fallback chains [code] · invalid at computed time [compare] · space toggle [play]
- **`an` Keyframes** — fill-mode [animate] · negative delay stagger [animate] · steps() [slider] · prefers-reduced-motion [compare]
- **`tf` Transforms** — transform-origin [play] · order matters [compare] · individual translate/rotate/scale [animate] · perspective flip [slider]
- **`sc` Scroll** — scroll-snap [play] · scroll-margin-top [compare] · overscroll-behavior [compare] · scrollbar-gutter (ltd) [compare]
- **`pe` Pseudo-elements** — content required [compare] · ::after overlay [play] · ::marker [play] · ::selection [code]
- **`fm` Forms & UI State** — :focus-visible [compare] · :user-invalid [compare] · accent-color [slider] · appearance: none [compare]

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

### L5 · Toolbox
- **`dt` DevTools** — computed pane [code] · force :hover [code] · flex/grid overlays [compare] · layout-shift regions [animate]
- **`db` Debugging** — outline everything [play] · find horizontal overflow [compare] · specificity calculator [play] · stacking finder [play]
- **`pf` Performance** — will-change [compare] · contain [compare] · content-visibility (ltd) [compare] · composite-only props [animate]
- **`a11` Accessibility** — contrast pass/fail [slider] · forced-colors [compare] · .sr-only [compare]
- **`rf` Reset & Architecture** — modern reset [code] · logical properties LTR/RTL [play] · @layer architecture [code]
- **`pr` Print CSS** — @page · page breaks · print-only styles (simulated preview)
- **`ar` CSS Architecture** — BEM vs utilities vs CSS modules · design tokens · dark-mode strategies
- **`sb` Scrollbar Styling** — scrollbar-color [play] · scrollbar-width [compare]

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

Each phase = one session. Order inside a phase: one chapter at a time, top to bottom.

## 6. Subagent workflow per phase

`index.html` and `styles.css` are single files, so subagents **draft, never write** them:

1. **Writers (parallel, 1 per chapter):** each gets the chapter outline above + `templates/tip.html` + the class-prefix rule, returns `{ html, css }` text.
2. **Fact-checker (fresh eyes):** checks claims, browser support, and that each demo actually shows the stated difference.
3. **Main session merges** into `index.html` / `styles.css`, then verifies in the browser pane: light, dark, ~400px, reduced motion, console clean.

## 7. Open decisions

- ~~Quizzes / search in Phase 6, or skip to keep it lighter?~~ Built (site ~525 KB raw, gzip on Pages).
- Publish target: claude.ai artifact (like dotnet-field-guide) or a static host?
