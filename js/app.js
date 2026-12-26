// CSS Field Guide runtime. No dependencies. Blocks: storage, theme, toc, highlighter, copy, demos (+ playground), learned, level filter,
// chapter tracking, phone chapter bar, previous / next, continue, learning tools (search, chapter quiz, challenges, learning paths, glossary, study). Data: js/quizzes.js (CFG_QUIZ), js/challenges.js (CFG_CHALLENGES), js/paths.js (CFG_PATHS) and js/glossary.js (CFG_TERMS), loaded first.
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, kids = []) => {
    const n = Object.assign(document.createElement(tag), props);
    for (const k of [].concat(kids)) n.append(k);
    return n;
  };
  const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // ---------- storage: per-browser only; blocked storage must never break the page ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('cfg.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('cfg.' + k, JSON.stringify(v)); } catch (e) { /* this visit only */ } }
  };

  // ---------- theme: auto -> light -> dark ----------
  const themeBtn = $('#theme');
  const applyTheme = t => {
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = 'Theme: ' + t;
  };
  let theme = store.get('theme', 'auto');
  applyTheme(theme);
  themeBtn?.addEventListener('click', () => {
    theme = { auto: 'light', light: 'dark', dark: 'auto' }[theme];
    store.set('theme', theme); applyTheme(theme);
  });

  // ---------- toc: built from chapters so adding a <section class="ch"> is the only step ----------
  const LEVELS = { beg: 'Beginner', int: 'Intermediate', adv: 'Advanced', mod: 'Modern CSS', tool: 'Toolbox' };
  const chapters = $$('section.ch');
  const toc = $('#toc');
  if (toc) {
    for (const [lv, name] of Object.entries(LEVELS)) {
      const list = chapters.filter(c => c.dataset.level === lv);
      if (!list.length) continue;
      const ol = el('ol');
      for (const c of list) {
        const n = el('span', { className: 'toc-n' });
        ol.append(el('li', {}, el('a', { href: '#' + c.id }, [el('span', { textContent: $('h2', c).textContent }), n])));
      }
      const head = el('summary', {}, [el('span', { textContent: name }), el('span', { className: 'toc-n' })]);
      const group = el('details', {}, [head, ol]);
      group.dataset.level = lv;
      head.addEventListener('click', () => { group.byHand = !group.open; }); // opened by hand: stays open for this visit
      toc.append(group);
    }
  }
  for (const c of chapters) {
    const h = $('header', c);
    if (h && !$('.badge', h)) h.append(el('span', { className: 'badge', textContent: LEVELS[c.dataset.level] || '' }));
  }

  // ---------- CSS highlighter: tokenises textContent, rebuilds escaped HTML ----------
  function highlightCss(src) {
    let out = '', i = 0, inBlock = 0, afterColon = false;
    const push = (cls, s) => { out += cls ? `<span class="${cls}">${esc(s)}</span>` : esc(s); };
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^\/\*[\s\S]*?(\*\/|$)/))) { push('t-com', m[0]); }
      else if ((m = rest.match(/^\s+/))) { push('', m[0]); }
      else if ((m = rest.match(/^@[\w-]+/))) { push('t-at', m[0]); }
      else if ((m = rest.match(/^("[^"]*"|'[^']*')/))) { push('t-val', m[0]); }
      else if (rest[0] === '{') { inBlock++; afterColon = false; push('', '{'); m = ['{']; }
      else if (rest[0] === '}') { inBlock = Math.max(0, inBlock - 1); afterColon = false; push('', '}'); m = ['}']; }
      else if (rest[0] === ';') { afterColon = false; push('', ';'); m = [';']; }
      // a declaration ends at ; or } before any {, so nested selectors like li:hover { stay selectors
      else if (inBlock && !afterColon && (m = rest.match(/^(--[\w-]+|-?[a-z][\w-]*)(?=\s*:[^{}]*?(;|}|$))/i))) { push('t-prop', m[0]); }
      else if (inBlock && !afterColon && rest[0] === ':') { afterColon = true; push('', ':'); m = [':']; }
      else if (afterColon && (m = rest.match(/^-?\d*\.?\d+(%|[a-z]+)?/i))) { push('t-num', m[0]); }
      else if (afterColon && (m = rest.match(/^#[0-9a-f]{3,8}\b/i))) { push('t-num', m[0]); }
      else if (afterColon && (m = rest.match(/^[a-z-]+(?=\()|^[a-z][\w-]*/i))) { push('t-val', m[0]); }
      else if (!afterColon && (m = rest.match(/^[^{};\/@"']+/))) {
        // outside a declaration: selector text (also nested selectors inside a block)
        push(/^\s+$/.test(m[0]) ? '' : 't-sel', m[0]);
      }
      else { m = [rest[0]]; push('', rest[0]); }
      i += m[0].length;
    }
    return out;
  }
  for (const code of $$('pre code.css')) code.innerHTML = highlightCss(code.textContent);

  // ---------- copy buttons on every code sample (not on code shown inside a demo) ----------
  for (const pre of $$('pre:not(.readout)')) {
    if (pre.closest('.demo')) continue;
    const wrap = el('div', { className: 'codewrap' });
    pre.replaceWith(wrap); wrap.append(pre);
    const b = el('button', { className: 'btn copy', type: 'button', textContent: 'Copy' });
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; }
      catch (e) { b.textContent = 'Select + Ctrl C'; }
      setTimeout(() => (b.textContent = 'Copy'), 1400);
    });
    wrap.append(b);
  }

  // ---------- demo engine ----------
  // Markup contract (lessons write only this):
  //   <figure class="demo" data-sel=".row" [data-animate] [data-resize]>
  //     <div class="ctl" data-prop="justify-content" data-values="start|center|space-between"></div>   chips -> inline style on targets
  //     <div class="ctl" data-var="--gap" data-min="0" data-max="48" data-step="1" data-unit="px" data-value="12"></div>  slider -> custom property on the figure
  //     <div class="stage" data-target>...</div>      or several  <div class="pane" data-label="before" data-tone="bad">...</div>
  //     <figcaption>optional note</figcaption>
  //   </figure>
  // data-target marks the element(s) chips style; default is .stage, else every .pane > :first-child.
  //   highlight: <div class="ctl" data-hl="hl-find" data-values="flex|grid|none"></div>  chips -> Custom Highlight ranges for that word inside the targets,
  //     or static: <p data-hl-name="hl-find" data-hl-match="flex">. Style with ::highlight(hl-find) in the chapter CSS.
  //   shadow DOM: write <template shadowrootmode="open"> inside the host; the parser attaches it (fallback below if the page was injected).
  for (const t of $$('template[shadowrootmode]')) {
    const host = t.parentElement;
    if (host && !host.shadowRoot && host.attachShadow) host.attachShadow({ mode: t.getAttribute('shadowrootmode') }).append(t.content);
    t.remove();
  }
  const setHighlight = (name, roots, word) => {
    if (!window.CSS?.highlights || !window.Highlight) return;
    const ranges = [], q = (word || '').toLowerCase();
    if (q && q !== 'none') for (const root of roots) {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const low = w.currentNode.data.toLowerCase();
        for (let i = low.indexOf(q); i >= 0; i = low.indexOf(q, i + q.length)) {
          const r = new Range();
          r.setStart(w.currentNode, i); r.setEnd(w.currentNode, i + q.length);
          ranges.push(r);
        }
      }
    }
    if (ranges.length) CSS.highlights.set(name, new Highlight(...ranges)); else CSS.highlights.delete(name);
  };
  function initDemo(fig) {
    const ctls = $$(':scope > .ctl', fig);
    const panes = $$(':scope > .pane', fig);
    const targets = $$('[data-target]', fig).length ? $$('[data-target]', fig)
      : $$(':scope > .stage', fig).length ? $$(':scope > .stage', fig)
      : panes.map(p => p.firstElementChild).filter(Boolean);
    const sel = fig.dataset.sel || '.target';
    const state = new Map();
    const late = [];   // run once the stage is in place: moving nodes would collapse highlight ranges
    // data-vt: chip changes run inside a same-document view transition when the browser has one
    // a quick second click skips the running transition; swallow that AbortError
    const go = fn => { if (!(fig.hasAttribute('data-vt') && document.startViewTransition)) return fn(); document.startViewTransition(fn).ready.catch(() => {}); };

    // body: stage or panes move under a grid wrapper; panes get labels
    const body = el('div', { className: 'demo-body' + (panes.length > 1 ? ' split' : '') });
    for (const n of $$(':scope > .stage, :scope > .pane', fig)) body.append(n);
    for (const p of panes) if (p.dataset.label) p.prepend(el('span', { className: 'pane-label', textContent: p.dataset.label }));

    if (fig.hasAttribute('data-resize')) {
      const box = el('div', { className: 'resize-box' });
      const w = el('span', { className: 'resize-w' });
      box.append(...body.childNodes);
      body.append(w, box);
      new ResizeObserver(([e]) => { w.textContent = 'container: ' + Math.round(e.contentRect.width) + 'px  (drag the corner)'; }).observe(box);
    }

    const bar = el('div', { className: 'demo-bar' });
    const readout = el('pre', { className: 'readout' });
    const render = () => {
      if (!state.size) { readout.hidden = true; return; }
      const lines = [...state].map(([k, v]) => `  ${k}: ${v};`).join('\n');
      readout.innerHTML = highlightCss(`${sel} {\n${lines}\n}`);
    };

    for (const c of ctls) {
      const name = c.dataset.prop || c.dataset.var || c.dataset.name || (c.dataset.hl ? `::highlight(${c.dataset.hl})` : 'class');
      c.append(el('span', { className: 'ctl-name', textContent: name }));
      if (c.dataset.class !== undefined) {
        // class chips: swap one class on the targets, for demos a single property can't show (selectors, multi-prop states)
        const values = c.dataset.class.split('|');
        const labels = (c.dataset.labels || c.dataset.class).split('|');
        const real = values.filter(v => v && v !== 'none');
        const pick = v => {
          for (const t of targets) { t.classList.remove(...real); if (v && v !== 'none') t.classList.add(v); }
          for (const ch of $$('.chip', c)) ch.setAttribute('aria-pressed', ch.dataset.v === v);
        };
        values.forEach((v, i) => {
          const ch = el('button', { type: 'button', className: 'chip', textContent: labels[i] || v });
          ch.dataset.v = v;
          ch.addEventListener('click', () => go(() => pick(v)));
          c.append(ch);
        });
        pick(c.dataset.value || values[0]);
      } else if (c.dataset.prop) {
        const values = c.dataset.values.split('|');
        const pick = v => {
          for (const t of targets) t.style.setProperty(c.dataset.prop, v);
          state.set(c.dataset.prop, v);
          for (const ch of $$('.chip', c)) ch.setAttribute('aria-pressed', ch.dataset.v === v);
          render();
        };
        for (const v of values) {
          const ch = el('button', { type: 'button', className: 'chip', textContent: v });
          ch.dataset.v = v;
          // flag values this browser cannot render so a "no change" is not mistaken for the lesson
          if (window.CSS?.supports && !CSS.supports(c.dataset.prop, v)) { ch.classList.add('unsupported'); ch.title = 'Not supported in this browser'; }
          ch.addEventListener('click', () => go(() => pick(v)));
          c.append(ch);
        }
        pick(c.dataset.value || values[0]);
      } else if (c.dataset.var) {
        const unit = c.dataset.unit || '';
        const input = el('input', { type: 'range', min: c.dataset.min || 0, max: c.dataset.max || 100, step: c.dataset.step || 1, value: c.dataset.value || c.dataset.min || 0 });
        input.setAttribute('aria-label', name);
        const out = el('output');
        const set = () => {
          fig.style.setProperty(c.dataset.var, input.value + unit);
          state.set(c.dataset.var, input.value + unit);
          out.textContent = input.value + unit;
          render();
        };
        input.addEventListener('input', set);
        c.append(input, out); set();
      } else if (c.dataset.hl) {
        const pick = v => {
          setHighlight(c.dataset.hl, targets, v);
          for (const ch of $$('.chip', c)) ch.setAttribute('aria-pressed', ch.dataset.v === v);
        };
        const values = c.dataset.values.split('|');
        for (const v of values) {
          const ch = el('button', { type: 'button', className: 'chip', textContent: v });
          ch.dataset.v = v;
          ch.addEventListener('click', () => pick(v));
          c.append(ch);
        }
        late.push(() => pick(c.dataset.value || values[0]));
      }
      bar.append(c);
    }

    // animate: Play restarts the motion by toggling .is-playing (lesson CSS keys off it); Slow-mo multiplies --speed.
    // data-slowmo alone gives Slow-mo without Play, for chip-driven transitions
    const animate = fig.hasAttribute('data-animate');
    const actions = el('div', { className: 'demo-actions' });
    if (animate || fig.hasAttribute('data-slowmo')) {
      const play = el('button', { type: 'button', className: 'btn', textContent: '▶ Play' });
      const slow = el('button', { type: 'button', className: 'btn', textContent: 'Slow-mo' });
      slow.setAttribute('aria-pressed', 'false');
      play.dataset.play = '';
      const pause = el('button', { type: 'button', className: 'btn', textContent: 'Pause', disabled: true });
      let paused = [];
      const running = () => body.getAnimations({ subtree: true }).filter(a => a.playState === 'running');
      pause.addEventListener('click', () => {
        if (paused.length) {
          for (const a of paused) if (a.playState === 'paused') a.play();
          paused = [];
          pause.textContent = 'Pause';
        } else {
          paused = running();
          for (const a of paused) a.pause();
          if (paused.length) pause.textContent = 'Resume';
        }
      });
      if (animate) play.addEventListener('click', () => {
        // snap back to the start state with motion off, then re-enable and play, so transitions replay (not just keyframes)
        fig.classList.add('is-reset');
        fig.classList.remove('is-playing');
        void fig.offsetWidth;
        fig.classList.remove('is-reset');
        void fig.offsetWidth;
        fig.classList.add('is-playing');
        play.textContent = '↻ Replay';
        paused = [];
        pause.textContent = 'Pause';
        const motions = running();
        pause.disabled = !motions.length;
        Promise.allSettled(motions.map(a => a.finished)).then(() => {
          if (!paused.length && !running().length) pause.disabled = true;
        });
      });
      slow.addEventListener('click', () => {
        const on = slow.getAttribute('aria-pressed') !== 'true';
        slow.setAttribute('aria-pressed', on);
        fig.style.setProperty('--speed', on ? 4 : 1);
      });
      if (animate) actions.append(play, pause);
      actions.append(slow);
    }

    // playground: typed declarations go on the targets as inline styles; closing or Reset puts the old values back
    let pg = null;
    if (targets.length) {
      const edit = el('button', { type: 'button', className: 'btn', textContent: 'Edit CSS' });
      edit.setAttribute('aria-pressed', 'false');
      pg = el('div', { className: 'pg', hidden: true });
      const ta = el('textarea', { className: 'field pg-ta', rows: 2, spellcheck: false, placeholder: 'Try: border-radius: 50%; rotate: 8deg;' });
      ta.setAttribute('aria-label', `Your CSS declarations for ${sel}`);
      const msg = el('p', { className: 'pg-note' });
      msg.setAttribute('aria-live', 'polite');
      const reset = el('button', { type: 'button', className: 'btn', textContent: 'Reset' });
      let applied = [];
      const revert = () => { for (const [t, p, v, pr] of applied.reverse()) v ? t.style.setProperty(p, v, pr) : t.style.removeProperty(p); applied = []; };
      const apply = () => {
        revert();
        const probe = document.createElement('div').style;
        let ok = 0, bad = 0;
        for (const d of ta.value.split(';').map(s => s.trim()).filter(Boolean)) {
          probe.cssText = d;
          if (!probe.length) { bad++; continue; }
          ok++;
          for (const p of probe) for (const t of targets) {
            applied.push([t, p, t.style.getPropertyValue(p), t.style.getPropertyPriority(p)]);
            t.style.setProperty(p, probe.getPropertyValue(p), probe.getPropertyPriority(p));
          }
        }
        msg.classList.toggle('bad', bad > 0);
        msg.textContent = !ok && !bad ? `Applies to ${sel} in this demo only.`
          : `${ok} applied` + (bad ? `, ${bad} ignored (typo, or not supported in this browser)` : '') + ` · ${sel}`;
      };
      let tm = 0;
      ta.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(apply, 150); });
      reset.addEventListener('click', () => { ta.value = ''; apply(); ta.focus(); });
      edit.addEventListener('click', () => {
        const on = pg.hidden;
        pg.hidden = !on; edit.setAttribute('aria-pressed', on);
        if (on) { apply(); ta.focus(); } else revert();
      });
      pg.append(ta, el('div', { className: 'pg-row' }, [msg, reset]));
      actions.append(edit);
    }
    if (actions.childNodes.length) bar.append(actions);

    const cap = $(':scope > figcaption', fig);
    if (bar.childNodes.length) fig.prepend(bar);
    fig.append(body);
    if (ctls.length) fig.append(readout);
    render();
    if (pg) fig.append(pg);
    if (cap) { cap.classList.add('demo-note'); fig.append(cap); }
    for (const n of $$('[data-hl-name]', fig)) setHighlight(n.dataset.hlName, [n], n.dataset.hlMatch);
    late.forEach(fn => fn());
  }
  $$('figure.demo').forEach(initDemo);

  // ---------- tips: stable id, "learned" toggle, copy link, support badge ----------
  const learned = new Set(store.get('learned', []));
  let syncPath = () => {};   // learning paths: a step may just have been done
  const setCount = (n, tips) => {
    if (!n) return;
    const got = tips.filter(t => learned.has(t.id)).length, all = got === tips.length && got > 0;
    n.textContent = all ? '✓' : `${got}/${tips.length}`;
    n.classList.toggle('done', all);
    n.classList.toggle('none', !got);
    n.setAttribute('role', 'img');
    n.setAttribute('aria-label', `${got} of ${tips.length} learned`);
  };
  const syncProgress = () => {
    if (!toc) return;
    for (const c of chapters) setCount($(`a[href="#${c.id}"] .toc-n`, toc), $$('article.tip', c));
    for (const g of $$('details', toc)) setCount($('summary .toc-n', g), chapters.filter(c => c.dataset.level === g.dataset.level).flatMap(c => $$('article.tip', c)));
  };
  for (const tip of $$('article.tip')) {
    const ch = tip.closest('section.ch');
    const h3 = $('h3', tip);
    if (!h3) continue;
    tip.id ||= `tip-${ch ? ch.id : 'x'}-${slug(h3.textContent)}`;
    let head = $(':scope > header', tip);
    if (!head) { head = el('header'); h3.replaceWith(head); head.append(h3); }
    const tools = el('div', { className: 'tip-tools' });
    if (tip.dataset.needs) {
      // data-needs: "prop: value" | "selector(:has(a))" (CSS.supports) | "api: CSSScopeRule" (at-rules: global exists)
      const n = tip.dataset.needs.trim();
      let ok = true;
      if (n.startsWith('api:')) ok = n.slice(4).trim() in window;
      else if (window.CSS?.supports) {
        if (/^[a-z-]+\(/.test(n)) ok = CSS.supports(n);
        else { const [p, ...v] = n.split(':'); ok = CSS.supports(p.trim(), v.join(':').trim()); }
      }
      if (!ok) tools.append(el('span', { className: 'support', textContent: 'not in this browser' }));
    }
    const done = el('button', { type: 'button', className: 'btn', textContent: 'Learned' });
    const sync = () => { const on = learned.has(tip.id); done.setAttribute('aria-pressed', on); tip.classList.toggle('learned', on); };
    done.addEventListener('click', () => {
      learned.has(tip.id) ? learned.delete(tip.id) : learned.add(tip.id);
      store.set('learned', [...learned]); sync(); syncProgress(); syncPath();
    });
    const link = el('button', { type: 'button', className: 'btn', textContent: '#' , title: 'Copy link to this tip' });
    link.addEventListener('click', () => { navigator.clipboard?.writeText(location.href.split('#')[0] + '#' + tip.id).catch(() => {}); location.hash = tip.id; });
    tools.append(done, link);
    head.append(tools);
    sync();
  }
  syncProgress();

  // ---------- level filter ----------
  let syncPager = () => {};   // previous / next skip hidden levels
  let showLevel = () => {};   // search / glossary jumps switch a hidden level back on
  const filter = $('#level-filter');
  if (filter) {
    let on = new Set(store.get('levels', Object.keys(LEVELS)));
    showLevel = lv => { if (!on.has(lv)) { on.add(lv); store.set('levels', [...on]); apply(); } };
    const apply = () => {
      for (const c of chapters) c.hidden = !on.has(c.dataset.level);
      for (const g of $$('details', toc || document.createElement('div'))) g.hidden = !on.has(g.dataset.level);
      for (const b of $$('.chip', filter)) b.setAttribute('aria-pressed', on.has(b.dataset.level));
      syncPager();
    };
    for (const [lv, name] of Object.entries(LEVELS)) {
      const b = el('button', { type: 'button', className: 'chip', textContent: name });
      b.dataset.level = lv;
      b.addEventListener('click', () => {
        on.has(lv) ? on.delete(lv) : on.add(lv);
        if (!on.size) on = new Set(Object.keys(LEVELS)); // never leave the page empty
        store.set('levels', [...on]); apply();
      });
      filter.append(b);
    }
    apply();
  }

  // ---------- chapter tracking: marks the chapter in view and opens its level in the contents ----------
  const links = new Map($$('#toc a').map(a => [a.hash.slice(1), a]));
  let current = null, autoOpen = null, barName = null;
  const openLevel = g => {
    if (!g || g === autoOpen) return;
    if (autoOpen && !autoOpen.byHand) autoOpen.open = false;
    g.open = true; autoOpen = g;
  };
  const setCurrent = id => {
    const a = links.get(id);
    if (!a || id === current) return;
    if (current) { links.get(current).classList.remove('on'); links.get(current).removeAttribute('aria-current'); }
    current = id;
    a.classList.add('on');
    a.setAttribute('aria-current', 'true');
    if (barName) barName.textContent = a.firstChild.textContent;
    openLevel(a.closest('details'));
    // keep the marked link visible inside the sticky list, without moving the page
    const box = toc.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (r.top < box.top || r.bottom > box.bottom) toc.scrollTop += r.top - box.top - box.height / 2;
  };
  openLevel($('#toc details:not([hidden])'));
  if (links.size && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
    }, { rootMargin: '-20% 0px -70% 0px' });
    chapters.forEach(c => io.observe(c));
  }

  // ---------- learning tools: shared helpers ----------
  const QUIZ = window.CFG_QUIZ || {};     // js/quizzes.js
  const TERMS = window.CFG_TERMS || [];   // js/glossary.js
  const answers = store.get('quiz', {});  // "<chapter id>:<n>" -> chosen option index
  const fmt = s => esc(String(s)).replace(/`([^`]+)`/g, '<code>$1</code>');
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const chName = c => $('h2', c)?.textContent || c.id;
  // Chapters off screen have a guessed height (content-visibility), so a jump can miss while they get their real one.
  // land: for a few frames, move the page until t sits `top` px below the window's edge, unless the reader scrolls.
  const land = (t, top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) => {
    let n = 0, stop = false;
    const quit = () => { stop = true; };
    const evs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    evs.forEach(e => addEventListener(e, quit, { passive: true, once: true }));
    const look = () => {
      if (stop || n++ > 12 || !t.getClientRects().length) return evs.forEach(e => removeEventListener(e, quit));
      const off = t.getBoundingClientRect().top - top;
      if (Math.abs(off) > 3) scrollBy(0, off);
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  };
  // reload and Back restore a pixel position, which the guessed heights make wrong: keep the tip on screen instead, in the history entry
  const keepPlace = () => {
    if ($('dialog[open]')) return;
    const t = document.elementFromPoint(innerWidth / 2, 200)?.closest('.tip[id], .cha[id], .ch[id]');
    try { history.replaceState({ ...history.state, at: t ? [t.id, Math.round(t.getBoundingClientRect().top)] : null }, ''); } catch (e) { /* the browser's own position is used */ }
  };
  const toPlace = state => { const at = state?.at, t = Array.isArray(at) && document.getElementById(at[0]); if (t) land(t, at[1]); };
  let placeT = 0;
  addEventListener('scroll', () => { clearTimeout(placeT); placeT = setTimeout(keepPlace, 250); }, { passive: true });
  addEventListener('pagehide', keepPlace);
  addEventListener('popstate', e => toPlace(e.state));
  document.addEventListener('click', e => { if (e.target instanceof Element && e.target.closest('a[href^="#"]')) keepPlace(); }, true);
  const jumpTo = id => {
    const t = document.getElementById(id);
    if (!t) return;
    const c = t.closest('section.ch');
    if (c?.hidden) showLevel(c.dataset.level);
    keepPlace();
    if (location.hash === '#' + id) t.scrollIntoView();
    else location.hash = id;
    land(t);
    t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
    setTimeout(() => t.classList.remove('flash'), 1600);
  };

  // ---------- search: Ctrl K or / opens; matches tip titles, chapter names and the properties in each code sample ----------
  const items = [];
  for (const c of chapters) {
    items.push({ id: c.id, title: chName(c), ch: c, kind: 'ch', words: [] });
    for (const tip of $$('article.tip', c)) {
      const words = new Set();
      for (const s of $$('.t-prop, .t-at', tip)) words.add(s.textContent.toLowerCase());
      for (const s of $$('.t-sel', tip)) for (const m of s.textContent.matchAll(/::?[a-z][\w-]*/gi)) words.add(m[0].toLowerCase());
      for (const s of $$('.t-val', tip)) if (/^[a-z][\w-]{2,}$/i.test(s.textContent)) words.add(s.textContent.toLowerCase());
      items.push({ id: tip.id, title: $('h3', tip).textContent, ch: c, kind: 'tip', words: [...words] });
    }
  }
  const scoreHit = (it, terms) => {
    const t = it.title.toLowerCase(), cn = chName(it.ch).toLowerCase();
    let total = 0;
    for (const w of terms) {
      let s = new RegExp('(^|[^a-z0-9])' + reEsc(w)).test(t) ? 6 : t.includes(w) ? 4 : 0;
      if (it.words.includes(w)) s = Math.max(s, 5);
      else if (it.words.some(x => x.startsWith(w))) s = Math.max(s, 3);
      else if (!s && it.words.some(x => x.includes(w))) s = 2;
      if (!s && cn.includes(w)) s = 1;
      if (!s) return 0;
      total += s;
    }
    return total + (it.kind === 'ch' ? 1 : 0);
  };
  const sd = el('dialog', { className: 'srch' });
  sd.setAttribute('aria-label', 'Search tips');
  sd.innerHTML = '<div class="srch-top"><input class="field" type="search" placeholder="Search: gap, :has, sticky, clamp…" aria-label="Search tips" role="combobox" aria-expanded="true" aria-controls="srch-list" aria-autocomplete="list" autocomplete="off" spellcheck="false"><button type="button" class="btn srch-x">Esc</button></div><p class="srch-meta" aria-live="polite"></p><ul class="srch-list" id="srch-list" role="listbox" aria-label="Results"></ul>';
  document.body.append(sd);
  const sIn = $('input', sd), sList = $('ul', sd), sMeta = $('.srch-meta', sd);
  let hits = [], act = 0, terms = [];
  const markTitle = title => {
    const low = title.toLowerCase(), w = terms.find(x => low.includes(x));
    if (!w) return esc(title);
    const i = low.indexOf(w);
    return esc(title.slice(0, i)) + '<mark>' + esc(title.slice(i, i + w.length)) + '</mark>' + esc(title.slice(i + w.length));
  };
  const setActive = () => {
    $$('li', sList).forEach((li, i) => li.setAttribute('aria-selected', i === act));
    sIn.setAttribute('aria-activedescendant', hits.length ? 'srch-' + act : '');
    $('#srch-' + act, sList)?.scrollIntoView({ block: 'nearest' });
  };
  const openHit = i => { const id = hits[i].id; sd.close(); jumpTo(id); };
  const runSearch = () => {
    terms = sIn.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    hits = !terms.length ? items.filter(it => it.kind === 'ch')
      : items.map((it, i) => ({ it, i, s: scoreHit(it, terms) })).filter(x => x.s).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 40).map(x => x.it);
    act = 0;
    sMeta.textContent = !terms.length ? 'Type a property, selector or topic. ↑ ↓ to move, Enter to open.'
      : hits.length ? `${hits.length}${hits.length === 40 ? '+' : ''} result${hits.length === 1 ? '' : 's'}`
      : 'No matches. Try a property like gap or a selector like :has.';
    sList.innerHTML = '';
    hits.forEach((it, i) => {
      const li = el('li', { id: 'srch-' + i });
      li.setAttribute('role', 'option');
      li.dataset.level = it.ch.dataset.level;
      const found = terms.length ? it.words.filter(w => terms.some(x => w.includes(x))).slice(0, 3) : [];
      li.innerHTML = `<span class="srch-t">${it.kind === 'ch' ? 'Chapter: ' : ''}${markTitle(it.title)}${learned.has(it.id) ? ' <span class="srch-ok" aria-label="learned">✓</span>' : ''}</span>`
        + `<span class="srch-m"><span class="lv">${LEVELS[it.ch.dataset.level] || ''}</span>${it.kind === 'tip' ? ' · ' + esc(chName(it.ch)) : ''}${found.map(w => ' <code>' + esc(w) + '</code>').join('')}</span>`;
      li.addEventListener('click', () => openHit(i));
      li.addEventListener('pointermove', () => { if (act !== i) { act = i; setActive(); } });
      sList.append(li);
    });
    setActive();
  };
  sIn.addEventListener('input', runSearch);
  sIn.addEventListener('keydown', e => {
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) {
      e.preventDefault();
      act = (act + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
      setActive();
    } else if (e.key === 'Enter' && hits[act]) { e.preventDefault(); openHit(act); }
  });
  const openSearch = () => { if (sd.open) return; sd.showModal(); sIn.select(); runSearch(); };
  $('#search-open')?.addEventListener('click', openSearch);
  $('.srch-x', sd).addEventListener('click', () => sd.close());
  sd.addEventListener('click', e => { if (e.target === sd) sd.close(); });
  document.addEventListener('keydown', e => {
    const typing = e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !(typing && e.target.closest('.cha'))) { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); openSearch(); }
  });

  // ---------- narrow screens: the contents list lives in a dialog, opened from the header or the sticky chapter bar ----------
  const hero = $('.hero');
  let heroGone = false;
  if (toc) {
    const home = el('div', { hidden: true });
    toc.before(home);
    const cd = el('dialog', { className: 'srch toc-dlg' });
    cd.setAttribute('aria-label', 'Chapters');
    const x = el('button', { type: 'button', className: 'btn', textContent: 'Close' });
    cd.append(el('div', { className: 'srch-top' }, [el('b', { textContent: 'Chapters' }), x]));
    const openToc = () => {
      if (cd.open) return;
      cd.showModal();
      const a = links.get(current);
      if (a) { a.closest('details').open = true; a.focus({ preventScroll: true }); a.scrollIntoView({ block: 'center' }); }
    };
    x.addEventListener('click', () => cd.close());
    cd.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (a) { e.preventDefault(); cd.close(); jumpTo(a.hash.slice(1)); }
      else if (e.target === cd) cd.close();
    });

    barName = el('span', { className: 'bar-t', textContent: 'CSS Field Guide' });
    const chBtn = el('button', { type: 'button', className: 'btn', textContent: 'Chapters' });
    const seBtn = el('button', { type: 'button', className: 'btn', textContent: 'Search' });
    const topBtn = el('button', { type: 'button', className: 'btn narrow-only', textContent: 'Chapters' });
    for (const b of [chBtn, topBtn]) { b.setAttribute('aria-haspopup', 'dialog'); b.addEventListener('click', openToc); }
    seBtn.addEventListener('click', openSearch);
    const bar = el('div', { className: 'nav-bar', hidden: true }, [barName, chBtn, seBtn]);
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Current chapter');
    $('#search-open')?.before(topBtn);
    document.body.prepend(bar);
    document.body.append(cd);

    const narrow = matchMedia('(max-width:860px)');
    const settle = () => {
      if (narrow.matches) cd.append(toc);
      else { if (cd.open) cd.close(); home.after(toc); }
    };
    narrow.addEventListener('change', settle);
    settle();
    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting; bar.hidden = !heroGone; }).observe(hero);
    }
  }

  // ---------- chapter quiz: 3 questions per chapter, answers kept per browser ----------
  // buildQuestion returns update(chosen); options stay focusable (aria-disabled) so focus never drops to <body>
  const buildQuestion = (li, q, onPick) => {
    li.append(el('p', { className: 'qz-text', innerHTML: fmt(q.q) }));
    const opts = el('div', { className: 'qz-opts' });
    opts.setAttribute('role', 'group');
    opts.setAttribute('aria-label', 'Answers');
    const btns = q.options.map((o, k) => {
      const b = el('button', { type: 'button', className: 'qz-opt', innerHTML: fmt(o) });
      b.addEventListener('click', () => { if (b.getAttribute('aria-disabled') !== 'true') onPick(k); });
      opts.append(b);
      return b;
    });
    const why = el('p', { className: 'qz-why' });
    why.setAttribute('aria-live', 'polite');
    li.append(opts, why);
    return chosen => {
      btns.forEach((b, k) => {
        $('.vh', b)?.remove();
        b.classList.remove('is-right', 'is-wrong');
        if (chosen === undefined) { b.removeAttribute('aria-disabled'); return; }
        b.setAttribute('aria-disabled', 'true');
        const tag = k === q.answer ? ['is-right', ' (correct answer)'] : k === chosen ? ['is-wrong', ' (your answer)'] : null;
        if (tag) { b.classList.add(tag[0]); b.append(el('span', { className: 'vh', textContent: tag[1] })); }
      });
      why.innerHTML = chosen === undefined ? '' : (chosen === q.answer ? '<b class="ok">Right.</b> ' : '<b class="no">Not quite.</b> ') + fmt(q.why);
    };
  };
  const saveAnswers = () => store.set('quiz', answers);
  for (const c of chapters) {
    const qs = QUIZ[c.id];
    if (!Array.isArray(qs) || !qs.length) continue;
    const box = el('aside', { className: 'qz' });
    box.setAttribute('aria-labelledby', 'qz-' + c.id);
    const score = el('span', { className: 'qz-score' });
    const retry = el('button', { type: 'button', className: 'btn qz-retry', textContent: 'Retry' });
    const ol = el('ol');
    box.append(el('header', {}, [el('h3', { id: 'qz-' + c.id, textContent: 'Quick check' }), score, retry]), ol);
    const keyOf = n => c.id + ':' + n;
    const tally = () => {
      const done = qs.filter((q, n) => answers[keyOf(n)] !== undefined).length;
      const right = qs.filter((q, n) => answers[keyOf(n)] === q.answer).length;
      score.textContent = done ? `${right} / ${qs.length} right` : `${qs.length} questions`;
      retry.hidden = !done;
    };
    const updates = qs.map((q, n) => {
      const li = el('li', { className: 'qz-q' });
      ol.append(li);
      const upd = buildQuestion(li, q, k => { answers[keyOf(n)] = k; saveAnswers(); upd(k); tally(); });
      return () => upd(answers[keyOf(n)]);
    });
    retry.addEventListener('click', () => {
      qs.forEach((q, n) => delete answers[keyOf(n)]);
      saveAnswers(); updates.forEach(u => u()); tally();
      $('.qz-opt', box).focus();
    });
    c.append(box);
    updates.forEach(u => u()); tally();
  }

  // ---------- challenges: write CSS until "Yours" is drawn like "Target" (data: js/challenges.js) ----------
  // Compares what is drawn, not what was typed, so any correct answer passes. Each version lives in its own shadow root.
  const CHAL = window.CFG_CHALLENGES || {};
  const chal = store.get('chal', {});     // chapter id -> { css, ok }
  const PANE = 300, NARROW = 220, PANE_H = 200;
  const PAINT = ['color', 'background-image', 'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
    'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
    'box-shadow', 'opacity', 'visibility', 'font-size', 'font-weight', 'font-style', 'text-decoration-line'];
  const canChal = (() => { try { new CSSStyleSheet().replaceSync(''); return 'adoptedStyleSheets' in Document.prototype; } catch (e) { return false; } })();
  // radios are picked by script, like a click does it, so [checked] in the reader's CSS finds nothing
  const setMarkup = (root, c, v = {}) => {
    root.innerHTML = v.html || c.html;
    const at = v.pick ?? c.pick;
    if (at !== undefined) $$('input', root)[at].checked = true;
    return root;
  };
  // a wrapper outside the shadow root holds the size, so a :host rule can't change it; no style element inside, it would count as a sibling
  const mountPane = (c, css, second, w) => {
    const v = (second && c.view2) || {};
    const box = el('div', { className: 'cha-pane' }), host = el('div');
    box.style.width = w + 'px';
    if (c.height) box.style.height = c.height + 'px';
    const sr = host.attachShadow({ mode: 'open' });
    setMarkup(sr, c, v);
    sr.adoptedStyleSheets = ['*{box-sizing:border-box}:host{display:block;height:100%}' + c.base + (v.base || ''), css].map(t => { const s = new CSSStyleSheet(); s.replaceSync(t); return s; });
    box.append(host);
    return box;
  };
  const clear = v => v === 'transparent' || /[,/]\s*0\)$/.test(v);
  // the colour seen behind an element: its own, or the nearest one above it
  const seenBg = e => { for (; e; e = e.parentElement) { const v = getComputedStyle(e).backgroundColor; if (!clear(v)) return v; } return ''; };
  // does text that runs out of room end in dots? text-overflow does nothing on flex and grid boxes
  const dots = cs => cs.overflowX !== 'visible' && ((/ellipsis/.test(cs.textOverflow) && /^(block|inline-block|flow-root|list-item)$/.test(cs.display))
    || (cs.webkitLineClamp !== 'none' && /-webkit-box|flow-root/.test(cs.display)));
  const HIT = [[.5, .5], [.25, .25], [.75, .25], [.25, .75], [.75, .75]];
  const hitSheet = canChal && new CSSStyleSheet();
  if (canChal) hitSheet.replaceSync('*:not(#a#b#c){pointer-events:auto!important}'); // pointer-events must not hide a box from the stacking check
  // jobs: [[css, second], ...]. All panes go in together, so the page is laid out once per check, and are gone before the next paint
  const measure = (c, jobs) => {
    const boxes = jobs.map(([css, second]) => {
      const box = mountPane(c, css, second, second ? NARROW : PANE);
      box.style.cssText += ';position:fixed;top:0;left:0;max-width:none;z-index:2147483647'; // in the window, or nothing can be hit-tested
      box.firstChild.shadowRoot.adoptedStyleSheets.push(hitSheet);
      return box;
    });
    document.body.append(...boxes);
    const out = boxes.map(box => {
      const sr = box.firstChild.shadowRoot, o = box.getBoundingClientRect(), all = $$('*', sr);
      const rect = r => [r.left - o.left, r.top - o.top, r.width, r.height];
      return all.map(e => {
        const r = e.getBoundingClientRect(), cs = getComputedStyle(e), range = document.createRange();
        return {
          e, box: rect(r),
          paint: PAINT.map(p => cs.getPropertyValue(p)),
          bg: !c.bgOn || e.matches(c.bgOn) ? seenBg(e) : '',
          dots: !!c.dots && dots(cs),
          text: [...e.childNodes].filter(n => n.nodeType === 3 && n.data.trim()).map(n => { range.selectNodeContents(n); return rect(range.getBoundingClientRect()); }),
          top: HIT.map(([x, y]) => all.indexOf(sr.elementsFromPoint(r.left + r.width * x, r.top + r.height * y).find(n => all.includes(n)))) // panes overlap: ask for the whole pile, keep our own
        };
      });
    });
    for (const b of boxes) b.remove();
    return out;
  };
  const SIDES = [['too far right', 'too far left'], ['too low', 'too high'], ['too wide', 'too narrow'], ['too tall', 'too short']];
  const offBy = (a, b) => { const i = a.findIndex((v, k) => Math.abs(v - b[k]) > .75); return i < 0 ? '' : SIDES[i][a[i] > b[i] ? 0 : 1]; };
  // null when drawn the same, otherwise words for the first difference: boxes first, then text, looks, stacking
  const firstDiff = (c, mine, want) => {
    const name = m => (c.names.find(([s]) => m.e.matches(s)) || ['', 'something'])[1];
    const scan = f => { for (let i = 0; i < want.length; i++) { const d = f(mine[i], want[i]); if (d) return d; } };
    return scan((m, w) => { const d = offBy(m.box, w.box); return d && `${name(m)} is ${d}`; })
      || scan((m, w) => { for (let k = 0; k < w.text.length; k++) { const d = offBy(m.text[k], w.text[k]); if (d) return `the text in ${name(m)} is ${d}`; } })
      || scan((m, w) => {
        const k = m.paint.findIndex((v, j) => v !== w.paint[j]);
        if (m.bg !== w.bg) return `${name(m)} has the wrong background`;
        if (m.dots !== w.dots) return `${name(m)} does not end in dots`;
        return k >= 0 && (PAINT[k] === 'color' ? `${name(m)} has the wrong text colour` : `${name(m)} is in place but looks different`);
      })
      || scan((m, w) => { const k = m.top.findIndex((v, j) => v !== w.top[j]); return k >= 0 && `${name(m)} is ${m.top[k] === mine.indexOf(m) ? 'in front of' : 'behind'} something it should not be`; })
      || null;
  };
  // -> { ok } | { ok: false, second, diff }
  const checkChal = (c, css) => {
    const list = [css, ...c.answers], n = list.length;
    const all = measure(c, [false, true].flatMap(second => list.map(x => [x, second])));
    for (const second of [false, true]) {
      const [mine, ...wants] = all.slice(second ? n : 0, second ? 2 * n : n);
      const diffs = wants.map(w => firstDiff(c, mine, w));
      if (!diffs.includes(null)) return { ok: false, second, diff: diffs[0] };
    }
    return { ok: true };
  };
  window.CFG_CHECK = checkChal; // self-test on kit.html
  const BLOCKED = /\\|@import|\b(url|src|image-set)\s*\(/i;  // nothing here needs a remote file; a backslash could spell one
  // a likely typo in the CSS, in words; '' when none is found
  const typoIn = (c, css) => {
    const src = css.replace(/\/\*[\s\S]*?(\*\/|$)/g, ' ');
    if (!src.trim()) return 'Type a rule to start.';
    if (!src.includes('{')) return 'A rule needs a selector and braces, like `.box { … }`.';
    for (const [, p, v] of src.slice(src.indexOf('{')).matchAll(/([\w-]+)\s*:\s*([^:;{}]+)(?=[;}]|$)/g)) {
      if (!CSS.supports(p, v.replace(/!\s*important/i, '').trim())) return `This browser does not know \`${p}: ${v.trim()}\`. Check the spelling and the unit.`;
    }
    const sheet = new CSSStyleSheet(), probe = setMarkup(el('div'), c);
    sheet.replaceSync(css);
    for (const r of sheet.cssRules) {
      if (!r.selectorText || /:(?!has|is|not|where|nth|first|last|only|checked)/.test(r.selectorText)) continue;
      if (!probe.querySelector(r.selectorText)) return `\`${r.selectorText}\` matches nothing in the HTML.`;
    }
    return '';
  };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const saveChal = () => store.set('chal', chal);
  for (const ch of chapters) {
    const c = CHAL[ch.id];
    if (!c || !canChal) continue;
    const box = el('aside', { className: 'cha', id: 'cha-' + ch.id });
    box.setAttribute('aria-labelledby', 'cha-h-' + ch.id);
    const tick = el('span', { className: 'cha-ok', textContent: '✓ Solved' });
    box.append(el('header', {}, [el('h3', { id: 'cha-h-' + ch.id, textContent: 'Challenge: ' + c.title }), tick]), el('p', { className: 'cha-task', innerHTML: fmt(c.task) }));
    ch.append(box);
    if (c.needs && !CSS.supports(c.needs)) { tick.hidden = true; box.append(el('p', { className: 'cha-note', textContent: 'This browser does not support the CSS this challenge needs.' })); continue; }

    const saved = () => (chal[ch.id] && typeof chal[ch.id] === 'object' ? chal[ch.id] : {});
    const ta = el('textarea', { className: 'field pg-ta cha-ta', spellcheck: false, value: typeof saved().css === 'string' ? saved().css : c.start });
    ta.setAttribute('aria-label', 'Your CSS');
    ta.setAttribute('autocapitalize', 'off');
    const fit = () => { ta.rows = Math.max(5, ta.value.split('\n').length + 1); };
    const panes = el('div', { className: 'cha-panes' }), status = el('p', { className: 'cha-status' });
    status.setAttribute('aria-live', 'polite');
    let second = false;
    const safe = () => (BLOCKED.test(ta.value) ? '' : ta.value);
    const slots = ['Target', 'Yours'].map(label => {
      const f = el('figure', {}, el('figcaption', { textContent: label }));
      panes.append(f);
      return f;
    });
    const paint = which => slots.forEach((f, i) => {
      if (which !== undefined && which !== i) return;
      $('.cha-pane', f)?.remove();
      const p = mountPane(c, i ? safe() : c.answers[0], second, second ? NARROW : PANE);
      p.inert = true;
      p.setAttribute('role', 'img');
      p.setAttribute('aria-label', i ? 'Preview of your CSS' : 'What it should look like');
      f.append(p);
    });
    const label2 = c.view2?.label || 'Narrower';
    const flip = el('button', { type: 'button', className: 'chip', textContent: label2 });
    const say = (html, cls) => { if (status.innerHTML !== html) status.innerHTML = html; status.className = 'cha-status ' + cls; };
    const sync = () => { tick.hidden = !saved().ok; box.classList.toggle('solved', !!saved().ok); };
    const run = () => {
      paint(1);
      chal[ch.id] = { css: ta.value, ok: !!saved().ok };
      if (BLOCKED.test(ta.value)) say(fmt('Backslashes, `url()` and `@import` are switched off here. You don\'t need them.'), 'no');
      else {
        const r = checkChal(c, ta.value);
        if (r.ok) { const first = !chal[ch.id].ok; chal[ch.id].ok = true; if (first) syncPath(); say('<b>Matches.</b> Solved.', 'yes'); }
        else say(r.second ? `<b>Nearly.</b> It matches the first view, but not “${esc(label2)}”: ${esc(r.diff)}.` : `<b>Not yet.</b> ${fmt(typoIn(c, ta.value) || cap(r.diff) + '.')}`, 'no');
      }
      saveChal(); sync();
    };
    const markup = el('code');
    const setView = on => { second = on; flip.setAttribute('aria-pressed', on); markup.textContent = (on && c.view2?.html) || c.html; paint(); };
    flip.addEventListener('click', () => setView(!second));
    let tm = 0;
    ta.addEventListener('input', () => { fit(); clearTimeout(tm); tm = setTimeout(run, 400); });

    const more = el('div', { className: 'cha-more', hidden: true });
    more.setAttribute('aria-live', 'polite');
    const hint = el('p', { innerHTML: fmt(c.hint) + ' ', hidden: true });
    const tipEl = document.getElementById(c.tip);
    if (tipEl) hint.append(el('a', { href: '#' + c.tip, textContent: 'Read the tip: ' + $('h3', tipEl).textContent }));
    const ans = el('pre', { hidden: true }, el('code', { innerHTML: highlightCss(c.answers[0]) }));
    more.append(hint, ans);
    const toggle = (name, part) => {
      const b = el('button', { type: 'button', className: 'btn', textContent: 'Show ' + name });
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', () => {
        part.hidden = !part.hidden;
        more.hidden = hint.hidden && ans.hidden;
        b.setAttribute('aria-expanded', !part.hidden);
        b.textContent = (part.hidden ? 'Show ' : 'Hide ') + name;
      });
      return b;
    };
    const reset = el('button', { type: 'button', className: 'btn', textContent: 'Reset' });
    const idle = () => say(saved().ok ? 'Solved before. Change the CSS to check it again.' : 'Change the CSS. It is checked as you type.', '');
    reset.addEventListener('click', () => {
      clearTimeout(tm);
      ta.value = c.start; fit();
      if (saved().ok) chal[ch.id] = { css: c.start, ok: true }; else delete chal[ch.id];
      saveChal(); paint(1); idle(); ta.focus();
    });

    const fixed = el('details', { className: 'cha-fixed' }, [el('summary', { textContent: 'CSS already on the page' }), el('pre', {}, el('code', { innerHTML: highlightCss(c.base) }))]);
    box.append(panes, el('div', { className: 'cha-row' }, [el('span', { className: 'cha-lab', textContent: 'Also checked:' }), flip]),
      el('div', { className: 'cha-cols' }, [
        el('div', {}, [el('p', { className: 'cha-lab', textContent: 'Your CSS' }), ta, status]),
        el('div', {}, [el('p', { className: 'cha-lab', textContent: 'HTML' }), el('pre', {}, markup), fixed])
      ]),
      el('div', { className: 'cha-row' }, [toggle('hint', hint), toggle('answer', ans), reset]), more);
    fit(); setView(false); sync(); idle();
  }

  // ---------- previous / next at the end of each chapter ----------
  const pagers = chapters.length > 1 ? chapters.map(c => {
    const nav = el('nav', { className: 'pager' });
    nav.setAttribute('aria-label', 'Previous and next chapter');
    c.append(nav);
    return nav;
  }) : [];
  syncPager = () => {
    const shown = chapters.filter(c => !c.hidden);
    pagers.forEach((nav, i) => {
      const at = shown.indexOf(chapters[i]);
      nav.innerHTML = '';
      if (at < 0) return;
      const link = (c, cls, label) => {
        const a = el('a', { href: '#' + c.id, className: cls }, [el('span', { textContent: label }), el('b', { textContent: chName(c) })]);
        a.dataset.level = c.dataset.level;
        nav.append(a);
      };
      if (shown[at - 1]) link(shown[at - 1], 'pager-p', '← Previous');
      if (shown[at + 1]) link(shown[at + 1], 'pager-n', 'Next →');
    });
  };
  syncPager();

  // ---------- learning paths: a strip under each step of the chosen path (data: js/paths.js) ----------
  // A step is done when its tip is Learned or its challenge is solved; nothing else is stored but the chosen path.
  const PATHS = (window.CFG_PATHS || []).map(p => ({
    ...p,
    steps: p.steps.filter(([id]) => {
      if (document.getElementById(id)) return !id.startsWith('cha-') || !!$('.cha-ta', document.getElementById(id)); // no editor: this browser can't run it
      if (chapters.length > 1 && !(id.startsWith('cha-') && !canChal)) console.warn('paths.js: no step', id);
      return false;
    }).map(([id, why]) => ({ id, why, node: document.getElementById(id) }))
  })).filter(p => p.steps.length);
  let path = PATHS.find(p => p.id === store.get('path', null)) || null;
  let syncGo = () => {};
  const stepName = s => (s.id.startsWith('cha-') ? 'Challenge: ' + CHAL[s.id.slice(4)].title : $('h3', s.node).textContent);
  const stepDone = s => (s.id.startsWith('cha-') ? !!chal[s.id.slice(4)]?.ok : learned.has(s.id));
  const doneIn = p => p.steps.filter(stepDone).length;
  // the next step still to do after number i, else one skipped earlier; -1 when nothing is left
  const nextStep = (p, i) => {
    const open = p.steps.map((s, k) => k).filter(k => k !== i && !stepDone(p.steps[k]));
    return open.find(k => k > i) ?? open[0] ?? -1;
  };
  const setPath = p => { path = p; store.set('path', p ? p.id : null); syncPath(); };
  const goPath = (p, i) => { if (path !== p) setPath(p); jumpTo(p.steps[i].id); };
  const startPath = p => goPath(p, Math.max(0, nextStep(p, -1)));
  syncPath = () => {
    for (const s of $$('.path-s')) s.remove();
    syncGo();
    if (!path) return;
    const p = path, n = p.steps.length;
    p.steps.forEach((s, i) => {
      const act = (text, fn, cls = '') => { const b = el('button', { type: 'button', className: 'btn ' + cls, textContent: text }); b.addEventListener('click', fn); return b; };
      const strip = el('div', { className: 'path-s' }), row = el('div', { className: 'path-r' });
      strip.setAttribute('role', 'group');
      strip.setAttribute('aria-label', 'Learning path: ' + p.title);
      const isTip = !s.id.startsWith('cha-'), done = stepDone(s), k = nextStep(p, i);
      strip.append(el('div', { className: 'path-h' }, [el('b', { textContent: p.title }), el('span', { textContent: `step ${i + 1} of ${n}${done ? ' ✓' : ''}` }),
        act('Leave path', () => { setPath(null); s.node.setAttribute('tabindex', '-1'); s.node.focus({ preventScroll: true }); }, 'path-x')]));
      const learnThen = fn => () => { if (isTip && !learned.has(s.id)) $('.tip-tools [aria-pressed]', s.node).click(); fn(); };
      if (k >= 0) {
        const nx = p.steps[k];
        strip.append(el('div', { className: 'path-n' }, [el('span', { textContent: k > i ? 'Next: ' : 'Skipped earlier: ' }), el('b', { textContent: stepName(nx) }), el('span', { className: 'path-w', textContent: nx.why })]));
        if (isTip && !done) row.append(act('Learned, next', learnThen(() => goPath(p, k)), 'path-go'), act('Next', () => goPath(p, k)));
        else row.append(act('Next', () => goPath(p, k), done ? 'path-go' : ''));
      } else if (!done) {
        strip.append(el('div', { className: 'path-n', textContent: isTip ? 'This is the last step.' : 'This is the last step. Solve it to finish the path.' }));
        if (isTip) row.append(act('Learned, finish path', learnThen(() => $('.path-s button.path-go', s.node)?.focus()), 'path-go'));
      } else {
        const more = [PATHS.find(q => q.id === p.then), ...PATHS].find(q => q && q !== p && doneIn(q) < q.steps.length);
        strip.append(el('div', { className: 'path-n' }, [el('b', { textContent: 'Path complete. ' }), el('span', { textContent: more ? `Good next path: ${more.title}. ${more.for}` : 'That was the last one: all paths are done.' })]));
        if (more) row.append(act('Start ' + more.title, () => startPath(more), 'path-go'));
      }
      strip.append(row);
      s.node.append(strip);
    });
  };
  syncPath();

  // ---------- continue: remembers the last tip read (2 s on screen), offers it in the header, never jumps by itself ----------
  // while a path is on, it offers the next step of that path instead
  if (toc && 'IntersectionObserver' in window) {
    const go = el('button', { type: 'button', className: 'btn go-on', hidden: true });
    $('.hero-bar:last-child', hero)?.append(go);
    let last = store.get('last', null), wait = 0;
    let onPath = -1;
    syncGo = () => {
      onPath = path ? nextStep(path, -1) : -1;
      if (onPath >= 0) {
        go.hidden = false;
        go.textContent = `Continue: ${path.title} ${doneIn(path)}/${path.steps.length} · ${stepName(path.steps[onPath])}`;
        return;
      }
      const t = typeof last === 'string' && document.getElementById(last);
      go.hidden = !t || !t.matches('article.tip');
      if (!go.hidden) go.textContent = `Continue: ${chName(t.closest('section.ch'))} · ${$('h3', t).textContent}`;
    };
    go.addEventListener('click', () => jumpTo(onPath >= 0 ? path.steps[onPath].id : last));
    syncGo();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        clearTimeout(wait);
        // only once the header has gone: opening the page must not replace the saved place
        wait = setTimeout(() => { if (heroGone && !document.hidden) { last = e.target.id; store.set('last', last); syncGo(); } }, 2000);
      }
    }, { rootMargin: '-20% 0px -70% 0px' });
    for (const t of $$('article.tip')) io.observe(t);
  }

  // ---------- glossary: first use of a term in a tip's prose opens a short definition ----------
  // one shared card; popover="auto" gives Esc + click-outside for free, a hidden toggle is the fallback
  const card = el('div', { className: 'gl-card', id: 'gl-card' });
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-label', 'Definition');
  const hasPop = Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover');
  if (hasPop) card.popover = 'auto'; else card.hidden = true;
  document.body.append(card);
  let anchor = null, pinned = false, hoverT = 0, closedAt = 0, closedPinned = false;
  const isOpen = () => (hasPop ? card.matches(':popover-open') : !card.hidden);
  const place = () => {
    if (!anchor || !isOpen()) return;
    const r = anchor.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    const below = r.bottom + 8;
    card.style.top = (below + h > innerHeight && r.top - 8 - h > 0 ? r.top - 8 - h : below) + 'px';
    card.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
  };
  const fill = b => {
    if (anchor && anchor !== b) anchor.setAttribute('aria-expanded', 'false');
    anchor = b;
    const t = TERMS[b.dataset.t], here = b.closest('article.tip')?.id;
    card.innerHTML = `<b class="gl-term">${esc(t.term)}</b><p>${fmt(t.def)}</p>`
      + (t.tip && t.tip !== here && document.getElementById(t.tip) ? `<a class="gl-more" href="#${t.tip}">Read the tip →</a>` : '');
  };
  const showCard = () => { if (!isOpen()) hasPop ? card.showPopover() : (card.hidden = false); anchor.setAttribute('aria-expanded', 'true'); place(); };
  const hideCard = () => {
    if (!isOpen()) return;
    if (hasPop) card.hidePopover();
    else { card.hidden = true; closedAt = performance.now(); closedPinned = pinned; pinned = false; anchor?.setAttribute('aria-expanded', 'false'); }
  };
  card.addEventListener('toggle', e => {
    if (e.newState !== 'closed') return;
    closedAt = performance.now(); closedPinned = pinned; pinned = false;
    anchor?.setAttribute('aria-expanded', 'false');
    if (card.contains(document.activeElement)) anchor?.focus();
  });
  card.addEventListener('pointerenter', () => clearTimeout(hoverT));
  card.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pinned) { clearTimeout(hoverT); hoverT = setTimeout(hideCard, 200); } });
  card.addEventListener('click', e => {
    const a = e.target.closest('.gl-more');
    if (a) { e.preventDefault(); hideCard(); jumpTo(a.hash.slice(1)); }
  });
  if (!hasPop) {
    document.addEventListener('pointerdown', e => { if (isOpen() && !card.contains(e.target) && !e.target.closest?.('.gl')) hideCard(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { hideCard(); anchor?.focus(); } });
  }
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', place);
  if (TERMS.length) {
    const byPhrase = new Map();
    TERMS.forEach((t, i) => (t.match || [t.term]).forEach(p => byPhrase.set(p.toLowerCase(), i)));
    const alt = [...byPhrase.keys()].sort((a, b) => b.length - a.length).map(reEsc).join('|');
    const re = new RegExp(`(?<![\\w-])(${alt})(?![\\w-])`, 'gi');
    const skip = n => (n.parentElement.closest('code, a, b, kbd, button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
    for (const tip of $$('article.tip')) {
      const used = new Set(), nodes = [];
      for (const p of $$(':scope > p', tip)) {
        const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, { acceptNode: skip });
        while (w.nextNode()) nodes.push(w.currentNode);
      }
      for (let node of nodes) {
        re.lastIndex = 0;
        let m;
        while (used.size < 4 && (m = re.exec(node.data))) {
          const i = byPhrase.get(m[1].toLowerCase());
          if (used.has(i)) continue;
          used.add(i);
          const mid = node.splitText(m.index), rest = mid.splitText(m[1].length);
          const b = el('button', { type: 'button', className: 'gl', textContent: mid.data });
          b.dataset.t = i;
          b.setAttribute('aria-expanded', 'false');
          b.addEventListener('click', () => {
            const again = anchor === b && ((isOpen() && pinned) || (!isOpen() && closedPinned && performance.now() - closedAt < 400));
            if (again) { hideCard(); return; }
            fill(b); pinned = true; showCard();
            if (!hasPop) return;
            $('.gl-more', card)?.focus({ preventScroll: true });
          });
          b.addEventListener('pointerenter', e => {
            if (e.pointerType !== 'mouse') return;
            clearTimeout(hoverT);
            hoverT = setTimeout(() => { if (!(pinned && isOpen())) { fill(b); showCard(); } }, 300);
          });
          b.addEventListener('pointerleave', e => {
            if (e.pointerType !== 'mouse') return;
            clearTimeout(hoverT);
            hoverT = setTimeout(() => { if (!pinned) hideCard(); }, 200);
          });
          mid.replaceWith(b);
          node = rest; re.lastIndex = 0;
        }
      }
    }
  }

  // ---------- study tools: review quiz, glossary page, cheat sheet, backup ----------
  const dlg = el('dialog', { className: 'study' });
  dlg.setAttribute('aria-labelledby', 'study-h');
  dlg.innerHTML = '<div class="study-head"><h2 id="study-h">Study tools</h2><button type="button" class="btn study-x">Close</button></div><div class="study-tabs"></div><div class="study-body"></div>';
  document.body.append(dlg);
  const tabs = $('.study-tabs', dlg), sbody = $('.study-body', dlg);
  const note = html => el('p', { className: 'study-note', innerHTML: html });
  const btn = (text, fn) => { const b = el('button', { type: 'button', className: 'btn', textContent: text }); b.addEventListener('click', fn); return b; };
  const leaveTo = id => { dlg.close(); jumpTo(id); };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let mode = 'review';

  function review(scope) {
    sbody.innerHTML = '';
    const studied = c => $$('article.tip', c).some(t => learned.has(t.id)) || Object.keys(answers).some(k => k.startsWith(c.id + ':'));
    const pool = chapters.filter(c => Array.isArray(QUIZ[c.id]) && (scope === 'all' || studied(c))).flatMap(c => QUIZ[c.id].map(q => ({ c, q })));
    const bar = el('div', { className: 'study-acts' });
    for (const [s, label] of [['studied', 'Chapters you studied'], ['all', 'All chapters']]) {
      const b = el('button', { type: 'button', className: 'chip', textContent: label });
      b.setAttribute('aria-pressed', s === scope);
      b.addEventListener('click', () => review(s));
      bar.append(b);
    }
    sbody.append(note('10 random questions. Practice only: it does not change your chapter quiz answers.'), bar);
    if (!pool.length) {
      sbody.append(note(scope === 'all' ? 'No quiz questions found.' : 'Nothing studied yet. Mark a tip <b>Learned</b> or answer a chapter quiz, or pick <b>All chapters</b>.'));
      return;
    }
    const qs = shuffle(pool).slice(0, 10);
    const stage = el('div', { className: 'rv' });
    sbody.append(stage);
    let i = 0, right = 0;
    const step = () => {
      stage.innerHTML = '';
      if (i === qs.length) {
        stage.append(el('p', { className: 'rv-done', textContent: `You got ${right} of ${qs.length} right.` }));
        const again = btn('Another round', () => review(scope));
        stage.append(again); again.focus();
        return;
      }
      const { c, q } = qs[i];
      stage.append(el('p', { className: 'rv-meta', textContent: `Question ${i + 1} of ${qs.length} · ${chName(c)}` }));
      const box = el('div', { className: 'qz-q' });
      const next = btn(i + 1 === qs.length ? 'See score' : 'Next', () => { i++; step(); });
      next.hidden = true;
      stage.append(box, next);
      const upd = buildQuestion(box, q, k => { if (k === q.answer) right++; upd(k); next.hidden = false; next.focus(); });
      upd(undefined);
      $('.qz-opt', box)?.focus();
    };
    step();
  }

  function glossary() {
    const sorted = TERMS.map(t => t).sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
    const f = el('input', { type: 'search', className: 'field', placeholder: `Filter ${sorted.length} terms…` });
    f.setAttribute('aria-label', 'Filter terms');
    const dl = el('dl', { className: 'gls' });
    for (const t of sorted) {
      const dt = el('dt', { textContent: t.term }), dd = el('dd', { innerHTML: fmt(t.def) });
      if (t.tip && document.getElementById(t.tip)) {
        const a = el('a', { href: '#' + t.tip, className: 'gl-more', textContent: 'Read the tip →' });
        a.addEventListener('click', e => { e.preventDefault(); leaveTo(t.tip); });
        dd.append(' ', a);
      }
      dt.dataset.k = dd.dataset.k = (t.term + ' ' + t.def).toLowerCase();
      dl.append(dt, dd);
    }
    f.addEventListener('input', () => { const q = f.value.trim().toLowerCase(); for (const n of dl.children) n.hidden = !!q && !n.dataset.k.includes(q); });
    sbody.append(f, dl);
    f.focus();
  }

  function cheat() {
    const box = (label, on) => { const i = el('input', { type: 'checkbox', checked: on }); return [i, el('label', { className: 'study-chk' }, [i, ' ' + label])]; };
    const [code, codeL] = box('Code samples', true), [only, onlyL] = box('Learned tips only', false);
    const out = el('div', { className: 'cheat' });
    const printBtn = btn('Print / Save as PDF', () => {
      let host = $('#cheat-print');
      if (!host) { host = el('div', { id: 'cheat-print' }); document.body.append(host); }
      host.innerHTML = '<h2>CSS Field Guide · cheat sheet</h2>';
      host.append(out.cloneNode(true));
      dlg.close();
      document.documentElement.classList.add('print-cheat');
      addEventListener('afterprint', () => document.documentElement.classList.remove('print-cheat'), { once: true });
      window.print();
    });
    const paint = () => {
      out.innerHTML = '';
      let n = 0;
      for (const c of chapters.filter(c => !c.hidden)) {
        const tips = $$('article.tip', c).filter(t => !only.checked || learned.has(t.id));
        if (!tips.length) continue;
        const sec = el('section', {}, el('h3', { textContent: chName(c) }));
        for (const t of tips) {
          const item = el('div', { className: 'cheat-i' }, el('p', { className: 'cheat-t', textContent: $('h3', t).textContent }));
          const src = $$('.codewrap pre code', t).map(x => x.textContent).join('\n\n');
          if (code.checked && src) item.append(el('pre', { textContent: src }));
          sec.append(item); n++;
        }
        out.append(sec);
      }
      if (!n) out.append(note(only.checked ? 'No learned tips yet in the levels shown.' : 'No tips in the levels shown.'));
      printBtn.disabled = !n;
    };
    code.addEventListener('change', paint);
    only.addEventListener('change', paint);
    sbody.append(note('One block per tip, for the levels switched on at the top of the page. Print opens your browser print dialog; pick Save as PDF to keep a file.'),
      el('div', { className: 'study-acts' }, [codeL, onlyL, printBtn]), out);
    paint();
  }

  function paths() {
    sbody.append(note('Short routes through the guide, one step at a time. A step is done when you mark its tip Learned or solve its challenge. Press Start, or open any step.'));
    for (const p of PATHS) {
      const got = doneIn(p), n = p.steps.length, on = p === path;
      const b = btn(got === n ? 'Read again' : got ? 'Continue' : 'Start', () => { dlg.close(); startPath(p); });
      b.setAttribute('aria-label', b.textContent + ': ' + p.title);
      const ol = el('ol', { className: 'path-l' }, p.steps.map((s, i) => {
        const a = el('a', { href: '#' + s.id, textContent: stepName(s) });
        a.addEventListener('click', e => { e.preventDefault(); dlg.close(); goPath(p, i); });
        return el('li', {}, [a, stepDone(s) ? el('span', { className: 'cha-ok', textContent: ' ✓ done' }) : '', el('span', { className: 'path-w', textContent: s.why })]);
      }));
      const acts = el('div', { className: 'path-r' }, b);
      if (on) acts.append(btn('Leave path', () => { setPath(null); openMode('paths'); $('.chip[aria-pressed="true"]', tabs).focus(); }));
      sbody.append(el('section', { className: 'path-c' + (on ? ' on' : '') }, [
        el('h3', {}, [p.title, el('span', { className: 'cha-ok', textContent: got === n ? '✓ complete' : `${got} of ${n}${on ? ' · on this path now' : ''}` })]),
        el('div', { textContent: p.for }), acts,
        el('details', {}, [el('summary', { textContent: `See the ${n} steps` }), ol])
      ]));
    }
  }

  function challenges() {
    const list = chapters.filter(c => document.getElementById('cha-' + c.id));
    const ul = el('ul', { className: 'cha-list' });
    for (const c of list) {
      const a = el('a', { href: '#cha-' + c.id }, [el('b', { textContent: CHAL[c.id].title }), el('span', { textContent: chName(c) })]);
      a.dataset.level = c.dataset.level;
      a.addEventListener('click', e => { e.preventDefault(); leaveTo('cha-' + c.id); });
      ul.append(el('li', {}, [a, el('span', { className: 'cha-ok', textContent: chal[c.id]?.ok ? '✓ Solved' : '' })]));
    }
    sbody.append(note(`Write CSS until your version looks like the target. ${list.filter(c => chal[c.id]?.ok).length} of ${list.length} solved.`), ul);
  }

  function backup() {
    const data = JSON.stringify({ app: 'css-field-guide', v: 1, saved: new Date().toISOString().slice(0, 10), learned: [...learned], quiz: answers, chal });
    const msg = el('p', { className: 'study-note' });
    msg.setAttribute('aria-live', 'polite');
    const say = t => { msg.textContent = t; };
    const outTa = el('textarea', { className: 'field pg-ta', readOnly: true, rows: 4, value: data });
    outTa.setAttribute('aria-label', 'Backup text');
    const inTa = el('textarea', { className: 'field pg-ta', rows: 4, placeholder: 'Paste backup text here' });
    inTa.setAttribute('aria-label', 'Backup text to restore');
    const copy = btn('Copy backup', async () => {
      try { await navigator.clipboard.writeText(data); say('Copied. Paste it somewhere safe.'); }
      catch (e) { outTa.select(); say('Text selected. Press Ctrl C to copy.'); }
    });
    const down = btn('Download .json', () => {
      const a = el('a', { href: URL.createObjectURL(new Blob([data], { type: 'application/json' })), download: 'css-field-guide-progress.json' });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    const restore = btn('Restore', () => {
      let d;
      try { d = JSON.parse(inTa.value); } catch (e) { return say('That is not valid backup text. Paste the whole text, from { to }.'); }
      if (!d || d.app !== 'css-field-guide' || !Array.isArray(d.learned) || !d.quiz || typeof d.quiz !== 'object' || Array.isArray(d.quiz)) return say('That text is not a backup from this guide.');
      const ids = new Set($$('article.tip').map(t => t.id));
      const keep = d.learned.filter(id => typeof id === 'string' && ids.has(id));
      const quiz = Object.fromEntries(Object.entries(d.quiz).filter(([k, v]) => /^[\w-]+:\d+$/.test(k) && Number.isInteger(v) && v >= 0 && v <= 3));
      // backups made before challenges existed have no chal part: keep what is here
      const from = d.chal && typeof d.chal === 'object' && !Array.isArray(d.chal) ? d.chal : chal;
      const done = Object.fromEntries(Object.entries(from).filter(([k, v]) => Object.hasOwn(CHAL, k) && v && typeof v.css === 'string' && v.css.length < 5000).map(([k, v]) => [k, { css: v.css, ok: v.ok === true }]));
      const solved = Object.values(done).filter(v => v.ok).length;
      store.set('learned', keep);
      store.set('quiz', quiz);
      store.set('chal', done);
      if (JSON.stringify(store.get('learned', null)) !== JSON.stringify(keep)) return say('This browser blocks saved data for this page, so the backup cannot be restored here.');
      say(`Restored: ${keep.length} tips learned, ${Object.keys(quiz).length} quiz answers, ${solved} challenge${solved === 1 ? '' : 's'} solved. Reloading…`);
      setTimeout(() => location.reload(), 900);
    });
    sbody.append(note('Progress is saved in this browser only. Another browser, another PC or clearing site data starts from zero. Keep this text somewhere safe and paste it back in to restore.'),
      el('h3', { className: 'study-h', textContent: `Your backup: ${learned.size} tips learned, ${Object.keys(answers).length} quiz answers, ${Object.values(chal).filter(v => v?.ok).length} challenges solved` }),
      outTa, el('div', { className: 'study-acts' }, [copy, down]),
      el('h3', { className: 'study-h', textContent: 'Restore from a backup' }),
      inTa, el('div', { className: 'study-acts' }, [restore]), msg);
  }

  const MODES = { paths: 'Paths', review: 'Review quiz', chal: 'Challenges', glossary: 'Glossary', cheat: 'Cheat sheet', backup: 'Back up progress' };
  const openMode = k => {
    mode = k;
    for (const b of $$('.chip', tabs)) b.setAttribute('aria-pressed', b.dataset.m === k);
    sbody.innerHTML = '';
    sbody.scrollTop = 0;
    ({ paths, review: () => review('studied'), chal: challenges, glossary, cheat, backup })[k]();
  };
  for (const [k, name] of Object.entries(MODES)) {
    if ((k === 'glossary' && !TERMS.length) || (k === 'chal' && !$('.cha')) || (k === 'paths' && !PATHS.length)) continue;
    const b = el('button', { type: 'button', className: 'chip', textContent: name });
    b.dataset.m = k;
    b.addEventListener('click', () => openMode(k));
    tabs.append(b);
  }
  $('#study-open')?.addEventListener('click', () => { dlg.showModal(); openMode(mode); });
  if (PATHS.length) {
    const b = btn('Paths', () => { dlg.showModal(); openMode('paths'); });
    b.setAttribute('aria-haspopup', 'dialog');
    b.title = 'Learning paths: short routes through the guide';
    $('#search-open')?.before(b);
  }
  $('.study-x', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  if (RM) document.documentElement.classList.add('reduced-motion');

  // back to the saved place, else to the tip in the address: once now, once after the browser has done its own scrolling
  const start = () => {
    let at = null, t = null;
    try { at = history.state?.at; t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* no place */ }
    if (at) toPlace({ at }); else if (t && !history.state) land(t);
  };
  if (chapters.length > 1) { start(); addEventListener('load', () => setTimeout(start), { once: true }); }
})();
