// node tools/measure-speed.js [folder] [slowdown]
// Loads index.html three times in a hidden Edge (own temporary profile, phone size) and prints the middle value of each timing in ms.
// folder: which copy to measure, default this project. slowdown: 1 = this PC, 4 = processor slowed four times, default 1.
// Numbers vary by up to 2x between runs. To compare two versions, measure them in turns with nothing else running.
// Needs Node 22+ and Edge (or set BROWSER to another Chromium). Google Fonts are blocked, so network speed plays no part.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..')), rate = +process.argv[3] || 1, RUNS = 3;
const browser = process.env.BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// runs in the page
const PROBE = `
  const nav = performance.getEntriesByType('navigation')[0], long = [];
  await new Promise(done => { new PerformanceObserver(l => { for (const e of l.getEntries()) long.push(e.duration); }).observe({ type: 'longtask', buffered: true }); setTimeout(done, 50); });
  const out = { 'first text': performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0, loaded: nav.loadEventEnd, 'longest freeze': Math.max(0, ...long) };
  const time = (name, fn) => { const t = performance.now(); fn(); document.body.offsetHeight; out[name] = performance.now() - t; };
  const q = s => document.querySelector(s);
  time('open Study', () => q('#study-open').click()); q('dialog.study').close();
  time('open Search', () => q('#search-open').click()); q('dialog.srch[open]').close();
  time('change theme', () => q('#theme').click());
  return out;`;

(async () => {
  const srv = http.createServer((q, r) => {
    const p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
    if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' });
    r.end(fs.readFileSync(p));
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cfg-speed-'));
  const edge = spawn(browser, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--no-first-run', '--disable-extensions',
    '--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1', 'about:blank'], { stdio: 'ignore' });
  edge.on('error', e => { console.error('Browser not started: ' + e.message); process.exit(1); });
  const limit = setTimeout(() => { console.error('Stopped after 90 s'); edge.kill(); process.exit(1); }, 90000);

  let tab;
  for (let i = 0; i < 60 && !tab; i++) {
    await sleep(250);
    try {
      const port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page');
    } catch (e) { /* browser still starting */ }
  }
  const ws = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map(), errors = [];
  let n = 0;
  await new Promise(r => (ws.onopen = r));
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id) { waiting.get(d.id)(d.result); waiting.delete(d.id); }
    else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  };
  const cmd = (method, params = {}) => new Promise(r => { waiting.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async code => (await cmd('Runtime.evaluate', { expression: `(async () => {${code}})()`, awaitPromise: true, returnByValue: true }))?.result?.value;

  await cmd('Page.enable'); await cmd('Runtime.enable');
  await cmd('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
  await cmd('Emulation.setCPUThrottlingRate', { rate });
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    await cmd('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/index.html?run=${i}` });
    do await sleep(100); while (await run('return document.readyState') !== 'complete');
    await sleep(800);
    runs.push(await run(PROBE));
  }
  console.log(`${root}, slowed ${rate}x`);
  for (const k of Object.keys(runs[0])) console.log(k.padEnd(16), String(Math.round(runs.map(r => r[k]).sort((a, b) => a - b)[RUNS >> 1])).padStart(6), ' ms   all runs:', runs.map(r => Math.round(r[k])).join(', '));
  if (errors.length) console.log('Page errors:', errors);

  clearTimeout(limit);
  await cmd('Browser.close');
  srv.close();
  await sleep(1000);
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch (e) { /* left in the temp folder */ }
  process.exit(0);
})();
