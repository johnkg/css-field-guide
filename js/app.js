// CSS Field Guide runtime. No dependencies. Blocks: storage, theme, toc, highlighter, copy, demos (+ playground), learned, level filter, scrollspy,
// learning tools (search, chapter quiz, glossary, study). Data: js/quizzes.js (CFG_QUIZ) and js/glossary.js (CFG_TERMS), loaded first.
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
      for (const c of list) ol.append(el('li', {}, el('a', { href: '#' + c.id, textContent: $('h2', c).textContent })));
      const group = el('div', {}, [el('h4', { textContent: name }), ol]);
      group.dataset.level = lv;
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

  // ---------- copy buttons on every <pre> ----------
  for (const pre of $$('pre:not(.readout)')) {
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
  function initDemo(fig) {
    const ctls = $$(':scope > .ctl', fig);
    const panes = $$(':scope > .pane', fig);
    const targets = $$('[data-target]', fig).length ? $$('[data-target]', fig)
      : $$(':scope > .stage', fig).length ? $$(':scope > .stage', fig)
      : panes.map(p => p.firstElementChild).filter(Boolean);
    const sel = fig.dataset.sel || '.target';
    const state = new Map();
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
      const name = c.dataset.prop || c.dataset.var || c.dataset.name || 'class';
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
  }
  $$('figure.demo').forEach(initDemo);

  // ---------- tips: stable id, "learned" toggle, copy link, support badge ----------
  const learned = new Set(store.get('learned', []));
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
      store.set('learned', [...learned]); sync();
    });
    const link = el('button', { type: 'button', className: 'btn', textContent: '#' , title: 'Copy link to this tip' });
    link.addEventListener('click', () => { navigator.clipboard?.writeText(location.href.split('#')[0] + '#' + tip.id).catch(() => {}); location.hash = tip.id; });
    tools.append(done, link);
    head.append(tools);
    sync();
  }

  // ---------- level filter ----------
  let showLevel = () => {};   // search / glossary jumps switch a hidden level back on
  const filter = $('#level-filter');
  if (filter) {
    let on = new Set(store.get('levels', Object.keys(LEVELS)));
    showLevel = lv => { if (!on.has(lv)) { on.add(lv); store.set('levels', [...on]); apply(); } };
    const apply = () => {
      for (const c of chapters) c.hidden = !on.has(c.dataset.level);
      for (const g of $$('#toc > div')) g.hidden = !on.has(g.dataset.level);
      for (const b of $$('.chip', filter)) b.setAttribute('aria-pressed', on.has(b.dataset.level));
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

  // ---------- scrollspy: highlight the chapter in view ----------
  const links = new Map($$('#toc a').map(a => [a.hash.slice(1), a]));
  if (links.size && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        for (const a of links.values()) a.classList.remove('on');
        links.get(e.target.id)?.classList.add('on');
      }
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
  const jumpTo = id => {
    const t = document.getElementById(id);
    if (!t) return;
    const c = t.closest('section.ch');
    if (c?.hidden) showLevel(c.dataset.level);
    if (location.hash === '#' + id) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    else location.hash = id;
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
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); openSearch(); }
  });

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
          const src = $$('pre code', t).map(x => x.textContent).join('\n\n');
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

  function backup() {
    const data = JSON.stringify({ app: 'css-field-guide', v: 1, saved: new Date().toISOString().slice(0, 10), learned: [...learned], quiz: answers });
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
      store.set('learned', keep);
      store.set('quiz', quiz);
      if (JSON.stringify(store.get('learned', null)) !== JSON.stringify(keep)) return say('This browser blocks saved data for this page, so the backup cannot be restored here.');
      say(`Restored: ${keep.length} tips learned, ${Object.keys(quiz).length} quiz answers. Reloading…`);
      setTimeout(() => location.reload(), 900);
    });
    sbody.append(note('Progress is saved in this browser only. Another browser, another PC or clearing site data starts from zero. Keep this text somewhere safe and paste it back in to restore.'),
      el('h3', { className: 'study-h', textContent: `Your backup: ${learned.size} tips learned, ${Object.keys(answers).length} quiz answers` }),
      outTa, el('div', { className: 'study-acts' }, [copy, down]),
      el('h3', { className: 'study-h', textContent: 'Restore from a backup' }),
      inTa, el('div', { className: 'study-acts' }, [restore]), msg);
  }

  const MODES = { review: 'Review quiz', glossary: 'Glossary', cheat: 'Cheat sheet', backup: 'Back up progress' };
  const openMode = k => {
    mode = k;
    for (const b of $$('.chip', tabs)) b.setAttribute('aria-pressed', b.dataset.m === k);
    sbody.innerHTML = '';
    sbody.scrollTop = 0;
    ({ review: () => review('studied'), glossary, cheat, backup })[k]();
  };
  for (const [k, name] of Object.entries(MODES)) {
    if (k === 'glossary' && !TERMS.length) continue;
    const b = el('button', { type: 'button', className: 'chip', textContent: name });
    b.dataset.m = k;
    b.addEventListener('click', () => openMode(k));
    tabs.append(b);
  }
  $('#study-open')?.addEventListener('click', () => { dlg.showModal(); openMode(mode); });
  $('.study-x', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  if (RM) document.documentElement.classList.add('reduced-motion');
})();
