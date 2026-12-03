// Merges chapter drafts into the guide: <dir>/<id>.html replaces <section class="ch" id="<id>"> in index.html,
// <dir>/<id>.css replaces (or appends) the "/* ch: <id> */" block at the end of css/styles.css.
// Usage: node tools/merge-drafts.js <drafts dir> <id> [<id> ...]
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const [dir, ...ids] = process.argv.slice(2);
if (!dir || !ids.length) throw new Error('usage: node tools/merge-drafts.js <drafts dir> <id> [<id> ...]');

const htmlPath = path.join(root, 'index.html');
const cssPath = path.join(root, 'css', 'styles.css');
let html = fs.readFileSync(htmlPath, 'utf8');
let css = fs.readFileSync(cssPath, 'utf8');

for (const id of ids) {
  const draftHtml = fs.readFileSync(path.join(dir, id + '.html'), 'utf8').trim();
  const draftCss = fs.readFileSync(path.join(dir, id + '.css'), 'utf8').trim();
  if (!draftHtml.startsWith(`<section class="ch" id="${id}"`)) throw new Error(`${id}.html must start with its <section class="ch" id="${id}">`);

  // first opening tag outside an HTML comment (the template comment shows example markup);
  // sections never nest, so the first </section> after it closes it
  const comments = [...html.matchAll(/<!--[\s\S]*?-->/g)].map(m => [m.index, m.index + m[0].length]);
  const open = `<section class="ch" id="${id}"`;
  let start = html.indexOf(open);
  while (start >= 0 && comments.some(([a, b]) => start > a && start < b)) start = html.indexOf(open, start + 1);
  if (start < 0) throw new Error(`no section #${id} in index.html`);
  const end = html.indexOf('</section>', start) + '</section>'.length;
  html = html.slice(0, start) + draftHtml + html.slice(end);

  // chapter CSS blocks run from their marker to the next marker (or end of file)
  const marker = `/* ch: ${id} */`;
  const block = draftCss.startsWith(marker) ? draftCss : marker + '\n' + draftCss;
  const at = css.indexOf(marker);
  if (at < 0) css = css.trimEnd() + '\n\n' + block + '\n';
  else {
    const next = css.indexOf('/* ch: ', at + marker.length);
    css = css.slice(0, at) + block + '\n' + (next < 0 ? '' : '\n' + css.slice(next));
  }
  console.log(`merged ${id}: ${draftHtml.length} html chars, ${block.length} css chars`);
}

fs.writeFileSync(htmlPath, html);
fs.writeFileSync(cssPath, css);
