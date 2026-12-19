// Generated from scratchpad drafts; edit here directly from now on.
// QUIZ[chapter id] = [{ q, options[4], answer (0-3), why }]; text uses `backticks` for code
window.CFG_QUIZ = {
 "sel": [
  {
   "q": "An earlier `#intro` rule sets the background blue. A later `.note` rule sets it green. Both match the same element. What shows?",
   "options": [
    "Green, because `.note` is written later",
    "Blue, because an id outweighs a class",
    "A blend of both colours",
    "Green, because classes beat ids"
   ],
   "answer": 1,
   "why": "Weight is checked before order. An id beats any number of classes, so the `#intro` rule wins even though `.note` comes later in the file."
  },
  {
   "q": "Two rules of equal weight, `.btn` and `.late`, both set a button's background. What decides which colour shows?",
   "options": [
    "The order of names inside the class attribute",
    "Whichever class name is shorter",
    "The rule written first in the CSS",
    "The rule written later in the CSS"
   ],
   "answer": 3,
   "why": "When two selectors weigh the same, the one later in the stylesheet wins. The order of names inside the class attribute makes no difference."
  },
  {
   "q": "You want a `div` to go back to the browser's normal `block` display after another rule changed it. Which value does that?",
   "options": [
    "`display: revert`",
    "`display: initial`",
    "`display: inherit`",
    "`display: unset`"
   ],
   "answer": 0,
   "why": "`revert` gives back the browser's own default for that element. `initial` (and `unset` here) uses the CSS spec default for `display`, which is `inline`."
  }
 ],
 "bx": [
  {
   "q": "A box has `width: 160px`, `padding: 16px` and a 4px border, with the default `box-sizing`. How wide does it render?",
   "options": [
    "160px",
    "180px",
    "200px",
    "176px"
   ],
   "answer": 2,
   "why": "By default `width` sizes only the content. Padding (16px each side) and border (4px each side) are added on top: 160 + 32 + 8 = 200px."
  },
  {
   "q": "A button is hard to click and its colour stops short. Which property grows its coloured, clickable area?",
   "options": [
    "`padding`",
    "`margin`",
    "`outline`",
    "`gap`"
   ],
   "answer": 0,
   "why": "Padding is space inside the border, so it gets the background colour and counts as part of the click area. Margin is see-through space outside that only pushes neighbours away."
  },
  {
   "q": "Block A has `margin-bottom: 24px`. Block B, right below it, has `margin-top: 24px`. Both are normal blocks. What gap appears?",
   "options": [
    "48px, the margins add up",
    "0px, the two margins cancel out",
    "12px, the margins average",
    "24px, the larger margin wins"
   ],
   "answer": 3,
   "why": "Vertical margins between stacked blocks collapse: they overlap and only the bigger one counts. Use a flex or grid parent with `gap` if you want them to add."
  }
 ],
 "ty": [
  {
   "q": "Menu items use `font-size: 1.6em`, and a sub-menu sits inside one item. The root is 16px. How big is the sub-menu text?",
   "options": [
    "16px",
    "25.6px",
    "About 51px",
    "About 41px"
   ],
   "answer": 3,
   "why": "`em` is relative to the parent's font size, so it multiplies at each level: 16 x 1.6 = 25.6, then 25.6 x 1.6 is about 41px. `rem` would stay at 25.6px."
  },
  {
   "q": "Why write `line-height: 1.5` on `body` instead of `line-height: 1.5em`?",
   "options": [
    "Unitless values render faster",
    "Children scale it by their own font size",
    "`em` is not allowed on `line-height` at all",
    "It stops long lines from wrapping"
   ],
   "answer": 1,
   "why": "A value with a unit is worked out once on the parent and passed down as a fixed size, so big headings get cramped lines. A plain number is passed down as a ratio."
  },
  {
   "q": "You set `text-overflow: ellipsis` on a one-line title, but no ellipsis appears. What else does it need?",
   "options": [
    "`display: inline` and `width: auto`",
    "`overflow: visible` and `white-space: pre`",
    "`white-space: nowrap` and `overflow: hidden`",
    "`letter-spacing: 0.1em` and `word-break: break-all`"
   ],
   "answer": 2,
   "why": "`text-overflow` only works as a team: the text must stay on one line (`white-space: nowrap`) and the extra must be cut off (`overflow: hidden`)."
  }
 ],
 "un": [
  {
   "q": "A banner sits inside a padded column and should fill only that column, not burst out of it. Which width does that?",
   "options": [
    "`width: 100%`",
    "`width: 100vw`",
    "`width: 100rem`",
    "`width: 100ch`"
   ],
   "answer": 0,
   "why": "`%` is measured against the parent, so `100%` stays inside the column. `100vw` is the whole browser window width, which is wider than the column."
  },
  {
   "q": "A page wrapper should be at most 70rem wide, centred, and shrink to fit on phones. Which rule fits?",
   "options": [
    "`width: 70rem; margin-inline: auto auto`",
    "`max-width: 70rem; text-align: center`",
    "`max-width: 70rem; margin-inline: auto`",
    "`width: 70rem; margin: 0 auto 0 0`"
   ],
   "answer": 2,
   "why": "`max-width` caps the box but lets it shrink on small screens, and `margin-inline: auto` splits the spare space evenly left and right. A fixed `width` would spill off a phone."
  },
  {
   "q": "On a phone, an app with `height: 100vh` hides its bottom Buy button when the page first loads. Why?",
   "options": [
    "`vh` measures the parent, not the screen",
    "`100vh` assumes the URL bar is hidden",
    "Phones ignore `vh` units in fixed heights",
    "The button needs `position: fixed`"
   ],
   "answer": 1,
   "why": "`100vh` is the screen height as if the URL bar were hidden. The bar usually shows on load, so the app is taller than the visible area. `100dvh` follows the bar instead."
  }
 ],
 "dp": [
  {
   "q": "You give a `span` link `height: 48px` but nothing changes. Which fix makes it take the height while staying in the line of text?",
   "options": [
    "`display: block`",
    "`display: inline-block`",
    "`display: inline`",
    "`vertical-align: middle`"
   ],
   "answer": 1,
   "why": "Inline elements ignore width and height. `inline-block` keeps the element in the line of text but lets it be sized. `block` would also size it but puts it on its own line."
  },
  {
   "q": "Which rule makes an element invisible but keeps its space AND still lets it catch clicks?",
   "options": [
    "`display: none`",
    "`visibility: hidden`",
    "`pointer-events: none`",
    "`opacity: 0`"
   ],
   "answer": 3,
   "why": "`opacity: 0` only makes it see-through: the space stays and it is still clickable and read aloud. `visibility: hidden` keeps the space but blocks clicks; `display: none` removes both."
  },
  {
   "q": "A few pixels of empty strip show up under an image inside a card. What is the usual fix?",
   "options": [
    "Give the image `display: block`",
    "Set `margin-bottom: 0` on the image",
    "Add `padding-bottom: 0` to the card box",
    "Give the image `overflow: hidden`"
   ],
   "answer": 0,
   "why": "Images are inline by default and sit on the text baseline, leaving room below for letters like g and y. `display: block` takes the image out of the text line, so the strip goes away."
  }
 ],
 "cl": [
  {
   "q": "Your button is `hsl(217 91% 60%)`. How do you get a darker hover shade of the same blue?",
   "options": [
    "Raise the hue to `237`",
    "Lower the saturation to `71%`",
    "Lower the lightness to `50%`",
    "Add `/ 50%` after the last value"
   ],
   "answer": 2,
   "why": "In `hsl()` the third number is lightness, how close the colour is to black or white. Lowering it darkens the same hue; changing the hue would give a different colour."
  },
  {
   "q": "A hero box must never show empty bands and must keep the photo's shape, even if edges get cropped. Which `background-size`?",
   "options": [
    "`cover`",
    "`contain`",
    "`auto`",
    "`100% 100%`"
   ],
   "answer": 0,
   "why": "`cover` scales the image until it fills the whole box, cropping what sticks out. `contain` leaves bands, and `100% 100%` stretches the image out of shape."
  },
  {
   "q": "A badge's border and icon stroke both use `currentColor`. Which single change turns the whole badge red?",
   "options": [
    "`border-color: red`",
    "`stroke: red` on the icon",
    "`background: red`",
    "`color: red`"
   ],
   "answer": 3,
   "why": "`currentColor` means whatever the element's text `color` is. Change `color` once and the text, border and icon all follow it."
  }
 ],
 "ls": [
  {
   "q": "After `list-style: none` on a menu `ul`, the items are still pushed in from the left. Why?",
   "options": [
    "Hidden markers still take up their space",
    "`list-style-position` is still `inside`",
    "Each `li` keeps a default left margin",
    "The browser's 40px left padding remains"
   ],
   "answer": 3,
   "why": "`list-style: none` removes the markers but not the left padding the browser added to make room for them. Add `padding: 0` to the list."
  },
  {
   "q": "Your CSS counter labels every step as Step 1. What is the most likely mistake?",
   "options": [
    "The steps are `p` elements, not `li` items",
    "`counter-reset` is on each item, not the parent",
    "The counter name contains a hyphen in it",
    "The `content` is set on `::after`, not `::before`"
   ],
   "answer": 1,
   "why": "`counter-reset` restarts the count. Put it on each item and every item starts again from zero, so each shows 1. Reset once on the parent instead."
  },
  {
   "q": "Nested lists should be numbered 1.1, 1.2, 2.1 and so on. Which function prints the number of every level?",
   "options": [
    "`counter(item)`",
    "`counter(item, upper-roman)`",
    "`counters(item, \".\")`",
    "`attr(item)`"
   ],
   "answer": 2,
   "why": "`counters()` (with an s) prints the counter from every nesting level joined by the string you give. `counter()` prints only the innermost level, so you get 1, 2, 1, 2."
  }
 ],
 "lk": [
  {
   "q": "A link's underline sits tight under the letters and gets chopped by g, p and y. Which property adds a gap below the text?",
   "options": [
    "`text-underline-offset`",
    "`text-decoration-thickness`",
    "`line-height`",
    "`text-decoration-style`"
   ],
   "answer": 0,
   "why": "`text-underline-offset` moves the underline down from the text. `text-decoration-thickness` only changes how thick the line is."
  },
  {
   "q": "You write `a:visited { font-weight: 700 }` but visited links never turn bold. Why?",
   "options": [
    "Bold needs `!important` to override link styles",
    "`:visited` must come before `:link`",
    "Browsers allow only colour changes on `:visited`",
    "`font-weight` does not apply to inline link text"
   ],
   "answer": 2,
   "why": "For privacy, `:visited` may only change colours. If a visited link could change size, a page could measure its links and learn which sites you have been to."
  },
  {
   "q": "A disabled button shows `cursor: not-allowed`. Why should that not be its only sign of being disabled?",
   "options": [
    "`not-allowed` only works on links",
    "Touch screens have no cursor to show",
    "Disabled buttons ignore `cursor`",
    "Screen readers announce the cursor aloud"
   ],
   "answer": 1,
   "why": "Phones and tablets have no mouse cursor, so the hint never appears there. The button should also look disabled."
  }
 ],
 "tb": [
  {
   "q": "Table cells with `border: 1px solid` show double lines with gaps between them. Which one-line change gives single lines?",
   "options": [
    "`border-spacing: 2px`",
    "`table-layout: fixed`",
    "`border-collapse: collapse`",
    "`border-spacing: 0` on the cells"
   ],
   "answer": 2,
   "why": "The default `separate` draws a border round every cell with a gap between. `collapse` merges neighbouring borders into single lines."
  },
  {
   "q": "A long file name with no break point makes its column huge and pushes the table out of its box. What keeps the set column widths?",
   "options": [
    "`table-layout: fixed` plus a table width",
    "`table-layout: fixed` with `width: auto`",
    "`border-collapse: collapse` on the table",
    "`white-space: nowrap` on the file name cell"
   ],
   "answer": 0,
   "why": "`fixed` takes column widths from the table width and first row and ignores cell content. It needs a width on the table; with `width: auto` it does nothing."
  },
  {
   "q": "A sticky `thead th` scrolls away because an `overflow-x: auto` wrapper sits between the table and the real scroll box. What fixes it?",
   "options": [
    "Add `z-index: 10` to the header cells",
    "Use `top: 1px` instead of `top: 0`",
    "Set `position: fixed` on the `thead`",
    "Merge the two wrappers into one box"
   ],
   "answer": 3,
   "why": "Any overflow other than `visible` or `clip` between the header and the box that really scrolls grabs the sticky header. One scroll box means it sticks to the right one."
  }
 ],
 "fx": [
  {
   "q": "In a `display: flex` row, you want the items centred vertically. Which declaration does that?",
   "options": [
    "`justify-content: center`",
    "`align-items: center`",
    "`vertical-align: middle`",
    "`text-align: center`"
   ],
   "answer": 1,
   "why": "In a row the main axis runs left to right, so `justify-content` moves items sideways. `align-items` works across that axis, which in a row is up and down."
  },
  {
   "q": "Three buttons with labels of different lengths must come out exactly the same width. Which `flex` value fits best?",
   "options": [
    "`flex: auto`",
    "`flex: none`",
    "`flex: 0 0 auto`",
    "`flex: 1`"
   ],
   "answer": 3,
   "why": "`flex: 1` starts every item from a size of 0, so the space is split evenly no matter how long the text is. `flex: auto` starts from each label's width, so longer labels stay wider."
  },
  {
   "q": "A flex item holding a long `nowrap` file name pushes the Delete button out of its card, even though ellipsis is set. What fixes it?",
   "options": [
    "Add `min-width: 0` to the flex item",
    "Add `flex-wrap: wrap` to the container",
    "Add `white-space: normal` to the button",
    "Raise the item's `flex-grow` to 2"
   ],
   "answer": 0,
   "why": "Flex items default to `min-width: auto`, meaning they won't shrink below their content. `min-width: 0` lets the item shrink, so the text gets cut off with an ellipsis instead."
  }
 ],
 "gr": [
  {
   "q": "A grid uses `grid-template-columns: 25% 25% 50%` with `gap: 12px`. What happens?",
   "options": [
    "The gaps are taken out of the 50% column",
    "The columns shrink so the row fits exactly",
    "The row ends up 24px wider than its box",
    "The gap is ignored when percentages are used"
   ],
   "answer": 2,
   "why": "Percentages are worked out from the full container width and ignore `gap`, so the two 12px gaps stick out by 24px. `1fr 1fr 2fr` takes the gaps off first, so it fits."
  },
  {
   "q": "A grid uses `repeat(auto-fill, minmax(48px, 1fr))` and holds only two items in a wide container. What do you see?",
   "options": [
    "Two small items, empty tracks after them",
    "Two items stretched to fill the whole row width",
    "Two items stacked into a single column",
    "Two items overflowing the container edge"
   ],
   "answer": 0,
   "why": "`auto-fill` keeps the empty tracks, so the two items stay small and leave blank space. `auto-fit` would collapse the empty tracks and stretch the two items across the row."
  },
  {
   "q": "In a `1fr 1fr` grid, one long URL makes its column much wider than the other. Why?",
   "options": [
    "The long word doubles that column's `fr`",
    "The grid `gap` gets added to that column",
    "Text inside a grid cell can never clip or wrap",
    "`1fr` won't shrink below its content width"
   ],
   "answer": 3,
   "why": "`1fr` really means `minmax(auto, 1fr)`: the column can't get narrower than its content. Using `minmax(0, 1fr)` removes that minimum so both columns stay equal."
  }
 ],
 "ps": [
  {
   "q": "A badge with `position: absolute; top: 0; right: 0` inside a card lands in the page corner instead. What is the usual fix?",
   "options": [
    "Give the badge `position: fixed`",
    "Give the badge a much higher `z-index`",
    "Give the card `display: flex`",
    "Give the card `position: relative`"
   ],
   "answer": 3,
   "why": "An absolute box measures from its nearest positioned ancestor. A `static` card doesn't count, so the badge skips past it. `position: relative` makes the card the anchor."
  },
  {
   "q": "A sticky header stopped sticking after `overflow: hidden` was added to its wrapper to clip rounded corners. What keeps both the clipping and the sticking?",
   "options": [
    "Switch the header to `position: fixed`",
    "Use `overflow: clip` on the wrapper",
    "Add `z-index: 10` to the header",
    "Move `top: 0` onto the wrapper"
   ],
   "answer": 1,
   "why": "`overflow: hidden` turns the wrapper into a scroll container, so sticky sticks inside it even though it never scrolls. `overflow: clip` clips the same way without making a scroll container."
  },
  {
   "q": "An overlay is `position: absolute` inside a `position: relative` card. What does `inset: 0` on the overlay do?",
   "options": [
    "Removes the overlay's margins",
    "Centres it at its natural size",
    "Stretches it to cover the whole card",
    "Moves it to the page's top-left corner"
   ],
   "answer": 2,
   "why": "`inset: 0` sets top, right, bottom and left all to 0, so the overlay is pulled to every edge of its anchor, which here is the card."
  }
 ],
 "st": [
  {
   "q": "A plain block (not a flex or grid item) has `z-index: 9999` but still sits under its `position: relative` neighbour. What's missing?",
   "options": [
    "A `position` value other than `static`",
    "A negative `z-index` on the neighbour",
    "An even larger `z-index` number",
    "`display: block` on the element"
   ],
   "answer": 0,
   "why": "`z-index` is ignored on static elements unless they are flex or grid items. Give the box `position: relative` and its number starts to count."
  },
  {
   "q": "A dropdown with `z-index: 9999` hides under a header with `z-index: 1`. The dropdown's parent has `opacity: .99`. Why does it lose?",
   "options": [
    "Any `opacity` makes `z-index` ignored",
    "The header comes later in the HTML source order",
    "The parent's stacking context traps it",
    "`z-index` stops working above 999"
   ],
   "answer": 2,
   "why": "`opacity` below 1 makes the parent a stacking context, a sealed group. The 9999 only ranks the child inside that group, and the whole group sits behind the header."
  },
  {
   "q": "A blob with `z-index: -1` should sit behind a card's text, but it vanishes behind the card's background. Best fix?",
   "options": [
    "`position: relative` on the card alone",
    "`isolation: isolate` on the card",
    "`z-index: 0` on the blob",
    "`display: block` on the card"
   ],
   "answer": 1,
   "why": "`isolation: isolate` makes the card its own stacking context, so -1 means the bottom of the card, not behind it. It does this without fading, moving or re-anchoring anything."
  }
 ],
 "tr": [
  {
   "q": "A menu opens on click in 300ms but feels sluggish. Which easing usually makes it feel like it answered straight away?",
   "options": [
    "`ease-in`",
    "`ease-out`",
    "`linear`",
    "`ease-in-out`"
   ],
   "answer": 1,
   "why": "`ease-out` starts fast and slows down at the end, so the menu reacts at once. `ease-in` starts slow, which feels laggy right after a click."
  },
  {
   "q": "Why is animating `transform: translateX()` usually smoother than animating `left`?",
   "options": [
    "`transform` runs at double the frame rate",
    "`left` only works on absolute boxes",
    "`transform` skips the easing calculation",
    "`left` redoes layout and paint each frame"
   ],
   "answer": 3,
   "why": "Changing `left` makes the browser work out the layout and repaint pixels on every frame. `transform` just moves the already-painted box as a layer, which is much cheaper."
  },
  {
   "q": "`transition` is set only inside `.btn:hover`, not on `.btn`. What happens when the pointer leaves?",
   "options": [
    "The effect snaps back with no animation",
    "It animates back using the hover timing",
    "It animates back at a default 250ms",
    "The effect stays on until the next click"
   ],
   "answer": 0,
   "why": "The transition that runs is the one on the state you are going to. Leaving hover returns to the base rule, which has no transition, so it snaps. Put `transition` on the base rule."
  }
 ],
 "rs": [
  {
   "q": "What does `font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem)` do?",
   "options": [
    "Always picks the largest of the three",
    "Jumps between sizes at fixed breakpoints",
    "Grows with the window between 1.5rem and 3rem",
    "Uses 1.5rem on phones and 3rem on all other screens"
   ],
   "answer": 2,
   "why": "`clamp()` uses the middle value, which grows with the window width, but never lets it drop below the first value or rise above the last."
  },
  {
   "q": "A mobile-first stylesheet has `@media (min-width: 40em)` and `@media (min-width: 60em)` blocks with equal specificity. Which order is right?",
   "options": [
    "The 40em block first, then the 60em one",
    "The 60em block first, then the 40em one",
    "Order never matters inside media queries",
    "Both must be merged into a single query"
   ],
   "answer": 0,
   "why": "On wide screens both queries match, and with equal specificity the later rule wins. Putting the 60em block last lets it override the 40em one."
  },
  {
   "q": "An empty video embed starts flat and shoves the page down when it loads. Which CSS reserves its space from the start?",
   "options": [
    "`height: auto` on the embed",
    "`object-fit: cover` on the embed element",
    "`min-height: 0` on the embed",
    "`aspect-ratio: 16 / 9` with a width"
   ],
   "answer": 3,
   "why": "With a width and `aspect-ratio`, the browser can work out the height before any content arrives, so the space is held and nothing jumps when it loads."
  }
 ],
 "sh": [
  {
   "q": "Why stack several `box-shadow` layers instead of using one big blurry shadow?",
   "options": [
    "One shadow can't use a transparent colour",
    "Layered shadows take up space in the layout",
    "Browsers draw a single big shadow at low quality",
    "Mimics a crisp edge plus a soft far shadow"
   ],
   "answer": 3,
   "why": "Real objects cast a sharp dark edge where they touch the surface and a faint soft shadow further out. One big blur has neither, so the card looks like it floats on a smudge."
  },
  {
   "q": "A star-shaped SVG icon gets a square shadow. Which property makes the shadow trace the star's outline?",
   "options": [
    "`box-shadow` with a bigger blur",
    "`filter: drop-shadow()`",
    "`text-shadow` on the icon",
    "`box-shadow` with `inset`"
   ],
   "answer": 1,
   "why": "`box-shadow` always follows the element's rectangle. `filter: drop-shadow()` follows what is actually painted, including the transparent gaps around the star."
  },
  {
   "q": "A glass panel has `backdrop-filter: blur(8px)` and a semi-transparent background. What gets blurred?",
   "options": [
    "The panel's own text and children",
    "The panel's border and box shadow",
    "Whatever shows behind the panel",
    "The whole page except the panel"
   ],
   "answer": 2,
   "why": "`backdrop-filter` works on what is behind the element, seen through its see-through background, so the panel's own text stays sharp. To blur the element itself you would use `filter`."
  }
 ],
 "sp": [
  {
   "q": "`:is(#hero, .card) p` matches a paragraph inside a plain `.card`, with no `#hero` anywhere. What specificity does the rule have?",
   "options": [
    "(0,1,1), since only `.card` actually matched",
    "(1,0,1), from its heaviest argument `#hero`",
    "(0,0,1), because `:is()` adds nothing",
    "(1,1,1), adding both arguments together"
   ],
   "answer": 1,
   "why": "`:is()` always scores as its most specific argument, whether or not that argument is the one that matched. So `#hero` counts and the rule weighs like an id."
  },
  {
   "q": "A library styles headings with `.lib .title`, which keeps beating your `.mine` rule. What change in the library lets your single class win?",
   "options": [
    "Loading the library file after your stylesheet",
    "Rewriting it as `:is(.lib .title)`",
    "Adding `!important` to the library rule",
    "Wrapping it as `:where(.lib .title)`"
   ],
   "answer": 3,
   "why": "Everything inside `:where()` scores zero, so the library rule drops to (0,0,0) and your one class (0,1,0) beats it with no `!important` needed."
  },
  {
   "q": "An old file has `.btn { background: orange !important; }`. Your rule is `#btn { background: blue; }`. Which background does the button get?",
   "options": [
    "Orange: `!important` beats any normal rule",
    "Blue: an id outweighs a class",
    "Blue: your rule comes later in the file",
    "Orange, but only if the old file loads last"
   ],
   "answer": 0,
   "why": "An `!important` declaration beats every normal one, whatever the selectors weigh. Specificity only decides again when both sides are `!important`."
  }
 ],
 "cv": [
  {
   "q": "`:root` sets `--brand: tomato` and `--edge: 2px solid var(--brand)`. A `.theme-ocean` wrapper sets `--brand: skyblue`. What colour is `border: var(--edge)` inside it?",
   "options": [
    "Skyblue: `--brand` is read where it is used",
    "Skyblue, but only after a page reload",
    "Tomato: `--edge` was worked out on `:root`",
    "No border: nested variables are invalid"
   ],
   "answer": 2,
   "why": "A variable built from another is worked out where it is declared. `--edge` was finished on `:root` with tomato, and children inherit that finished value. Declare `--edge` on the elements that use it instead."
  },
  {
   "q": "`.a { --size: red; padding: 24px; padding: var(--size); }`. What padding does `.a` end up with?",
   "options": [
    "0, the default for `padding`",
    "24px, kept from the earlier line",
    "The same padding as its parent",
    "None: the whole rule is dropped"
   ],
   "answer": 0,
   "why": "The browser only finds out `red` is wrong after `var(--size)` has already won, so the 24px line is gone. `padding` doesn't inherit, so it resets to its default, 0."
  },
  {
   "q": "Space toggle: `.card { border: var(--on) 3px solid crimson; }`. Which value of `--on` turns the border on?",
   "options": [
    "`--on: initial` (a keyword)",
    "`--on: 0` (a number)",
    "`--on: none` (a keyword)",
    "`--on: ;` (empty value)"
   ],
   "answer": 3,
   "why": "`--on: ;` is set, to nothing, so `var(--on)` pastes in nothing and the border reads `3px solid crimson`. `initial` counts as not set, and `0` or `none` get pasted in and break the border."
  }
 ],
 "an": [
  {
   "q": "A fade-in with a 1s delay shows the element fully first, then it blinks to invisible and fades in. Which setting stops that first flash?",
   "options": [
    "`animation-fill-mode: forwards`",
    "`animation-fill-mode: none`",
    "`animation-direction: reverse`",
    "`animation-fill-mode: backwards`"
   ],
   "answer": 3,
   "why": "`backwards` applies the first keyframe during the delay, so the element waits invisible instead of showing its normal style. `both` would also do it and keep the end frame."
  },
  {
   "q": "Eight loader bars use `animation-delay: calc(var(--i) * 125ms)`. The last bar sits still for almost a second. What fixes it?",
   "options": [
    "Add `animation-fill-mode: both` to each bar",
    "Make the delay negative: `var(--i) * -125ms`",
    "Put the delay before the `animation` shorthand",
    "Change the easing to `steps(8)`"
   ],
   "answer": 1,
   "why": "A negative delay starts the animation as if it had already been running that long, so every bar is at a different point of the cycle from the very first frame, with no waiting."
  },
  {
   "q": "For users with `prefers-reduced-motion: reduce`, what should happen to a spinning loading icon?",
   "options": [
    "Remove it so nothing on the page moves",
    "Leave it as is, since spinners are small",
    "Swap the spin for a calm pulse",
    "Set its duration to `0.01ms` so it ends at once"
   ],
   "answer": 2,
   "why": "Reduce means calmer, not nothing. People still need to see that something is working, so swap the spin for a gentle pulse instead of deleting or freezing it."
  }
 ],
 "tf": [
  {
   "q": "`.b { transform: rotate(45deg) translate(96px); }`. Where does it land compared with `translate(96px) rotate(45deg)`?",
   "options": [
    "Down the diagonal, along its turned x axis",
    "Same place: function order doesn't matter",
    "Straight right, but turned twice as far",
    "Back at its start: rotate cancels the move"
   ],
   "answer": 0,
   "why": "Each function moves the box's own axes for the ones after it. Rotating first tilts the x axis, so the 96px move runs diagonally instead of straight right."
  },
  {
   "q": "A box sits at `transform: translate(96px)`. On hover, `transform: scale(1.3)` makes it slide back to x: 0. Which hover rule keeps its position?",
   "options": [
    "`transform: scale(1.3) !important`",
    "`transform-origin: 96px 0`",
    "`scale: 1.3`",
    "`will-change: transform`"
   ],
   "answer": 2,
   "why": "`transform` is one property, so a new value replaces the whole list and loses the translate. The separate `scale` property leaves `transform` alone and just adds the scaling."
  },
  {
   "q": "A dropdown animates in from `scale(0)` but grows out of its own middle, looking detached from its button. What makes it grow from the button?",
   "options": [
    "Add `perspective` to the menu's parent",
    "Set `transform-origin: top` on the menu",
    "Animate `translate` instead of `scale`",
    "Use `transform-style: preserve-3d`"
   ],
   "answer": 1,
   "why": "`transform-origin` is the point a transform scales and turns around. It defaults to `center`; moving it to the top edge, next to the button, makes the menu grow out of the button."
  }
 ],
 "sc": [
  {
   "q": "A sideways row of cards stops wherever the finger lets go, leaving cards cut in half. Which pair of properties fixes it?",
   "options": [
    "`overflow-x: auto` + `flex: 0 0 75%`",
    "`scroll-snap-type` + `scroll-snap-align`",
    "`overscroll-behavior: contain` on the row",
    "`scrollbar-gutter: stable` on the row"
   ],
   "answer": 1,
   "why": "`scroll-snap-type` on the scroller plus `scroll-snap-align` on each child makes a scroll come to rest on a card instead of between two."
  },
  {
   "q": "With a 40px sticky header, clicking a `#pricing` link leaves the section's heading hidden under the header. What fixes where it lands?",
   "options": [
    "`position: sticky` on the heading",
    "`margin-top: 48px` on the heading",
    "`overscroll-behavior: contain` on `html`",
    "`scroll-margin-top: 48px` on the heading"
   ],
   "answer": 3,
   "why": "`scroll-margin-top` is space the browser leaves above an element when it scrolls it into view, so the heading stops below the header. Nothing moves until such a scroll happens."
  },
  {
   "q": "You scroll a chat panel to the bottom, keep scrolling, and the whole page starts moving under it. Which declaration on the panel stops that?",
   "options": [
    "`overscroll-behavior: contain`",
    "`scrollbar-gutter: stable`",
    "`scroll-snap-type: y mandatory`",
    "`overflow-y: hidden`"
   ],
   "answer": 0,
   "why": "By default, once the panel hits its end the scroll passes on to the page behind it. `overscroll-behavior: contain` keeps the scroll inside the panel."
  }
 ],
 "pe": [
  {
   "q": "`.label::before` has `display: inline-block`, a width, a height and a background, yet nothing shows. What is missing?",
   "options": [
    "`position: relative` on `.label`",
    "`z-index: 1` on the pseudo-element",
    "`content: \"\"` on the pseudo-element",
    "`visibility: visible` on `.label`"
   ],
   "answer": 2,
   "why": "`::before` and `::after` only exist when they have a `content` value; an empty string is enough. Without it the box is never created, so its other styles do nothing."
  },
  {
   "q": "A stretched link uses `.card a::after { content: \"\"; position: absolute; inset: 0; }`, but the overlay covers the whole page. What was forgotten?",
   "options": [
    "`position: relative` on `.card`",
    "`display: block` on the `::after`",
    "`z-index: 1` on the link itself",
    "`overflow: hidden` on the `body`"
   ],
   "answer": 0,
   "why": "An absolute box with `inset: 0` covers its nearest positioned ancestor. Without `position: relative` on the card, that ancestor is something further up, maybe the whole page."
  },
  {
   "q": "Which of these can you change on a list bullet with `::marker`?",
   "options": [
    "The `padding` around the bullet",
    "A `background` behind the bullet",
    "The `margin` between bullet and text",
    "The bullet's `color` and `font-size`"
   ],
   "answer": 3,
   "why": "`::marker` accepts only a short list of properties, such as `color` and the font ones. For a background, padding or margin, build the bullet with `li::before` instead."
  }
 ],
 "fm": [
  {
   "q": "Buttons show a focus ring after every mouse click, so a designer wants `outline: none`. What is the better fix?",
   "options": [
    "Remove the outline and rely on hover styles",
    "Keep `:focus` but use a lighter ring colour",
    "Use `:active` to hide the ring while clicking",
    "Draw the ring on `:focus-visible` instead"
   ],
   "answer": 3,
   "why": "`:focus-visible` matches only when the browser thinks a ring is needed, mainly for keyboard use. Mouse users stop seeing it, and keyboard users still know where they are."
  },
  {
   "q": "A signup form opens with every empty required field already red. Which selector waits until the user has edited a field and moved on?",
   "options": [
    "`:invalid`",
    "`:user-invalid`",
    "`:required`",
    "`:placeholder-shown`"
   ],
   "answer": 1,
   "why": "`:invalid` matches a broken field straight away, before any typing. `:user-invalid` waits until the user changes the field and leaves it, or tries to submit the form."
  },
  {
   "q": "You set `appearance: none` on a checkbox. It vanishes, yet clicking its label still ticks it. Why?",
   "options": [
    "It was turned into a plain `div`",
    "`appearance: none` also hides the input",
    "The box and tick were the browser's drawing",
    "It now needs `:checked` styles to be clickable"
   ],
   "answer": 2,
   "why": "`appearance: none` removes the browser's built-in look but keeps a real input, so labels, Space and form submission still work. The box and tick were drawn by the browser, so you draw your own."
  }
 ],
 "hs": [
  {
   "q": "What does `.card:has(img)` select?",
   "options": [
    "Every `img` element that sits somewhere inside a `.card`",
    "The `.card` itself, when an image is anywhere inside it",
    "Only cards whose direct child is an `img`, not deeper ones",
    "The first image inside each `.card`, ignoring the rest"
   ],
   "answer": 1,
   "why": "`:has()` styles the outer element (the card) based on what it contains. It looks at any depth; you'd add `>` to check direct children only."
  },
  {
   "q": "A card should show \"Ready\" only when none of its fields are invalid. Which selector does that?",
   "options": [
    "`.card:has(:valid)`",
    "`.card:has(:valid):has(:required)`",
    "`.card:not(:invalid)`",
    "`.card:not(:has(:invalid))`"
   ],
   "answer": 3,
   "why": "`:has(:valid)` matches as soon as one field is valid. Wrapping `:has(:invalid)` in `:not()` asks \"is there no invalid field?\", which is what Ready means."
  },
  {
   "q": "What does the `to (.content)` part of `@scope (.card) to (.content)` do?",
   "options": [
    "Stops the rules at `.content`, so things inside it are left alone",
    "Applies the rules only to the `.content` element inside the card",
    "Makes rules inside `.content` win over the card's own rules",
    "Limits the scope to only those cards that contain a `.content` child"
   ],
   "answer": 0,
   "why": "It is a lower boundary: the rules apply inside `.card` but stop at `.content`, so text dropped into that slot doesn't pick up the card's styles."
  }
 ],
 "cq": [
  {
   "q": "The same card sits in a narrow sidebar and a wide main column. Why does `@container` handle this better than `@media`?",
   "options": [
    "`@container` runs faster because it skips the window size check",
    "`@media` can't change `grid-template-columns`, only font sizes",
    "`@media` reads the window, which is the same width for both cards",
    "`@container` styles the container element itself, not its children"
   ],
   "answer": 2,
   "why": "Both cards share one window, so a media query switches them together. A container query measures the box each card sits in, so each card picks its own layout."
  },
  {
   "q": "An `@container (min-width: 200px)` rule never applies, however wide the card gets, and no error shows. What is the likeliest cause?",
   "options": [
    "No ancestor of the card has `container-type` set",
    "The `min-width` value needs to be written in `cqi` units",
    "`@container` rules must come before all other rules in the file",
    "The card itself needs `container-type: inline-size` on it"
   ],
   "answer": 0,
   "why": "A container query looks for an ancestor with `container-type`; with none it silently never matches. Setting it on the card itself doesn't help, because a container can't query its own size."
  },
  {
   "q": "What does `@container style(--variant: compact)` check?",
   "options": [
    "Whether the container is narrower than a preset compact width value",
    "Whether the card has a class named `compact` on it",
    "Whether the browser supports a compact layout mode",
    "Whether a custom property on the container equals `compact`"
   ],
   "answer": 3,
   "why": "A style query tests a custom property's value on the container (an ancestor) instead of its size. Set `--variant` on a wrapper and every rule that checks it reacts."
  }
 ],
 "ly": [
  {
   "q": "After `@layer base, theme;` the rule `#buy` (blue) is in `base` and `button` (orange) is in `theme`. What colour is `button#buy`?",
   "options": [
    "Orange, because the later layer wins over specificity",
    "Blue, because an id selector beats an element selector",
    "Blue, because `base` is listed first in the order",
    "Orange, because element rules always beat id rules"
   ],
   "answer": 0,
   "why": "Between layers, order decides: the later layer wins however heavy the selectors in the earlier one are. Specificity only matters inside the same layer."
  },
  {
   "q": "Your CSS is all in layers; a third-party stylesheet isn't. Its plain `button` rule beats your `#buy` rule. Which change lets your rules win?",
   "options": [
    "Wrap all of your rules in one more layer, named `override`",
    "Declare your own layers after the library's link tag",
    "Import the library into a layer with `layer(library)`",
    "Raise your selector to `#buy#buy` to outweigh it"
   ],
   "answer": 2,
   "why": "Unlayered styles beat every layered style, whatever the selectors. Put the library into a layer and keep your rules unlayered, and yours win without a specificity fight."
  },
  {
   "q": "Layer `base` sets `mark` green; the later layer `theme` has `mark.plain { background: revert-layer; }`. What background does `mark.plain` get?",
   "options": [
    "The browser's default yellow for `<mark>`",
    "Green, the value from the `base` layer",
    "Transparent, as if no background were set",
    "Pink, from the other `mark` rule in `theme`"
   ],
   "answer": 1,
   "why": "`revert-layer` throws away this layer's value and falls back to the earlier layer, here green from `base`. `revert` would go all the way back to the browser's yellow."
  }
 ],
 "gx": [
  {
   "q": "Cards use `grid-template-rows: subgrid` but only `grid-row: span 1`. Each has a title, text and button. What happens?",
   "options": [
    "Each card quietly creates its own three rows instead",
    "The subgrid is ignored and the cards fall back to block",
    "The cards widen to fit their three parts side by side",
    "The extra parts pile into the last row and overlap"
   ],
   "answer": 3,
   "why": "A subgrid only has the parent rows it spans and can't add more. With one row and three parts, they land in the same row and overlap, so span as many rows as there are parts."
  },
  {
   "q": "What does `align-content: center` do on an ordinary `display: block` box with a fixed height?",
   "options": [
    "Nothing; it only works on flex and grid containers",
    "Centres its content vertically; children stay blocks",
    "Centres each child horizontally inside the box",
    "Turns the box into a flex container behind the scenes"
   ],
   "answer": 1,
   "why": "Blocks now support `align-content`, so content can be centred vertically without making the box flex or grid, and the children keep normal block layout."
  },
  {
   "q": "Why does a normal grid of uneven tiles leave holes that `display: grid-lanes` avoids?",
   "options": [
    "Normal grids can't hold tiles of different heights at all",
    "Normal grids add an extra gap under every tile by default",
    "Each row is as tall as its tallest tile; lanes drop rows",
    "Grid lanes shrinks every tile to the shortest tile's height"
   ],
   "answer": 2,
   "why": "In a normal grid, short tiles leave empty space below them in their row. Grid lanes keeps the columns but drops the rows, dropping each tile into whichever column is shortest."
  }
 ],
 "co": [
  {
   "q": "Yellow and blue at `hsl(… 100% 50%)` look very different in brightness. What does `oklch()` do differently?",
   "options": [
    "It forces every colour to the same chroma automatically",
    "It stores colours as hex so the screen can't distort them",
    "Its L follows how eyes see, so equal L looks equally light",
    "It averages red, green and blue to work out the lightness"
   ],
   "answer": 2,
   "why": "HSL lightness is just maths on the red, green and blue numbers, so yellow glows and blue looks dark at the same value. OKLCH lightness follows human vision, so equal L looks close to equally light."
  },
  {
   "q": "Mixing blue and yellow with `color-mix()` gives a muddy grey. Which change keeps the middle colour vivid?",
   "options": [
    "Swap the order so yellow comes first in the mix",
    "Give both colours percentages that add up to 100%",
    "Mix in `srgb` with a smaller share of yellow",
    "Mix `in oklch` instead of `in srgb`"
   ],
   "answer": 3,
   "why": "`srgb` averages the red, green and blue numbers, which greys out between very different hues. `oklch` travels round the colour wheel, so the midpoint stays colourful."
  },
  {
   "q": "`background: light-dark(white, #1e1e24)` always shows white, even on a device set to dark mode. What is missing?",
   "options": [
    "A `color-scheme` on the element or an ancestor",
    "A `prefers-color-scheme: dark` media query wrapped around it",
    "A `@supports` check for `light-dark()` before it",
    "A matching `color: light-dark()` on the same element"
   ],
   "answer": 0,
   "why": "`light-dark()` follows the colour scheme in effect. With no `color-scheme` set (for example `:root { color-scheme: light dark; }`) it always picks the first, light value."
  }
 ],
 "mo": [
  {
   "q": "A toast switches from `display: none` to `display: block` with an opacity transition, yet it pops in instantly. Why?",
   "options": [
    "Transitions can't animate `opacity` on block elements",
    "Nothing was drawn before, so there's no old value to blend",
    "The transition must sit on `.toast.open` rather than `.toast`",
    "`display: block` resets every transition on the element"
   ],
   "answer": 1,
   "why": "A transition blends an old value into a new one. An element coming from `display: none` has no old style, so it's drawn in its final state; `@starting-style` supplies the \"before\" value."
  },
  {
   "q": "A transition on `--angle` from `0deg` to `270deg` jumps straight to the end instead of gliding. What fixes it?",
   "options": [
    "Register it with `@property` and `syntax: \"<angle>\"`",
    "Write the values as plain numbers without the `deg` unit",
    "Add `will-change: --angle` so the browser prepares it",
    "Switch to `transition-timing-function: linear` on it"
   ],
   "answer": 0,
   "why": "An unregistered custom property is just text, and text can't be halfway between two values, so it flips. Giving it a type with `@property` tells the browser how to blend it."
  },
  {
   "q": "What does `animation-timeline: view()` tie an animation to?",
   "options": [
    "The time since the page finished loading",
    "The whole scroller's progress from its top to its bottom edge",
    "The element's progress as it crosses the visible area",
    "The viewport width as the window is resized"
   ],
   "answer": 2,
   "why": "`view()` drives the animation by how far the element has moved through the scroller's visible area, which suits reveal-on-scroll. `scroll()` is the one that follows the whole scroller."
  }
 ],
 "ux": [
  {
   "q": "A tooltip uses `position-area: top` and `position-try-fallbacks: flip-block`. Its button is at the very top edge. What happens?",
   "options": [
    "The tooltip's text is flipped upside down to fit",
    "It stays above and is cut off by the edge of the page",
    "A script re-measures the button on every scroll event",
    "It moves below the button, as there's no room above"
   ],
   "answer": 3,
   "why": "Fallbacks are positions the browser tries when the first would be cut off. `flip-block` mirrors top to bottom, so the tooltip drops below its button."
  },
  {
   "q": "A popup inside a box with `overflow: hidden` isn't clipped when it uses the `popover` attribute. Why?",
   "options": [
    "Popovers get `z-index: 9999` from the browser's own styles",
    "The browser moves the popover's HTML to the end of the body",
    "Popovers open in the top layer, above all page stacking",
    "The attribute switches the parent to `overflow: visible`"
   ],
   "answer": 2,
   "why": "An open popover is drawn in the top layer, a separate layer above the whole page, so no `z-index` or parent `overflow: hidden` can cover or clip it."
  },
  {
   "q": "A heading wraps onto two lines: one long line, then one short word. Which declaration evens the two lines out?",
   "options": [
    "`white-space: nowrap`",
    "`text-wrap: balance`",
    "`text-wrap: stable`",
    "`text-wrap: wrap`"
   ],
   "answer": 1,
   "why": "`balance` spreads the words so the lines are about the same length, which suits short blocks like headings. `pretty` is aimed at a lone last word in longer paragraphs."
  }
 ],
 "fn": [
  {
   "q": "An `if()` has `style(--size: big)` and `style(--size: small)` branches, no `else`, and `--size` is `medium`. What happens where `if()` works?",
   "options": [
    "The property turns invalid: inherited or initial value applies",
    "The browser uses the plain fallback value written on the line above",
    "The first branch is used, since it is listed first",
    "The last branch is used, since later branches win"
   ],
   "answer": 0,
   "why": "The browser kept the `if()` line, so when nothing matches and there's no `else` the value becomes invalid and the property resets; it doesn't go back to your fallback line. Always end with `else`."
  },
  {
   "q": "What advantage does a CSS `@function` have over a Sass mixin for a fluid `clamp()` size?",
   "options": [
    "It is compiled into fixed numbers up front, so pages load faster",
    "It runs live, so it still reacts to containers and variables",
    "It works in every browser without any fallback value",
    "It can change the HTML markup as well as the styles"
   ],
   "answer": 1,
   "why": "A Sass mixin runs once at build time and outputs fixed values. A CSS function is worked out by the browser, so `cqi` units and custom properties inside it keep responding."
  },
  {
   "q": "With `animation-delay: calc((sibling-index() - 1) * 120ms)`, what delay does the third item in a list get?",
   "options": [
    "360ms, three items times 120ms each",
    "120ms, because only the first item is skipped",
    "0ms, because the first two items absorb it",
    "240ms, because the index starts at 1"
   ],
   "answer": 3,
   "why": "`sibling-index()` counts from 1, so the third item is 3. (3 - 1) × 120ms = 240ms, and the first item gets no delay."
  }
 ],
 "nx": [
  {
   "q": "Why style a dropdown with `appearance: base-select` instead of rebuilding it from `div`s and JavaScript?",
   "options": [
    "It removes the need for any `<option>` elements in the HTML",
    "It renders the dropdown as plain text with no picker",
    "The real select keeps keyboard and screen reader support",
    "It lets you style the select with no opt-in at all"
   ],
   "answer": 2,
   "why": "Home-made dropdowns often lose keyboard, screen reader and mobile picker behaviour. `base-select` lets you style the real `<select>`, which keeps all of that."
  },
  {
   "q": "Badge text looks slightly off-centre even with equal top and bottom padding. What does `text-box: trim-both cap alphabetic` change?",
   "options": [
    "It removes the left and right padding around the text",
    "It shrinks the font until the text fits the padding",
    "It centres the text vertically using flexbox inside",
    "It cuts the line box to the cap tops and the baseline"
   ],
   "answer": 3,
   "why": "Every line carries invisible space above and below the letters, so padding looks uneven. Trimming the line box to the top of the capitals and the baseline makes the padding hug the visible letters."
  },
  {
   "q": "What does `@container scroll-state(stuck: top)` let you do without JavaScript?",
   "options": [
    "Style a sticky header's children only while it is stuck",
    "Make any header sticky as soon as the user starts scrolling",
    "Snap the page back to the top when scrolling stops",
    "Detect whether the page has a scrollbar at the top"
   ],
   "answer": 0,
   "why": "With `container-type: scroll-state` on a sticky element, this query matches only while it's actually stuck, so you can add a shadow then. That used to need a scroll listener or IntersectionObserver."
  }
 ],
 "dt": [
  {
   "q": "A button matches several rules that set `padding`. Which DevTools pane tells you the final value and which rule set it?",
   "options": [
    "The Styles pane, which lists every matching rule",
    "The Computed pane, which shows the one final value",
    "The Console, by logging the element's inline style",
    "The Network panel, which lists every loaded stylesheet"
   ],
   "answer": 1,
   "why": "The Styles pane lists every match and leaves you to work out the winner. The Computed pane shows the single final value and the rule that set it."
  },
  {
   "q": "You force `:hover` on a button in DevTools, but its menu, opened by JavaScript on `mouseenter`, stays shut. Why?",
   "options": [
    "Forced states only work on links, not on buttons",
    "The menu also needs `:focus` forced, not just `:hover`",
    "DevTools must reload the page before states apply",
    "Forcing changes CSS matching; no mouse event fires"
   ],
   "answer": 3,
   "why": "Forcing a state only makes CSS selectors like `:hover` match. No real mouse event happens, so JavaScript waiting for `mouseenter` never runs."
  },
  {
   "q": "In the Elements panel, a container you meant to be a grid shows no grid badge. What does that most likely mean?",
   "options": [
    "It isn't a grid: a typo or a losing `display` rule",
    "The grid has no gaps, so there is nothing to draw",
    "Overlays only show for grids that use named areas",
    "The grid has too few items to be worth an overlay"
   ],
   "answer": 0,
   "why": "DevTools puts the badge on every grid or flex container. No badge means `display: grid` never applied, so look for a typo or a rule that lost."
  }
 ],
 "db": [
  {
   "q": "Why debug layout with `* { outline: 1px solid red }` rather than a `border`?",
   "options": [
    "Outlines are drawn only around empty boxes",
    "Borders are ignored on boxes with no content",
    "Outlines take no space, so nothing moves",
    "Outlines are the only lines DevTools can show"
   ],
   "answer": 2,
   "why": "An outline is drawn without taking up room, so the layout stays exactly as it was. A border adds width to every box and can cause a new bug."
  },
  {
   "q": "A page scrolls sideways on phones. The culprit is a banner with `width: 100vw` inside a padded parent. What's the better fix?",
   "options": [
    "Give the banner `width: 100%` instead",
    "Add `overflow-x: hidden` to the body to hide it",
    "Swap it for `width: 100vh` on the banner",
    "Give the body `min-width: 0` instead"
   ],
   "answer": 0,
   "why": "`100vw` counts the scrollbar and ignores the parent's padding, so it ends up wider than the page. `100%` fits the parent; hiding overflow only cuts off what pokes out."
  },
  {
   "q": "Three rules set an `h2` colour: `#main h2`, `.card .title h2` and `article section h2`. Which wins?",
   "options": [
    "`.card .title h2`, because it has two classes",
    "`article section h2`, because it has three parts",
    "Whichever of the three comes last in the file",
    "`#main h2`, because one id beats any classes"
   ],
   "answer": 3,
   "why": "Specificity is compared id count first. `#main h2` has one id and the others have none, so it wins however many classes or types they have."
  }
 ],
 "pf": [
  {
   "q": "Why is `* { will-change: transform; }` a bad idea?",
   "options": [
    "It disables every transition on the page",
    "Browsers ignore it unless set from JavaScript",
    "It only affects elements with `position: fixed`",
    "Each element may get a layer, eating memory"
   ],
   "answer": 3,
   "why": "`will-change` can give an element its own layer in graphics memory. On everything, that slows a phone down, and every element also becomes a stacking context."
  },
  {
   "q": "You add `contain: content` to a widget, and now its dropdown is cut off at the widget's edge. Why?",
   "options": [
    "`contain` sets the widget's height to zero",
    "Paint containment clips like `overflow: clip`",
    "The dropdown's `z-index` is reset to auto",
    "`contain` turns off absolute positioning inside"
   ],
   "answer": 1,
   "why": "`contain: content` includes paint containment, which clips anything drawn outside the box, so dropdowns and tooltips that poke out get cut."
  },
  {
   "q": "To animate a progress bar growing so it stays smooth on a cheap phone, what should you animate?",
   "options": [
    "`width`, from 0 to the full length",
    "`left`, sliding the bar in from the side",
    "`transform: scaleX()` on a full-width bar",
    "`box-shadow`, spreading it out across the whole bar"
   ],
   "answer": 2,
   "why": "`transform` can usually skip layout and paint and only recomposite layers. `width` and `left` redo layout every frame, and `box-shadow` repaints."
  }
 ],
 "a11": [
  {
   "q": "Grey `#777` text on white has a contrast ratio of 4.48:1. Does it pass WCAG AA for normal 16px text?",
   "options": [
    "No, AA needs at least 4.5:1 for normal text",
    "Yes, AA only needs 3:1 at any text size at all",
    "Yes, anything above 4:1 counts as AA",
    "No, AA needs at least 7:1 for all normal text"
   ],
   "answer": 0,
   "why": "AA requires 4.5:1 for normal text, so 4.48:1 just misses. 3:1 is the bar for large text, and 7:1 is the stricter AAA level."
  },
  {
   "q": "In Windows forced-colours mode, a selected option marked only by its background can't be seen. What keeps it visible?",
   "options": [
    "A stronger `box-shadow` around the option",
    "A brighter background colour with `!important`",
    "A `border`, even a transparent one",
    "A larger `font-size` on the selected option"
   ],
   "answer": 2,
   "why": "Forced colours replace backgrounds and remove shadows, but borders and outlines survive and are redrawn in the text colour, even when set to transparent."
  },
  {
   "q": "Why not hide an icon button's text label with `display: none`?",
   "options": [
    "It makes the button lose its keyboard focus",
    "It hides the text from screen readers too",
    "It leaves an empty gap where the text was",
    "Browsers ignore `display: none` on buttons"
   ],
   "answer": 1,
   "why": "`display: none` removes the text for screen readers as well, so they just say 'button'. `.sr-only` hides it from the eyes but keeps it readable."
  }
 ],
 "rf": [
  {
   "q": "Why does a modern reset set `box-sizing: border-box` on every element?",
   "options": [
    "So boxes ignore their padding entirely",
    "So `width` includes padding and border",
    "So margins collapse between all siblings",
    "So images stop leaving a gap underneath"
   ],
   "answer": 1,
   "why": "With the default `content-box`, padding and border are added on top of `width`, so a `width: 100%` box with padding spills out. `border-box` counts them inside."
  },
  {
   "q": "A site is translated into Arabic with `dir=\"rtl\"`. Which declaration moves to the other side by itself?",
   "options": [
    "`border-left: 6px solid #333`",
    "`padding-right: 12px`",
    "`right: 8px` on the tag",
    "`margin-inline-start: 24px`"
   ],
   "answer": 3,
   "why": "Logical properties use start and end, which follow the reading direction. In right-to-left text, inline-start is the right side; physical left and right stay put."
  },
  {
   "q": "With `@layer base, components, utilities;`, `.card .btn` in components and `.bg-pink` in utilities both set a background. Which wins?",
   "options": [
    "`.card .btn`, because it is more specific",
    "Whichever rule appears last in the file",
    "`.bg-pink`, because its layer comes later",
    "Neither: the browser's default background shows"
   ],
   "answer": 2,
   "why": "Between layers, layer order is checked before specificity, and a later layer beats an earlier one for normal rules. So the utility wins without `!important`."
  }
 ],
 "pr": [
  {
   "q": "In a print stylesheet, why write each external link's address after it with `attr(href)`?",
   "options": [
    "It makes the links clickable in a saved PDF",
    "Printers drop link text that has no address",
    "Paper can't be clicked, so readers need the URL",
    "It stops the link colour being dropped on paper"
   ],
   "answer": 2,
   "why": "On paper a link like 'returns page' can't be followed. Printing the address next to it lets the reader type it in."
  },
  {
   "q": "What does the `@page` rule control?",
   "options": [
    "The sheet's paper size and its margins",
    "Which elements are hidden when printing",
    "Where paragraphs break across pages",
    "Whether background colours get printed or not"
   ],
   "answer": 0,
   "why": "`@page` styles the sheet itself: the paper size, such as A4 or letter, and the margin between the paper edge and your content."
  },
  {
   "q": "An invoice box prints with its total spilling onto page 2. Which rule keeps the box on one page?",
   "options": [
    "`break-before: page` on the box",
    "`orphans: 3` on the box",
    "`print-color-adjust: exact` on the box",
    "`break-inside: avoid` on the box"
   ],
   "answer": 3,
   "why": "`break-inside: avoid` asks the browser not to split the box, so it moves to the next page whole. It's only a request: a box taller than a page still splits."
  }
 ],
 "ar": [
  {
   "q": "Why do teams use a class naming system such as BEM or CSS modules?",
   "options": [
    "Class names are global, so similar names collide",
    "Browsers can't match class names without one",
    "It makes selectors load faster in the browser",
    "Without one, a class can be used only once per page"
   ],
   "answer": 0,
   "why": "Class names are shared across the whole page, so two components that both use `.title` override each other. A naming system keeps names unique."
  },
  {
   "q": "Why should components read `--color-action` rather than `--blue-600` directly?",
   "options": [
    "Custom properties named after colours are invalid",
    "A rebrand or dark theme changes one mapping",
    "Semantic tokens are faster for the browser",
    "Raw tokens can't be used inside `var()`"
   ],
   "answer": 1,
   "why": "If components use the semantic token, a theme or rebrand only changes what `--color-action` points to, instead of editing every component that used blue."
  },
  {
   "q": "You save the user's theme choice in `localStorage`. Why apply it from a small script in the `head`, before first paint?",
   "options": [
    "`localStorage` can only be read inside `head`",
    "So `prefers-color-scheme` gets turned off",
    "Attributes set later are ignored by CSS",
    "Otherwise the page flashes the wrong theme"
   ],
   "answer": 3,
   "why": "If the theme attribute is set after the page has drawn, the default theme shows first and then switches, so the page flashes on every load."
  }
 ],
 "sb": [
  {
   "q": "In `scrollbar-color: #d6336c #eeece6;`, what do the two colours set?",
   "options": [
    "The track first, then the thumb",
    "The thumb first, then the track",
    "The bar in light mode, then in dark mode",
    "The thumb at rest, then on hover"
   ],
   "answer": 1,
   "why": "The first colour is the thumb, the part you drag. The second is the track behind it."
  },
  {
   "q": "What's the risk of `scrollbar-width: none` on a sideways-scrolling row of cards?",
   "options": [
    "The row stops scrolling entirely",
    "The cards lose their focus styles",
    "Nothing shows there are more cards",
    "The page gets a second scrollbar"
   ],
   "answer": 2,
   "why": "`none` hides the bar but the row still scrolls. Without it the row looks complete and mouse users have no handle to drag, so add another visible cue."
  },
  {
   "q": "A dark theme sets only dark background and text colours, yet Chrome still draws bright scrollbars. What fixes it with no scrollbar CSS?",
   "options": [
    "`color-scheme: dark` on the dark area",
    "`scrollbar-width: thin` on each box",
    "`overflow: hidden` on the root element",
    "A darker `background` on each scroll box"
   ],
   "answer": 0,
   "why": "Chrome and Edge draw default scrollbars light or dark from the element's `color-scheme`, not from its background colour."
  }
 ],
 "kit": [
  {
   "q": "In the kit, what does a quiz block like this one test?",
   "options": [
    "Only browser support tables",
    "That the quiz widget renders, scores and retries",
    "The speed of the dev server",
    "Which theme is active"
   ],
   "answer": 1,
   "why": "The kit page exercises every widget shape, so this one question checks the quiz box paints, marks answers and resets."
  }
 ]
};
