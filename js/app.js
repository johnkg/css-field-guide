// CSS Field Guide runtime. No dependencies. Blocks: storage, theme, toc, highlighter, copy, demos, learned, level filter, scrollspy.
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
      else if ((m = rest.match(/^@[\w-]+/))) { push('t-at', m[0]); }
      else if ((m = rest.match(/^("[^"]*"|'[^']*')/))) { push('t-val', m[0]); }
      else if (rest[0] === '{') { inBlock++; afterColon = false; push('', '{'); m = ['{']; }
      else if (rest[0] === '}') { inBlock = Math.max(0, inBlock - 1); afterColon = false; push('', '}'); m = ['}']; }
      else if (rest[0] === ';') { afterColon = false; push('', ';'); m = [';']; }
      else if (inBlock && !afterColon && (m = rest.match(/^(--[\w-]+|-?[a-z][\w-]*)(?=\s*:)/i))) { push('t-prop', m[0]); }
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
    if (animate || fig.hasAttribute('data-slowmo')) {
      const actions = el('div', { className: 'demo-actions' });
      const play = el('button', { type: 'button', className: 'btn', textContent: '▶ Play' });
      const slow = el('button', { type: 'button', className: 'btn', textContent: 'Slow-mo' });
      slow.setAttribute('aria-pressed', 'false');
      if (animate) play.addEventListener('click', () => {
        // snap back to the start state with motion off, then re-enable and play, so transitions replay (not just keyframes)
        fig.classList.add('is-reset');
        fig.classList.remove('is-playing');
        void fig.offsetWidth;
        fig.classList.remove('is-reset');
        void fig.offsetWidth;
        fig.classList.add('is-playing');
        play.textContent = '↻ Replay';
      });
      slow.addEventListener('click', () => {
        const on = slow.getAttribute('aria-pressed') !== 'true';
        slow.setAttribute('aria-pressed', on);
        fig.style.setProperty('--speed', on ? 4 : 1);
      });
      if (animate) actions.append(play);
      actions.append(slow);
      bar.append(actions);
    }

    const cap = $(':scope > figcaption', fig);
    if (bar.childNodes.length) fig.prepend(bar);
    fig.append(body);
    if (ctls.length) fig.append(readout);
    render();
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
  const filter = $('#level-filter');
  if (filter) {
    let on = new Set(store.get('levels', Object.keys(LEVELS)));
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

  if (RM) document.documentElement.classList.add('reduced-motion');
})();
