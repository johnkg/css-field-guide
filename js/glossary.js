// Generated from scratchpad drafts; edit here directly from now on.
// TERMS: { term, match[] (lowercase, longest first), def, tip (tip id or "") }
window.CFG_TERMS = [
 {
  "term": "accessibility tree",
  "match": [
   "accessibility tree"
  ],
  "def": "The browser's simplified map of the page (roles, names, states) that screen readers and other assistive tools read instead of the pixels.",
  "tip": "tip-a11-sr-only"
 },
 {
  "term": "Baseline (browser support)",
  "match": [
   "baseline widely available"
  ],
  "def": "A web-platform label: \"newly available\" once a feature works in all major browsers, \"widely available\" 30 months after that.",
  "tip": ""
 },
 {
  "term": "baseline (text)",
  "match": [
   "text baseline",
   "the baseline"
  ],
  "def": "The invisible line letters sit on. Descenders like g, p and y hang below it; inline images sit on it by default.",
  "tip": "tip-dp-the-gap-under-inline-images"
 },
 {
  "term": "BEM",
  "match": [
   "bem"
  ],
  "def": "Block__Element--Modifier: a class-naming convention (`.card__title--big`) that keeps names unique without any tooling.",
  "tip": "tip-ar-bem-vs-utilities-vs-css-modules"
 },
 {
  "term": "block element",
  "match": [
   "block element",
   "block box"
  ],
  "def": "A box that starts on a new line and, by default, fills the full width of its container (e.g. `div`, `p`, `display: block`).",
  "tip": "tip-dp-block-vs-inline-vs-inline-block"
 },
 {
  "term": "breakpoint",
  "match": [
   "breakpoint"
  ],
  "def": "A width at which a media or container query switches the layout, e.g. `@media (min-width: 700px)`.",
  "tip": "tip-rs-fluid-type-with-clamp"
 },
 {
  "term": "browser defaults",
  "match": [
   "browser's built-in style",
   "browser defaults"
  ],
  "def": "The user-agent stylesheet: the styles every browser applies before yours, like heading margins and list padding.",
  "tip": "tip-rf-a-modern-reset"
 },
 {
  "term": "cascade",
  "match": [
   "cascade"
  ],
  "def": "The algorithm that picks the winning declaration when several set the same property: origin and `!important`, layers, specificity, then order.",
  "tip": "tip-sel-source-order-breaks-ties"
 },
 {
  "term": "cascade layer",
  "match": [
   "cascade layers",
   "cascade layer"
  ],
  "def": "A named group made with `@layer`. For normal rules, later layers beat earlier ones regardless of selector specificity.",
  "tip": "tip-ly-layer-beats-specificity"
 },
 {
  "term": "chroma",
  "match": [
   "chroma"
  ],
  "def": "How colourful a colour is, from grey (0) upward. The C in OKLCH; it has no fixed maximum.",
  "tip": "tip-co-oklch-vs-hsl"
 },
 {
  "term": "CLS",
  "match": [
   "cumulative layout shift",
   "layout shift",
   "cls"
  ],
  "def": "Cumulative Layout Shift: a Core Web Vitals score for how much visible content jumps around while the page loads.",
  "tip": "tip-dt-layout-shift-regions"
 },
 {
  "term": "colour scheme",
  "match": [
   "colour scheme"
  ],
  "def": "Whether an element is rendered light or dark, set with `color-scheme`. It drives `light-dark()` and built-in controls and scrollbars.",
  "tip": "tip-co-light-dark"
 },
 {
  "term": "colour space",
  "match": [
   "colour space"
  ],
  "def": "The model colours are described and mixed in, such as `srgb` or `oklch`. Mixing in different spaces gives different in-between colours.",
  "tip": "tip-co-color-mix"
 },
 {
  "term": "compositing",
  "match": [
   "compositing"
  ],
  "def": "The final render step: stacking already-painted layers. Animating only `transform` or `opacity` can skip layout and paint.",
  "tip": "tip-pf-composite-only-properties"
 },
 {
  "term": "computed value",
  "match": [
   "computed values"
  ],
  "def": "A property's final value once the cascade and inheritance are settled, as DevTools' Computed pane shows it (e.g. em turned into px).",
  "tip": "tip-dt-computed-pane"
 },
 {
  "term": "container query",
  "match": [
   "container style queries",
   "container queries",
   "container query"
  ],
  "def": "An `@container` rule that styles children based on an ancestor container's size or style, not the window.",
  "tip": "tip-cq-size-queries"
 },
 {
  "term": "containing block",
  "match": [
   "containing block"
  ],
  "def": "The box a child's size and position are measured from. For `position: absolute` it is the nearest positioned ancestor.",
  "tip": "tip-ps-containing-block-for-absolute"
 },
 {
  "term": "containment",
  "match": [
   "inline-size containment",
   "containment"
  ],
  "def": "A promise via `contain` that a box's insides don't affect the rest of the page, so the browser can skip work outside it.",
  "tip": "tip-pf-contain"
 },
 {
  "term": "contrast",
  "match": [
   "contrast"
  ],
  "def": "How much text or an icon stands out from its background, measured by WCAG as a ratio from 1:1 to 21:1.",
  "tip": "tip-a11-contrast-pass-fail"
 },
 {
  "term": "CSS pixel",
  "match": [
   "css pixels"
  ],
  "def": "The `px` unit: a reference size, not a hardware dot. Zoom and high-density screens change how many device pixels one covers.",
  "tip": "tip-rs-fluid-type-with-clamp"
 },
 {
  "term": "custom property",
  "match": [
   "custom properties",
   "custom property",
   "variables",
   "variable"
  ],
  "def": "A CSS variable: a property named `--something` that holds a value you read with `var(--something)`. It inherits by default.",
  "tip": "tip-cv-scoped-tokens"
 },
 {
  "term": "declaration",
  "match": [
   "declarations",
   "declaration"
  ],
  "def": "One property-value pair inside a rule, like `color: red;`. An invalid declaration is dropped on its own.",
  "tip": "tip-sel-source-order-breaks-ties"
 },
 {
  "term": "DevTools",
  "match": [
   "devtools"
  ],
  "def": "The browser's built-in developer tools (F12) for inspecting elements, rules, computed values and layout.",
  "tip": "tip-dt-computed-pane"
 },
 {
  "term": "donut scope",
  "match": [
   "lower boundary",
   "donut"
  ],
  "def": "An `@scope (.card) to (.slot)` rule: styles apply inside the root but stop at the lower boundary, leaving a hole.",
  "tip": "tip-hs-scope-with-a-lower-boundary"
 },
 {
  "term": "easing",
  "match": [
   "easing"
  ],
  "def": "A timing function such as `ease-out` or `steps()` that controls how speed changes during a transition or animation.",
  "tip": "tip-tr-easing-curves"
 },
 {
  "term": "fallback",
  "match": [
   "fallback"
  ],
  "def": "A backup value or line used when the preferred one is missing or unsupported, e.g. the second argument of `var()`.",
  "tip": "tip-cv-fallback-chains"
 },
 {
  "term": "flex container",
  "match": [
   "flex container"
  ],
  "def": "An element with `display: flex` (or `inline-flex`). Its direct children become flex items.",
  "tip": "tip-fx-justify-content-vs-align-items"
 },
 {
  "term": "flex item",
  "match": [
   "flex items",
   "flex item"
  ],
  "def": "A direct child of a flex container. It can grow, shrink and be aligned, and by default won't shrink below its content.",
  "tip": "tip-fx-min-width-0-on-flex-items"
 },
 {
  "term": "focus ring",
  "match": [
   "focus rings",
   "focus ring"
  ],
  "def": "The outline drawn around the focused element so keyboard users can see where they are. Style it with `:focus-visible`.",
  "tip": "tip-fm-focus-visible"
 },
 {
  "term": "focusable",
  "match": [
   "keyboard-focusable",
   "focusable"
  ],
  "def": "Able to receive keyboard focus with Tab, like links, buttons, inputs, or elements with `tabindex`.",
  "tip": "tip-a11-sr-only"
 },
 {
  "term": "forced colours",
  "match": [
   "forced colours"
  ],
  "def": "A mode, like Windows contrast themes, where the system replaces your colours with a small user palette. Detect it with `@media (forced-colors: active)`.",
  "tip": "tip-a11-forced-colors"
 },
 {
  "term": "formatting context",
  "match": [
   "formatting context"
  ],
  "def": "An independent layout area (block, flex, grid…). A new block formatting context contains floats and stops margins collapsing through it.",
  "tip": "tip-gx-align-content-on-a-plain-block"
 },
 {
  "term": "grid item",
  "match": [
   "grid items",
   "grid item"
  ],
  "def": "A direct child of a grid container. It is placed into cells and tracks and, like flex items, honours `z-index` without positioning.",
  "tip": "tip-gr-minmax-0-1fr"
 },
 {
  "term": "grid track",
  "match": [
   "fixed-size tracks",
   "empty tracks",
   "grid track"
  ],
  "def": "One row or column of a grid, sized by `grid-template-columns` or `grid-template-rows`.",
  "tip": "tip-gr-auto-fit-vs-auto-fill"
 },
 {
  "term": "HSL",
  "match": [
   "hsl"
  ],
  "def": "Hue, saturation, lightness: a colour format, `hsl(220 80% 50%)`. Its lightness doesn't match how bright colours look.",
  "tip": "tip-cl-hex-vs-rgb-vs-hsl"
 },
 {
  "term": "hue",
  "match": [
   "hues",
   "hue"
  ],
  "def": "The colour family as an angle on a colour wheel: red, yellow, green, blue… The H in HSL and OKLCH.",
  "tip": "tip-co-oklch-vs-hsl"
 },
 {
  "term": "inheritance",
  "match": [
   "inherited",
   "inherits",
   "inherit"
  ],
  "def": "Some properties, mostly text ones like `color` and `font`, pass their value from parent to children automatically. Box properties don't.",
  "tip": "tip-sel-inherited-vs-not-color-vs-border"
 },
 {
  "term": "initial value",
  "match": [
   "initial value",
   "spec default"
  ],
  "def": "The default a property has in the CSS spec, used by the `initial` keyword. Not the same as the browser's default look.",
  "tip": "tip-sel-inherit-initial-unset-revert"
 },
 {
  "term": "inline element",
  "match": [
   "inline element"
  ],
  "def": "An element that flows inside a line of text, like `span` or `a`. It ignores width, height and vertical margins.",
  "tip": "tip-dp-block-vs-inline-vs-inline-block"
 },
 {
  "term": "layout (reflow)",
  "match": [
   "redo layout",
   "skip layout",
   "re-layouts",
   "reflow"
  ],
  "def": "The render step where the browser works out every box's size and position (also called reflow). Changing geometry triggers it again.",
  "tip": "tip-pf-composite-only-properties"
 },
 {
  "term": "logical properties",
  "match": [
   "logical properties"
  ],
  "def": "Properties named by text flow (`margin-inline-start`, `padding-block`) instead of sides, so they flip for right-to-left languages.",
  "tip": "tip-rf-logical-properties"
 },
 {
  "term": "main axis",
  "match": [
   "main axis"
  ],
  "def": "The direction flex items flow in: horizontal for `flex-direction: row`, vertical for `column`. `justify-content` works along it.",
  "tip": "tip-fx-justify-content-vs-align-items"
 },
 {
  "term": "media query",
  "match": [
   "media queries",
   "media query"
  ],
  "def": "An `@media` rule that applies styles only when the device or window matches, e.g. a minimum width or dark mode.",
  "tip": "tip-rs-mobile-first-with-min-width"
 },
 {
  "term": "normal flow",
  "match": [
   "normal block flow",
   "normal flow"
  ],
  "def": "The default layout: blocks stack top to bottom, inline content runs in lines. Absolute or fixed positioning takes a box out of it.",
  "tip": "tip-ps-position-values"
 },
 {
  "term": "OKLCH",
  "match": [
   "oklch"
  ],
  "def": "A colour format, `oklch(L C H)`, based on how eyes perceive lightness, chroma and hue, so equal L values look equally light.",
  "tip": "tip-co-oklch-vs-hsl"
 },
 {
  "term": "orphan",
  "match": [
   "orphan"
  ],
  "def": "A single short word (or line) left alone on the last line of a paragraph. `text-wrap: pretty` tries to avoid it.",
  "tip": "tip-ux-text-wrap-balance-and-pretty"
 },
 {
  "term": "overflow",
  "match": [
   "overflows",
   "overflow"
  ],
  "def": "Content bigger than its box. The `overflow` property decides whether it spills out visibly, is clipped, or scrolls.",
  "tip": "tip-dp-overflow-values"
 },
 {
  "term": "paint",
  "match": [
   "repaint",
   "paint"
  ],
  "def": "The render step that fills in pixels (text, colours, borders, shadows) for each box after layout.",
  "tip": "tip-pf-composite-only-properties"
 },
 {
  "term": "popover",
  "match": [
   "popover"
  ],
  "def": "The HTML `popover` attribute: a built-in popup that opens in the top layer and can light-dismiss, with no JavaScript.",
  "tip": "tip-ux-popover-and-backdrop"
 },
 {
  "term": "positioned element",
  "match": [
   "absolutely positioned",
   "absolute positioning",
   "positioned ancestor",
   "positioned elements"
  ],
  "def": "An element whose `position` is anything but `static`. Absolute children measure from the nearest one; `z-index` needs one (flex and grid items excepted).",
  "tip": "tip-ps-containing-block-for-absolute"
 },
 {
  "term": "pseudo-element",
  "match": [
   "pseudo-elements"
  ],
  "def": "A styleable part CSS creates or exposes, like `::before`, `::after`, `::marker` or `::selection`.",
  "tip": "tip-pe-content-is-required"
 },
 {
  "term": "replaced element",
  "match": [
   "replaced elements"
  ],
  "def": "An element whose content comes from outside CSS, like `img`, `video` or `iframe`. `object-fit` works only on these.",
  "tip": "tip-rs-object-fit-for-images"
 },
 {
  "term": "screen reader",
  "match": [
   "screen readers",
   "screen reader",
   "screen-reader"
  ],
  "def": "Software that reads the page aloud (or to braille) from the accessibility tree, for blind and low-vision users.",
  "tip": "tip-a11-sr-only"
 },
 {
  "term": "scroll container",
  "match": [
   "scroll containers",
   "scroll container"
  ],
  "def": "A box with `overflow` set to `auto`, `scroll` or `hidden` that clips content and can scroll it. Sticky elements stick inside the nearest one.",
  "tip": "tip-dp-overflow-values"
 },
 {
  "term": "scroll snapping",
  "match": [
   "scroll snapping",
   "scroll-snap"
  ],
  "def": "`scroll-snap-type` plus `scroll-snap-align` make a scroller come to rest on a child's edge instead of anywhere.",
  "tip": "tip-sc-scroll-snap"
 },
 {
  "term": "selector",
  "match": [
   "selectors",
   "selector"
  ],
  "def": "The part of a rule before `{` that picks which elements it styles, like `.card h2` or `#main`.",
  "tip": "tip-sel-type-vs-class-vs-id"
 },
 {
  "term": "shorthand",
  "match": [
   "shorthands",
   "shorthand"
  ],
  "def": "One property that sets several others at once, like `inset` for top/right/bottom/left. Omitted parts reset to defaults.",
  "tip": "tip-ps-inset-shorthand"
 },
 {
  "term": "specificity",
  "match": [
   "specificity"
  ],
  "def": "A selector's weight, scored as (id, class, type) and compared left to right. Higher weight wins over source order.",
  "tip": "tip-db-specificity-calculator"
 },
 {
  "term": "stacking context",
  "match": [
   "stacking context"
  ],
  "def": "A sealed group for `z-index`: children stack only against each other, then the group takes one place. `opacity`, `transform` and others create one.",
  "tip": "tip-st-z-index-9999-still-loses"
 },
 {
  "term": "sticky",
  "match": [
   "sticky"
  ],
  "def": "`position: sticky`: the box scrolls normally until it hits an offset, then sticks inside its nearest scroll container.",
  "tip": "tip-ps-sticky-vs-overflow-hidden"
 },
 {
  "term": "style query",
  "match": [
   "style queries",
   "style query"
  ],
  "def": "`@container style(--x: y)`: styles children based on a custom property's value on an ancestor container.",
  "tip": "tip-cq-style-queries"
 },
 {
  "term": "top layer",
  "match": [
   "top layer"
  ],
  "def": "A layer above the whole page where popovers, modal dialogs and fullscreen elements render, beyond any `z-index`.",
  "tip": "tip-ux-popover-and-backdrop"
 },
 {
  "term": "transform",
  "match": [
   "transform"
  ],
  "def": "Moving, rotating, scaling or skewing a box visually with `transform` without changing layout; neighbours don't move.",
  "tip": "tip-tf-transform-order-matters"
 },
 {
  "term": "transition",
  "match": [
   "transitions",
   "transition"
  ],
  "def": "A smooth change from an old value to a new one when a property changes, set with `transition`. It needs a start value.",
  "tip": "tip-tr-transition-to-height-auto"
 },
 {
  "term": "unlayered",
  "match": [
   "unlayered"
  ],
  "def": "Styles not inside any `@layer`. Normal unlayered rules beat all normal layered rules, whatever the specificity.",
  "tip": "tip-ly-unlayered-styles-win"
 },
 {
  "term": "utility class",
  "match": [
   "utility frameworks",
   "utility class",
   "utilities"
  ],
  "def": "A tiny single-purpose class like `.mt-4` or `.flex`, combined in HTML instead of writing component CSS.",
  "tip": "tip-ar-bem-vs-utilities-vs-css-modules"
 },
 {
  "term": "view transition",
  "match": [
   "view transition"
  ],
  "def": "`document.startViewTransition()` snapshots the page, lets you change it, then animates elements from old to new positions.",
  "tip": "tip-mo-view-transitions"
 },
 {
  "term": "viewport",
  "match": [
   "small viewport",
   "viewport"
  ],
  "def": "The visible area of the browser window. `vw`/`vh` units measure it; on phones its size changes as the URL bar shows or hides.",
  "tip": "tip-un-100vh-vs-100dvh-on-phones"
 },
 {
  "term": "WCAG",
  "match": [
   "wcag"
  ],
  "def": "Web Content Accessibility Guidelines: the standard behind contrast ratios such as 4.5:1 for normal text at level AA.",
  "tip": "tip-a11-contrast-pass-fail"
 }
];
