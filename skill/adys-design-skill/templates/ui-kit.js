/* =====================================================================
   ADY'S DESIGN SKILL / UI KIT behaviours (pairs with ui-kit.css). No dependencies.
   Only what CSS cannot do. Native elements first: <dialog>, <details>, <select>,
   <input type=checkbox|radio>. Keyboard maps follow the WAI-ARIA APG.

   window.UI = { init(root), toast(opts), announce(msg), dialog(id), cmdk, busy(btn,on),
                 theme:{get,set,toggle}, place(el,trigger,opts) }

   Markup contracts (see examples/ui-lab.html for live copies):
     tabs      .tabs > [role=tablist] > button[role=tab][aria-controls] + [role=tabpanel]
     menu      .menu-wrap > button[aria-haspopup=menu] + .menu.pop[role=menu] > [role^=menuitem]
     popover   button[data-popover=ID] + .pop.popover#ID[role=dialog]
     tooltip   any [data-tooltip="text"] (optional data-tooltip-kbd, data-tooltip-side)
     dialog    button[data-dialog-open=ID], dialog.dialog#ID, [data-dialog-close]
     combobox  .combobox > input[role=combobox] + ul.listbox.pop[role=listbox] > li[role=option]
     switch    button.switch[role=switch][aria-checked]
     checkbox  input.check; group: [data-check-all=G] controls [data-check-item=G]
     slider    .slider[data-min][data-max][data-step][data-unit]
     accordion details.acc-item > summary + .acc-body
     table     table[data-select] (row checks), table[data-sortable] (.th-sort in th)
     form      form[data-validate] with [data-errsum] container
   Events (bubble from the widget): ui:select ui:change ui:input ui:submit
   ===================================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  let uid = 0;
  const nid = p => `ui-${p}-${++uid}`;
  const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const emit = (el, name, detail) => el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
  const done = new WeakMap();
  const once = (el, fn) => { const s = done.get(el) || done.set(el, new Set()).get(el); if (!s.has(fn)) { s.add(fn); fn(el); } };
  const focusables = r => $$('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', r).filter(e => !e.hidden && e.offsetParent !== null && !e.closest('[hidden],[inert]'));

  /* ---------- announcer: polite live region, never takes focus ---------- */
  let live;
  function announce(msg) {
    if (!live) {
      live = document.createElement('div');
      live.className = 'sr-only'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite'); live.setAttribute('aria-atomic', 'true');
      document.body.appendChild(live);
    }
    live.textContent = '';
    setTimeout(() => { live.textContent = msg; }, 30);
  }

  /* ---------- place a fixed popup next to a trigger; flips, clamps, sets transform-origin ---------- */
  function place(el, trg, { side = 'bottom', align = 'start', gap = 6 } = {}) {
    const t = trg.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight, vw = innerWidth, vh = innerHeight;
    let s = side;
    if (s === 'bottom' && t.bottom + gap + h > vh && t.top - gap - h > 0) s = 'top';
    else if (s === 'top' && t.top - gap - h < 0 && t.bottom + gap + h < vh) s = 'bottom';
    let x = align === 'center' ? t.left + t.width / 2 - w / 2 : align === 'end' ? t.right - w : t.left;
    x = Math.max(8, Math.min(x, vw - w - 8));
    const y = s === 'bottom' ? t.bottom + gap : t.top - gap - h;
    el.style.left = x + 'px'; el.style.top = Math.max(8, y) + 'px';
    el.style.setProperty('--ox', Math.round(t.left + t.width / 2 - x) + 'px');
    el.style.setProperty('--oy', s === 'bottom' ? '0px' : h + 'px');
    el.dataset.side = s;
  }

  /* ---------- open-popup registry (menu, popover): one at a time, outside-click closes ---------- */
  const openPops = new Set();
  function closeAllPops(except) { openPops.forEach(p => { if (p !== except) p.close(false); }); }
  document.addEventListener('pointerdown', e => {
    openPops.forEach(p => { if (!p.el.contains(e.target) && !p.trg.contains(e.target)) p.close(false); });
  }, true);
  addEventListener('resize', () => closeAllPops());
  addEventListener('scroll', () => openPops.forEach(p => p.close(false)), true);

  /* ---------- busy / disabled guard: aria-busy and aria-disabled controls stay focusable but inert ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[aria-busy=true],[aria-disabled=true]');
    if (b && !b.matches('details,summary,.acc-item')) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  function busy(btn, on = true) {
    if (on) { btn.style.minWidth = btn.offsetWidth + 'px'; btn.setAttribute('aria-busy', 'true'); }
    else { btn.removeAttribute('aria-busy'); btn.style.minWidth = ''; }
  }

  /* ---------- TABS (APG tabs, automatic activation, roving tabindex, sliding indicator) ---------- */
  function initTabs(root) {
    const list = $('[role=tablist]', root);
    const tabs = $$('[role=tab]', list);
    const panelOf = t => document.getElementById(t.getAttribute('aria-controls'));
    const vertical = list.getAttribute('aria-orientation') === 'vertical';
    const ind = document.createElement('span'); ind.className = 'tab-ind'; ind.setAttribute('aria-hidden', 'true');
    if (!vertical) list.appendChild(ind);
    const move = t => { ind.style.setProperty('--x', t.offsetLeft + 'px'); ind.style.setProperty('--w', t.offsetWidth + 'px'); };
    const select = (t, focus) => {
      tabs.forEach(x => {
        const on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        const p = panelOf(x); if (p) { p.hidden = !on; if (!p.hasAttribute('tabindex') && !focusables(p).length) p.tabIndex = 0; }
      });
      move(t); if (focus) t.focus();
      emit(root, 'ui:select', { tab: t });
    };
    const enabled = () => tabs.filter(t => t.getAttribute('aria-disabled') !== 'true' && !t.disabled);
    list.addEventListener('keydown', e => {
      const en = enabled(), i = en.indexOf(document.activeElement);
      if (i < 0) return;
      const [prev, next] = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
      let n = null;
      if (e.key === next) n = en[(i + 1) % en.length];
      else if (e.key === prev) n = en[(i - 1 + en.length) % en.length];
      else if (e.key === 'Home') n = en[0];
      else if (e.key === 'End') n = en[en.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
    tabs.forEach(t => t.addEventListener('click', () => select(t, false)));
    const cur = tabs.find(t => t.getAttribute('aria-selected') === 'true') || enabled()[0];
    ind.dataset.init = ''; select(cur, false);
    requestAnimationFrame(() => requestAnimationFrame(() => delete ind.dataset.init));
    addEventListener('resize', () => { ind.dataset.init = ''; move(tabs.find(t => t.getAttribute('aria-selected') === 'true')); requestAnimationFrame(() => delete ind.dataset.init); });
    if (document.fonts) document.fonts.ready.then(() => { ind.dataset.init = ''; move(tabs.find(t => t.getAttribute('aria-selected') === 'true')); requestAnimationFrame(() => delete ind.dataset.init); });
  }

  /* ---------- MENU BUTTON (APG menu-button) ---------- */
  function initMenu(root) {
    const btn = $('[aria-haspopup=menu]', root), menu = $('[role=menu]', root);
    if (!btn || !menu) return;
    menu.id = menu.id || nid('menu');
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', menu.id);
    menu.classList.add('pop');
    const items = () => $$('[role^=menuitem]', menu).filter(i => i.getAttribute('aria-disabled') !== 'true');
    items().forEach(i => { i.tabIndex = -1; });
    const entry = { el: menu, trg: btn, close };
    let typed = '', typedT;
    function open(which) {
      closeAllPops(entry);
      place(menu, btn, { side: 'bottom', align: 'start' });
      menu.dataset.open = ''; btn.setAttribute('aria-expanded', 'true'); openPops.add(entry);
      const it = items(); (which === 'last' ? it[it.length - 1] : it[0])?.focus();
    }
    function close(refocus = true) {
      delete menu.dataset.open; btn.setAttribute('aria-expanded', 'false'); openPops.delete(entry);
      if (refocus) btn.focus();
    }
    btn.addEventListener('click', () => (menu.hasAttribute('data-open') ? close() : open('first')));
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); open('first'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); open('last'); }
    });
    menu.addEventListener('keydown', e => {
      const it = items(), i = it.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); it[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); it[it.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== ' ') {
        clearTimeout(typedT); typed += e.key.toLowerCase(); typedT = setTimeout(() => { typed = ''; }, 500);
        const order = [...it.slice(i + 1), ...it.slice(0, i + 1)];
        (order.find(x => x.textContent.trim().toLowerCase().startsWith(typed)) || order.find(x => x.textContent.trim().toLowerCase().startsWith(typed[0])))?.focus();
      }
    });
    menu.addEventListener('click', e => {
      const it = e.target.closest('[role^=menuitem]');
      if (!it || it.getAttribute('aria-disabled') === 'true') return;
      if (it.getAttribute('role') === 'menuitemcheckbox') it.setAttribute('aria-checked', it.getAttribute('aria-checked') !== 'true');
      if (it.getAttribute('role') === 'menuitemradio') { $$('[role=menuitemradio]', menu).forEach(r => r.setAttribute('aria-checked', r === it)); }
      emit(root, 'ui:select', { item: it });
      close();
    });
  }

  /* ---------- POPOVER (non-modal dialog; Esc closes and returns focus) ---------- */
  function initPopover(btn) {
    const pop = document.getElementById(btn.dataset.popover);
    if (!pop) return;
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', pop.id); btn.setAttribute('aria-haspopup', 'dialog');
    pop.classList.add('pop'); if (!pop.hasAttribute('role')) pop.setAttribute('role', 'dialog');
    const entry = { el: pop, trg: btn, close };
    function open() {
      closeAllPops(entry); place(pop, btn); pop.dataset.open = ''; btn.setAttribute('aria-expanded', 'true'); openPops.add(entry);
      (focusables(pop)[0] || pop).focus?.();
    }
    function close(refocus = true) { delete pop.dataset.open; btn.setAttribute('aria-expanded', 'false'); openPops.delete(entry); if (refocus) btn.focus(); }
    btn.addEventListener('click', () => (pop.hasAttribute('data-open') ? close() : open()));
    pop.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } });
    pop.addEventListener('focusout', e => { if (pop.hasAttribute('data-open') && e.relatedTarget && !pop.contains(e.relatedTarget) && e.relatedTarget !== btn) close(false); });
    pop.querySelectorAll('[data-popover-close]').forEach(b => b.addEventListener('click', () => close()));
  }

  /* ---------- TOOLTIP (700ms first, 0ms within 300ms of the last; focus opens at once; never focusable) ---------- */
  const tip = (() => {
    let el, showT, lastClose = 0, cur = null, desc = null, prevDesc = null;
    const make = () => {
      el = document.createElement('div'); el.className = 'tooltip pop'; el.id = nid('tip'); el.setAttribute('role', 'tooltip');
      document.body.appendChild(el);
    };
    const hide = () => {
      clearTimeout(showT);
      if (cur) {
        if (desc) { prevDesc ? desc.setAttribute('aria-describedby', prevDesc) : desc.removeAttribute('aria-describedby'); }
        cur = desc = null; lastClose = Date.now();
      }
      if (el) { delete el.dataset.open; }
    };
    const show = (trg, instant) => {
      if (!el) make();
      el.textContent = trg.dataset.tooltip;
      if (trg.dataset.tooltipKbd) { const k = document.createElement('kbd'); k.className = 'kbd'; k.textContent = trg.dataset.tooltipKbd; el.appendChild(k); }
      place(el, trg, { side: trg.dataset.tooltipSide || 'top', align: 'center', gap: 6 });
      instant ? (el.dataset.instant = '') : delete el.dataset.instant;
      el.dataset.open = '';
      cur = trg;
      desc = trg.matches('button,a,input,select,textarea,[tabindex]') ? trg : (trg.querySelector('button,a,input,select,textarea,[tabindex]') || trg);
      prevDesc = desc.getAttribute('aria-describedby');
      desc.setAttribute('aria-describedby', [prevDesc, el.id].filter(Boolean).join(' '));
    };
    document.addEventListener('pointerover', e => {
      if (e.pointerType === 'touch') return;
      const trg = e.target.closest?.('[data-tooltip]');
      if (!trg || trg === cur) return;
      const quick = !!cur || Date.now() - lastClose < 300;
      hide();
      showT = setTimeout(() => show(trg, quick), quick ? 0 : 700);
    });
    document.addEventListener('pointerout', e => {
      const trg = e.target.closest?.('[data-tooltip]');
      if (trg && !trg.contains(e.relatedTarget)) { if (cur === trg) hide(); else clearTimeout(showT); }
    });
    document.addEventListener('focusin', e => {
      const trg = e.target.closest?.('[data-tooltip]');
      if (trg && e.target.matches(':focus-visible')) { hide(); show(trg, true); }
    });
    document.addEventListener('focusout', hide);
    document.addEventListener('pointerdown', hide, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) hide(); }, true);
    return { hide };
  })();

  /* ---------- DIALOG (native <dialog>; focus trap, return, Esc, backdrop click) ---------- */
  function initDialog(d) {
    d.classList.add('dialog');
    if (!d.hasAttribute('role')) d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    if (!d.hasAttribute('aria-labelledby') && !d.hasAttribute('aria-label')) console.warn('UI: dialog needs aria-labelledby', d);
    d.addEventListener('keydown', e => {
      if (e.key !== 'Tab' || !d.matches(':modal')) return;
      const f = focusables(d); if (!f.length) { e.preventDefault(); return; }
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === d)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    d.addEventListener('click', e => { if (e.target === d && d.matches(':modal')) d.close('backdrop'); });
    d.addEventListener('close', () => { const o = d._opener; d._opener = null; if (o && o.isConnected) o.focus(); });
  }
  function openDialog(d, opener) {
    if (d.open) return;
    once(d, initDialog);
    d._opener = opener || document.activeElement;
    d.showModal();
    // initial focus: [autofocus] if present (use it for the least destructive action), else the first control
    if (!d.contains(document.activeElement) || document.activeElement === d) (d.querySelector('[autofocus]') || focusables(d)[0] || d).focus();
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-dialog-open]');
    if (o) { const d = document.getElementById(o.dataset.dialogOpen); if (d) openDialog(d, o); return; }
    const c = e.target.closest('[data-dialog-close]');
    if (c) c.closest('dialog')?.close(c.dataset.dialogClose || 'close');
  });

  /* ---------- TOAST ---------- */
  const MAX_TOASTS = 3;
  function toast(o = {}) {
    o = Object.assign({ type: 'info', duration: 5000 }, typeof o === 'string' ? { title: o } : o);
    let region = $('.toast-region');
    if (!region) {
      region = document.createElement('ol'); region.className = 'toast-region'; region.setAttribute('role', 'region'); region.setAttribute('aria-label', 'Notifications');
      document.body.appendChild(region);
    }
    const li = document.createElement('li'); li.style.display = 'contents';
    const el = document.createElement('div');
    const isErr = o.type === 'error';
    el.className = 'toast'; el.dataset.type = o.type;
    el.setAttribute('role', isErr ? 'alert' : 'status'); el.setAttribute('aria-live', isErr ? 'assertive' : 'polite'); el.setAttribute('aria-atomic', 'true');
    const g = document.createElement('span'); g.className = 'glyph'; g.style.setProperty('--g', `var(--i-${isErr ? 'alert' : o.type === 'success' ? 'ok' : 'info'})`); g.setAttribute('aria-hidden', 'true');
    const body = document.createElement('div');
    if (o.title) { const t = document.createElement('div'); t.className = 'toast-title'; t.textContent = o.title; body.appendChild(t); }
    if (o.message) { const m = document.createElement('div'); m.className = 'toast-msg'; m.textContent = o.message; body.appendChild(m); }
    const act = document.createElement('div'); act.className = 'toast-actions';
    let timer, remaining = isErr ? 0 : o.duration, started = 0, paused = false;
    const dismiss = () => {
      if (el.dataset.leaving) return; el.dataset.leaving = ''; clearTimeout(timer);
      setTimeout(() => li.remove(), 180);
    };
    if (o.action) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-ghost btn-sm'; b.textContent = o.action.label || 'Undo';
      b.addEventListener('click', () => { o.action.onClick?.(); dismiss(); }); act.appendChild(b);
    }
    const x = document.createElement('button'); x.type = 'button'; x.className = 'iconbtn btn-sm'; x.style.setProperty('--h', 'var(--h-sm)'); x.setAttribute('aria-label', 'Dismiss notification');
    x.innerHTML = '<span class="glyph" style="--g:var(--i-x)" aria-hidden="true"></span>'; x.addEventListener('click', dismiss); act.appendChild(x);
    el.append(g, body, act); li.appendChild(el); region.appendChild(li);
    const live = $$('.toast:not([data-leaving])', region);
    live.slice(0, Math.max(0, live.length - MAX_TOASTS)).forEach(t => { t.dataset.leaving = ''; setTimeout(() => t.closest('li').remove(), 180); });
    const run = () => { if (remaining > 0) { started = Date.now(); timer = setTimeout(dismiss, remaining); } };
    const pause = () => { if (paused || remaining <= 0) return; paused = true; clearTimeout(timer); remaining -= Date.now() - started; };
    const resume = () => { if (!paused) return; if (el.matches(':hover') || el.contains(document.activeElement)) return; paused = false; run(); };
    el.addEventListener('pointerenter', pause); el.addEventListener('pointerleave', resume);
    el.addEventListener('focusin', pause); el.addEventListener('focusout', () => setTimeout(resume, 0));
    run();
    return { el, dismiss };
  }

  /* ---------- COMBOBOX (APG combobox, list autocomplete, aria-activedescendant) ---------- */
  function initCombobox(root) {
    const input = $('input[role=combobox]', root), list = $('[role=listbox]', root);
    if (!input || !list) return;
    list.id = list.id || nid('lb'); list.classList.add('pop', 'listbox');
    input.setAttribute('aria-controls', list.id); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('autocomplete', 'off');
    const items = $$('[role=option]', list).map((el, i) => { el.id = el.id || `${list.id}-o${i}`; el.classList.add('opt'); return { el, label: el.textContent.trim() }; });
    const empty = document.createElement('li'); empty.className = 'opt opt-empty'; empty.setAttribute('role', 'option'); empty.setAttribute('aria-disabled', 'true'); empty.hidden = true; list.appendChild(empty);
    const create = root.hasAttribute('data-allow-create') ? Object.assign(document.createElement('li'), { className: 'opt', hidden: true }) : null;
    if (create) { create.setAttribute('role', 'option'); create.id = `${list.id}-create`; list.appendChild(create); }
    let active = -1, annT;
    const vis = () => [...items.map(i => i.el), create].filter(e => e && !e.hidden && e !== empty);
    const render = q => {
      const ql = q.trim().toLowerCase(); let n = 0;
      items.forEach(i => {
        const at = ql ? i.label.toLowerCase().indexOf(ql) : -1;
        i.el.hidden = !!ql && at < 0; if (i.el.hidden) return; n++;
        i.el.textContent = '';
        const sp = document.createElement('span'); sp.className = 'opt-label';
        if (ql) sp.append(i.label.slice(0, at), Object.assign(document.createElement('mark'), { textContent: i.label.slice(at, at + ql.length) }), i.label.slice(at + ql.length));
        else sp.textContent = i.label;
        i.el.appendChild(sp);
      });
      empty.hidden = n > 0 || !!create;
      empty.textContent = ql ? `No results for “${q.trim()}”` : '';
      if (create) { const showC = !!ql && !items.some(i => i.label.toLowerCase() === ql); create.hidden = !showC; create.textContent = `Create “${q.trim()}”`; empty.hidden = n > 0 || showC; if (n === 0 && !showC) empty.hidden = false; }
      clearTimeout(annT); annT = setTimeout(() => announce(n ? `${n} result${n > 1 ? 's' : ''} available` : 'No results'), 150);
    };
    const setActive = i => {
      const v = vis(); v.forEach(e => e.removeAttribute('data-active'));
      if (!v.length) { active = -1; input.removeAttribute('aria-activedescendant'); return; }
      active = (i + v.length) % v.length; v[active].setAttribute('data-active', 'true');
      input.setAttribute('aria-activedescendant', v[active].id); v[active].scrollIntoView({ block: 'nearest' });
    };
    const open = () => {
      if (list.hasAttribute('data-open')) return;
      const r = input.getBoundingClientRect();
      list.dataset.side = (innerHeight - r.bottom < 260 && r.top > innerHeight - r.bottom) ? 'top' : 'bottom';
      list.dataset.open = ''; input.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      delete list.dataset.open; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant');
      list.querySelectorAll('[data-active]').forEach(e => e.removeAttribute('data-active')); active = -1;
    };
    const choose = el => {
      if (!el || el === empty) return;
      const label = el === create ? create.textContent.replace(/^Create “|”$/g, '') : items.find(i => i.el === el).label;
      input.value = label;
      items.forEach(i => i.el.setAttribute('aria-selected', i.el === el)); render(''); close();
      emit(root, 'ui:select', { value: label, created: el === create });
    };
    input.addEventListener('input', () => { render(input.value); open(); setActive(-1); });
    input.addEventListener('click', open);
    input.addEventListener('keydown', e => {
      const isOpen = list.hasAttribute('data-open');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!isOpen) { open(); const sel = vis().findIndex(el => el.getAttribute('aria-selected') === 'true'); if (!e.altKey) setActive(sel < 0 ? 0 : sel); }
        else if (!e.altKey) setActive(active + 1);
      } else if (e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen) open(); setActive(active < 0 ? -1 : active - 1); }
      else if (e.key === 'Enter') { if (isOpen && active >= 0) { e.preventDefault(); choose(vis()[active]); } }
      else if (e.key === 'Escape') {
        if (isOpen) { e.preventDefault(); e.stopPropagation(); close(); }
        else if (input.value) { e.preventDefault(); input.value = ''; render(''); }
      } else if (e.key === 'Tab') close();
    });
    list.addEventListener('pointerdown', e => e.preventDefault()); // keep focus in the input
    list.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) { choose(o); input.focus(); } });
    root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) close(); });
    render('');
  }

  /* ---------- SWITCH ---------- */
  document.addEventListener('click', e => {
    const s = e.target.closest('[role=switch]');
    if (!s || s.disabled || s.getAttribute('aria-disabled') === 'true') return;
    const on = s.getAttribute('aria-checked') !== 'true';
    s.setAttribute('aria-checked', on);
    emit(s, 'ui:change', { checked: on });
  });
  function initSwitch(s) { if (!s.hasAttribute('aria-checked')) s.setAttribute('aria-checked', 'false'); if (s.tagName === 'BUTTON' && !s.type) s.type = 'button'; if (!s.querySelector('.glyph')) s.insertAdjacentHTML('beforeend', '<span class="glyph" aria-hidden="true"></span>'); }

  /* ---------- CHECKBOX groups with mixed state; table row selection ---------- */
  function syncAll(all, items) {
    const n = items.filter(i => i.checked).length;
    all.checked = n === items.length && n > 0;
    all.indeterminate = n > 0 && n < items.length;
    all.setAttribute('aria-checked', all.indeterminate ? 'mixed' : String(all.checked));
  }
  function initCheckGroup(all) {
    const g = all.dataset.checkAll, scope = all.closest('[data-check-scope]') || document;
    const items = () => $$(`[data-check-item="${g}"]`, scope);
    all.addEventListener('change', () => { const v = all.checked; items().forEach(i => { i.checked = v; i.dispatchEvent(new Event('change', { bubbles: true })); }); syncAll(all, items()); emit(all, 'ui:change', { group: g }); });
    scope.addEventListener('change', e => { if (e.target.matches(`[data-check-item="${g}"]`)) { syncAll(all, items()); emit(all, 'ui:change', { group: g }); } });
    syncAll(all, items());
  }
  function initTableSelect(table) {
    const rows = () => $$('tbody tr', table);
    table.addEventListener('change', e => {
      const c = e.target.closest('tbody .check'); if (!c) return;
      c.closest('tr').setAttribute('aria-selected', c.checked);
      emit(table, 'ui:change', { selected: rows().filter(r => r.getAttribute('aria-selected') === 'true') });
    });
    rows().forEach(r => { const c = $('.check', r); r.setAttribute('aria-selected', !!(c && c.checked)); });
  }
  function initTableSort(table) {
    const ths = $$('thead th', table);
    table.addEventListener('click', e => {
      const b = e.target.closest('.th-sort'); if (!b) return;
      const th = b.closest('th'), idx = ths.indexOf(th);
      const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      ths.forEach(t => t.removeAttribute('aria-sort')); th.setAttribute('aria-sort', dir);
      const tb = $('tbody', table), rows = $$('tr', tb).filter(r => !r.hasAttribute('data-state'));
      const val = r => { const c = r.children[idx]; return c.dataset.v ?? c.textContent.trim(); };
      rows.sort((a, c) => { const x = val(a), y = val(c), nx = parseFloat(x), ny = parseFloat(y); const d = (!isNaN(nx) && !isNaN(ny) && /^[-\d.]/.test(x)) ? nx - ny : x.localeCompare(y); return dir === 'ascending' ? d : -d; });
      rows.forEach(r => tb.appendChild(r));
      announce(`Sorted by ${b.textContent.trim()}, ${dir}`);
    });
  }

  /* ---------- SLIDER (APG slider; custom because it needs aria-valuetext and a 44px thumb hit area) ---------- */
  function initSlider(s) {
    const min = +(s.dataset.min ?? 0), max = +(s.dataset.max ?? 100), step = +(s.dataset.step ?? 1), page = +(s.dataset.page ?? step * 10), unit = s.dataset.unit || '';
    s.setAttribute('role', 'slider'); s.tabIndex = s.getAttribute('aria-disabled') === 'true' ? -1 : 0;
    s.setAttribute('aria-valuemin', min); s.setAttribute('aria-valuemax', max); s.setAttribute('aria-orientation', 'horizontal');
    if (!$('.slider-thumb', s)) s.insertAdjacentHTML('beforeend', '<span class="slider-fill"></span><span class="slider-thumb"><span class="slider-val" aria-hidden="true"></span></span>');
    const valEl = $('.slider-val', s);
    const set = (v, fire = true) => {
      v = Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));
      s.style.setProperty('--p', (v - min) / (max - min));
      s.setAttribute('aria-valuenow', v); s.setAttribute('aria-valuetext', v + unit); valEl.textContent = v + unit;
      if (fire) emit(s, 'ui:input', { value: v });
      return v;
    };
    set(+(s.dataset.value ?? s.getAttribute('aria-valuenow') ?? min), false);
    s.addEventListener('keydown', e => {
      const v = +s.getAttribute('aria-valuenow'); let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n = v + step;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n = v - step;
      else if (e.key === 'PageUp') n = v + page;
      else if (e.key === 'PageDown') n = v - page;
      else if (e.key === 'Home') n = min; else if (e.key === 'End') n = max;
      if (n !== null) { e.preventDefault(); set(n); }
    });
    const fromPointer = e => { const r = s.getBoundingClientRect(); set(min + Math.min(1, Math.max(0, (e.clientX - r.left - 8) / (r.width - 16))) * (max - min)); };
    s.addEventListener('pointerdown', e => { if (s.getAttribute('aria-disabled') === 'true') return; s.setPointerCapture(e.pointerId); s.dataset.drag = ''; s.focus({ focusVisible: false }); fromPointer(e); });
    s.addEventListener('pointermove', e => { if ('drag' in s.dataset) fromPointer(e); });
    s.addEventListener('pointerup', () => delete s.dataset.drag);
    s.addEventListener('pointercancel', () => delete s.dataset.drag);
    s.set = set;
  }

  /* ---------- ACCORDION (native <details>; height animates 200ms ease-out; Enter/Space native) ---------- */
  function initAccordion(d) {
    const sum = $('summary', d), body = $('.acc-body', d); if (!sum || !body) return;
    let anim;
    sum.addEventListener('click', e => {
      e.preventDefault();
      if (d.getAttribute('aria-disabled') === 'true') return;
      const opening = !d.open;
      if (opening && d.parentElement?.hasAttribute('data-accordion-single')) $$('.acc-item[open]', d.parentElement).forEach(o => o !== d && o.querySelector('summary').click());
      anim?.cancel();
      if (opening) d.open = true;
      if (reduced()) { if (!opening) d.open = false; return; }
      const from = opening ? 0 : body.offsetHeight, to = opening ? body.offsetHeight : 0;
      body.style.overflow = 'hidden';
      anim = body.animate([{ height: from + 'px', opacity: opening ? 0 : 1 }, { height: to + 'px', opacity: opening ? 1 : 0 }], { duration: 200, easing: 'cubic-bezier(.2,0,0,1)' });
      anim.onfinish = () => { if (!opening) d.open = false; body.style.overflow = ''; anim = null; };
      anim.oncancel = () => { body.style.overflow = ''; };
    });
  }

  /* ---------- CHIPS (removable) ---------- */
  function removeChip(x) {
    const chip = x.closest('.chip'), set = chip.parentElement, sib = chip.nextElementSibling || chip.previousElementSibling;
    const label = chip.firstChild.textContent.trim();
    chip.remove(); announce(`Removed ${label}`); emit(set, 'ui:change', { removed: label });
    (sib?.querySelector('.chip-x') || set).focus?.();
  }
  document.addEventListener('click', e => { const x = e.target.closest('.chip-x'); if (x) removeChip(x); });
  document.addEventListener('keydown', e => { if ((e.key === 'Backspace' || e.key === 'Delete') && e.target.matches?.('.chip-x')) { e.preventDefault(); removeChip(e.target); } });

  /* ---------- AVATAR image fade ---------- */
  function initAvatarImg(img) { const ok = () => img.classList.add('is-loaded'); img.complete && img.naturalWidth ? ok() : img.addEventListener('load', ok); img.addEventListener('error', () => img.remove()); }

  /* ---------- FORM VALIDATION (error summary + inline, user input preserved) ---------- */
  function initForm(form) {
    form.noValidate = true;
    const slot = $('[data-errsum]', form) || (() => { const s = document.createElement('div'); s.setAttribute('data-errsum', ''); form.prepend(s); return s; })();
    const labelOf = c => { const l = c.id && $(`label[for="${c.id}"]`, form); return (l ? l.textContent : c.name || 'a value').replace(/\s*\(.*\)/, '').trim(); };
    const message = c => {
      const v = c.validity;
      if (v.valueMissing) return c.dataset.msgMissing || `Enter ${labelOf(c).toLowerCase()}`;
      if (v.typeMismatch || v.patternMismatch) return c.dataset.msgType || `Enter ${labelOf(c).toLowerCase()} in the right format`;
      if (v.tooShort) return c.dataset.msgShort || `${labelOf(c)} must be at least ${c.minLength} characters`;
      if (v.tooLong) return `${labelOf(c)} must be at most ${c.maxLength} characters`;
      return c.validationMessage;
    };
    const field = c => c.closest('.field') || c.parentElement;
    const setErr = (c, msg) => {
      c.setAttribute('aria-invalid', 'true');
      const f = field(c); let e = $('.field-error', f);
      if (!e) { e = document.createElement('p'); e.className = 'field-error'; e.id = `${c.id}-err`; f.appendChild(e); }
      e.hidden = false; e.innerHTML = ''; const pre = document.createElement('span'); pre.className = 'sr-only'; pre.textContent = 'Error: '; e.append(pre, msg);
      const base = (c.dataset.hintId || '').trim(); c.setAttribute('aria-describedby', [base, e.id].filter(Boolean).join(' '));
    };
    const clearErr = c => {
      c.removeAttribute('aria-invalid'); const e = $('.field-error', field(c)); if (e) e.hidden = true;
      const base = (c.dataset.hintId || '').trim(); base ? c.setAttribute('aria-describedby', base) : c.removeAttribute('aria-describedby');
    };
    const controls = () => $$('input,select,textarea', form).filter(c => c.willValidate && c.type !== 'hidden');
    controls().forEach(c => { if (!c.dataset.hintId) { const h = $('.hint', field(c)); if (h) { h.id = h.id || `${c.id}-hint`; c.dataset.hintId = h.id; } } });
    let submitted = false;
    form.addEventListener('submit', e => {
      e.preventDefault(); submitted = true;
      const bad = controls().filter(c => !c.checkValidity());
      controls().forEach(c => { if (c.checkValidity()) clearErr(c); });
      if (!bad.length) { slot.innerHTML = ''; emit(form, 'ui:submit', {}); return; }
      const msgs = bad.map(c => { const m = message(c); setErr(c, m); return [c, m]; });
      slot.innerHTML = '';
      const box = document.createElement('div'); box.className = 'errsum'; box.tabIndex = -1; box.setAttribute('role', 'alert'); box.setAttribute('aria-labelledby', `${form.id || 'f'}-errsum-t`);
      const t = document.createElement('h2'); t.className = 'errsum-title'; t.id = `${form.id || 'f'}-errsum-t`; t.textContent = 'There is a problem';
      const ul = document.createElement('ul');
      msgs.forEach(([c, m]) => { const li = document.createElement('li'), a = document.createElement('a'); a.href = `#${c.id}`; a.textContent = m; a.addEventListener('click', ev => { ev.preventDefault(); c.focus(); }); li.appendChild(a); ul.appendChild(li); });
      box.append(t, ul); slot.appendChild(box); box.focus();
    });
    form.addEventListener('input', e => { if (submitted && e.target.willValidate) { if (e.target.checkValidity()) clearErr(e.target); } });
    form.addEventListener('change', e => { if (submitted && e.target.willValidate && e.target.checkValidity()) clearErr(e.target); });
  }

  /* ---------- COMMAND PALETTE (Cmd/Ctrl+K; dialog > combobox + listbox) ---------- */
  const cmdk = (() => {
    const state = { items: [], recent: [], dlg: null };
    let input, list, active = 0, shown = [];
    function build() {
      const d = document.createElement('dialog'); d.className = 'cmdk'; d.id = 'ui-cmdk'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Command menu');
      d.innerHTML = `<div class="cmdk-head"><span class="glyph" style="--g:var(--i-search)" aria-hidden="true"></span>
        <input class="cmdk-input" role="combobox" aria-expanded="true" aria-controls="ui-cmdk-list" aria-autocomplete="list" aria-label="Search commands" placeholder="Type a command or search" autocomplete="off" spellcheck="false"></div>
        <ul class="cmdk-list" id="ui-cmdk-list" role="listbox" aria-label="Commands"></ul>
        <div class="cmdk-foot"><span><kbd class="kbd">&uarr;</kbd> <kbd class="kbd">&darr;</kbd> to move</span><span><kbd class="kbd">&crarr;</kbd> to run</span><span><kbd class="kbd">Esc</kbd> to close</span></div>`;
      document.body.appendChild(d); state.dlg = d; once(d, initDialog);
      input = $('input', d); list = $('ul', d);
      input.addEventListener('input', () => { active = 0; render(); });
      input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
        else if (e.key === 'Enter') { e.preventDefault(); run(shown[active]); }
      });
      list.addEventListener('pointermove', e => { const o = e.target.closest('[role=option]'); if (o) { const i = +o.dataset.i; if (i !== active) setActive(i, false); } });
      list.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) run(shown[+o.dataset.i]); });
    }
    const score = (label, q) => { if (!q) return 0; const l = label.toLowerCase(); const i = l.indexOf(q); if (i >= 0) return i; let p = 0; for (const ch of q) { p = l.indexOf(ch, p); if (p < 0) return -1; p++; } return 100 + p; };
    function render() {
      const q = input.value.trim().toLowerCase();
      let rows = state.items.map(it => ({ it, s: score(it.label, q) })).filter(r => r.s >= 0);
      if (q) rows.sort((a, b) => a.s - b.s);
      const groups = []; const add = (name, its) => { if (its.length) groups.push([name, its]); };
      if (!q && state.recent.length) { const rec = state.recent.map(id => state.items.find(i => i.id === id)).filter(Boolean); add('Recent', rec); rows = rows.filter(r => !rec.includes(r.it)); }
      if (q) add('Results', rows.map(r => r.it)); else { const m = new Map(); rows.forEach(r => { const g = r.it.group || 'Commands'; if (!m.has(g)) m.set(g, []); m.get(g).push(r.it); }); m.forEach((v, k) => add(k, v)); }
      shown = groups.flatMap(g => g[1]); list.innerHTML = '';
      if (!shown.length) { list.innerHTML = `<li role="presentation" class="cmdk-empty">No commands match “${input.value.replace(/[<>&]/g, '')}”. Try a shorter word.</li>`; input.removeAttribute('aria-activedescendant'); return; }
      let i = 0;
      groups.forEach(([name, its]) => {
        const h = document.createElement('li'); h.className = 'cmdk-group'; h.setAttribute('role', 'presentation'); h.textContent = name; list.appendChild(h);
        its.forEach(it => {
          const li = document.createElement('li'); li.className = 'cmdk-item'; li.id = `ui-cmdk-o${i}`; li.dataset.i = i++; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
          if (it.icon) li.innerHTML = `<svg class="ico" aria-hidden="true"><use href="#${it.icon}"/></svg>`;
          li.append(Object.assign(document.createElement('span'), { textContent: it.label }));
          if (it.hint) { const ks = document.createElement('span'); ks.className = 'cmdk-keys'; ks.append(...it.hint.split(' ').map(k => Object.assign(document.createElement('kbd'), { className: 'kbd', textContent: k }))); li.append(ks); }
          list.appendChild(li);
        });
      });
      setActive(Math.min(active, shown.length - 1));
    }
    function setActive(i, scroll = true) {
      if (!shown.length) return; active = (i + shown.length) % shown.length;
      $$('.cmdk-item', list).forEach(li => { const on = +li.dataset.i === active; on ? li.setAttribute('data-active', 'true') : li.removeAttribute('data-active'); li.setAttribute('aria-selected', on); if (on) { input.setAttribute('aria-activedescendant', li.id); if (scroll) li.scrollIntoView({ block: 'nearest' }); } });
    }
    function run(it) {
      if (!it) return; state.recent = [it.id, ...state.recent.filter(x => x !== it.id)].slice(0, 3);
      state.dlg.close(); setTimeout(() => it.run?.(), 0);
    }
    function open() { if (!state.dlg) build(); if (state.dlg.open) return; input.value = ''; active = 0; render(); openDialog(state.dlg, document.activeElement); input.focus(); }
    function close() { state.dlg?.open && state.dlg.close(); }
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); state.dlg?.open ? close() : open(); }
    });
    document.addEventListener('click', e => { if (e.target.closest('[data-cmdk-open]')) open(); });
    return { open, close, register(list) { state.items = list; } };
  })();

  /* ---------- THEME ---------- */
  const theme = {
    get: () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'),
    set: t => { t === 'system' ? document.documentElement.removeAttribute('data-theme') : (document.documentElement.dataset.theme = t); emit(document.documentElement, 'ui:theme', { theme: t }); },
    toggle: () => theme.set(theme.get() === 'dark' ? 'light' : 'dark')
  };

  /* ---------- INIT ---------- */
  function init(root = document) {
    $$('.tabs', root).forEach(el => once(el, initTabs));
    $$('.menu-wrap', root).forEach(el => once(el, initMenu));
    $$('[data-popover]', root).forEach(el => once(el, initPopover));
    $$('dialog.dialog', root).forEach(el => once(el, initDialog));
    $$('.combobox', root).forEach(el => once(el, initCombobox));
    $$('[role=switch]', root).forEach(el => once(el, initSwitch));
    $$('[data-check-all]', root).forEach(el => once(el, initCheckGroup));
    $$('table[data-select]', root).forEach(el => once(el, initTableSelect));
    $$('table[data-sortable]', root).forEach(el => once(el, initTableSort));
    $$('.slider', root).forEach(el => once(el, initSlider));
    $$('.acc-item', root).forEach(el => once(el, initAccordion));
    $$('.avatar img', root).forEach(el => once(el, initAvatarImg));
    $$('input.check[aria-checked=mixed]', root).forEach(c => { c.indeterminate = true; });
    $$('form[data-validate]', root).forEach(el => once(el, initForm));
  }
  window.UI = { init, toast, announce, busy, place, theme, cmdk, dialog: id => { const d = document.getElementById(id); return { open: o => openDialog(d, o), close: () => d.close() }; } };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => init()) : init();
})();
