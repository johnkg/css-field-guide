// Learning paths: short routes through tips and challenges that already exist. Order here is the order shown. Keep a path at 8 to 12 steps.
//   id, title, for     the path's key (kept in cfg.path), its name and who it helps
//   then               id of the path to suggest afterwards
//   steps              [id, why]: a tip id ("tip-…") or a challenge box ("cha-<chapter>"), and one plain sentence on why it comes now.
//                      Explain here any word the step uses that no earlier step has covered. Renaming a tip changes its id: fix it here too.
window.CFG_PATHS = [
  {
    id: 'start', title: 'First steps', for: 'You are new to CSS.', then: 'layout',
    steps: [
      ['tip-sel-type-vs-class-vs-id', 'A rule says what to style: p is every paragraph, .note is anything with class="note", #intro is the one thing with that id. When rules disagree, this decides the winner.'],
      ['tip-sel-source-order-breaks-ties', 'Same question, but now both rules weigh the same.'],
      ['tip-bx-padding-vs-margin', 'On to boxes: the two kinds of space you will use in almost every rule you write.'],
      ['cha-bx', 'Your turn: give a card the right kind of space.'],
      ['tip-bx-content-box-vs-border-box', 'That space can make a box wider than the width you set. See why, and how to stop it.'],
      ['tip-ty-rem-vs-em-compounding', 'Text sizes next. One of these units stays predictable when boxes sit inside boxes, the other does not.'],
      ['tip-ty-unitless-line-height', 'The gap between lines is handed down from parent to child too, and has the same kind of trap.'],
      ['tip-dp-block-vs-inline-vs-inline-block', 'Why width and height do nothing on a link, and what to do about it.'],
      ['tip-un-max-width-margin-inline-auto', 'Width, margin and block boxes together: a centred column that fits any screen.'],
      ['cha-un', 'Finish by building that column yourself.']
    ]
  },
  {
    id: 'layout', title: 'Page layout', for: 'You can style things, but not put them where you want.', then: 'phone',
    steps: [
      ['tip-fx-justify-content-vs-align-items', 'Flexbox lays things out in one row or one column. Learn its two directions first; everything else builds on them.'],
      ['tip-fx-margin-left-auto-push', 'Those two properties move all items. This moves just one.'],
      ['cha-fx', 'Use it on a menu bar, where you will need it most.'],
      ['tip-gr-fr-units', 'Grid handles rows and columns together. fr is how its columns share the space.'],
      ['tip-gr-repeat-auto-fit-minmax', 'Add a smallest size to fr, and the grid works out the number of columns by itself.'],
      ['cha-gr', 'Write that one line yourself.'],
      ['tip-gr-grid-template-areas', 'From a list of cards to a whole page: draw the layout as a small map in text.'],
      ['tip-rc-header-sidebars-and-footer-that-reflow', 'The same map used on a real page. @media (min-width: …) means “only when the window is at least this wide”, so each size gets its own map.'],
      ['tip-ps-position-values', 'Flexbox and grid mostly place things side by side. position is the usual way to put one thing on top of another, or keep it in view while you scroll.'],
      ['tip-ps-containing-block-for-absolute', 'absolute has one surprise: what it measures from. “Positioned” means any position value except static, the normal one.'],
      ['cha-ps', 'Fix that surprise in a badge that sits in the wrong corner.'],
      ['tip-rc-five-ways-to-centre-a-box', 'You now know every part you need for the most asked question in CSS: how to centre a box.']
    ]
  },
  {
    id: 'phone', title: 'Works on a phone', for: 'Your page looks fine on a big screen and wrong on a small one.', then: 'broken',
    steps: [
      ['tip-rs-mobile-first-with-min-width', 'First check that your HTML has <meta name="viewport" content="width=device-width">, or phones show a shrunken desktop page. Then write the phone layout first; @media (min-width: 40em) means “only when the window is at least this wide”.'],
      ['tip-im-images-that-shrink-to-fit', 'Wide pictures are a common reason a page slides sideways, and two lines fix them.'],
      ['tip-un-max-width-margin-inline-auto', 'Boxes need the same treatment: a limit instead of a fixed width, and auto margins to centre them.'],
      ['cha-un', 'Now build that column yourself.'],
      ['tip-rs-aspect-ratio', 'Widths now change with the screen, so let heights follow by themselves.'],
      ['tip-rs-fluid-type-with-clamp', 'Text can grow and shrink with the screen too, within limits you choose.'],
      ['tip-un-100vh-vs-100dvh-on-phones', '100vh is meant to be the full screen height. On a phone that is too tall while the address bar shows, so the bottom is cut off.'],
      ['tip-fx-min-width-0-on-flex-items', 'In a row made with display: flex, one long word can push everything off the screen.'],
      ['tip-db-find-horizontal-overflow', 'Still slides sideways? This is how to find the box that does it.'],
      ['tip-cm-sticky-hover-on-touch', 'A finger is not a mouse: hover styles can get stuck after a tap.'],
      ['tip-cq-size-queries', 'Last step up: let a card react to the space it has, not to the size of the screen.']
    ]
  },
  {
    id: 'broken', title: 'Why doesn’t my CSS work?', for: 'You wrote a rule and nothing happened, or the wrong thing did.', then: 'layout',
    steps: [
      ['tip-dt-computed-pane', 'Before guessing, ask the browser what it used. Right-click the element, choose Inspect, and this shows you where to look.'],
      ['tip-sel-type-vs-class-vs-id', 'The usual reason a rule loses: another selector weighs more.'],
      ['tip-sel-source-order-breaks-ties', 'If both weigh the same, the one later in the file wins.'],
      ['tip-bx-parent-swallows-child-margin', 'The rule works, but the gap turns up in the wrong place.'],
      ['tip-dp-block-vs-inline-vs-inline-block', 'You set a width on a link or a span and nothing changed. Some elements ignore sizes.'],
      ['tip-cm-height-100-does-nothing', 'A valid rule with no effect at all: a share of a height nobody has set.'],
      ['tip-ps-containing-block-for-absolute', 'position: absolute lifts a box out of the page and places it by its edges. If it lands somewhere odd, it is measuring from another box. “Positioned” means any position value except static, the normal one.'],
      ['cha-ps', 'Repair exactly that bug.'],
      ['tip-st-z-index-needs-position', 'z-index decides which box is on top, but plain boxes ignore it.'],
      ['cha-st', 'Repair this one too.'],
      ['tip-st-z-index-9999-still-loses', 'Positioned, a huge number, and still behind? Then a parent is holding it back.'],
      ['tip-cm-symptom-finder', 'For next time: pick what you see and get the usual cause.']
    ]
  },
  {
    id: 'motion', title: 'Movement that feels right', for: 'You want hover effects and animation that look good and run smoothly.', then: 'modern',
    steps: [
      ['tip-tr-easing-curves', 'A transition changes a style smoothly instead of in one jump, and easing sets how its speed changes. transform, in the example, moves or resizes a box.'],
      ['tip-tr-hover-in-vs-hover-out', 'Where you write the transition decides whether it also plays on the way back.'],
      ['tip-tr-animate-transform-not-top-left', 'Two ways to move a box look the same, but only one stays smooth on a slow phone.'],
      ['tip-tf-transform-origin', 'transform can also turn things. This sets the point they turn and grow around.'],
      ['tip-an-animation-fill-mode', 'So far you had two states. @keyframes lists several stages and the animation property plays them; this decides what shows before and after.'],
      ['tip-an-negative-delay-stagger', 'One animation on many items. --i is each item’s number, set in the HTML, and it decides how far in that item starts.'],
      ['tip-an-prefers-reduced-motion', 'Movement makes some people dizzy. Give them a calmer version.'],
      ['tip-pf-composite-only-properties', 'Back to why transform was smooth: the three steps behind each frame, and which properties skip the slow ones.']
    ]
  },
  {
    id: 'modern', title: 'Modern CSS you can use now', for: 'You know CSS from a few years ago.', then: 'motion',
    steps: [
      ['tip-cv-scoped-tokens', 'Start with variables, the names that begin with --. You can change them for one part of the page only.'],
      ['tip-ly-native-nesting-the-selector', 'Rules inside rules used to need a tool like Sass. Now the browser reads them.'],
      ['tip-hs-parent-selector', 'For years CSS could not style a parent by what is inside it. Now it can.'],
      ['cha-hs', 'Try it on a choice between two options. :checked matches the one that is picked.'],
      ['tip-cq-size-queries', 'Like media queries, but for the space a component has instead of the whole window.'],
      ['tip-gx-subgrid', 'Grid can now pass its rows down, so cards next to each other line up inside as well.'],
      ['tip-co-color-mix', 'Make hover shades and tints from one colour, with no extra hex codes.'],
      ['tip-co-light-dark', 'Colours again: the light and the dark version together on one line.'],
      ['tip-ly-layer-beats-specificity', 'Last, for bigger projects: decide which group of rules wins, so you stop fighting over selectors.']
    ]
  }
];
