/* 计算机程序设计 · 2026 Fall 学期总复习 应用逻辑（核心） */
(() => {
  'use strict';
  const BOOK = window.BOOK || { meta: {}, chapters: [] };
  const EXAMS = window.EXAMS || {};
  const chapters = BOOK.chapters || [];
  const chapterMap = new Map(chapters.map((c, i) => [c.id, { c, i }]));
  const STORAGE_KEY = 'cpp-ebook-2026-v1';

  const defaultState = {
    read: {},
    quiz: {},
    wrong: [],
    checklist: {},
    cards: { known: [], index: 0, order: [], onlyUnknown: false },
    writtenBySet: {},
    machine: { code: {}, current: 'm1' },
    theme: 'light',
    fontScale: 1,
    lastRoute: '#/home'
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      const writtenBySet = { ...(parsed.writtenBySet || {}) };
      if (!writtenBySet.written && parsed.written) writtenBySet.written = parsed.written;
      const merged = {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed,
        cards: { ...defaultState.cards, ...(parsed.cards || {}) },
        machine: { ...defaultState.machine, ...(parsed.machine || {}) },
        writtenBySet
      };
      delete merged.written;
      return merged;
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  let activeWrittenSetId = 'written';
  function writtenSets() {
    if (Array.isArray(EXAMS.writtenSets) && EXAMS.writtenSets.length) return EXAMS.writtenSets;
    return EXAMS.written ? [EXAMS.written] : [];
  }
  function writtenSetById(id) {
    const sets = writtenSets();
    return sets.find((x) => x.id === id) || sets[0] || null;
  }
  function machineSets() {
    if (Array.isArray(EXAMS.machineSets) && EXAMS.machineSets.length) return EXAMS.machineSets;
    return EXAMS.machine ? [EXAMS.machine] : [];
  }
  function allMachineProblems() {
    const out = [];
    machineSets().forEach((set) => (set.problems || []).forEach((p) => out.push({ set, problem: p })));
    return out;
  }
  function findMachineProblem(id) {
    return allMachineProblems().find((x) => x.problem.id === id) || null;
  }
  function machineExtraSolutions(id) {
    const all = window.MACHINE_REF2 && typeof window.MACHINE_REF2 === 'object' ? window.MACHINE_REF2 : {};
    const raw = all[id];
    if (!raw) return [];
    return (Array.isArray(raw) ? raw : [raw]).filter((item) => item && typeof item.code === 'string' && item.code.trim());
  }
  function writtenState(setId) {
    if (!state.writtenBySet) state.writtenBySet = {};
    if (!state.writtenBySet[setId]) state.writtenBySet[setId] = { answers: {}, submitted: false, self: {}, remaining: 7200, timerRunning: false };
    return state.writtenBySet[setId];
  }
  function W() {
    return writtenState(activeWrittenSetId || 'written');
  }
  function currentWrittenSet() {
    return writtenSetById(activeWrittenSetId);
  }
  function writtenRouteFor(setId) {
    return setId && setId !== 'written' ? '#/written/' + setId : '#/written';
  }

  const view = document.getElementById('view');
  const sidebar = document.getElementById('sidebar');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const rail = document.getElementById('rail');
  const toc = document.getElementById('toc');
  const toastEl = document.getElementById('toast');
  const toolsDrawer = document.getElementById('toolsDrawer');
  const toolsOverlay = document.getElementById('toolsOverlay');
  const toolsBtn = document.getElementById('toolsBtn');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function mathHtml(tex) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, { throwOnError: false, strict: 'ignore', displayMode: false });
      } catch (err) {
        /* fall through to plain text */
      }
    }
    return `<code>${esc(tex)}</code>`;
  }

  function inline(s) {
    const src = String(s == null ? '' : s);
    const re = /`([^`]+)`|\$([^$\n]+)\$|\*\*([^*]+)\*\*|\n/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1] !== undefined) out += `<code>${esc(m[1])}</code>`;
      else if (m[2] !== undefined) out += mathHtml(m[2]);
      else if (m[3] !== undefined) out += `<strong>${inline(m[3])}</strong>`;
      else out += '<br>';
      last = re.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  function blankUnderline(answer) {
    const width = Array.from(String(answer == null ? '' : answer)).reduce((n, ch) => n + (ch.charCodeAt(0) > 255 ? 2 : 1), 0);
    return Math.max(4, Math.min(20, width + 2));
  }

  function fillStem(q, text) {
    if (!q || q.type !== 'fill' || !Array.isArray(q.blanks) || !q.blanks.length) return text || '';
    let index = 0;
    return String(text || '').split(/(`[^`]*`)/g).map((part) => {
      if (part.startsWith('`')) return part;
      return part.replace(/_{4,}/g, (run) => {
        const blank = q.blanks[index];
        index += 1;
        if (!blank) return run;
        return (blank.label || `(${index})`) + '_'.repeat(blankUnderline(blank.answer));
      });
    }).join('');
  }

  function richCard(s) {
    const src = String(s == null ? '' : s);
    let out = '';
    let i = 0;
    while (i < src.length) {
      if (src[i] === '`') {
        const j = src.indexOf('`', i + 1);
        if (j > i) {
          out += `<code>${esc(src.slice(i + 1, j))}</code>`;
          i = j + 1;
          continue;
        }
      }
      if (src[i] === '$') {
        const j = src.indexOf('$', i + 1);
        if (j > i && !src.slice(i + 1, j).includes('\n')) {
          out += mathHtml(src.slice(i + 1, j));
          i = j + 1;
          continue;
        }
      }
      out += src[i];
      i++;
    }
    return out.replace(/\n/g, '<br>');
  }

  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  const C_KEYWORDS = new Set(('auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Bool _Complex _Imaginary').split(' '));

  function highlightC(code) {
    const src = String(code || '');
    let out = '';
    let i = 0;
    const isIdStart = (ch) => /[A-Za-z_]/.test(ch);
    const isId = (ch) => /[A-Za-z0-9_]/.test(ch);
    while (i < src.length) {
      const rest = src.slice(i);
      const ch = src[i];
      if (rest.startsWith('//')) {
        let j = src.indexOf('\n', i);
        if (j < 0) j = src.length;
        out += `<span class="tok-com">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (rest.startsWith('/*')) {
        let j = src.indexOf('*/', i + 2);
        j = j < 0 ? src.length : j + 2;
        out += `<span class="tok-com">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < src.length) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === quote) { j++; break; }
          if (src[j] === '\n') break;
          j++;
        }
        out += `<span class="tok-str">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (ch === '#' && (i === 0 || src[i - 1] === '\n')) {
        let j = src.indexOf('\n', i);
        if (j < 0) j = src.length;
        out += `<span class="tok-pre">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let j = i + 1;
        while (j < src.length && /[0-9A-Fa-fxX.]/.test(src[j])) j++;
        out += `<span class="tok-num">${esc(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      if (isIdStart(ch)) {
        let j = i + 1;
        while (j < src.length && isId(src[j])) j++;
        const word = src.slice(i, j);
        if (C_KEYWORDS.has(word)) out += `<span class="tok-kw">${esc(word)}</span>`;
        else {
          let k = j;
          while (k < src.length && /\s/.test(src[k])) k++;
          if (src[k] === '(') out += `<span class="tok-fn">${esc(word)}</span>`;
          else out += `<span class="tok-id">${esc(word)}</span>`;
        }
        i = j;
        continue;
      }
      out += esc(ch);
      i++;
    }
    return out;
  }

  function codeBlock(caption, code, output = null) {
    const id = 'cb' + Math.random().toString(36).slice(2, 9);
    let html = `<div class="codeblock" data-code-id="${id}"><div class="code-head"><span class="code-caption">${esc(caption || 'C 代码')}</span><span class="code-lang">C</span><button class="copy-btn" type="button">复制</button></div>`;
    html += `<pre class="code-body"><code>${highlightC(code)}</code></pre>`;
    if (output) html += `<pre class="code-output"><strong>输出</strong>${esc(output)}</pre>`;
    html += '</div>';
    return html;
  }

  function renderBlocks(blocks, ctx = {}) {
    const headings = [];
    let html = '';
    const list = blocks || [];
    for (let idx = 0; idx < list.length; idx++) {
      const b = list[idx];
      if (!b) continue;
      const type = b.type;
      if (ctx.hintDetails && type === 'h3' && b.text === '参考给分点') {
        let next = idx + 1;
        while (next < list.length && !(list[next] && list[next].type === 'h3')) next++;
        const body = renderBlocks(list.slice(idx + 1, next), { ...ctx, hintDetails: false });
        html += `<details class="rubric-details"><summary>参考给分点</summary>${body.html}</details>`;
        headings.push(...body.headings);
        idx = next - 1;
        continue;
      }
      if (ctx.hintDetails && type === 'h3' && b.text === '提示') {
        const rest = renderBlocks(list.slice(idx + 1), { ...ctx, hintDetails: false });
        html += `<details class="hint-details"><summary>提示</summary>${rest.html}</details>`;
        headings.push(...rest.headings);
        break;
      }
      if (type === 'lead') html += `<p class="lead">${inline(b.text)}</p>`;
      else if (type === 'p') html += `<p>${inline(b.text)}</p>`;
      else if (type === 'h2') {
        const hid = `${ctx.id || 'sec'}-sec-${idx}`;
        headings.push({ id: hid, text: b.text });
        const numbered = /^([0-9]+(?:\.[0-9]+)*)\s+([\s\S]+)$/.exec(String(b.text));
        html += numbered
          ? `<h2 id="${hid}"><span class="h2-index">${esc(numbered[1])}</span>${inline(numbered[2])}</h2>`
          : `<h2 id="${hid}">${inline(b.text)}</h2>`;
      } else if (type === 'h3') html += `<h3>${inline(b.text)}</h3>`;
      else if (type === 'list') {
        const tag = b.ordered ? 'ol' : 'ul';
        html += `<${tag}>${b.items.map((it) => `<li>${inline(it)}</li>`).join('')}</${tag}>`;
      } else if (type === 'table') {
        html += `<div class="data-table-wrap"><table class="data-table"><thead><tr>${b.head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>`;
        html += b.rows.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`).join('');
        html += '</tbody></table></div>';
        if (b.caption) html += `<div class="table-caption">${inline(b.caption)}</div>`;
      } else if (type === 'code') {
        html += codeBlock(b.caption, b.code, b.output);
      } else if (type === 'callout') {
        const kind = b.kind || 'tip';
        html += `<div class="callout ${kind}"><div class="callout-title">${esc(b.title || '提示')}</div>`;
        if (b.text) html += `<p>${inline(b.text)}</p>`;
        if (b.items && b.items.length) html += `<ul>${b.items.map((it) => `<li>${inline(it)}</li>`).join('')}</ul>`;
        html += '</div>';
      } else if (type === 'steps') {
        html += `<ol class="steps">`;
        b.items.forEach((it, n) => {
          html += `<li class="step"><span class="step-num">${n + 1}</span><div><strong>${inline(it.title)}</strong><p>${inline(it.text)}</p></div></li>`;
        });
        html += `</ol>`;
      } else if (type === 'checklist') {
        const base = `${ctx.id || 'page'}-check-${idx}`;
        html += `<ul class="checklist" style="list-style:none;padding-left:0;display:grid;gap:7px;">`;
        b.items.forEach((it, n) => {
          const key = `${base}-${n}`;
          const checked = state.checklist[key] ? ' checked' : '';
          html += `<li style="display:flex;gap:8px;align-items:flex-start;padding:7px 10px;border:1px solid var(--line);border-radius:9px;background:var(--paper-2);"><input type="checkbox" data-check="${key}"${checked} style="margin-top:4px;accent-color:var(--accent);"><span>${inline(it)}</span></li>`;
        });
        html += `</ul>`;
      } else if (type === 'diagram') {
        html += `<figure class="diagram">${b.svg}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
      } else if (type === 'quote') {
        html += `<blockquote>${inline(b.text)}</blockquote>`;
      }
    }
    return { html, headings };
  }

  function currentChapterIdFromHash() {
    const m = /^#\/chapter\/([\w-]+)/.exec(location.hash || '');
    return m ? m[1] : null;
  }

  function routeState() {
    const h = location.hash || '#/home';
    const chapterMatch = /^#\/chapter\/([\w-]+)$/.exec(h);
    if (chapterMatch) return { name: 'chapter', id: chapterMatch[1] };
    const writtenMatch = /^#\/written(?:\/([\w-]+))?$/.exec(h);
    if (writtenMatch) return { name: 'written', setId: writtenMatch[1] || 'written' };
    if (h === '#/machine' || /^#\/machine\/[\w-]+$/.test(h)) {
      const pid = /^#\/machine\/([\w-]+)$/.exec(h);
      return { name: 'machine', problemId: pid ? pid[1] : 'm1' };
    }
    if (h === '#/cards') return { name: 'cards' };
    if (h === '#/wrong') return { name: 'wrong' };
    if (h === '#/resources') return { name: 'resources' };
    return { name: 'home' };
  }

  function go(hash) {
    if (location.hash === hash) { render(); return; }
    location.hash = hash;
  }

  function updateTopProgress() {
    const total = chapters.length || 1;
    const done = chapters.filter((c) => state.read[c.id]).length;
    const pct = Math.round(done / total * 100);
    const el = document.getElementById('topProgress');
    if (el) el.style.width = pct + '%';
  }

  const TOC_ICONS = {
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="4" width="12" height="15" rx="2"/><path d="M4.5 7.5v9A1.5 1.5 0 0 0 6 18h9.5"/><path d="M10 8.5h6M10 11.5h4"/></svg>',
    wrong: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5v17"/><path d="M12.5 9.5l3.6 3.6M16.1 9.5l-3.6 3.6"/></svg>',
    resources: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7a2 2 0 0 1 2-2h3.8l2 2H18a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/><path d="M8 12h8M8 15h5"/></svg>'
  };

  function buildTOC() {
    if (!toc) return;
    const groups = [];
    const partOrder = [];
    chapters.forEach((c) => {
      if (!partOrder.includes(c.part)) partOrder.push(c.part);
    });
    partOrder.forEach((part) => {
      groups.push({
        title: part,
        items: chapters.filter((c) => c.part === part).map((c) => ({
          href: `#/chapter/${c.id}`, num: c.num, title: c.title, id: c.id
        }))
      });
    });
    groups.push({
      title: '笔试预测卷',
      items: writtenSets().map((set, i) => ({
        href: writtenRouteFor(set.id), num: '', title: '试卷 ' + (set.label || String.fromCharCode(65 + i)), id: 'written:' + set.id, exam: true
      }))
    });
    groups.push({
      title: '机考预测卷',
      items: machineSets().map((set, i) => {
        const first = (set.problems || [])[0];
        return {
          href: first ? '#/machine/' + first.id : '#/machine/m1', num: '', title: '试卷 ' + (set.label || String.fromCharCode(65 + i)), id: 'machine:' + set.id, exam: true
        };
      })
    });
    groups.push({
      title: '学习工具',
      items: [
        { href: '#/cards', title: '复习闪卡', id: 'cards' },
        { href: '#/wrong', title: '错题本', id: 'wrong' },
        { href: '#/resources', title: '资料链接', id: 'resources' }
      ]
    });
    toc.innerHTML = groups.map((g) => {
      const items = g.items.map((it) => {
        const read = it.id && state.read[it.id] ? '<span class="toc-check">✓</span>' : '';
        const num = TOC_ICONS[it.id]
          ? `<span class="toc-num toc-icon">${TOC_ICONS[it.id]}</span>`
          : `<span class="toc-num">${esc(it.num || '')}</span>`;
        return `<a class="toc-link${it.exam ? ' exam-link' : ''}" href="${it.href}" data-toc="${it.id || ''}" title="${esc(it.title)}">${num}<span class="toc-title">${esc(it.title)}</span>${read}</a>`;
      }).join('');
      return `<div class="toc-group"><div class="toc-group-title">${esc(g.title)}</div>${items}</div>`;
    }).join('');
  }

  function updateTOCActive(route) {
    if (!toc) return;
    const activeKeys = new Set();
    if (route.name === 'chapter') activeKeys.add(route.id);
    else if (route.name === 'written') activeKeys.add('written:' + route.setId);
    else if (route.name === 'machine') {
      const found = findMachineProblem(route.problemId);
      if (found) activeKeys.add('machine:' + found.set.id);
    } else if (route.name === 'cards') activeKeys.add('cards');
    else if (route.name === 'wrong') activeKeys.add('wrong');
    else if (route.name === 'resources') activeKeys.add('resources');
    $$('.toc-link', toc).forEach((a) => {
      a.classList.toggle('active', activeKeys.has(a.dataset.toc));
    });
  }

  function updateTopNav(route) {
    const key = route.name === 'chapter' || route.name === 'home' ? 'review' : route.name;
    $$('.top-nav [data-topnav]').forEach((a) => {
      const active = a.dataset.topnav === key;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  const raf = (cb) => (window.requestAnimationFrame ? window.requestAnimationFrame(cb) : setTimeout(cb, 16));
  let pageTocFrame = 0;
  function schedulePageToc() {
    if (pageTocFrame) return;
    pageTocFrame = raf(() => {
      pageTocFrame = 0;
      updatePageTocActive();
    });
  }
  function updatePageTocActive() {
    const links = $$('.page-toc a[data-page-toc]');
    if (!links.length) return;
    const topbar = document.querySelector('.topbar');
    const offset = (topbar ? topbar.offsetHeight : 60) + 96;
    let current = links[0].dataset.pageToc;
    links.forEach((a) => {
      const el = document.getElementById(a.dataset.pageToc);
      if (el && el.getBoundingClientRect().top <= offset) current = a.dataset.pageToc;
    });
    links.forEach((a) => a.classList.toggle('active', a.dataset.pageToc === current));
    $$('.page-section-links a[data-scroll]').forEach((a) => {
      a.classList.toggle('active', a.dataset.scroll === current);
    });
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    mobileOverlay.classList.remove('show');
    const btn = document.getElementById('menuBtn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function toggleMobileSidebar() {
    const open = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    mobileOverlay.classList.toggle('show', open);
    const btn = document.getElementById('menuBtn');
    if (btn) btn.setAttribute('aria-expanded', String(open));
    if (open) closeTools();
  }

  function closeTools() {
    if (!toolsDrawer) return;
    toolsDrawer.classList.remove('open');
    toolsDrawer.setAttribute('aria-hidden', 'true');
    toolsOverlay.classList.remove('show');
    if (toolsBtn) toolsBtn.setAttribute('aria-expanded', 'false');
  }
  function openTools() {
    if (!toolsDrawer) return;
    closeMobileSidebar();
    toolsDrawer.classList.add('open');
    toolsDrawer.setAttribute('aria-hidden', 'false');
    toolsOverlay.classList.add('show');
    if (toolsBtn) toolsBtn.setAttribute('aria-expanded', 'true');
    const close = document.getElementById('toolsClose');
    if (close) close.focus({ preventScroll: true });
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';
    const btn = document.getElementById('themeBtn');
    if (btn) {
      const label = state.theme === 'dark' ? '日间' : '夜间';
      const hint = state.theme === 'dark' ? '切换到日间模式' : '切换到夜间模式';
      btn.textContent = label;
      btn.title = hint;
      btn.setAttribute('aria-label', hint);
    }
  }
  function applyFontScale() {
    document.documentElement.style.setProperty('--scale', String(state.fontScale));
  }

  function setLastRoute(hash) {
    state.lastRoute = hash || location.hash || '#/home';
    saveState();
  }

  function quizTotal() {
    return chapters.reduce((n, c) => n + ((c.quiz || []).length), 0);
  }
  function cardTotal() {
    return chapters.reduce((n, c) => n + ((c.cards || []).length), 0);
  }
  function progressPct() {
    return Math.round(chapters.filter((c) => state.read[c.id]).length / (chapters.length || 1) * 100);
  }

  function renderRailHome() {
    const pct = progressPct();
    rail.innerHTML = `
      <div class="rail-card">
        <h3>学习进度</h3>
        <div class="ring-wrap">
          <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
          <div class="ring-copy"><strong>${chapters.filter((c) => state.read[c.id]).length} / ${chapters.length} 章</strong><small>已读章节</small></div>
        </div>
      </div>
      <div class="rail-card">
        <h3>快捷入口</h3>
        <div class="rail-actions">
          <a class="rail-btn" href="#/chapter/ch0">课程导论</a>
          <a class="rail-btn" href="#/written">笔试预测</a>
          <a class="rail-btn" href="#/machine/m1">机考预测</a>
          <a class="rail-btn" href="#/cards">复习闪卡</a>
          <a class="rail-btn" href="#/wrong">错题本</a>
          <a class="rail-btn" href="#/resources">资料链接</a>
        </div>
      </div>
      <div class="rail-card">
        <h3>评分原则</h3>
        <p class="rail-quote">评分以算法思想与程序逻辑的正确性为主，笔误与明显的语法记忆错误尽量少扣分。<cite>—— 2023 秋考试说明</cite></p>
      </div>`;
  }

  function routeTitle(route) {
    if (route.name === 'chapter') {
      const info = chapterMap.get(route.id);
      return info ? `${info.c.num} · ${info.c.title}` : '';
    }
    if (route.name === 'written') {
      const set = writtenSetById(route.setId);
      return set ? set.title : '2026 Fall 笔试预测卷';
    }
    if (route.name === 'machine') {
      const found = findMachineProblem(route.problemId);
      return found ? found.set.title : '2026 Fall 机考预测卷';
    }
    if (route.name === 'cards') return '复习闪卡';
    if (route.name === 'wrong') return '错题本';
    if (route.name === 'resources') return '资料链接';
    return '';
  }

  function renderHome() {
    const r = routeState();
    const done = chapters.filter((c) => state.read[c.id]).length;
    const pct = progressPct();
    const qTotal = quizTotal();
    const cTotal = cardTotal();
    const wCount = writtenSets().length;
    const mCount = machineSets().length;
    const last = state.lastRoute && state.lastRoute !== '#/home' ? state.lastRoute : '';
    const lastTitle = last ? routeTitle(routeStateFromHash(last)) : '';
    const heroCode = `#include <stdio.h>\n\nint main(void) {\n    printf("2026 Fall\\n");\n    printf("指针 → 链表 → 文件\\n");\n    return 0;\n}`;
    view.innerHTML = `
      <div class="page home">
        <section class="paper cover">
          <div class="cover-grid">
            <div>
              <div class="cover-badge">依据公开资料与历年试题分析编制 · 非官方命题</div>
              <div class="eyebrow">计算机程序设计 · C 语言 · 2026 Fall</div>
              <h1 class="cover-title">课程复习<br>与模拟训练</h1>
              <p class="cover-sub">全书共 11 章，含 ${qTotal} 道章节自测、${cTotal} 张复习闪卡，以及 ${wCount} 套笔试预测卷与 ${mCount} 套机考预测卷。推荐先做与当前考核风格更接近的机考 D/E/F 卷；阅读、自测、练习与模拟均可在本页面完成。</p>
              <div class="cover-actions">
                <a class="btn primary" href="#/chapter/ch0">开始阅读</a>
                <a class="btn teal" href="#/written">笔试预测卷</a>
                <a class="btn ghost" href="#/machine/m1">机考预测卷</a>
              </div>
              <div class="cover-meta">
                <span>基于 2018–2021 期末卷</span><span>·</span><span>2021 春补考</span><span>·</span><span>2023 秋考试说明</span>
              </div>
            </div>
            <div class="hero-code">
              <div class="code-head"><span class="dot-row"><i></i><i></i><i></i></span><span class="code-caption">welcome.c</span></div>
              <pre>${highlightC(heroCode)}</pre>
            </div>
          </div>
          <div class="stat-grid">
            <div class="stat"><strong>${chapters.length}</strong><small>知识章节</small></div>
            <div class="stat"><strong>${qTotal}</strong><small>章节自测题</small></div>
            <div class="stat"><strong>${cTotal}</strong><small>复习闪卡</small></div>
            <div class="stat"><strong>${wCount + mCount}</strong><small>预测卷套数</small></div>
          </div>
        </section>

        ${last ? `<section class="home-section"><a class="continue-card" href="${last}" style="text-decoration:none">
          <div><strong>继续上次阅读：${esc(lastTitle)}</strong></div>
          <span class="btn small soft">继续 →</span>
        </a></section>` : ''}

        <section class="home-section">
          <div class="home-section-head"><h2>使用说明</h2><p>建议先做机考 D/E/F，再按阅读、自测与整套模拟推进</p></div>
          <div class="home-cards">
            <a class="home-card" href="#/chapter/ch0"><span class="hc-icon">01</span><strong>考核范围与题型</strong><p>明确考核范围、题型结构与复习优先级，减少低优先级内容的干扰。</p><span class="hc-arrow">进入课程导论 →</span></a>
            <a class="home-card" href="#/chapter/ch6"><span class="hc-icon">02</span><strong>系统级编程</strong><p>指针、字符串、结构体链表与文件操作是历年试卷的主要组成部分。</p><span class="hc-arrow">进入第 06 章 →</span></a>
            <a class="home-card" href="#/written"><span class="hc-icon">03</span><strong>模拟测试</strong><p>共 ${wCount} 套笔试与 ${mCount} 套机考，均限时 120 分钟；机考可在页面内编译运行并提交。</p><span class="hc-arrow">打开笔试预测卷 →</span></a>
            <a class="home-card" href="#/cards"><span class="hc-icon">04</span><strong>闪卡复习</strong><p>考前回顾核心概念，包括指针与数组、static、文件模式及链表操作。</p><span class="hc-arrow">打开闪卡 →</span></a>
            <a class="home-card" href="#/wrong"><span class="hc-icon">05</span><strong>错题回顾</strong><p>汇总章节自测与笔试预测卷中的错题。</p><span class="hc-arrow">打开错题本 →</span></a>
            <a class="home-card" href="#/machine/m1"><span class="hc-icon">06</span><strong>上机练习</strong><p>7 套完整程序题，覆盖基础语法、数组、字符串、贪心、搜索与递推；每题 10 组测试点。</p><span class="hc-arrow">打开机考预测卷 →</span></a>
          </div>
        </section>

        <section class="home-section home-split">
          <div class="tip-block">
            <h3>考核要点</h3>
            <p><strong>自 2022 年起：</strong>考核更侧重基本概念理解、程序阅读、模块（算法）设计与编码，纯语法记忆比例下降。</p>
            <p style="margin-top:8px"><strong>题型范围：</strong>单选、多选、读程序写结果、程序填空、画流程图；题量与分值以当年说明为准。</p>
            <p style="margin-top:8px"><strong>复习顺序：</strong>指针/数组/字符串 → 函数与 static → 链表/文件 → 排序/查找/读程序。</p>
            <p style="margin-top:8px"><strong>机考优先：</strong>D/E/F 卷与当前考核风格更接近，建议先做；随后再做 A/B/C/G。</p>
          </div>
          <div class="tip-block">
            <h3>七日复习安排</h3>
            <div class="timeline">
              <div class="timeline-item"><b>第 1–2 天</b><span>概念与表达式、输入输出、控制结构<small>配合第 01–03 章自测</small></span></div>
              <div class="timeline-item"><b>第 3–4 天</b><span>数组/字符串、函数、指针<small>第 04–06 章，配合代码练习</small></span></div>
              <div class="timeline-item"><b>第 5 天</b><span>链表与文件<small>第 07–08 章，需独立完成代码练习</small></span></div>
              <div class="timeline-item"><b>第 6 天</b><span>笔试/机考整卷模拟<small>限时完成；机考使用本页判题</small></span></div>
              <div class="timeline-item"><b>第 7 天</b><span>错题本 + 第 10 章清单<small>仅回顾错题与易混内容</small></span></div>
            </div>
          </div>
        </section>
      </div>`;
    renderRailHome();
    document.title = '计算机程序设计 · 2026 Fall 学期总复习';
  }

  function routeStateFromHash(hash) {
    const old = location.hash;
    try {
      const parsed = new URL(hash, location.href);
      // Avoid mutating location.
      const wm = /^#\/written(?:\/([\w-]+))?$/.exec(parsed.hash);
      if (wm) return { name: 'written', setId: wm[1] || 'written' };
      if (parsed.hash.startsWith('#/machine')) {
        const pm = /^#\/machine\/([\w-]+)$/.exec(parsed.hash);
        return { name: 'machine', problemId: pm ? pm[1] : 'm1' };
      }
      if (parsed.hash === '#/cards') return { name: 'cards' };
      if (parsed.hash === '#/wrong') return { name: 'wrong' };
      if (parsed.hash === '#/resources') return { name: 'resources' };
      const m = /^#\/chapter\/([\w-]+)$/.exec(parsed.hash);
      if (m) return { name: 'chapter', id: m[1] };
    } catch (e) { /* ignore */ }
    return { name: 'home' };
  }

  function renderRailChapter(ch, headings) {
    const pct = progressPct();
    const links = headings.map((h) => `<li><a href="#/chapter/${ch.id}" data-scroll="${h.id}">${esc(h.text)}</a></li>`).join('');
    rail.innerHTML = `
      <div class="rail-card">
        <h3>本页目录</h3>
        <ul class="page-section-links">${links}</ul>
      </div>
      <div class="rail-card">
        <h3>阅读进度</h3>
        <div class="ring-wrap">
          <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
          <div class="ring-copy"><strong>${chapters.filter((c) => state.read[c.id]).length} / ${chapters.length} 章</strong><small>已读章节</small></div>
        </div>
      </div>
      <div class="rail-card">
        <h3>学习工具</h3>
        <div class="rail-actions">
          <a class="rail-btn" href="#/cards">复习闪卡</a>
          <a class="rail-btn" href="#/wrong">错题本</a>
          <button class="rail-btn" type="button" onclick="window.print()">打印本页</button>
          <a class="rail-btn" href="#/written">笔试预测</a>
        </div>
      </div>`;
  }

  function resourceBaseUrl() {
    return ((window.RESOURCES && window.RESOURCES.siteUrl) || 'https://share.feixu.site/').replace(/\/+$/, '') + '/';
  }

  function resourceFolderUrl() {
    const data = window.RESOURCES || {};
    const parts = data.folderParts || ['计算机类', '计算机程序设计'];
    return resourceBaseUrl() + parts.map(encodeURIComponent).join('/') + '/';
  }

  function resourceFileUrl(name) {
    const data = window.RESOURCES || {};
    const parts = [...(data.folderParts || ['计算机类', '计算机程序设计']), name];
    return resourceBaseUrl() + parts.map(encodeURIComponent).join('/');
  }

  function formatResourceBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + ' MB';
    if (n >= 1024) return Math.round(n / 1024) + ' KB';
    return n + ' B';
  }

  function renderRailResources(total) {
    const data = window.RESOURCES || {};
    rail.innerHTML = `
      <div class="rail-card"><h3>资料概览</h3><ul class="rail-list">
        <li>${total} 份已知资料</li>
        <li>来源：我的科大课程资料站</li>
        <li>资料站最新上传：${esc(data.latestUpload || '—')}</li>
        <li>目录快照：${esc(data.snapshot || '—')}</li>
      </ul></div>
      <div class="rail-card"><h3>相关入口</h3><div class="rail-actions">
        <a class="rail-btn" href="${resourceFolderUrl()}" target="_blank" rel="noopener noreferrer">资料目录</a>
        <a class="rail-btn" href="#/chapter/ch0">课程导论</a>
        <a class="rail-btn" href="#/written">笔试预测</a>
        <a class="rail-btn" href="#/machine/m1">机考预测</a>
      </div></div>`;
  }

  function renderResources() {
    const data = window.RESOURCES;
    if (!data || !Array.isArray(data.groups)) {
      view.innerHTML = '<div class="paper empty-state"><strong>资料链接尚未载入</strong></div>';
      return;
    }
    const total = data.groups.reduce((n, g) => n + ((g.items || []).length), 0);
    const groupsHtml = data.groups.map((group) => {
      const items = (group.items || []).map((item) => `
        <a class="resource-item" href="${resourceFileUrl(item.name)}" target="_blank" rel="noopener noreferrer" title="${esc(item.name)}">
          <span class="resource-kind">${esc(item.format || '')}</span>
          <span class="resource-name">${esc(item.name)}${item.note ? `<small class="resource-note">${esc(item.note)}</small>` : ''}</span>
          <span class="resource-size">${esc(formatResourceBytes(item.bytes))}</span>
          <span class="resource-arrow" aria-hidden="true">↗</span>
        </a>`).join('');
      return `<section class="resource-group" id="res-${esc(group.id || '')}">
        <div class="resource-group-head"><h2>${esc(group.title)}</h2><span class="resource-count">${(group.items || []).length} 份</span></div>
        <p class="resource-group-desc">${esc(group.desc || '')}</p>
        <div class="resource-list">${items}</div>
      </section>`;
    }).join('');
    view.innerHTML = `<div class="page"><article class="paper resource-page">
      <div class="eyebrow">Resource links</div>
      <h1 class="page-title">资料链接</h1>
      <p class="page-sub">所有已知的计算机程序设计课程资料集中于此，按类别排列。链接指向外部资料站，文件内容本站未作修改。</p>
      <div class="callout">
        <div class="callout-title">主资料站</div>
        <p>“我的科大课程资料站”的 <strong>计算机类 / 计算机程序设计</strong> 目录。本页目录快照时间为 ${esc(data.snapshot || '—')}，资料站最新上传时间约为 ${esc(data.latestUpload || '—')}。</p>
        <div class="resource-actions">
          <a class="btn small teal" href="${resourceFolderUrl()}" target="_blank" rel="noopener noreferrer">打开资料目录 ↗</a>
          <a class="btn small ghost" href="${esc(data.siteUrl || 'https://share.feixu.site/')}" target="_blank" rel="noopener noreferrer">资料站首页 ↗</a>
        </div>
      </div>
      ${groupsHtml}
      <div class="resource-footnote">
        共 ${total} 份资料。文件名中的“程序设计Ⅰ”“程序设计基础与实验”为旧课程名称，内容与本课程相关；部分资料为扫描件或旧版 Word 文档。机考历年真题未公开，本站机考卷为模拟题。若链接失效，可在主资料站目录中按文件名查找。
      </div>
    </article></div>`;
    renderRailResources(total);
    document.title = '资料链接 · 计算机程序设计复习';
  }

  function quizRecord(q) {
    let rec = state.quiz[q.id];
    if (!rec) {
      rec = { selected: q.type === 'multi' ? [] : null, value: '', checked: false, correct: false };
      state.quiz[q.id] = rec;
    }
    if (q.type === 'multi' && !Array.isArray(rec.selected)) rec.selected = [];
    return rec;
  }

  function resultHtml(className, ok, content) {
    return `<div class="${className} show ${ok ? 'ok' : 'bad'}">${content}</div>`;
  }

  function quizCorrect(q, rec) {
    if (q.type === 'fill') return fillBlankAccepted(q, rec.value);
    if (q.type === 'single') return rec.selected === q.answer;
    if (q.type === 'multi') {
      const a = Array.isArray(rec.selected) ? [...rec.selected].sort((x, y) => x - y) : [];
      const b = [...q.answer].sort((x, y) => x - y);
      return a.length === b.length && a.every((v, i) => v === b[i]);
    }
    return false;
  }

  function recordWrong(kind, chapterId, qid, extra) {
    const key = `${kind}:${chapterId || ''}:${qid}`;
    if (!state.wrong.some((w) => w.key === key)) {
      state.wrong.push({ key, kind, chapterId, qid, ...extra, at: Date.now() });
      saveState();
    }
  }
  function removeWrong(key) {
    state.wrong = state.wrong.filter((w) => w.key !== key);
    saveState();
  }

  function renderQuizQuestion(chapter, q, idx) {
    const rec = quizRecord(q);
    const letters = 'ABCDEFGH';
    let body = '';
    if (q.type === 'fill') {
      body = `<div class="fill-row"><input class="q-input" data-fill="${esc(q.id)}" data-cid="${esc(chapter.id)}" value="${esc(rec.value)}" placeholder="输入答案" ${rec.checked ? 'disabled' : ''}></div>`;
    } else {
      body = `<div class="opts">` + q.options.map((opt, i) => {
        let cls = 'opt';
        if (rec.checked) {
          const isAns = q.type === 'multi' ? q.answer.includes(i) : rec.selected === q.answer;
          const isSel = q.type === 'multi' ? (rec.selected || []).includes(i) : rec.selected === i;
          if (q.type === 'multi' ? q.answer.includes(i) : q.answer === i) cls += ' correct';
          if (isSel && !isAns) cls += ' wrong';
          if (isSel && isAns) cls += '';
        } else if (q.type === 'multi' ? (rec.selected || []).includes(i) : rec.selected === i) {
          cls += ' selected';
        }
        return `<button type="button" class="${cls}" data-opt="${i}" data-qid="${esc(q.id)}" data-cid="${esc(chapter.id)}" ${rec.checked ? 'disabled' : ''}><span class="opt-letter">${letters[i]}</span><span>${inline(opt)}</span></button>`;
      }).join('') + `</div>`;
    }
    let feedback = '';
    if (rec.checked) {
      const ansText = q.type === 'fill'
        ? `参考答案：<code>${esc(q.answer)}</code>`
        : `正确答案：${(Array.isArray(q.answer) ? q.answer : [q.answer]).map((i) => letters[i]).join('、')}`;
      feedback = resultHtml('feedback', rec.correct, `${rec.correct ? '回答正确。' : '回答错误。'}${ansText}<span class="explain">${inline(q.explain || '')}</span>`);
    }
    let actions = '';
    if (!rec.checked) {
      actions = `<div class="quiz-actions"><button class="btn small soft quiz-check" type="button" data-qid="${esc(q.id)}" data-cid="${esc(chapter.id)}">提交本题</button></div>`;
    }
    return `<div class="quiz-card" data-quiz-card="${esc(q.id)}">
      <p class="quiz-q"><span class="q-idx">${idx + 1}.</span>${inline(q.q)}</p>
      ${body}
      ${actions}
      ${feedback}
    </div>`;
  }

  function renderQuizSection(chapter) {
    const qs = chapter.quiz || [];
    if (!qs.length) return '';
    const recs = qs.map((q) => quizRecord(q));
    const checked = recs.filter((r) => r.checked);
    const correct = checked.filter((r) => r.correct).length;
    const scoreText = checked.length ? `已作答 ${checked.length}/${qs.length}，答对 ${correct}` : `共 ${qs.length} 题`;
    return `<section class="quiz-wrap" id="quiz-${esc(chapter.id)}">
      <div class="quiz-head"><h2>章节自测</h2><span class="quiz-score" data-quiz-score="${esc(chapter.id)}">${scoreText}</span></div>
      <p style="color:var(--muted);font-size:.82rem;margin:0 0 8px">点击选项后提交本题。</p>
      ${qs.map((q, i) => renderQuizQuestion(chapter, q, i)).join('')}
      <div class="quiz-actions"><button class="btn small ghost" type="button" data-reset-quiz="${esc(chapter.id)}">重做本章</button></div>
    </section>`;
  }

  function renderChapter(chapterId) {
    const info = chapterMap.get(chapterId);
    if (!info) { go('#/home'); return; }
    const ch = info.c;
    document.title = `${ch.num} ${ch.title} · 计算机程序设计复习`;
    const prev = chapters[info.i - 1];
    const next = chapters[info.i + 1];
    const { html, headings } = renderBlocks(ch.blocks, { id: ch.id });
    const firstHeading = headings[0];
    const firstLabel = firstHeading ? firstHeading.text : ch.title;
    const tagsHtml = (ch.tags || []).length
      ? `<div class="chapter-tags chip-row">${ch.tags.map((t) => `<span class="chip${/P0|高频|必读/.test(t) ? ' hot' : ''}">${esc(t)}</span>`).join('')}</div>`
      : '';
    const pageToc = headings.length
      ? `<nav class="page-toc" aria-label="本页目录"><span class="page-toc-label">页内目录</span>${headings.map((h, i) => `<a href="#/chapter/${ch.id}" data-scroll="${h.id}" data-page-toc="${h.id}"${i === 0 ? ' class="active"' : ''}>${esc(h.text)}</a>`).join('')}</nav>`
      : '';
    view.innerHTML = `<article class="paper chapter">
      <header class="chapter-head">
        <nav class="chapter-crumbs" aria-label="面包屑">
          <a href="#/home">课程复习</a><span class="sep">/</span>
          <span>第 ${esc(ch.num)} 章</span><span class="sep">/</span>
          ${firstHeading ? `<a href="#/chapter/${ch.id}" data-scroll="${firstHeading.id}">${esc(firstLabel)}</a>` : `<span>${esc(ch.title)}</span>`}
        </nav>
        <h1 class="chapter-title">${esc(ch.title)}</h1>
        <p class="chapter-sub">${esc(ch.subtitle || '')}</p>
        <div class="chapter-meta">
          <span>${esc(ch.part)}</span><span class="dot"></span>
          <span>${headings.length} 节</span><span class="dot"></span>
          <span>约 ${ch.minutes || 8} 分钟</span>
        </div>
        ${tagsHtml}
        ${pageToc}
      </header>
      <div class="prose">${html}</div>
      ${renderQuizSection(ch)}
      <nav class="chapter-nav">
        ${prev ? `<a href="#/chapter/${prev.id}" class="prev-chapter"><small>← 上一章</small><strong>${esc(prev.num)} ${esc(prev.title)}</strong></a>` : '<span></span>'}
        ${next ? `<a href="#/chapter/${next.id}" class="next-chapter" data-mark-read="${esc(ch.id)}"><small>下一章 →</small><strong>${esc(next.num)} ${esc(next.title)}</strong></a>` : `<a href="#/home" class="next-chapter" data-mark-read="${esc(ch.id)}"><small>全书完成 →</small><strong>返回首页</strong></a>`}
      </nav>
    </article>`;
    renderRailChapter(ch, headings);
    updateTOCActive({ name: 'chapter', id: ch.id });
    setLastRoute(`#/chapter/${ch.id}`);
    saveState();
  }

  function allCards() {
    const arr = [];
    chapters.forEach((ch) => {
      (ch.cards || []).forEach((c, i) => {
        arr.push({ id: `${ch.id}-c${i}`, chapterId: ch.id, chapterTitle: `${ch.num} ${ch.title}`, front: c.front, back: c.back, tag: c.tag || '' });
      });
    });
    return arr;
  }

  function ensureCardOrder() {
    const cards = allCards();
    const ids = cards.map((c) => c.id);
    const order = state.cards.order || [];
    if (!order.length || order.length !== ids.length || order.some((id) => !ids.includes(id))) {
      state.cards.order = ids;
      state.cards.index = 0;
      saveState();
    }
  }

  function cardDeckIds() {
    ensureCardOrder();
    const known = new Set(state.cards.known || []);
    return state.cards.onlyUnknown ? state.cards.order.filter((id) => !known.has(id)) : state.cards.order.slice();
  }

  function renderRailCards() {
    const cards = allCards();
    const known = (state.cards.known || []).filter((id) => cards.some((c) => c.id === id)).length;
    const pct = cards.length ? Math.round(known / cards.length * 100) : 0;
    rail.innerHTML = `
      <div class="rail-card"><h3>闪卡进度</h3><div class="ring-wrap"><div class="ring" style="--p:${pct}"><span>${pct}%</span></div><div class="ring-copy"><strong>${known} / ${cards.length} 张</strong><small>已标记认识</small></div></div></div>
      <div class="rail-card"><h3>提示</h3><p class="rail-quote">请先独立作答，再翻面核对；能够准确复述要点，方视为掌握。</p></div>
      <div class="rail-card"><h3>切换</h3><div class="rail-actions"><a class="rail-btn" href="#/wrong">错题本</a><a class="rail-btn" href="#/chapter/ch10">自检清单</a><a class="rail-btn" href="#/written">笔试预测</a><a class="rail-btn" href="#/home">回到封面</a></div></div>`;
  }

  function renderCards() {
    ensureCardOrder();
    const cards = allCards();
    const deck = cardDeckIds();
    if (!deck.length) {
      view.innerHTML = `<div class="page"><div class="paper empty-state"><strong>${state.cards.onlyUnknown ? '未掌握的卡片已经清空' : '还没有闪卡'}</strong><p>${state.cards.onlyUnknown ? '当前筛选条件下已无待复习卡片。' : '请先阅读相关章节。'}</p><div class="cover-actions" style="justify-content:center"><button class="btn small soft" type="button" data-cards-all>显示全部闪卡</button><a class="btn small ghost" href="#/home">返回封面</a></div></div></div>`;
      renderRailCards();
      return;
    }
    if (state.cards.index >= deck.length) state.cards.index = 0;
    const currentId = deck[state.cards.index];
    const card = cards.find((c) => c.id === currentId);
    if (!card) { state.cards.index = 0; renderCards(); return; }
    const knownSet = new Set(state.cards.known || []);
    const knownCount = cards.filter((c) => knownSet.has(c.id)).length;
    const isKnown = knownSet.has(card.id);
    document.title = '复习闪卡 · 计算机程序设计复习';
    view.innerHTML = `<div class="page deck-page">
      <div class="paper">
        <div class="deck-top">
          <div><div class="eyebrow">Flashcards</div><h1 class="page-title">复习闪卡</h1><p class="page-sub">正面为问题，点击卡片翻面核对答案；已掌握 ${knownCount}/${cards.length} 张。</p></div>
          <div class="deck-controls">
            <button class="btn small soft" type="button" data-cards-shuffle>打乱顺序</button>
            <button class="btn small ghost" type="button" data-cards-reset>重置掌握状态</button>
            <label class="chip" style="cursor:pointer"><input type="checkbox" id="onlyUnknown" ${state.cards.onlyUnknown ? 'checked' : ''} style="accent-color:var(--accent)"> 仅显示未掌握</label>
          </div>
        </div>
        <div class="flashcard-shell">
          <div class="flashcard" data-card-flip tabindex="0" role="button" aria-label="点击翻面">
            <div class="flashcard-face flashcard-front">
              <span class="flashcard-tag chip ${isKnown ? 'teal' : ''}">${esc(card.tag || '知识点')}</span>
              <div class="fc-text">${inline(card.front)}</div>
              <span class="fc-hint">点击卡片翻面</span>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="flashcard-tag chip teal">${esc(card.chapterTitle)}</span>
              <div class="fc-text">${richCard(card.back)}</div>
              <span class="fc-hint">点击卡片翻回</span>
            </div>
          </div>
        </div>
        <div class="flashcard-nav">
          <button class="btn small ghost" type="button" data-card-prev>← 上一张</button>
          <span class="count">${state.cards.index + 1} / ${deck.length}</span>
          <button class="btn small ghost" type="button" data-card-next>下一张 →</button>
        </div>
        <div class="fc-know-row">
          <button class="btn small danger" type="button" data-card-unknown>尚未掌握</button>
          <button class="btn small teal" type="button" data-card-known>${isKnown ? '保持已掌握' : '已掌握'}</button>
        </div>
        <div class="print-btn-row"><a class="btn small ghost" href="#/chapter/${card.chapterId}" style="text-decoration:none">回到对应章节</a></div>
      </div>
    </div>`;
    renderRailCards();
    setLastRoute('#/cards');
  }

  function findWrittenQuestion(qid) {
    for (const set of writtenSets()) {
      for (const section of (set.sections || [])) {
        for (const q of (section.questions || [])) {
          if (q.id === qid) return { set, section, q };
        }
      }
    }
    return null;
  }

  const LETTERS = 'ABCDEFGH';
  function writtenAnswerText(q) {
    if (q.type === 'single') return LETTERS[q.answer];
    if (q.type === 'multi') return q.answer.map((i) => LETTERS[i]).join('、');
    if (q.type === 'read') return q.answer;
    if (q.type === 'fill') return q.blanks.map((b) => `${b.label} ${b.answer}`).join('；');
    return '见参考答案（主观题）';
  }

  function writtenAnswerHtml(q) {
    const text = writtenAnswerText(q);
    if (q.type === 'read' || q.type === 'fill') return `<code class="wrong-answer">${esc(text)}</code>`;
    return esc(text);
  }

  function renderRailWrong() {
    rail.innerHTML = `
      <div class="rail-card"><h3>错题本</h3><p class="rail-quote">共 ${state.wrong.length} 条记录。</p></div>
      <div class="rail-card"><h3>切换</h3><div class="rail-actions"><a class="rail-btn" href="#/cards">复习闪卡</a><a class="rail-btn" href="#/chapter/ch10">自检清单</a><a class="rail-btn" href="#/written">笔试预测</a><a class="rail-btn" href="#/home">回到封面</a></div></div>`;
  }

  function pruneWrongEntries() {
    const before = (state.wrong || []).length;
    state.wrong = (state.wrong || []).filter((w) => {
      if (w.kind === 'quiz') {
        const info = chapterMap.get(w.chapterId);
        return !!(info && (info.c.quiz || []).some((q) => q.id === w.qid));
      }
      if (w.kind === 'written') {
        const found = findWrittenQuestion(w.qid);
        return !!(found && writtenIsAuto(found.q));
      }
      return true;
    });
    if (state.wrong.length !== before) saveState();
  }

  function renderWrong() {
    pruneWrongEntries();
    const items = [];
    (state.wrong || []).forEach((w) => {
      if (w.kind === 'quiz') {
        const info = chapterMap.get(w.chapterId);
        const q = info && (info.c.quiz || []).find((x) => x.id === w.qid);
        if (!q) return;
        items.push(`<div class="wrong-item"><div class="wi-meta">${esc(info.c.num)} ${esc(info.c.title)} · 章节自测</div><div class="wi-q">${inline(q.q)}</div><div class="wi-a"><strong>正确答案：</strong>${q.type === 'fill' ? `<code>${esc(q.answer)}</code>` : (Array.isArray(q.answer) ? q.answer : [q.answer]).map((i) => LETTERS[i]).join('、')}<br><span>${inline(q.explain || '')}</span></div><div class="quiz-actions"><button class="btn small ghost" type="button" data-remove-wrong="${esc(w.key)}">移出错题本</button><a class="btn small soft" href="#/chapter/${esc(w.chapterId)}">回到章节</a></div></div>`);
      } else if (w.kind === 'written') {
        const found = findWrittenQuestion(w.qid);
        if (!found) return;
        const q = found.q;
        items.push(`<div class="wrong-item"><div class="wi-meta">${esc(found.set.title || '笔试预测卷')} · ${esc(found.section.title)}</div><div class="wi-q">${q.stem ? inline(fillStem(q, q.stem)) : ''}${q.code ? codeBlock('题目代码', q.code) : ''}${q.stemAfter ? `<p class="q-stem">${inline(fillStem(q, q.stemAfter))}</p>` : ''}</div><div class="wi-a"><strong>正确答案 / 参考：</strong>${writtenAnswerHtml(q)}<br><span>${inline(q.explain || '')}</span></div><div class="quiz-actions"><button class="btn small ghost" type="button" data-remove-wrong="${esc(w.key)}">移出错题本</button><a class="btn small soft" href="${writtenRouteFor(found.set.id)}">回到预测卷</a></div></div>`);
      }
    });
    document.title = '错题本 · 计算机程序设计复习';
    view.innerHTML = `<div class="page"><div class="paper">
      <div class="eyebrow">Mistake notebook</div>
      <h1 class="page-title">错题本</h1>
      <p class="page-sub">章节自测与笔试预测卷中的错题。</p>
      ${items.length ? items.join('') : `<div class="empty-state"><strong>当前没有错题记录</strong><p>请先完成章节自测或笔试预测卷。</p><div class="cover-actions" style="justify-content:center"><a class="btn small teal" href="#/written">打开笔试预测卷</a><a class="btn small ghost" href="#/chapter/ch0">先读课程导论</a></div></div>`}
      <div class="print-btn-row"><button class="btn small ghost" type="button" onclick="window.print()">打印错题</button></div>
    </div></div>`;
    renderRailWrong();
    setLastRoute('#/wrong');
  }

  /* ---------- search ---------- */
  let searchDocs = null;
  let searchTimer = null;
  let pendingSearchQuery = '';
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function stripMarkup(s) {
    // 只去掉实际使用的 HTML 标签；不能用 <[^>]*>，否则 C 的 <、> 比较会把整段文字吞掉。
    return String(s == null ? '' : s).replace(/<\/?strong>/gi, ' ').replace(/`/g, ' ').replace(/\*\*/g, ' ');
  }
  function blocksToPlain(blocks) {
    const out = [];
    (blocks || []).forEach((b) => {
      if (!b) return;
      ['text', 'title', 'caption'].forEach((k) => { if (b[k]) out.push(stripMarkup(b[k])); });
      if (b.items) b.items.forEach((it) => out.push(stripMarkup(typeof it === 'string' ? it : [it.title, it.text].filter(Boolean).join(' '))));
      if (b.head) out.push(b.head.join(' '));
      if (b.rows) b.rows.forEach((r) => out.push(r.join(' ')));
      if (b.code) out.push(b.code);
    });
    return out.join(' ').replace(/\s+/g, ' ').trim();
  }

  function buildSearchIndex() {
    const docs = [];
    chapters.forEach((ch) => {
      docs.push({
        id: `ch-${ch.id}`, route: `#/chapter/${ch.id}`,
        title: `${ch.num} ${ch.title}`, label: `第 ${ch.num} 章`,
        text: [ch.title, ch.subtitle || '', blocksToPlain(ch.blocks), ...(ch.tags || [])].join(' ')
      });
    });
    writtenSets().forEach((w) => {
      let text = [w.title, w.subtitle || '', w.note || '', ...(w.rationale || [])].join(' ');
      (w.sections || []).forEach((sec) => {
        text += ' ' + sec.title + ' ' + (sec.desc || '');
        (sec.questions || []).forEach((q) => {
          text += ' ' + (q.stem || '') + ' ' + (q.stemAfter || '') + ' ' + (q.code || '') + ' ' + (q.explain || '') + ' ' + (q.reference || '') + ' ' + (q.referenceCode || '');
          text += ' ' + (q.samples || []).flatMap((s) => [s.note || '', s.input || '', s.output || '', s.file || '', s.fileOutput || '']).join(' ');
          (q.options || []).forEach((o) => { text += ' ' + o; });
          (q.blanks || []).forEach((b) => { text += ' ' + b.answer; });
        });
      });
      docs.push({ id: 'written-' + w.id, route: writtenRouteFor(w.id), title: w.title, label: '笔试预测卷' + (w.label ? ' ' + w.label : ''), text: stripMarkup(text) });
    });
    allMachineProblems().forEach(({ set, problem: p }) => {
      docs.push({
        id: 'machine-' + p.id, route: '#/machine/' + p.id,
        title: p.num + ' ' + p.title, label: '机考预测卷' + (set.label ? ' ' + set.label : '') + ' · ' + p.score + ' 分',
        text: [p.title, ...(p.tags || []), blocksToPlain(p.blocks), p.reference || '', p.referenceCode || '', ...machineExtraSolutions(p.id).flatMap((s) => [s.note || '', s.code || '']), ...(p.samples || []).flatMap((s) => [s.input, s.output])].join(' ').replace(/\s+/g, ' ')
      });
    });
    if (window.RESOURCES && Array.isArray(window.RESOURCES.groups)) {
      const resourceText = window.RESOURCES.groups.map((g) => `${g.title} ${g.desc || ''} ${(g.items || []).map((i) => i.name).join(' ')}`).join(' ');
      docs.push({
        id: 'resources', route: '#/resources',
        title: '资料链接', label: '资料 · 课程资料站',
        text: `资料链接 课程资料 历年试卷 复习资料 答案 题库 ${resourceText}`
      });
    }
    return docs.map((d) => ({ ...d, plain: stripMarkup(d.text).replace(/\s+/g, ' ').trim() }));
  }

  function openSearch() {
    if (!searchDocs) searchDocs = buildSearchIndex();
    searchModal.hidden = false;
    searchInput.value = '';
    searchInput.focus();
    renderSearchResults('');
  }
  function closeSearch() {
    searchModal.hidden = true;
    searchInput.blur();
  }

  function highlightEscaped(text, query) {
    const safe = esc(text);
    if (!query) return safe;
    const q = esc(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try { return safe.replace(new RegExp(q, 'ig'), (m) => `<mark>${m}</mark>`); } catch (e) { return safe; }
  }

  function renderSearchResults(query) {
    const q = String(query || '').trim();
    if (!q) {
      searchResults.innerHTML = `<div class="search-empty">输入任意关键词开始搜索。<br>例如：指针、sizeof、链表、文件模式、递归、画流程图。</div>`;
      return;
    }
    const low = q.toLowerCase();
    const results = [];
    searchDocs.forEach((doc) => {
      const idx = doc.plain.toLowerCase().indexOf(low);
      const titleHit = doc.title.toLowerCase().includes(low);
      if (idx < 0 && !titleHit) return;
      let snippet = '';
      if (idx >= 0) {
        const start = Math.max(0, idx - 46);
        const end = Math.min(doc.plain.length, idx + q.length + 88);
        snippet = (start > 0 ? '…' : '') + doc.plain.slice(start, end) + (end < doc.plain.length ? '…' : '');
      } else {
        snippet = doc.plain.slice(0, 120) + (doc.plain.length > 120 ? '…' : '');
      }
      results.push({ doc, snippet });
    });
    results.sort((a, b) => (b.doc.title.toLowerCase().includes(low) ? 1 : 0) - (a.doc.title.toLowerCase().includes(low) ? 1 : 0));
    if (!results.length) {
      searchResults.innerHTML = `<div class="search-empty">没有找到“${esc(q)}”。试试更短的关键词，或换一个说法。</div>`;
      return;
    }
    searchResults.innerHTML = results.slice(0, 12).map((r) => `<button type="button" class="search-result" data-route="${esc(r.doc.route)}" data-query="${esc(q)}">
      <span class="sr-title"><span>${highlightEscaped(r.doc.title, q)}</span><span class="chip">${esc(r.doc.label)}</span></span>
      <span class="sr-snippet">${highlightEscaped(r.snippet, q)}</span>
    </button>`).join('');
  }

  function searchGo(route, query) {
    pendingSearchQuery = query || '';
    closeSearch();
    if (location.hash === route) render();
    else location.hash = route;
  }

  function applySearchHighlight(query) {
    const q = String(query || '').trim();
    if (!q) return;
    const target = view;
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement && node.parentElement.closest('.codeblock, .flashcard-back, .search-modal')) return NodeFilter.FILTER_REJECT;
        return node.nodeValue.toLowerCase().includes(q.toLowerCase()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.slice(0, 30).forEach((node) => {
      const text = node.nodeValue;
      const idx = text.toLowerCase().indexOf(q.toLowerCase());
      if (idx < 0) return;
      const before = text.slice(0, idx);
      const match = text.slice(idx, idx + q.length);
      const after = text.slice(idx + q.length);
      const frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));
      const mark = document.createElement('mark');
      mark.textContent = match;
      frag.appendChild(mark);
      if (after) frag.appendChild(document.createTextNode(after));
      node.parentNode.replaceChild(frag, node);
    });
    setTimeout(() => {
      const mark = view.querySelector('mark');
      if (mark) mark.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 60);
  }

  /* ---------- written exam ---------- */
  let writtenTimerId = null;

  function formatTime(sec) {
    let s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    s %= 3600;
    const m = Math.floor(s / 60);
    s %= 60;
    return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
  }

  function writtenAnswer(q) {
    const a = W().answers;
    if (a[q.id] !== undefined) return a[q.id];
    return q.type === 'multi' ? [] : '';
  }

  const WRITTEN_AUTO_TYPES = ['single', 'multi', 'fill', 'read'];

  function writtenIsAuto(q) {
    return !!q && WRITTEN_AUTO_TYPES.includes(q.type);
  }

  // 判题先做“排版归一”：全角/半角、常见数学符号、智能引号只影响写法，不改变答案。
  function normalizeWrittenTypography(value) {
    let s = String(value == null ? '' : value);
    try { s = s.normalize('NFKC'); } catch (err) { /* 老浏览器没有 normalize 时退回原文 */ }
    return s
      .replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'")
      .replace(/[\u201C\u201D\u201E\u201F\u2033]/g, '"')
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/[\u2013\u2014\u2212]/g, '-')
      .replace(/\u00D7/g, '*')
      .replace(/\u00F7/g, '/')
      .replace(/\u2264/g, '<=')
      .replace(/\u2265/g, '>=')
      .replace(/\u2260/g, '!=')
      .replace(/\u3002/g, '.')
      .replace(/\u3001/g, ',');
  }

  // 填空代码里引号内的空格可能有意义（例如 ' '），只去掉引号外的空白。
  function stripWhitespaceOutsideQuotes(text) {
    let out = '';
    let quote = '';
    let escaped = false;
    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      if (quote) {
        out += ch;
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === quote) quote = '';
      } else if (/\s/.test(ch)) {
        continue;
      } else {
        out += ch;
        if (ch === '"' || ch === "'") quote = ch;
      }
    }
    return out;
  }

  function normalizeFillText(value) {
    return stripWhitespaceOutsideQuotes(normalizeWrittenTypography(value)).replace(/;+$/g, '');
  }

  // 读程序题允许把换行写成空格、把 \n 写成字面量，保留词与词之间的分隔。
  function normalizeReadText(value) {
    let s = normalizeWrittenTypography(value);
    s = s.replace(/\\[nrt]/g, ' ');
    s = s.replace(/\s+/g, ' ');
    s = s.replace(/\s*([=,;:()\[\]{}<>+\-*/%&|!?^~])\s*/g, '$1');
    return s.trim();
  }

  function fillBlankAccepted(blank, value) {
    const key = normalizeFillText(value);
    if (!key) return false;
    const accepted = blank && blank.accept && blank.accept.length ? blank.accept : [blank && blank.answer];
    return accepted.some((item) => normalizeFillText(item) === key);
  }

  function evaluateWrittenFill(q) {
    const a = W().answers[q.id];
    const obj = (a && typeof a === 'object') ? a : {};
    const blanks = Array.isArray(q.blanks) ? q.blanks : [];
    if (!blanks.length) return { blanks, checks: [], okCount: 0, ok: false, anyOrder: false };
    if (q.anyOrder && blanks.length > 1) {
      // 题目声明空位可互换时，用二分图最大匹配判断；每空分别按其 accept 集合验收。
      const values = blanks.map((b) => obj[b.id]);
      const matchBlank = new Array(blanks.length).fill(-1);
      const tryMatch = (valueIndex, seen) => {
        for (let j = 0; j < blanks.length; j += 1) {
          if (seen[j] || !fillBlankAccepted(blanks[j], values[valueIndex])) continue;
          seen[j] = true;
          if (matchBlank[j] === -1 || tryMatch(matchBlank[j], seen)) {
            matchBlank[j] = valueIndex;
            return true;
          }
        }
        return false;
      };
      for (let i = 0; i < values.length; i += 1) {
        tryMatch(i, new Array(blanks.length).fill(false));
      }
      const checks = matchBlank.map((v) => v >= 0);
      const okCount = checks.filter(Boolean).length;
      return { blanks, checks, okCount, ok: okCount === blanks.length, anyOrder: true };
    }
    const checks = blanks.map((b) => fillBlankAccepted(b, obj[b.id]));
    const okCount = checks.filter(Boolean).length;
    return { blanks, checks, okCount, ok: okCount === blanks.length, anyOrder: false };
  }

  function writtenIsCorrect(q) {
    const a = writtenAnswer(q);
    if (q.type === 'single') return a === q.answer;
    if (q.type === 'multi') {
      const x = Array.isArray(a) ? [...a].sort((p, r) => p - r) : [];
      const y = [...q.answer].sort((p, r) => p - r);
      return x.length === y.length && x.every((v, i) => v === y[i]);
    }
    if (q.type === 'read') {
      const key = normalizeReadText(a);
      if (!key) return false;
      const accepted = q.accept && q.accept.length ? q.accept : [q.answer];
      return accepted.some((v) => normalizeReadText(v) === key);
    }
    if (q.type === 'fill') return evaluateWrittenFill(q).ok;
    return false;
  }

  function writtenFillScoreFrom(q, ev) {
    return ev.blanks.length ? q.marks * ev.okCount / ev.blanks.length : 0;
  }

  function writtenFillScore(q) {
    return writtenFillScoreFrom(q, evaluateWrittenFill(q));
  }

  function writtenScoreInfo() {
    let auto = 0, self = 0, autoMax = 0, selfMax = 0;
    ((currentWrittenSet() || {}).sections || []).forEach((sec) => {
      (sec.questions || []).forEach((q) => {
        if (writtenIsAuto(q)) {
          autoMax += q.marks;
          if (q.type === 'fill') auto += writtenFillScore(q);
          else if (writtenIsCorrect(q)) auto += q.marks;
        } else {
          selfMax += q.marks;
          const v = Number(W().self[q.id] || 0);
          self += Math.max(0, Math.min(q.marks, v));
        }
      });
    });
    return { auto, self, autoMax, selfMax, total: auto + self };
  }

  function writtenAutoRecordWrong() {
    ((currentWrittenSet() || {}).sections || []).forEach((sec) => {
      (sec.questions || []).forEach((q) => {
        const key = `written::${q.id}`;
        if (writtenIsAuto(q)) {
          if (writtenIsCorrect(q)) removeWrong(key);
          else recordWrong('written', '', q.id);
        } else {
          removeWrong(key);
        }
      });
    });
  }

  function submitWritten() {
    W().submitted = true;
    W().timerRunning = false;
    if (writtenTimerId) { clearInterval(writtenTimerId); writtenTimerId = null; }
    saveState();
    writtenAutoRecordWrong();
    render();
  }

  function startWrittenTimer() {
    if (W().submitted) return;
    W().timerRunning = true;
    if (!W().remaining || W().remaining < 0) W().remaining = 7200;
    saveState();
    if (writtenTimerId) clearInterval(writtenTimerId);
    writtenTimerId = setInterval(() => {
      if (!W().timerRunning || W().submitted) return;
      W().remaining = Math.max(0, (Number(W().remaining) || 0) - 1);
      const el = document.getElementById('examTimer');
      if (el) {
        el.textContent = formatTime(W().remaining);
        el.classList.toggle('low', W().remaining <= 600);
      }
      saveState();
      if (W().remaining <= 0) {
        W().timerRunning = false;
        clearInterval(writtenTimerId);
        writtenTimerId = null;
        submitWritten();
      }
    }, 1000);
    const btn = document.getElementById('timerState');
    if (btn) btn.textContent = '计时中';
  }
  function pauseWrittenTimer() {
    W().timerRunning = false;
    if (writtenTimerId) { clearInterval(writtenTimerId); writtenTimerId = null; }
    saveState();
    const btn = document.getElementById('timerState');
    if (btn) btn.textContent = '已暂停';
  }
  function resetWrittenTimer() {
    W().remaining = 7200;
    W().timerRunning = false;
    if (writtenTimerId) { clearInterval(writtenTimerId); writtenTimerId = null; }
    saveState();
    render();
  }

  function writtenCorrectAnswerText(q) {
    if (q.type === 'single') return `正确答案：${LETTERS[q.answer]}`;
    if (q.type === 'multi') return `正确答案：${q.answer.map((i) => LETTERS[i]).join('、')}`;
    return '';
  }

  // 自动判分题的提交结果统一从 writtenOutcome 生成，避免各题型重复拼装判分文案。
  function writtenOutcome(q) {
    if (!writtenIsAuto(q)) return null;
    if (q.type === 'fill') {
      const ev = evaluateWrittenFill(q);
      const multi = ev.blanks.length > 1;
      let detail = '';
      if (ev.ok) detail = multi ? `（${ev.okCount} / ${ev.blanks.length} 空）` : '';
      else detail = multi ? `（答对 ${ev.okCount} / ${ev.blanks.length} 空，得 ${writtenFillScoreFrom(q, ev).toFixed(1)} / ${q.marks} 分）` : '';
      return { ok: ev.ok, content: `${ev.ok ? '回答正确' : '回答错误'}${detail}。${writtenReferenceAnswer(q)}` };
    }
    const ok = writtenIsCorrect(q);
    const head = ok ? '回答正确' : '回答错误';
    if (q.type === 'read') return { ok, content: `${head}。${writtenReferenceAnswer(q)}` };
    return { ok, content: `${head}。${writtenCorrectAnswerText(q)}<span class="explain">${inline(q.explain || '')}</span>` };
  }

  function writtenResultBox(q) {
    if (!W().submitted) return '';
    const outcome = writtenOutcome(q);
    return outcome ? resultHtml('q-result', outcome.ok, outcome.content) : '';
  }

  function sampleBlockHtml(label, content, extraClass = '') {
    const cls = extraClass ? `sample ${extraClass}` : 'sample';
    const safeLabel = esc(label);
    return `<div class="${cls}"><div class="sample-head"><h4>${safeLabel}</h4><button class="sample-copy copy-btn" type="button" aria-label="复制${safeLabel}">复制</button></div><pre>${esc(content || '')}</pre></div>`;
  }

  function writtenSamplesHtml(q) {
    const samples = Array.isArray(q.samples) ? q.samples : [];
    if (!samples.length) return '';
    const labels = q.sampleLabels || {};
    return `<div class="written-samples">
      <div class="written-samples-title">自测样例</div>
      ${samples.map((s, i) => `<div class="sample-case">
        <div class="sample-case-title">样例 ${i + 1}${s.note ? ` · ${inline(s.note)}` : ''}</div>
        <div class="sample-grid">
          ${sampleBlockHtml(labels.input || '输入', s.input || '')}
          ${sampleBlockHtml(labels.output || '输出', s.output || '')}
        </div>
        ${s.file ? sampleBlockHtml('文件 ' + s.file, s.fileOutput || '', 'sample-file') : ''}
      </div>`).join('')}
    </div>`;
  }

  function writtenReferenceAnswer(q) {
    if (q.type === 'read') return `参考答案：<code class="read-answer">${esc(q.answer)}</code>`;
    if (q.type === 'fill') return `参考答案：${q.blanks.map((b) => `${esc(b.label)} <code>${esc(b.answer)}</code>`).join('；')}`;
    return '';
  }

  function writtenSubjectiveBox(q) {
    if (!W().submitted) return '';
    const auto = writtenIsAuto(q);
    const refImages = q.referenceImages || (q.referenceImage ? [q.referenceImage] : []);
    let html = '';
    if (q.explain) html += `<p>${inline(q.explain)}</p>`;
    if (q.reference) html += `<p>${inline(q.reference)}</p>`;
    if (q.referenceCode) html += codeBlock('参考代码', q.referenceCode);
    html += writtenSamplesHtml(q);
    if (refImages.length) html += refImages.map((src) => `<div class="flow-ref-image"><img src="${esc(src)}" alt="参考流程图" loading="lazy"></div>`).join('');
    if (q.rubric && q.rubric.length) html += `<ul class="rubric">${q.rubric.map((r) => `<li>${inline(r)}</li>`).join('')}</ul>`;
    if (!auto) html += `<div class="self-grade"><label for="self-${esc(q.id)}">自评得分（0–${q.marks}）</label><input type="number" id="self-${esc(q.id)}" data-self-qid="${esc(q.id)}" min="0" max="${q.marks}" step="0.5" value="${W().self[q.id] ?? ''}"></div>`;
    if (!html) return '';
    return `<div class="reference show"><h4>${auto ? '解析与参考' : '参考答案与评分要点'}</h4>${html}</div>`;
  }

  function writtenScoreDetailHtml(s) {
    return `<strong>${s.total.toFixed(1)} / 100</strong><p>自动判分 ${s.auto.toFixed(1)} / ${s.autoMax} · 其余题目自评 ${s.self.toFixed(1)} / ${s.selfMax}。修改自评分数后，总分自动更新。</p>`;
  }

  function writtenScorePanel() {
    if (!W().submitted) return '';
    return `<div class="score-panel show" id="writtenScorePanel">${writtenScoreDetailHtml(writtenScoreInfo())}</div>`;
  }

  function renderWrittenQuestion(sec, q, idx) {
    const submitted = W().submitted;
    const a = writtenAnswer(q);
    const diagrams = q.diagramImages || (q.diagramImage ? [q.diagramImage] : []);
    let body = '';
    if (q.type === 'single' || q.type === 'multi') {
      body = `<div class="opts">` + q.options.map((opt, i) => {
        let cls = 'opt';
        const selected = q.type === 'multi' ? (Array.isArray(a) ? a.includes(i) : false) : a === i;
        if (selected) cls += ' selected';
        if (submitted) {
          const isAns = q.type === 'multi' ? q.answer.includes(i) : q.answer === i;
          if (isAns) cls += ' correct';
          if (selected && !isAns) cls += ' wrong';
        }
        return `<button type="button" class="${cls}" data-wopt="${i}" data-wqid="${esc(q.id)}" ${submitted ? 'disabled' : ''}><span class="opt-letter">${LETTERS[i]}</span><span>${inline(opt)}</span></button>`;
      }).join('') + '</div>';
    } else if (q.type === 'read') {
      body = `<textarea class="q-input text read-input" rows="5" data-winput="${esc(q.id)}" placeholder="输入运行结果，每行对应一行输出，可直接按回车换行" spellcheck="false" ${submitted ? 'disabled' : ''}>${esc(a || '')}</textarea>`;
    } else if (q.type === 'fill') {
      const obj = (a && typeof a === 'object') ? a : {};
      const fillEval = submitted ? evaluateWrittenFill(q) : null;
      body = `<div class="blank-grid">` + q.blanks.map((b, i) => {
        let cls = 'blank-item';
        if (fillEval) {
          if (fillEval.anyOrder) cls += fillEval.ok ? ' ok' : '';
          else cls += fillEval.checks[i] ? ' ok' : ' bad';
        }
        return `<div class="${cls}"><label>${esc(b.label)}</label><input data-wblank="${esc(b.id)}" data-wqid="${esc(q.id)}" value="${esc(obj[b.id] || '')}" ${submitted ? 'disabled' : ''}></div>`;
      }).join('') + '</div>';
    } else if (q.type === 'flowchart') {
      body = window.FlowChartEditor ? window.FlowChartEditor.render(q, a, submitted) : '';
    } else {
      body = `<textarea class="q-input text" data-wessay="${esc(q.id)}" placeholder="在此填写思路或代码（可选；提交后对照参考答案自评）" ${submitted ? 'disabled' : ''}>${esc(typeof a === 'string' ? a : '')}</textarea>`;
    }
    const isChoice = q.type === 'single' || q.type === 'multi';
    const isAuto = writtenIsAuto(q);
    const feedback = submitted && isAuto ? writtenResultBox(q) : '';
    const reference = submitted && !isChoice ? writtenSubjectiveBox(q) : '';
    return `<div class="q-card" data-written-q="${esc(q.id)}">
      <div class="q-head"><span class="q-num">${idx + 1}.</span><span class="q-marks">${q.marks} 分</span></div>
      ${q.stem ? `<p class="q-stem">${inline(fillStem(q, q.stem))}</p>` : ''}
      ${diagrams.map((src) => `<div class="written-diagram"><img src="${esc(src)}" alt="题目示意图" loading="lazy"></div>`).join('')}
      ${q.code ? codeBlock('题目代码', q.code) : ''}
      ${q.stemAfter ? `<p class="q-stem q-stem-after">${inline(fillStem(q, q.stemAfter))}</p>` : ''}
      <div class="q-body">${body}</div>
      ${feedback}
      ${reference}
    </div>`;
  }

  function renderRailWritten() {
    const set = currentWrittenSet();
    const s = W().submitted ? writtenScoreInfo() : null;
    const sections = (set && set.sections) || [];
    const structure = sections.map((sec) => `<li><button type="button" class="rail-jump" data-scroll="${esc(sec.id)}">${esc(sec.title)} · ${sec.marks} 分</button></li>`).join('');
    rail.innerHTML = `
      <div class="rail-card"><h3>本卷结构</h3><ul class="rail-list">${structure}</ul></div>
      ${s ? `<div class="rail-card"><h3>当前得分</h3><div class="rail-quote"><strong style="font-size:1.6rem;color:var(--ink)">${s.total.toFixed(1)}</strong> / ${set ? set.total : 100}<br><span style="font-size:.72rem">自动 ${s.auto.toFixed(1)} + 自评 ${s.self.toFixed(1)}</span></div></div>` : ''}
      <div class="rail-card"><h3>操作</h3><div class="rail-actions"><a class="rail-btn" href="#/machine/m1">机考预测</a><a class="rail-btn" href="#/wrong">错题本</a><a class="rail-btn" href="#/cards">复习闪卡</a><button class="rail-btn" type="button" onclick="window.print()">打印本卷</button></div></div>`;
  }

  function renderWritten(setId) {
    const set = writtenSetById(setId);
    if (!set) {
      view.innerHTML = `<div class="paper empty-state"><strong>笔试预测卷尚未加载</strong><p>请刷新页面重试。</p></div>`;
      return;
    }
    if (activeWrittenSetId !== set.id) {
      if (writtenTimerId) { clearInterval(writtenTimerId); writtenTimerId = null; }
      activeWrittenSetId = set.id;
    }
    const ws = W();
    if (ws.timerRunning && !ws.submitted) startWrittenTimer();
    const submitted = ws.submitted;
    const tabs = writtenSets().map((x, i) => `<a class="set-tab ${x.id === set.id ? 'active' : ''}" href="${writtenRouteFor(x.id)}">${esc(x.label || ('试卷 ' + String.fromCharCode(65 + i)))}</a>`).join('');
    const sectionsHtml = set.sections.map((sec) => {
      let qi = 0;
      const qs = sec.questions.map((q) => renderWrittenQuestion(sec, q, qi++));
      return `<section class="exam-section" id="${esc(sec.id)}"><div class="section-head"><h2>${esc(sec.title)}（${sec.marks} 分）</h2><p>${inline(sec.desc || '')}</p></div>${qs.join('')}</section>`;
    }).join('');
    document.title = set.title + ' · 计算机程序设计';
    view.innerHTML = `<div class="page">
      <div class="paper">
        <div class="set-tabs">${tabs}</div>
        <div class="exam-head">
          <div>
            <div class="eyebrow">Written prediction</div>
            <h1 class="exam-title">${esc(set.title)}</h1>
            <p class="exam-note">${inline(set.note)}</p>
            <div class="exam-meta-row"><span class="chip">${set.minutes} 分钟</span><span class="chip">满分 ${set.total}</span><span class="chip hot">${esc(set.confidence)}</span></div>
          </div>
        </div>
        <div class="callout tip"><div class="callout-title">命题依据</div><ul>${(set.rationale || []).map((r) => `<li>${inline(r)}</li>`).join('')}</ul></div>
        <div class="exam-toolbar">
          <button class="btn small teal" type="button" id="timerStart" data-written-start ${submitted ? 'disabled' : ''}>开始/继续</button>
          <button class="btn small ghost" type="button" id="timerPause" data-written-pause ${submitted ? 'disabled' : ''}>暂停</button>
          <button class="btn small ghost" type="button" data-written-reset-timer ${submitted ? 'disabled' : ''}>重置计时</button>
          <span class="chip" id="timerState">${ws.timerRunning ? '计时中' : (submitted ? '已交卷' : '未开始')}</span>
          <span class="timer-display ${ws.remaining <= 600 ? 'low' : ''}" id="examTimer">${formatTime(ws.remaining)}</span>
        </div>
        ${sectionsHtml}
        <div class="exam-actions">
          ${submitted ? `<button class="btn small ghost" type="button" data-written-reset-answers>重新作答</button>` : `<button class="btn primary" type="button" data-written-submit>交卷（自动判分）</button>`}
          <button class="btn small ghost" type="button" onclick="window.print()">打印本卷</button>
          <span style="color:var(--muted);font-size:.74rem">交卷后选择题、填空题和读程序题自动判分，画流程图题对照参考答案自评。</span>
        </div>
        ${writtenScorePanel()}
        <p class="exam-footnote">自动判分适用于单选题、多选题、填空题（含程序填空）和读程序题；画流程图题交卷后对照参考流程自评。建议先独立完成，再核对答案。</p>
      </div>
    </div>`;
    renderRailWritten();
    if (window.FlowChartEditor) {
      window.FlowChartEditor.init(view, (qid, flow) => {
        W().answers[qid] = flow;
        saveState();
      });
    }
    setLastRoute(writtenRouteFor(set.id));
  }

  /* ---------- machine exam / judge ---------- */
  let judgeBusy = false;
  let judgeAvailable = false;
  let judgeMode = 'none';
  const staticPending = new Map();
  let staticWorker = null;
  let staticWorkerReady = null;
  let staticJudgeLoaded = false;
  let staticWorkerSeq = 0;
  const staticProblemDataPromises = new Map();

  function currentMachineProblem() {
    const route = routeState();
    const id = route.name === 'machine' ? (route.problemId || 'm1') : 'm1';
    const found = findMachineProblem(id) || allMachineProblems()[0];
    return found ? found.problem : null;
  }

  function renderRailMachine(p, set) {
    rail.innerHTML = `
      <div class="rail-card"><h3>本题信息</h3><ul class="rail-list"><li>${esc(set.label || '机考卷')} · ${esc(p.num)} ${esc(p.title)}</li><li>${p.score} 分 · <span class="hover-pop"><button class="hover-trigger inline-trigger" type="button" aria-describedby="rail-diff-${esc(p.id)}">难度</button><span class="hover-panel diff-panel" id="rail-diff-${esc(p.id)}" role="tooltip">${esc(p.difficulty)}</span></span></li><li>${p.testCount || 0} 组测试点（其中 ${(p.samples || []).length} 组样例）</li></ul></div>
      <div class="rail-card"><h3>操作</h3><div class="rail-actions"><button class="rail-btn" type="button" data-toggle-solution>参考代码</button><button class="rail-btn" type="button" data-reset-code>重置代码</button><a class="rail-btn" href="#/written">笔试预测</a><a class="rail-btn" href="#/wrong">错题本</a></div></div>`;
  }

  function judgeServiceHtml() {
    return `<span class="judge-service"><span class="judge-dot" id="judgeDot"></span><span id="judgeServiceText">正在检测判题服务…</span></span>`;
  }

  function setJudgeAvailability(on) {
    judgeAvailable = !!on;
    $$('[data-judge]').forEach((b) => {
      b.disabled = !judgeAvailable;
      b.title = judgeAvailable ? '' : '当前环境未启用判题服务';
    });
  }

  function staticJudgeStatus() {
    return staticJudgeLoaded ? '静态判题器已就绪' : '静态判题器可用（首次加载较慢）';
  }

  function updateJudgeStatus(text, kind) {
    const dot = document.getElementById('judgeDot');
    const el = document.getElementById('judgeServiceText');
    if (dot) dot.className = 'judge-dot' + (kind ? ' ' + kind : '');
    if (el) el.textContent = text;
  }

  async function checkJudgeService() {
    const dot = document.getElementById('judgeDot');
    const text = document.getElementById('judgeServiceText');
    if (!dot || !text) return;
    const finish = (mode, ok, msg) => {
      judgeMode = mode;
      dot.className = 'judge-dot ' + (ok ? 'on' : 'off');
      text.textContent = msg;
      setJudgeAvailability(ok);
    };
    if (location.protocol === 'file:') {
      finish('none', false, '请通过本地服务器或静态托管访问以启用判题');
      return;
    }
    if (location.hostname.endsWith('.github.io')) {
      finish('static', true, staticJudgeStatus());
      return;
    }
    try {
      const r = await fetch('/api/health');
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      if (j.gcc) finish('server', true, '判题服务在线');
      else finish('static', true, staticJudgeStatus());
    } catch (e) {
      finish('static', true, staticJudgeStatus());
    }
  }

  function initStaticJudge() {
    if (staticWorkerReady) return staticWorkerReady;
    updateJudgeStatus('正在加载静态判题器…', '');
    staticJudgeLoaded = false;
    let worker;
    try {
      worker = new Worker(new URL('assets/judge-worker.js', location.href));
    } catch (e) {
      updateJudgeStatus('静态判题器无法启动：' + e.message, 'off');
      return Promise.reject(e);
    }
    staticWorker = worker;
    staticWorkerReady = new Promise((resolve, reject) => {
      let settled = false;
      const fatal = (err) => {
        if (!settled) {
          settled = true;
          reject(err);
        }
        staticWorkerReady = null;
        staticJudgeLoaded = false;
        if (staticWorker === worker) staticWorker = null;
        try { worker.terminate(); } catch (e) {}
        for (const pending of staticPending.values()) {
          clearTimeout(pending.timer);
          pending.reject(err);
        }
        staticPending.clear();
        updateJudgeStatus('静态判题器异常：' + (err.message || '未知错误'), 'off');
      };
      worker.onmessage = (event) => {
        const msg = event.data || {};
        if (msg.type === 'progress') {
          const pct = Math.max(0, Math.min(100, Math.round((Number(msg.value) || 0) * 100)));
          updateJudgeStatus('正在加载静态判题器 ' + pct + '%', '');
          const out = document.getElementById('judgeOutput');
          if (out && out.classList.contains('show')) {
            out.innerHTML = `<div class="judge-summary"><strong>正在加载静态判题器 ${pct}%</strong><span class="chip">首次加载，可能需要 20–60 秒</span></div>`;
          }
          return;
        }
        if (msg.type === 'ready') {
          if (!settled) {
            settled = true;
            resolve();
          }
          staticJudgeLoaded = true;
          updateJudgeStatus('静态判题器已就绪', 'on');
          return;
        }
        if (msg.id && staticPending.has(msg.id)) {
          const pending = staticPending.get(msg.id);
          staticPending.delete(msg.id);
          clearTimeout(pending.timer);
          if (msg.type === 'result') pending.resolve(msg.result);
          else pending.reject(new Error(msg.error || '静态判题失败'));
          return;
        }
        if (msg.type === 'error' && !msg.id) {
          fatal(new Error(msg.error || '静态判题器加载失败'));
        }
      };
      worker.onerror = (event) => {
        fatal(new Error('静态判题 Worker 无法启动：' + (event.message || '未知错误')));
      };
      worker.postMessage({ type: 'init' });
    });
    return staticWorkerReady;
  }

  function terminateStaticJudge(err) {
    const worker = staticWorker;
    staticWorker = null;
    staticWorkerReady = null;
    staticJudgeLoaded = false;
    if (worker) {
      try { worker.terminate(); } catch (e) {}
    }
    for (const pending of staticPending.values()) {
      clearTimeout(pending.timer);
      pending.reject(err || new Error('静态判题进程已终止'));
    }
    staticPending.clear();
    updateJudgeStatus('静态判题进程已终止；再次运行时会重新加载', 'off');
  }

  function runStaticCode(code, input, timeoutMs) {
    return initStaticJudge().then(() => new Promise((resolve, reject) => {
      if (!staticWorker) {
        reject(new Error('静态判题器未就绪'));
        return;
      }
      const id = ++staticWorkerSeq;
      const timer = setTimeout(() => {
        if (!staticPending.has(id)) return;
        staticPending.delete(id);
        const err = new Error('运行超时，已终止判题进程');
        err.timeout = true;
        terminateStaticJudge(err);
        reject(err);
      }, timeoutMs);
      staticPending.set(id, { resolve, reject, timer });
      staticWorker.postMessage({ id, type: 'run', code, input });
    }));
  }

  function loadStaticProblemData(problemId) {
    const key = String(problemId || '');
    if (!key) return Promise.reject(new Error('缺少题目编号，无法加载判题测试数据'));
    if (!staticProblemDataPromises.has(key)) {
      const promise = fetch(new URL(`judge-data/${encodeURIComponent(key)}.json.gz`, location.href)).then(async (r) => {
        if (!r.ok) throw new Error('判题测试数据加载失败（HTTP ' + r.status + '）');
        if (typeof DecompressionStream === 'undefined') throw new Error('当前浏览器不支持解压判题测试数据');
        return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
      }).catch((e) => {
        staticProblemDataPromises.delete(key);
        throw e;
      });
      staticProblemDataPromises.set(key, promise);
    }
    return staticProblemDataPromises.get(key);
  }

  function staticCString(value) {
    return '"' + String(value)
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\r/g, '\\r')
      .replace(/\n/g, '\\n')
      .replace(/\t/g, '\\t') + '"';
  }

  function buildStaticCode(code, test) {
    const source = String(code || '').replace(/^\uFEFF/, '');
    const files = test.files || {};
    const checkNames = Object.keys(test.checkFiles || {});
    if (!Object.keys(files).length && !checkNames.length) return source;
    let pre = '#include <stdio.h>\n';
    const preloads = [];
    Object.entries(files).forEach(([name, content], index) => {
      const bytes = Array.from(new TextEncoder().encode(String(content)));
      const arr = '__sj_data_' + index;
      pre += `static const unsigned char ${arr}[] = {${bytes.length ? bytes.join(',') : '0'}};\n`;
      preloads.push(`    { FILE *f = fopen(${staticCString(name)}, "wb"); if (f) { fwrite(${arr}, 1, ${bytes.length}, f); fclose(f); } }`);
    });
    pre += '#define main __sj_user_main\n';
    let post = '\n#undef main\nint __sj_user_main();\n';
    post += 'static void __sj_preload(void) {\n';
    if (preloads.length) post += preloads.join('\n') + '\n';
    post += '}\n';
    post += 'static void __sj_dump(const char *name) {\n';
    post += '    FILE *f = fopen(name, "rb");\n';
    post += '    printf("\\n__SJ_BEGIN__%s\\n", name);\n';
    post += '    if (f) { int c; while ((c = fgetc(f)) != EOF) putchar(c); fclose(f); }\n';
    post += '    printf("\\n__SJ_END__%s\\n", name);\n';
    post += '}\n';
    post += 'int main(void) {\n';
    post += '    __sj_preload();\n';
    post += '    int __rc = __sj_user_main();\n';
    post += '    fflush(stdout);\n';
    checkNames.forEach((name) => {
      post += `    __sj_dump(${staticCString(name)});\n`;
    });
    post += '    return __rc;\n';
    post += '}\n';
    return pre + source + post;
  }

  function parseStaticOutput(raw, checkFiles) {
    const text = String(raw || '');
    const markerIndex = text.indexOf('\n__SJ_BEGIN__');
    const mainOutput = markerIndex >= 0 ? text.slice(0, markerIndex) : text;
    const files = {};
    for (const name of Object.keys(checkFiles || {})) {
      const startMarker = '\n__SJ_BEGIN__' + name + '\n';
      const endMarker = '\n__SJ_END__' + name + '\n';
      const start = text.indexOf(startMarker);
      if (start < 0) {
        files[name] = null;
        continue;
      }
      const contentStart = start + startMarker.length;
      const end = text.indexOf(endMarker, contentStart);
      files[name] = end < 0 ? null : text.slice(contentStart, end);
    }
    return { mainOutput, files };
  }

  function looksLikeMemoryError(value) {
    return /out of memory|cannot enlarge memory|maximum memory|memory grow|allocation failed|bad_alloc|cannot allocate memory/i.test(String(value || ''));
  }

  function normalizeStaticOutput(value) {
    return String(value ?? '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map((line) => line.replace(/[ \t]+$/g, ''))
      .join('\n')
      .replace(/\n+$/g, '');
  }

  async function runStaticJudge(p, code, mode, out) {
    const data = await loadStaticProblemData(p.id);
    const problem = (data.problems || []).find((x) => x.id === p.id);
    if (!problem) throw new Error('未找到静态判题测试数据');
    const tests = mode === 'sample' ? (problem.tests || []).filter((t) => t.sample) : (problem.tests || []);
    await initStaticJudge();
    const verdicts = [];
    let passed = 0;
    for (let i = 0; i < tests.length; i++) {
      const t = tests[i];
      if (out) out.innerHTML = `<div class="judge-summary"><strong>正在运行测试 ${i + 1} / ${tests.length}…</strong><span class="chip">浏览器内判题</span></div>`;
      const wrapped = buildStaticCode(code, t);
      let r;
      try {
        r = await runStaticCode(wrapped, t.input || '', 5000);
      } catch (e) {
        if (e.timeout) {
          verdicts.push({
            index: i,
            sample: !!t.sample,
            pass: false,
            exitCode: null,
            timeMs: 1000,
            timedOut: true,
            expected: t.output,
            actual: '',
            input: t.input || ''
          });
          continue;
        }
        if (looksLikeMemoryError(e && e.message || e)) {
          verdicts.push({
            index: i,
            sample: !!t.sample,
            pass: false,
            exitCode: null,
            timeMs: 1000,
            mle: true,
            expected: t.output,
            actual: '',
            input: t.input || ''
          });
          try { terminateStaticJudge(e); } catch (err) { /* ignore */ }
          continue;
        }
        throw e;
      }
      if (r.exitCode === null) {
        return {
          ok: false,
          compileError: true,
          compileOutput: (r.errors || []).join('\n') || '编译失败',
          passed: 0,
          total: 0,
          verdicts: [],
          static: true
        };
      }
      const parsed = parseStaticOutput(r.stdout || '', t.checkFiles);
      const mainPass = normalizeStaticOutput(parsed.mainOutput) === normalizeStaticOutput(t.output);
      const fileChecks = {};
      let filesPass = true;
      if (t.checkFiles) {
        for (const [name, expected] of Object.entries(t.checkFiles)) {
          const got = parsed.files[name];
          const okFile = got !== null && normalizeStaticOutput(got) === normalizeStaticOutput(expected);
          if (!okFile) filesPass = false;
          fileChecks[name] = { pass: okFile };
          if (!okFile) {
            fileChecks[name].expected = expected;
            fileChecks[name].actual = got ?? '';
          }
        }
      }
      // 浏览器内首次编译可能超过 1 秒；外层多给编译时间，真正的运行时间单独判断。
      const overTime = Number.isFinite(r.runMs) && r.runMs > 1000;
      const pass = mainPass && filesPass && r.exitCode === 0 && !overTime;
      if (pass) passed++;
      const verdict = {
        index: i,
        sample: !!t.sample,
        pass,
        exitCode: r.exitCode,
        // 展示与实际限时都只计运行时间，编译耗时不计入 1000ms。
        timeMs: Math.round(r.runMs || 0),
        compileMs: Math.round(r.compileMs || 0),
        timedOut: overTime
      };
      if (!pass && r.exitCode !== 0 && looksLikeMemoryError(r.stderr || '')) verdict.mle = true;
      if (!pass || t.sample) {
        verdict.expected = t.output;
        verdict.actual = parsed.mainOutput;
        if (t.input) verdict.input = t.input;
        if (r.stderr) verdict.stderr = r.stderr;
      }
      if (t.checkFiles) verdict.files = fileChecks;
      verdicts.push(verdict);
    }
    return { ok: true, compileError: false, passed, total: tests.length, verdicts, static: true };
  }

  const EDITOR_PAIRS = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
  const EDITOR_INDENT = '    ';

  function updateEditorHighlight(editor) {
    const layer = document.getElementById('editorHighlight');
    if (!layer || !editor) return;
    layer.innerHTML = highlightC(editor.value) + '\n';
  }

  function syncEditorScroll(editor) {
    if (!editor) return;
    const layer = document.getElementById('editorHighlight');
    if (layer) layer.style.transform = `translate(${-editor.scrollLeft}px, ${-editor.scrollTop}px)`;
    const gutter = document.getElementById('editorGutter');
    if (gutter) gutter.scrollTop = editor.scrollTop;
  }

  function updateGutter(editor, gutter) {
    if (!editor || !gutter) return;
    const lines = Math.max(1, editor.value.split('\n').length);
    let s = '';
    for (let i = 1; i <= lines; i++) s += i + '\n';
    gutter.textContent = s;
    updateEditorHighlight(editor);
    syncEditorScroll(editor);
  }

  function handleCodeEditorKeydown(e, target) {
    if (e.isComposing) return false;
    const value = target.value;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const hasModifier = e.ctrlKey || e.metaKey || e.altKey;

    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      judgeCode('sample');
      return true;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      target.value = value.slice(0, start) + EDITOR_INDENT + value.slice(end);
      target.selectionStart = target.selectionEnd = start + EDITOR_INDENT.length;
      target.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }
    if (hasModifier) return false;

    if (e.key === 'Backspace' && start === end && start > 0) {
      const opener = value[start - 1];
      const close = EDITOR_PAIRS[opener];
      if (close && value[start] === close) {
        e.preventDefault();
        target.value = value.slice(0, start - 1) + value.slice(start + 1);
        target.selectionStart = target.selectionEnd = start - 1;
        target.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const linePrefix = value.slice(lineStart, start);
      if (/^[ \t]*$/.test(linePrefix) && linePrefix.endsWith(EDITOR_INDENT)) {
        let col = 0;
        for (const ch of linePrefix) {
          col = ch === '\t' ? col + (EDITOR_INDENT.length - (col % EDITOR_INDENT.length)) : col + 1;
        }
        if (col % EDITOR_INDENT.length === 0) {
          e.preventDefault();
          target.value = value.slice(0, start - EDITOR_INDENT.length) + value.slice(start);
          target.selectionStart = target.selectionEnd = start - EDITOR_INDENT.length;
          target.dispatchEvent(new Event('input', { bubbles: true }));
          return true;
        }
      }
    }

    if (start === end && value[start] === e.key && (e.key === ')' || e.key === ']' || e.key === '}' || e.key === '"' || e.key === "'")) {
      e.preventDefault();
      target.selectionStart = target.selectionEnd = start + 1;
      return true;
    }

    const closer = EDITOR_PAIRS[e.key];
    if (closer) {
      e.preventDefault();
      if (start !== end) {
        const selected = value.slice(start, end);
        target.value = value.slice(0, start) + e.key + selected + closer + value.slice(end);
        target.selectionStart = start + 1;
        target.selectionEnd = start + 1 + selected.length;
      } else {
        target.value = value.slice(0, start) + e.key + closer + value.slice(end);
        target.selectionStart = target.selectionEnd = start + 1;
      }
      target.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }

    if (e.key === 'Enter' && start === end) {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const before = value.slice(lineStart, start);
      const indentMatch = before.match(/^[ \t]*/);
      const indent = indentMatch ? indentMatch[0] : '';
      const trimmed = before.replace(/[ \t]+$/, '');
      const opener = trimmed.slice(-1);
      const nextChar = value[start];
      let insert = '\n' + indent;
      let caretOffset = 1 + indent.length;
      if (opener === '{') {
        if (nextChar === '}') {
          insert = '\n' + indent + EDITOR_INDENT + '\n' + indent;
          caretOffset = 1 + indent.length + EDITOR_INDENT.length;
        } else {
          insert = '\n' + indent + EDITOR_INDENT;
          caretOffset = insert.length;
        }
      } else if ((opener === '(' || opener === '[') && nextChar === EDITOR_PAIRS[opener]) {
        insert = '\n' + indent + EDITOR_INDENT + '\n' + indent;
        caretOffset = 1 + indent.length + EDITOR_INDENT.length;
      }
      e.preventDefault();
      target.value = value.slice(0, start) + insert + value.slice(start);
      target.selectionStart = target.selectionEnd = start + caretOffset;
      target.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }
    return false;
  }

  function renderMachine(problemId) {
    const found = findMachineProblem(problemId) || allMachineProblems()[0];
    if (!found) { view.innerHTML = '<div class="paper empty-state"><strong>机考预测卷尚未加载</strong></div>'; return; }
    const set = found.set;
    const p = found.problem;
    const setTabs = machineSets().map((x, i) => {
      const first = (x.problems || [])[0];
      return `<a class="set-tab ${x.id === set.id ? 'active' : ''}" href="${first ? '#/machine/' + first.id : '#/machine'}">${esc(x.label || ('机考卷 ' + String.fromCharCode(65 + i)))}</a>`;
    }).join('');
    const tabs = (set.problems || []).map((x) => `<a class="problem-tab ${x.id === p.id ? 'active' : ''}" href="#/machine/${x.id}"><span class="pt-id">${x.num}</span><span>${esc(x.title)}</span><span class="pt-score">${x.score}分</span></a>`).join('');
    const blocks = renderBlocks(p.blocks, { id: p.id, hintDetails: true }).html;
    const sampleItems = p.samples || [];
    const samples = sampleItems.map((s, i) => `<div class="sample-case">
      <div class="sample-case-title">样例 ${i + 1}${s.note ? ` · ${inline(s.note)}` : ''}</div>
      <div class="sample-grid">
        ${sampleBlockHtml(s.file ? '文件 ' + s.file : '输入', s.input || '')}
        ${sampleBlockHtml('输出', s.output || '')}
      </div>
    </div>`).join('');
    const userCode = (state.machine.code && state.machine.code[p.id]) || p.starter || '';
    const gutterLines = userCode.split('\n').map((_, i) => i + 1).join('\n') + '\n';
    document.title = `${p.num} ${p.title} · 机考预测`;
    view.innerHTML = `<div class="page">
      <div class="paper">
        <div class="set-tabs">${setTabs}</div>
        <div class="exam-head">
          <div>
            <div class="eyebrow">Machine prediction</div>
            <h1 class="exam-title">${esc(set.title)}</h1>
            <p class="exam-note">${inline(set.note)}</p>
            <div class="exam-meta-row"><span class="chip">${set.minutes} 分钟</span><span class="chip">满分 ${set.total}</span><span class="chip hot">${esc(set.confidence)}</span></div>
          </div>
        </div>
        <div class="callout warn"><div class="callout-title">机考规则</div><ul>${(set.rules || []).map((r) => `<li>${inline(r)}</li>`).join('')}</ul></div>
        <div class="machine-layout" style="margin-top:18px">
          <div class="problem-nav">${tabs}</div>
          <div class="problem-detail">
            <div class="problem-head">
              <div><span class="chip teal">${esc(p.num)} · ${p.score} 分</span> <span class="hover-pop"><button class="chip hover-trigger" type="button" aria-describedby="head-diff-${esc(p.id)}">难度</button><span class="hover-panel diff-panel" id="head-diff-${esc(p.id)}" role="tooltip">${esc(p.difficulty)}</span></span></div>
              <span class="hover-pop"><button class="chip hover-trigger" type="button" aria-describedby="head-tags-${esc(p.id)}">算法标签</button><span class="hover-panel tag-panel" id="head-tags-${esc(p.id)}" role="tooltip"><span class="chip-row">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</span></span></span>
            </div>
            <h2 class="problem-title" style="margin-top:10px">${esc(p.title)}</h2>
            <div class="prose problem-desc">${blocks}</div>
            <div class="samples-title" style="margin-top:16px;font-weight:700;font-size:.86rem;color:var(--ink)">测试样例</div>
            ${samples}
            <div class="samples-note">提交后共 ${p.testCount || 10} 组测试点；以上为 ${sampleItems.length} 组代表样例。</div>
            <div class="editor-card">
              <div class="editor-bar"><span class="lang-label">C11</span><span>main.c</span><span class="editor-hint">Tab 缩进 · Ctrl+Enter 运行样例</span></div>
              <div class="editor-wrap">
                <pre class="editor-gutter" id="editorGutter">${esc(gutterLines)}</pre>
                <div class="editor-surface">
                  <pre class="editor-highlight" id="editorHighlight" aria-hidden="true">${highlightC(userCode)}</pre>
                  <textarea class="editor" id="codeEditor" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" wrap="off" aria-label="C 语言代码编辑器">${esc(userCode)}</textarea>
                </div>
              </div>
            </div>
            <div class="judge-actions">
              <button class="btn small teal" type="button" id="runSampleBtn" data-judge="sample">运行样例</button>
              <button class="btn small primary" type="button" id="submitCodeBtn" data-judge="submit">提交</button>
              <button class="btn small ghost" type="button" data-toggle-solution>查看参考代码</button>
              <button class="btn small ghost" type="button" data-reset-code>重置代码</button>
              ${judgeServiceHtml()}
            </div>
            <div class="judge-output" id="judgeOutput"></div>
            <div class="solution" id="solutionPanel">
              <div class="callout tip"><div class="callout-title">思路</div><p>${inline(p.reference || '')}</p></div>
              ${codeBlock('参考代码', p.referenceCode || '')}
              ${machineExtraSolutions(p.id).map((item, i) => `${item.note ? `<div class="callout tip"><div class="callout-title">${esc(item.noteTitle || '另一种思路')}</div><p>${inline(item.note)}</p></div>` : ''}${codeBlock(item.label || `参考代码 ${i + 2}`, item.code || '')}`).join('')}
            </div>
            <p class="problem-footnote">首次使用静态判题器可能需要等待 20–60 秒。</p>
          </div>
        </div>
      </div>
    </div>`;
    renderRailMachine(p, set);
    updateGutter(document.getElementById('codeEditor'), document.getElementById('editorGutter'));
    checkJudgeService();
    setLastRoute(`#/machine/${p.id}`);
    state.machine.current = p.id;
    saveState();
  }

  function verdictType(v) {
    if (v.pass) return 'AC';
    if (v.mle) return 'MLE';
    if (v.timedOut) return 'TLE';
    if (v.exitCode !== 0 && v.exitCode !== null) return 'RE';
    return 'WA';
  }

  function verdictHtml(v) {
    const label = v.sample ? `样例 ${v.index + 1}` : `测试点 ${v.index + 1}`;
    const kind = verdictType(v);
    let detail = '';
    if (kind === 'TLE') detail += '<div><strong>运行超时</strong>，请检查循环或输入是否读到结束。</div>';
    if (kind === 'MLE') detail += '<div><strong>内存超限</strong>，请检查数组和动态分配的大小。</div>';
    if (kind === 'RE') detail += `<div>程序退出码：${v.exitCode}${v.stderr ? '（stderr 有输出）' : ''}</div>`;
    if (!v.pass && v.expected !== undefined) {
      detail += `<pre>期望输出：\n${esc(v.expected)}\n实际输出：\n${esc(v.actual || '')}</pre>`;
      if (v.input) detail += `<pre>输入：\n${esc(v.input)}</pre>`;
      if (v.stderr) detail += `<pre>stderr：\n${esc(v.stderr)}</pre>`;
    } else if (v.sample && v.input) {
      detail += `<pre>输入：\n${esc(v.input)}\n输出：\n${esc(v.actual || '')}</pre>`;
    }
    if (v.files) {
      for (const [name, f] of Object.entries(v.files)) {
        if (!f.pass) detail += `<pre>文件 ${esc(name)} 不正确\n期望：\n${esc(f.expected || '')}\n实际：\n${esc(f.actual || '')}</pre>`;
        else if (v.sample) detail += `<div>文件 ${esc(name)} 检查通过</div>`;
      }
    }
    return `<div class="verdict ${v.pass ? 'pass' : 'fail'} v-${kind.toLowerCase()}"><span class="v-badge ${kind.toLowerCase()}">${kind}</span><div><strong>${label}</strong> <span style="color:var(--muted)">${v.timeMs} ms</span>${detail}</div></div>`;
  }

  function showJudgeResult(j, mode) {
    const out = document.getElementById('judgeOutput');
    if (!out) return;
    out.classList.add('show');
    if (!j) {
      out.innerHTML = `<div class="compile-error">判题服务没有返回结果。</div>`;
      return;
    }
    if (j.compileError) {
      out.innerHTML = `<div class="judge-summary"><strong>编译错误</strong><span class="v-badge ce">CE</span>${j.static ? '<span class="chip">浏览器内判题</span>' : ''}</div><div class="compile-error">${esc(j.compileOutput || '')}</div>`;
      return;
    }
    if (!j.ok && j.error) {
      out.innerHTML = `<div class="compile-error">${esc(j.error)}</div>`;
      return;
    }
    if (j.ok === false) {
      out.innerHTML = `<div class="compile-error">${esc(j.error || '判题失败')}</div>`;
      return;
    }
    const verdicts = j.verdicts || [];
    const summary = `<div class="judge-summary"><strong>${j.passed === j.total ? '全部通过' : '还有未通过'}</strong><span class="chip ${j.passed === j.total ? 'teal' : 'hot'}">${j.passed} / ${j.total}</span><span class="chip">${mode === 'sample' ? '仅样例' : '全部测试点'}</span>${j.static ? '<span class="chip">浏览器内判题</span>' : ''}</div>`;
    out.innerHTML = summary + verdicts.map(verdictHtml).join('');
  }

  async function judgeCode(mode) {
    if (judgeBusy) return;
    if (!judgeAvailable) {
      const out = document.getElementById('judgeOutput');
      if (out) {
        out.classList.add('show');
        out.innerHTML = '<div class="compile-error">当前环境未启用判题服务。请通过本地服务器或静态托管访问；题面与参考代码仍可正常查看。</div>';
      }
      return;
    }
    const p = currentMachineProblem();
    const editor = document.getElementById('codeEditor');
    if (!p || !editor) return;
    const code = editor.value;
    const out = document.getElementById('judgeOutput');
    if (!code.trim()) {
      if (out) {
        out.classList.add('show');
        out.innerHTML = '<div class="compile-error">请先填写代码。</div>';
      }
      return;
    }
    state.machine.code[p.id] = code;
    saveState();
    if (out) {
      const loadingStatic = judgeMode === 'static' && !staticJudgeLoaded;
      const initialStatus = loadingStatic ? '正在加载静态判题器…' : (mode === 'sample' ? '正在运行样例…' : '正在提交…');
      out.classList.add('show');
      out.innerHTML = `<div class="judge-summary"><strong>${initialStatus}</strong>${loadingStatic ? '<span class="chip">首次加载，可能需要 20–60 秒</span>' : (judgeMode === 'static' ? '<span class="chip">浏览器内判题</span>' : '')}</div>`;
    }
    judgeBusy = true;
    const btns = [document.getElementById('runSampleBtn'), document.getElementById('submitCodeBtn')];
    btns.forEach((b) => { if (b) b.disabled = true; });
    try {
      if (judgeMode === 'static') {
        const j = await runStaticJudge(p, code, mode, out);
        showJudgeResult(j, mode);
        if (!j.compileError && j.ok) toast(`${mode === 'sample' ? '样例' : '判题'}：${j.passed}/${j.total} 通过`);
      } else {
        if (location.protocol === 'file:') throw new Error('请通过本地服务访问以启用判题');
        const r = await fetch('/api/judge', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ problemId: p.id, code, mode })
        });
        const j = await r.json();
        showJudgeResult(j, mode);
        if (!j.compileError && j.ok) toast(`${mode === 'sample' ? '样例' : '判题'}：${j.passed}/${j.total} 通过`);
      }
    } catch (e) {
      if (out) out.innerHTML = `<div class="compile-error">${esc(e.message)}</div>`;
    } finally {
      judgeBusy = false;
      setJudgeAvailability(judgeAvailable);
    }
  }

  function refreshWrittenScoreUI() {
    const panel = document.getElementById('writtenScorePanel');
    if (panel) panel.innerHTML = writtenScoreDetailHtml(writtenScoreInfo());
    if (routeState().name === 'written') renderRailWritten();
  }

  function refreshQuizUI(chapterId) {
    const section = document.querySelector('.quiz-wrap');
    const info = chapterMap.get(chapterId);
    if (!section || !info) return;
    section.outerHTML = renderQuizSection(info.c);
  }

  function currentCardInfo() {
    ensureCardOrder();
    const cards = allCards();
    const deck = cardDeckIds();
    if (!deck.length) return null;
    if (state.cards.index >= deck.length) state.cards.index = 0;
    const card = cards.find((c) => c.id === deck[state.cards.index]);
    return card ? { card, deck, cards } : null;
  }

  function render() {
    const route = routeState();
    if (route.name !== 'written' && writtenTimerId) {
      clearInterval(writtenTimerId);
      writtenTimerId = null;
    }
    closeMobileSidebar();
    closeTools();
    if (route.name === 'chapter') renderChapter(route.id);
    else if (route.name === 'written') renderWritten(route.setId);
    else if (route.name === 'machine') renderMachine(route.problemId);
    else if (route.name === 'cards') renderCards();
    else if (route.name === 'wrong') renderWrong();
    else if (route.name === 'resources') renderResources();
    else renderHome();
    buildTOC();
    updateTOCActive(route);
    updateTopNav(route);
    updateTopProgress();
    const pending = pendingSearchQuery;
    pendingSearchQuery = '';
    if (pending) applySearchHighlight(pending);
    else window.scrollTo(0, 0);
    if (route.name === 'chapter') schedulePageToc();
  }

  /* ---------- global interactions ---------- */
  function copyText(text) {
    const done = () => toast('已复制到剪贴板');
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) { toast('复制失败，请手动选择内容'); }
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(fallback);
    else fallback();
  }

  document.addEventListener('click', (e) => {
    const t = e.target;

    const scrollLink = t.closest('[data-scroll]');
    if (scrollLink) {
      e.preventDefault();
      if (toolsDrawer && toolsDrawer.contains(scrollLink)) closeTools();
      const target = document.getElementById(scrollLink.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const copyBtn = t.closest('.copy-btn');
    if (copyBtn) {
      const block = copyBtn.closest('.codeblock');
      const codeEl = block ? block.querySelector('code') : null;
      if (codeEl) {
        copyText(codeEl.textContent || '');
        return;
      }
      const sample = copyBtn.closest('.sample');
      const pre = sample ? sample.querySelector('pre') : null;
      if (pre) copyText(pre.textContent || '');
      return;
    }

    if (t.closest('#menuBtn')) { toggleMobileSidebar(); return; }
    if (t.closest('#mobileOverlay')) { closeMobileSidebar(); return; }
    if (t.closest('.toc-link')) { closeMobileSidebar(); return; }
    if (t.closest('#toolsBtn')) { openTools(); return; }
    if (t.closest('#toolsClose')) { closeTools(); return; }
    if (t.closest('#toolsOverlay')) { closeTools(); return; }
    if (t.closest('#rail a[href]')) { closeTools(); return; }
    if (t.closest('#themeBtn')) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(); saveState(); return;
    }
    if (t.closest('#fontPlus')) {
      state.fontScale = Math.min(1.35, Math.round((state.fontScale + 0.05) * 100) / 100);
      applyFontScale(); saveState(); return;
    }
    if (t.closest('#fontMinus')) {
      state.fontScale = Math.max(0.85, Math.round((state.fontScale - 0.05) * 100) / 100);
      applyFontScale(); saveState(); return;
    }
    if (t.closest('#searchBtn')) { openSearch(); return; }
    if (t.closest('#searchClose')) { closeSearch(); return; }
    if (searchModal && t === searchModal) { closeSearch(); return; }

    const sr = t.closest('.search-result');
    if (sr) { searchGo(sr.dataset.route, sr.dataset.query || ''); return; }

    const nextLink = t.closest('.next-chapter[data-mark-read]');
    if (nextLink) {
      state.read[nextLink.dataset.markRead] = true;
      saveState();
      buildTOC();
      updateTopProgress();
      return;
    }
    const removeBtn = t.closest('[data-remove-wrong]');
    if (removeBtn) {
      removeWrong(removeBtn.dataset.removeWrong);
      renderWrong();
      buildTOC();
      return;
    }
    const quizOpt = t.closest('[data-qid][data-opt]');
    if (quizOpt) {
      const cid = quizOpt.dataset.cid;
      const qid = quizOpt.dataset.qid;
      const info = chapterMap.get(cid);
      const q = info && (info.c.quiz || []).find((x) => x.id === qid);
      if (!q) return;
      const rec = quizRecord(q);
      if (rec.checked) return;
      const i = Number(quizOpt.dataset.opt);
      if (q.type === 'single') rec.selected = i;
      else if (q.type === 'multi') {
        if (!Array.isArray(rec.selected)) rec.selected = [];
        const pos = rec.selected.indexOf(i);
        if (pos >= 0) rec.selected.splice(pos, 1); else rec.selected.push(i);
      }
      saveState();
      refreshQuizUI(cid);
      return;
    }
    const quizCheck = t.closest('.quiz-check');
    if (quizCheck) {
      const cid = quizCheck.dataset.cid;
      const qid = quizCheck.dataset.qid;
      const info = chapterMap.get(cid);
      const q = info && (info.c.quiz || []).find((x) => x.id === qid);
      if (!q) return;
      const rec = quizRecord(q);
      rec.checked = true;
      rec.correct = quizCorrect(q, rec);
      if (rec.correct) removeWrong(`quiz:${cid}:${qid}`);
      else recordWrong('quiz', cid, qid);
      saveState();
      refreshQuizUI(cid);
      return;
    }
    const resetQuiz = t.closest('[data-reset-quiz]');
    if (resetQuiz) {
      const cid = resetQuiz.dataset.resetQuiz;
      const info = chapterMap.get(cid);
      if (info) {
        (info.c.quiz || []).forEach((q) => { delete state.quiz[q.id]; });
        state.wrong = state.wrong.filter((w) => !(w.kind === 'quiz' && w.chapterId === cid));
        saveState();
        refreshQuizUI(cid);
      }
      return;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('input[data-check]')) {
      state.checklist[t.dataset.check] = t.checked;
      saveState();
    }
  });

  view.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-fill]')) {
      const qid = t.dataset.fill;
      let rec = state.quiz[qid];
      if (!rec) rec = state.quiz[qid] = { selected: [], value: '', checked: false, correct: false };
      rec.value = t.value;
      saveState();
    } else if (t.matches('[data-winput]')) {
      W().answers[t.dataset.winput] = t.value;
      saveState();
    } else if (t.matches('[data-wblank]')) {
      const qid = t.dataset.wqid;
      let obj = W().answers[qid];
      if (!obj || typeof obj !== 'object') obj = W().answers[qid] = {};
      obj[t.dataset.wblank] = t.value;
      saveState();
    } else if (t.matches('[data-wessay]')) {
      W().answers[t.dataset.wessay] = t.value;
      saveState();
    } else if (t.matches('[data-self-qid]')) {
      W().self[t.dataset.selfQid] = Number(t.value) || 0;
      saveState();
      refreshWrittenScoreUI();
    } else if (t.id === 'codeEditor') {
      const p = currentMachineProblem();
      if (p) {
        state.machine.code[p.id] = t.value;
        saveState();
        updateGutter(t, document.getElementById('editorGutter'));
      }
    }
  });

  const searchInputEl = document.getElementById('searchInput');
  if (searchInputEl) {
    searchInputEl.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderSearchResults(searchInputEl.value), 90);
    });
    searchInputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = searchResults.querySelector('.search-result');
        if (first) { e.preventDefault(); searchGo(first.dataset.route, first.dataset.query || ''); }
      }
    });
  }

  document.addEventListener('click', (e) => {
    const t = e.target;

    /* written */
    const wopt = t.closest('[data-wopt]');
    if (wopt) {
      const found = findWrittenQuestion(wopt.dataset.wqid);
      if (!found) return;
      const q = found.q;
      const i = Number(wopt.dataset.wopt);
      if (q.type === 'single') W().answers[q.id] = i;
      else if (q.type === 'multi') {
        let a = W().answers[q.id];
        if (!Array.isArray(a)) a = [];
        const pos = a.indexOf(i);
        if (pos >= 0) a.splice(pos, 1); else a.push(i);
        W().answers[q.id] = a;
      }
      saveState();
      const card = wopt.closest('.q-card');
      if (card && q.type === 'single') {
        $$('.opt', card).forEach((b) => b.classList.remove('selected'));
        wopt.classList.add('selected');
      } else {
        wopt.classList.toggle('selected');
      }
      return;
    }
    if (t.closest('[data-written-start]')) { startWrittenTimer(); return; }
    if (t.closest('[data-written-pause]')) { pauseWrittenTimer(); return; }
    if (t.closest('[data-written-reset-timer]')) { resetWrittenTimer(); return; }
    if (t.closest('[data-written-submit]')) {
      if (window.confirm('交卷后将显示参考答案；选择题、填空题（含程序填空）和读程序题自动判分，画流程图题需自评。确认交卷？')) submitWritten();
      return;
    }
    if (t.closest('[data-written-reset-answers]')) {
      if (!window.confirm('确定清空本卷答案并重新作答？')) return;
      state.writtenBySet[activeWrittenSetId] = { answers: {}, submitted: false, self: {}, remaining: 7200, timerRunning: false };
      state.wrong = state.wrong.filter((w) => w.kind !== 'written');
      if (writtenTimerId) { clearInterval(writtenTimerId); writtenTimerId = null; }
      saveState();
      render();
      return;
    }

    /* flashcards */
    if (t.closest('[data-card-next]')) {
      const info = currentCardInfo();
      if (info) { state.cards.index = (state.cards.index + 1) % info.deck.length; saveState(); renderCards(); }
      return;
    }
    if (t.closest('[data-card-prev]')) {
      const info = currentCardInfo();
      if (info) { state.cards.index = (state.cards.index - 1 + info.deck.length) % info.deck.length; saveState(); renderCards(); }
      return;
    }
    if (t.closest('[data-cards-shuffle]')) {
      const ids = allCards().map((c) => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      state.cards.order = ids; state.cards.index = 0; saveState(); renderCards(); return;
    }
    if (t.closest('[data-cards-reset]')) {
      state.cards.known = []; state.cards.index = 0; saveState(); renderCards(); return;
    }
    if (t.closest('[data-cards-all]')) {
      state.cards.onlyUnknown = false; state.cards.index = 0; saveState(); renderCards(); return;
    }
    if (t.closest('[data-card-known]') || t.closest('[data-card-unknown]')) {
      const info = currentCardInfo();
      if (!info) return;
      const known = new Set(state.cards.known || []);
      const markKnown = !!t.closest('[data-card-known]');
      if (markKnown) known.add(info.card.id); else known.delete(info.card.id);
      state.cards.known = Array.from(known);
      if (markKnown && state.cards.onlyUnknown) {
        // 当前卡片从“未掌握”牌堆中移除；停留在同一位置即可看到下一张。
      } else {
        state.cards.index = (state.cards.index + 1) % Math.max(1, info.deck.length);
      }
      saveState(); renderCards(); return;
    }
    const flip = t.closest('.flashcard');
    if (flip) { flip.classList.toggle('flipped'); return; }

    /* machine */
    if (t.closest('[data-judge]')) { judgeCode(t.closest('[data-judge]').dataset.judge); return; }
    if (t.closest('[data-toggle-solution]')) {
      const panel = document.getElementById('solutionPanel');
      if (panel) {
        panel.classList.toggle('show');
        if (panel.classList.contains('show')) panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
      return;
    }
    if (t.closest('[data-reset-code]')) {
      const p = currentMachineProblem();
      if (!p) return;
      state.machine.code[p.id] = p.starter || '';
      saveState();
      renderMachine(p.id);
      toast('已恢复初始代码');
      return;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'onlyUnknown') {
      state.cards.onlyUnknown = e.target.checked;
      state.cards.index = 0;
      saveState();
      renderCards();
    }
  });

  document.addEventListener('keydown', (e) => {
    const target = e.target;
    const typing = target && target.closest && target.closest('input, textarea, select');

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.hidden) openSearch(); else closeSearch();
      return;
    }
    if (e.key === 'Escape') {
      if (!searchModal.hidden) closeSearch();
      if (toolsDrawer && toolsDrawer.classList.contains('open')) closeTools();
      closeMobileSidebar();
      return;
    }
    if (target && target.id === 'codeEditor' && handleCodeEditorKeydown(e, target)) return;
    if (!typing && (!target || !target.closest || !target.closest('.flashcard'))) {
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && routeState().name === 'chapter' && searchModal.hidden) {
        const info = chapterMap.get(routeState().id);
        if (info) {
          const next = chapters[info.i + (e.key === 'ArrowRight' ? 1 : -1)];
          if (next) { e.preventDefault(); go(`#/chapter/${next.id}`); }
        }
        return;
      }
    }
    if (!typing && target && target.closest && target.closest('.flashcard') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      target.closest('.flashcard').classList.toggle('flipped');
      return;
    }
  });

  document.addEventListener('scroll', (e) => {
    const t = e.target;
    if (t && t.id === 'codeEditor') syncEditorScroll(t);
  }, true);
  window.addEventListener('scroll', schedulePageToc, { passive: true });
  window.addEventListener('resize', schedulePageToc);

  function init() {
    applyTheme();
    applyFontScale();
    buildTOC();
    updateTopProgress();
    window.addEventListener('hashchange', render);
    if (!location.hash) history.replaceState(null, '', '#/home');
    render();
  }
  init();
})();
