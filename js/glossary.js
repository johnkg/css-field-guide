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
  "term": "automatic minimum size",
  "match": [
   "automatic minimum size"
  ],
  "def": "What `min-width: auto` means on a flex or grid item: don't get smaller than the content's longest word or fixed-width part.",
  "tip": "tip-iz-why-a-long-word-stops-a-box-shrinking"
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
  "term": "blend mode",
  "match": [
   "blend modes",
   "blend mode"
  ],
  "def": "A rule for mixing the colour of a pixel with the colour behind it, such as `multiply` (darkens) or `screen` (lightens).",
  "tip": "tip-bf-text-over-a-picture-with-mix-blend-mode"
 },
 {
  "term": "block axis",
  "match": [
   "block axis"
  ],
  "def": "The direction new lines and paragraphs stack. Downwards in English, sideways in vertical text.",
  "tip": "tip-wm-writing-mode-turns-the-axes"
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
  "term": "Browserslist",
  "match": [
   "browserslist"
  ],
  "def": "A short list in your project of the browsers you support. Autoprefixer and other tools read it to decide what to add.",
  "tip": "tip-tl-autoprefixer-and-your-browser-list"
 },
 {
  "term": "build step",
  "match": [
   "build steps",
   "build step"
  ],
  "def": "A tool that rewrites your files before they go online, for example to shrink them or support older browsers.",
  "tip": "tip-tl-lightning-css-what-a-build-step-changes"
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
  "term": "clearfix",
  "match": [
   "clearfix"
  ],
  "def": "An old trick that adds an invisible, clearing box at the end of a parent so it grows to hold its floats. `display: flow-root` replaces it.",
  "tip": "tip-mc-contain-a-float-with-flow-root"
 },
 {
  "term": "closed path",
  "match": [
   "closed path"
  ],
  "def": "A drawn line that ends where it began, like a circle. In path data the letter `Z` closes it. An open path has two loose ends.",
  "tip": "tip-mp-spread-items-along-one-curve"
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
  "term": "colour stop",
  "match": [
   "colour stops",
   "colour stop"
  ],
  "def": "A colour in a gradient plus the position where it is at full strength, such as `gold 80%`. The browser blends between one stop and the next.",
  "tip": "tip-gp-linear-gradient-angle-and-colour-stops"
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
  "term": "custom element",
  "match": [
   "custom elements",
   "custom element"
  ],
  "def": "An HTML tag invented by a developer. Its name must contain a hyphen, such as `<my-card>`, and it is `display: inline` by default.",
  "tip": "tip-sd-host-and-host-class"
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
  "term": "definite height",
  "match": [
   "definite height"
  ],
  "def": "A height the browser knows without measuring the content first, such as 300px or 100dvh. Percentage heights need one on the parent.",
  "tip": "tip-cm-height-100-does-nothing"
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
  "term": "drop cap",
  "match": [
   "drop caps",
   "drop cap"
  ],
  "def": "A large first letter that sinks into the opening lines of a paragraph, as in printed books.",
  "tip": "tip-tp-drop-caps-with-initial-letter"
 },
 {
  "term": "duotone",
  "match": [
   "duotone"
  ],
  "def": "A picture made of two colours: one for its dark parts and one for its light parts, with mixes of the two in between.",
  "tip": "tip-bf-duotone-with-background-blend-mode"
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
  "term": "fallback font",
  "match": [
   "fallback fonts",
   "fallback font"
  ],
  "def": "The next font in the `font-family` list. It shows while the web font loads, or if it never arrives.",
  "tip": "tip-wf-font-display-while-the-font-loads"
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
  "term": "float",
  "match": [
   "floated picture",
   "floats the letter",
   "on floats"
  ],
  "def": "A box moved to the left or right side so that the text after it wraps around it. Its parent ignores it when working out its height.",
  "tip": "tip-mc-contain-a-float-with-flow-root"
 },
 {
  "term": "focal point",
  "match": [
   "focal point"
  ],
  "def": "The part of a picture people should see first, like a face. When the picture is cropped, you choose a position that keeps it in view.",
  "tip": "tip-im-focal-point-with-object-position"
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
  "term": "full-bleed",
  "match": [
   "full-bleed"
  ],
  "def": "A section or picture that runs right to both edges of the page while the text around it stays in a narrower column.",
  "tip": "tip-rc-full-bleed-section-with-named-grid-lines"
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
  "term": "hard stop",
  "match": [
   "hard stops",
   "hard stop"
  ],
  "def": "Two gradient colours that meet at the same position. With no room to blend, the change is a sharp edge.",
  "tip": "tip-gp-hard-stops-make-stripes"
 },
 {
  "term": "host element",
  "match": [
   "host element"
  ],
  "def": "The element in the page that a shadow root is attached to, such as `<my-card>`. The component's CSS calls it `:host`.",
  "tip": "tip-sd-host-and-host-class"
 },
 {
  "term": "hover card",
  "match": [
   "hover cards",
   "hover card"
  ],
  "def": "A small box with extra detail that opens when you hover or focus a link or button.",
  "tip": "tip-cx-hover-cards-with-interestfor"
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
  "term": "inline axis",
  "match": [
   "inline axis"
  ],
  "def": "The direction letters run along a line. Left to right in English, right to left in Arabic, top to bottom in vertical Japanese.",
  "tip": "tip-wm-writing-mode-turns-the-axes"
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
  "term": "intrinsic size",
  "match": [
   "intrinsic sizes",
   "intrinsic size"
  ],
  "def": "The size a box would have from its content alone, such as its longest word or its whole text on one line, before any width is set.",
  "tip": "tip-iz-min-content-max-content-fit-content"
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
  "term": "linter",
  "match": [
   "linters",
   "linter"
  ],
  "def": "A tool that reads your code without running it and points out mistakes, with line numbers.",
  "tip": "tip-tl-stylelint-catches-what-the-browser-drops"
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
  "term": "minify",
  "match": [
   "minifying",
   "minified",
   "minifies",
   "minify"
  ],
  "def": "Remove the spaces, line breaks and extra characters a browser doesn't need, so the file downloads faster.",
  "tip": "tip-tl-lightning-css-what-a-build-step-changes"
 },
 {
  "term": "mixin",
  "match": [
   "mixins",
   "mixin"
  ],
  "def": "A named block of declarations you can reuse in many rules, often with arguments. A Sass feature.",
  "tip": "tip-tl-do-you-still-need-sass"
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
  "term": "overshoot",
  "match": [
   "overshoots",
   "overshoot"
  ],
  "def": "When an easing curve goes past the end value for a moment and then comes back, like a spring settling.",
  "tip": "tip-hl-linear-draws-a-bounce"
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
  "term": "presentation attribute",
  "match": [
   "presentation attributes",
   "presentation attribute"
  ],
  "def": "A style written as an attribute on an SVG element, such as `fill` or `stroke-width`. Any CSS rule that matches the element overrides it.",
  "tip": "tip-sv-css-rules-beat-svg-attributes"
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
  "term": "radians",
  "match": [
   "radians"
  ],
  "def": "Another way to measure angles: a full circle is about 6.28 radians, the same as 360 degrees. CSS maths functions read a plain number as radians.",
  "tip": "tip-mt-circle-layout-with-cos-and-sin"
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
  "term": "shadow root",
  "match": [
   "shadow roots",
   "shadow root",
   "shadow dom"
  ],
  "def": "A private piece of page attached to an element. It has its own HTML and CSS, and selectors don't cross its edge in either direction.",
  "tip": "tip-sd-page-styles-stop-at-the-boundary"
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
  "term": "slotted content",
  "match": [
   "slotted content",
   "slotted element",
   "slotted"
  ],
  "def": "HTML you write between a component's tags. It shows up at the component's `<slot>` but still belongs to the page.",
  "tip": "tip-sd-slotted-stops-at-the-slotted-element"
 },
 {
  "term": "soft hyphen",
  "match": [
   "soft hyphens",
   "soft hyphen"
  ],
  "def": "An invisible mark (`&shy;`) inside a word. It shows as a hyphen only if the line breaks there.",
  "tip": "tip-tp-hyphens-auto-needs-lang"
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
  "term": "srcset",
  "match": [
   "srcset"
  ],
  "def": "An HTML attribute on `<img>` that lists several files of one picture with their widths, so the browser can download the one that fits.",
  "tip": "tip-im-images-that-shrink-to-fit"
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
  "term": "sticky hover",
  "match": [
   "sticky hover"
  ],
  "def": "A `:hover` style that stays on after a tap on a touch screen, because there is no pointer to move away.",
  "tip": "tip-cm-sticky-hover-on-touch"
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
  "term": "tab order",
  "match": [
   "tab order"
  ],
  "def": "The order in which the Tab key moves focus through links, buttons and fields. It follows the HTML unless something changes it.",
  "tip": "tip-cx-tab-in-the-order-you-see-with-reading-flow"
 },
 {
  "term": "text alternative",
  "match": [
   "text alternatives",
   "text alternative"
  ],
  "def": "Words that carry the same information as a picture or chart, for people who can't see it. Examples: `alt`, `aria-label`, or a number written beside a chart.",
  "tip": "tip-gp-pie-chart-with-conic-gradient"
 },
 {
  "term": "text caret",
  "match": [
   "text caret"
  ],
  "def": "The thin blinking line in a text field that shows where the next letter will go.",
  "tip": "tip-ii-caret-color-and-resize-on-a-textarea"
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
  "term": "variable font",
  "match": [
   "variable fonts",
   "variable font"
  ],
  "def": "One font file that covers a range of styles, such as every weight from 100 to 900, instead of one file per weight.",
  "tip": "tip-wf-variable-fonts-any-font-weight"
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
 },
 {
  "term": "web font",
  "match": [
   "web fonts",
   "web font"
  ],
  "def": "A font the page downloads for the visitor, declared with `@font-face`, instead of one already installed on their device.",
  "tip": "tip-wf-font-face-and-its-src-list"
 },
 {
  "term": "x-height",
  "match": [
   "x-height"
  ],
  "def": "The height of small letters such as x in a font. A bigger x-height makes text look larger at the same font-size.",
  "tip": "tip-tp-font-size-adjust"
 }
];
