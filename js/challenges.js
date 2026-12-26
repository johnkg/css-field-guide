// Challenges: write CSS until "Yours" looks like "Target". One per chapter, keyed by chapter id.
//   title, task, hint  text; backticks mark code
//   tip                id of the tip that teaches it
//   html, base         fixed markup and CSS, both shown to the reader (keep prose and class names plain)
//   start              what the editor holds at first; must look different from the target straight away
//   answers            [0] is shown by "Show answer"; the rest are other looks that also count
//   view2              { label, html?, base?, pick? }: the second check, always in a narrower pane. Catches fixed pixels and hand-picked items
//   names              [selector, words]: used in "Not yet: <words> is too wide". First match wins
//   pick               index of the radio button that is selected
//   height             pane height in px when 200 is too short
//   bgOn               compare the background on these elements only, when an inner box covers its parent
//   dots               also check that cut-off text ends in dots
//   needs              CSS.supports() test, for newer features
//   ok, bad            CSS that must pass / must fail; run by the self-test on kit.html
window.CFG_CHALLENGES = {
  bx: {
    title: 'Space inside the card',
    task: 'Give the card `20px` of space between its edge and its text, on all four sides. The card itself must stay where it is.',
    hint: 'One property adds space inside the edge, another adds it outside. The background shows which is which: it only covers the inside.',
    tip: 'tip-bx-padding-vs-margin',
    html: '<div class="card">\n  <h4>Trail shoes</h4>\n  <p>Light and grippy.</p>\n</div>',
    base: '.card { background: var(--box-4); color: var(--box-ink); }\nh4, p { margin: 0; }',
    start: '.card {\n  margin: 20px;\n}',
    answers: ['.card {\n  padding: 20px;\n}', 'h4 { padding: 20px 20px 0 } p { padding: 0 20px 20px }'],
    names: [['.card', 'the card'], ['h4', 'the heading'], ['p', 'the text']],
    ok: ['.card { padding: 20px 20px 20px 20px }', '.card { padding-block: 20px; padding-inline: 20px }', 'div { padding: 1.25rem }', 'h4 { padding: 20px 20px 0 } p { padding: 0 20px 20px }'],
    bad: ['.card { padding: 20px; margin: 20px }', '.card { padding: 0 20px }', '.card { padding: 16px }']
  },
  un: {
    title: 'A column that shrinks',
    task: 'Centre the page column from left to right and make it `240px` wide. When the pane is narrower than that, the column must shrink to fit.',
    hint: '`width` is an order, `max-width` is a limit. To centre, share the leftover space between both sides.',
    tip: 'tip-un-max-width-margin-inline-auto',
    html: '<div class="page">Page text goes here.</div>',
    base: '.page { height: 120px; padding: 12px; background: var(--box-3); color: var(--box-ink); }',
    start: '.page {\n  width: 240px;\n}',
    answers: ['.page {\n  max-width: 240px;\n  margin-inline: auto;\n}'],
    names: [['.page', 'the column']],
    ok: ['.page { max-width: 240px; margin: 0 auto }', '.page { width: min(240px, 100%); margin: auto }', '.page { width: 100%; max-width: 240px; margin-left: auto; margin-right: auto }'],
    bad: ['.page { width: 240px; margin-inline: auto }', '.page { max-width: 240px }', '.page { max-width: 80%; margin-inline: auto }', '.page { margin-inline: 30px }']
  },
  ty: {
    title: 'One line, then dots',
    task: 'Keep the product name on one line. Where it runs out of room, end it with dots (…).',
    hint: 'Three declarations work as a team: stop the wrapping, hide what sticks out, then ask for the dots.',
    tip: 'tip-ty-ellipsis-needs-all-three',
    html: '<p class="name">Waterproof trail running shoes, winter edition</p>',
    base: '.name { margin: 0; padding: 10px; background: var(--box-2); color: var(--box-ink); }',
    start: '.name {\n  text-overflow: ellipsis;\n}',
    answers: ['.name {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}',
      '.name { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical }'],
    names: [['.name', 'the name']],
    dots: true,
    ok: ['p { overflow: hidden; text-overflow: ellipsis; text-wrap: nowrap }', '.name { overflow: clip; text-overflow: ellipsis; white-space: nowrap }', '.name { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1 }', '.name { overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical }', '.name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; -webkit-line-clamp: 1 }'],
    bad: ['.name { white-space: nowrap; text-overflow: ellipsis }', '.name { white-space: nowrap; overflow: hidden }', '.name { overflow: hidden; text-overflow: ellipsis }', '.name { overflow: hidden; height: 46px }', '.name { display: flex; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }', '.name { display: grid; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }']
  },
  tb: {
    title: 'Stripe every second row',
    task: 'Give rows 2, 4, 6 and so on the background `var(--accent-soft)`. It must keep working when rows are added.',
    hint: '`:nth-child()` takes a number, but also the words `odd` and `even`.',
    tip: 'tip-tb-zebra-rows',
    html: '<table>\n  <tbody>\n    <tr><td>Mon</td><td>8 km</td></tr>\n    <tr><td>Tue</td><td>5 km</td></tr>\n    <tr><td>Wed</td><td>Rest</td></tr>\n    <tr><td>Thu</td><td>10 km</td></tr>\n  </tbody>\n</table>',
    base: 'table { width: 100%; border-collapse: collapse; background: var(--surface); color: var(--ink); }\ntd { padding: 4px 10px; font-size: 14px; line-height: 20px; }',
    start: 'tr:nth-child(2) {\n  background: var(--accent-soft);\n}',
    answers: ['tr:nth-child(even) {\n  background: var(--accent-soft);\n}'],
    view2: { label: 'Five more rows', html: '<table>\n  <tbody>\n    <tr><td>Mon</td><td>8 km</td></tr>\n    <tr><td>Tue</td><td>5 km</td></tr>\n    <tr><td>Wed</td><td>Rest</td></tr>\n    <tr><td>Thu</td><td>10 km</td></tr>\n    <tr><td>Fri</td><td>Rest</td></tr>\n    <tr><td>Sat</td><td>12 km</td></tr>\n    <tr><td>Sun</td><td>Rest</td></tr>\n    <tr><td>Mon</td><td>8 km</td></tr>\n    <tr><td>Tue</td><td>6 km</td></tr>\n  </tbody>\n</table>' },
    height: 260,
    bgOn: 'td',
    names: [['table', 'the table'], ['tr', 'a row'], ['td', 'a cell']],
    ok: ['tr:nth-child(2n) { background-color: var(--accent-soft) }', 'tr:nth-of-type(even) { background: var(--accent-soft) }', 'tr:nth-child(even) > td { background: var(--accent-soft) }', 'tr:not(:nth-child(odd)) { background: var(--accent-soft) }', 'tr:nth-child(odd) { background: var(--surface) } tr:nth-child(even) { background: var(--accent-soft) }', 'tr { background: var(--accent-soft) } tr:nth-child(odd) { background: var(--surface) }', 'tr:nth-child(even), tr:nth-child(even) td { background: var(--accent-soft) }'],
    bad: ['tr:nth-child(2), tr:nth-child(4) { background: var(--accent-soft) }', 'tr:nth-child(odd) { background: var(--accent-soft) }', 'tr { background: var(--accent-soft) }', 'tr:nth-child(even) { background: gold }', 'tr:nth-child(2), tr:nth-child(4), tr:nth-child(6) { background: var(--accent-soft) }', 'tr:nth-last-child(odd) { background: var(--accent-soft) }']
  },
  fx: {
    title: 'Push one link to the far end',
    task: 'Move Log in to the right end of the bar. Home and Shop stay together on the left.',
    hint: 'In a flex row, an `auto` margin takes all the free space on its side.',
    tip: 'tip-fx-margin-left-auto-push',
    html: '<nav>\n  <a>Home</a>\n  <a>Shop</a>\n  <a class="login">Log in</a>\n</nav>',
    base: 'nav { display: flex; gap: 6px; padding: 8px; background: var(--sunk); }\na { padding: 6px 8px; border-radius: 6px; background: var(--box-5); color: var(--box-ink); font-size: 14px; }',
    start: '.login {\n  margin-left: 60px;\n}',
    answers: ['.login {\n  margin-left: auto;\n}'],
    names: [['nav', 'the bar'], ['.login', 'Log in'], ['a:first-child', 'Home'], ['a', 'Shop']],
    ok: ['a:nth-child(2) { margin-right: auto }', 'a:last-child { margin-inline-start: auto }', 'nav { position: relative } .login { position: absolute; right: 8px }'],
    bad: ['nav { justify-content: space-between }', '.login { flex: 1 }', 'nav { justify-content: flex-end }', '.login { margin: auto }']
  },
  gr: {
    title: 'Cards that wrap by themselves',
    task: 'Lay the cards out in equal columns with `10px` gaps. Together the columns fill the whole width. Fit as many columns as you can, but never make one narrower than `80px`. No media queries.',
    hint: 'Let the grid count the columns: `repeat()` can take `auto-fit` in place of a number, and `minmax()` sets the smallest and largest size.',
    tip: 'tip-gr-repeat-auto-fit-minmax',
    html: '<div class="list">\n  <p>1</p>\n  <p>2</p>\n  <p>3</p>\n  <p>4</p>\n  <p>5</p>\n</div>',
    base: '.list { margin: 10px 20px; }\np { margin: 0; height: 28px; background: var(--box-4); color: var(--box-ink); text-align: center; }',
    start: '.list {\n  display: grid;\n  gap: 10px;\n}',
    answers: ['.list {\n  display: grid;\n  gap: 10px;\n  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));\n}'],
    // 260px and 168px: exactly room for three 80px columns, then just short of two, so a minimum of 78px or 81px fails
    view2: { label: 'Narrower', base: '.list { margin-inline: 26px; }' },
    names: [['.list', 'the list'], ['p', 'a card']],
    ok: ['.list { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)) }', '.list { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(min(80px, 100%), 1fr)) }'],
    bad: ['.list { display: grid; gap: 10px; grid-template-columns: 1fr 1fr 1fr }', '.list { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, 80px) }', '.list { display: grid; gap: 10px; grid-template-columns: repeat(3, 1fr) }', '.list { display: grid; grid-template-columns: repeat(auto-fit, minmax(80px, 1fr)) }', '.list { display: flex; flex-wrap: wrap; gap: 10px }', '.list { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(81px, 1fr)) }', '.list { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(78px, 1fr)) }']
  },
  ps: {
    title: 'Pin a badge to the corner',
    task: 'Put the badge on the top right corner of the card, so `14px` of it sticks out past the top edge and `14px` past the right edge. The badge rule is already right. What is missing elsewhere?',
    hint: 'An absolute box measures from its nearest positioned ancestor. Right now the card is not one, so the badge measures from the pane.',
    tip: 'tip-ps-containing-block-for-absolute',
    html: '<div class="card">\n  Cart\n  <b class="badge">3</b>\n</div>',
    base: '.card { margin: 40px; padding: 24px; background: var(--box-4); color: var(--box-ink); }\n.badge { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--box-1); }',
    start: '.badge {\n  position: absolute;\n  top: -14px;\n  right: -14px;\n}',
    answers: ['.card {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: -14px;\n  right: -14px;\n}'],
    view2: { label: 'Card moved', base: '.card { margin: 50px 30px; }' },
    names: [['.card', 'the card'], ['.badge', 'the badge']],
    ok: ['.card { position: relative } .badge { position: absolute; inset: -14px -14px auto auto }', '.card { position: relative } .badge { position: absolute; top: 0; right: 0; translate: 50% -50% }', '.card { transform: translate(0) } .badge { position: absolute; top: -14px; right: -14px }', '.card { position: relative } .badge { position: absolute; top: -14px; right: -14px; pointer-events: none }'],
    bad: ['.badge { position: relative; top: -14px; right: -14px }', '.card { position: relative } .badge { position: absolute; top: 0; right: 0 }', '.badge { position: absolute; top: 26px; left: 246px }', '.badge { position: absolute; top: 26px; right: 26px }', '.card { position: relative } .badge { position: absolute; top: -14px; right: -14px; z-index: -1 }']
  },
  st: {
    title: 'Bring the back card to the front',
    task: 'Card A sits behind card B. Bring A to the front without moving either card. A huge `z-index` alone does nothing here. Why?',
    hint: '`z-index` is ignored on a plain block. The box has to be positioned first.',
    tip: 'tip-st-z-index-needs-position',
    html: '<div class="a">A</div>\n<div class="b">B</div>',
    base: 'div { width: 120px; height: 90px; padding: 8px; color: var(--box-ink); }\n.a { background: var(--box-2); }\n.b { margin: -60px 0 0 40px; background: var(--box-5); text-align: right; }',
    start: '.a {\n  z-index: 9999;\n}',
    answers: ['.a {\n  position: relative;\n  z-index: 1;\n}'],
    names: [['.a', 'card A'], ['.b', 'card B']],
    ok: ['.a { position: relative }', '.a { isolation: isolate }', '.b { position: relative; z-index: -1 }'],
    bad: ['.b { z-index: -1 }', '.a { position: absolute; z-index: 1 }', '.a, .b { position: relative }', '.b { pointer-events: none }']
  },
  rc: {
    title: 'The exact centre',
    task: 'Put the dot in the exact centre of the box, both ways. It must stay there when the box changes size.',
    hint: 'Grid does it in two declarations on the box. Flexbox needs one more. Any way that works is fine.',
    tip: 'tip-rc-five-ways-to-centre-a-box',
    html: '<div class="box">\n  <i class="dot"></i>\n</div>',
    base: '.box { height: 180px; background: var(--sunk); }\n.dot { display: block; width: 48px; height: 48px; border-radius: 50%; background: var(--accent); }',
    start: '.box {\n  display: flex;\n}',
    answers: ['.box {\n  display: grid;\n  place-items: center;\n}'],
    view2: { label: 'Smaller box', base: '.box { height: 120px; }' },
    names: [['.box', 'the box'], ['.dot', 'the dot']],
    ok: ['.box { display: flex; justify-content: center; align-items: center }', '.box { display: flex } .dot { margin: auto }', '.box { position: relative } .dot { position: absolute; inset: 0; margin: auto }', '.box { position: relative } .dot { position: absolute; top: 50%; left: 50%; translate: -50% -50% }', '.box { display: grid } .dot { place-self: center }'],
    bad: ['.box { display: flex; justify-content: center }', '.box { display: flex } .dot { margin: 66px 0 0 126px }', '.box { text-align: center }', '.box { position: relative } .dot { position: absolute; top: 50%; left: 50% }']
  },
  hs: {
    title: 'Highlight the chosen option',
    task: 'Give the whole option the background `var(--accent-soft)` when its radio button is selected. It must follow the choice.',
    hint: 'The radio is inside the label, so the label has to look at its own contents. `:has()` does that.',
    tip: 'tip-hs-parent-selector',
    needs: 'selector(:has(a))',
    html: '<label class="option">\n  <input type="radio" name="ship"> Standard\n</label>\n<label class="option">\n  <input type="radio" name="ship"> Express\n</label>',
    pick: 0,
    base: '.option { display: block; margin: 8px; padding: 10px; border: 1px solid var(--line); border-radius: 8px; }',
    start: '.option {\n  background: var(--accent-soft);\n}',
    answers: ['.option:has(:checked) {\n  background: var(--accent-soft);\n}'],
    view2: { label: 'Other option', pick: 1 },
    names: [['.option', 'an option'], ['input', 'a radio button']],
    ok: ['label:has(input:checked) { background: var(--accent-soft) }', '.option:has(> input:checked) { background-color: var(--accent-soft) }', '.option { &:has(:checked) { background: var(--accent-soft) } }'],
    bad: ['.option:first-child { background: var(--accent-soft) }', 'input:checked { background: var(--accent-soft) }', '.option:checked { background: var(--accent-soft) }', '.option:has(input) { background: var(--accent-soft) }', '.option:has(input[checked]) { background: var(--accent-soft) }']
  }
};
