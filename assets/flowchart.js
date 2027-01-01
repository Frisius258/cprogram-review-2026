/* 可拖动节点的程序流程图编辑器。状态由调用方通过 onChange(qid, flow) 保存。 */
(function () {
  'use strict';

  const TYPES = {
    start: { label: '开始', w: 136, h: 48 },
    end: { label: '结束', w: 136, h: 48 },
    io: { label: '输入/输出', w: 156, h: 56 },
    process: { label: '处理', w: 156, h: 56 },
    decision: { label: '条件？', w: 164, h: 88 }
  };
  const TYPE_ORDER = ['start', 'end', 'io', 'process', 'decision'];
  const CANVAS_HEIGHT = 560;
  const states = new Map();

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function validType(type) {
    return Object.prototype.hasOwnProperty.call(TYPES, type) ? type : 'process';
  }

  function defaultState() {
    return { nodes: [], edges: [], nextId: 1 };
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.nodes)) return defaultState();
    const nodes = [];
    const seenNodes = new Set();
    raw.nodes.forEach((n) => {
      if (!n || !n.id || seenNodes.has(String(n.id))) return;
      const id = String(n.id);
      const type = validType(n.type);
      seenNodes.add(id);
      nodes.push({
        id,
        type,
        x: Math.max(0, Number(n.x) || 0),
        y: Math.max(0, Number(n.y) || 0),
        text: String(n.text == null ? TYPES[type].label : n.text)
      });
    });
    const edges = [];
    const seenEdges = new Set();
    (Array.isArray(raw.edges) ? raw.edges : []).forEach((e) => {
      if (!e || !seenNodes.has(String(e.from)) || !seenNodes.has(String(e.to))) return;
      const from = String(e.from), to = String(e.to);
      let port = String(e.fromPort || 'out');
      const fromType = nodes.find((n) => n.id === from).type;
      if (fromType === 'decision') port = port === 'no' ? 'no' : 'yes';
      else port = 'out';
      const key = from + '|' + port + '|' + to;
      if (seenEdges.has(key)) return;
      seenEdges.add(key);
      const via = [];
      if (Array.isArray(e.via)) {
        e.via.forEach((p) => {
          if (!p) return;
          const x = Number(p.x), y = Number(p.y);
          if (!Number.isFinite(x) || !Number.isFinite(y)) return;
          via.push({ x: Math.max(0, x), y: clamp(y, 0, CANVAS_HEIGHT) });
        });
      }
      const edge = { id: String(e.id || ('e' + (edges.length + 1))), from, fromPort: port, to };
      if (via.length) edge.via = via;
      edges.push(edge);
    });
    let nextId = Number(raw.nextId) || 1;
    for (const x of [...nodes.map((n) => n.id), ...edges.map((e) => e.id)]) {
      const m = /^[ne](\d+)$/.exec(x);
      if (m) nextId = Math.max(nextId, Number(m[1]) + 1);
    }
    return { nodes, edges, nextId };
  }

  function shapeSvg(type) {
    const t = validType(type);
    if (t === 'start' || t === 'end') {
      return '<rect class="shape-bg" x="1.5" y="1.5" width="97" height="61" rx="30.5"/>';
    }
    if (t === 'io') {
      return '<polygon class="shape-bg" points="14,1.5 98.5,1.5 86,62.5 1.5,62.5"/>';
    }
    if (t === 'decision') {
      return '<polygon class="shape-bg" points="50,1.5 98.5,32 50,62.5 1.5,32"/>';
    }
    return '<rect class="shape-bg" x="1.5" y="1.5" width="97" height="61" rx="15"/>';
  }

  function nodeHtml(n, readOnly) {
    const type = validType(n.type);
    const w = TYPES[type].w;
    const h = TYPES[type].h;
    let title = '点击下方圆点开始连线，连线时点击画布空白处可添加拐点；点击文字编辑；按住拖动移动';
    if (type === 'start') title = '点击下方圆点开始连线；点击文字编辑；按住拖动移动';
    else if (type === 'end') title = '上方圆点为连线入口；点击文字编辑；按住拖动移动';
    else if (type === 'decision') title = '点击左右圆点分别开始“是/否”分支连线；连线时点击画布空白处可添加拐点；点击文字编辑；按住拖动移动';
    const dots = [];
    if (!readOnly) {
      if (type !== 'start') dots.push('<span class="flow-connect in" data-flow-in="in" title="连线从这里进入"></span>');
      if (type === 'decision') {
        dots.push('<span class="flow-connect" data-flow-connect="yes" title="从“是”分支开始连线"></span>');
        dots.push('<span class="flow-connect" data-flow-connect="no" title="从“否”分支开始连线"></span>');
      } else if (type !== 'end') {
        dots.push('<span class="flow-connect" data-flow-connect="out" title="点击圆点开始连线"></span>');
      }
    }
    return `<div class="flow-node type-${type}" data-flow-node="${esc(n.id)}" title="${title}" style="left:${n.x}px;top:${n.y}px;width:${w}px;height:${h}px">
      <svg class="flow-shape" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">${shapeSvg(type)}</svg>
      ${readOnly ? '' : `<button type="button" class="flow-del" data-flow-del="${esc(n.id)}" title="删除节点">×</button>`}
      <div class="flow-text" contenteditable="${readOnly ? 'false' : 'plaintext-only'}" spellcheck="false" data-flow-text="${esc(n.id)}">${esc(n.text)}</div>
      ${dots.join('')}
    </div>`;
  }

  function paletteHtml(readOnly) {
    if (readOnly) return '';
    return `<div class="flow-toolbar">
      <div class="flow-palette" aria-label="添加流程图模块">
        ${TYPE_ORDER.map((type) => `<button type="button" class="flow-add" draggable="true" data-flow-add="${type}" title="点击添加；也可以拖到画布">${esc(TYPES[type].label)}</button>`).join('')}
      </div>
      <button type="button" class="flow-clear" data-flow-clear title="清空流程图">清空</button>
    </div>`;
  }

  function editorBody(qid, state, readOnly) {
    const safeId = String(qid).replace(/[^A-Za-z0-9_-]/g, '_');
    const markerId = 'flow-arrow-' + safeId;
    return `${paletteHtml(readOnly)}
      <div class="flow-canvas" data-flow-canvas>
        <svg class="flow-svg" aria-hidden="true">
          <defs><marker id="${markerId}" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#1f6f78"/></marker></defs>
        </svg>
        ${state.nodes.map((n) => nodeHtml(n, readOnly)).join('')}
      </div>
      ${readOnly ? '' : '<div class="flow-hint">点击上方模块添加节点；点击节点文字编辑内容，按住节点拖动；点击节点下方的圆点开始连线，在画布空白处点击可添加拐点（可多次），最后点击变色的可进入节点完成连接（判断节点左右圆点分别为“是/否”分支）；有拐点的连线自动按直角走线；点击连线可删除。</div>'}`;
  }

  function markerIdFor(qid) {
    return 'flow-arrow-' + String(qid).replace(/[^A-Za-z0-9_-]/g, '_');
  }

  function portPoint(n, port, direction) {
    const w = TYPES[validType(n.type)].w;
    const h = TYPES[validType(n.type)].h;
    if (direction === 'in') return { x: n.x + w / 2, y: n.y };
    if (port === 'yes') return { x: n.x, y: n.y + h / 2 };
    if (port === 'no') return { x: n.x + w, y: n.y + h / 2 };
    return { x: n.x + w / 2, y: n.y + h };
  }

  function edgePath(s, t) {
    const dy = Math.max(28, Math.abs(t.y - s.y) * 0.45);
    const c1y = s.y + (t.y >= s.y ? dy : -dy);
    const c2y = t.y - (t.y >= s.y ? dy : -dy);
    return {
      d: `M ${s.x} ${s.y} C ${s.x} ${c1y}, ${t.x} ${c2y}, ${t.x} ${t.y}`,
      labelX: (s.x + 3 * s.x + 3 * t.x + t.x) / 8,
      labelY: (s.y + 3 * c1y + 3 * c2y + t.y) / 8
    };
  }

  function samePoint(a, b) {
    return Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5;
  }

  function simplifyOrtho(points) {
    const out = [];
    points.forEach((p) => {
      if (!out.length || !samePoint(out[out.length - 1], p)) out.push(p);
    });
    for (let i = out.length - 2; i > 0; i--) {
      const a = out[i - 1], b = out[i], c = out[i + 1];
      const sameX = Math.abs(a.x - b.x) < 0.5 && Math.abs(b.x - c.x) < 0.5;
      const sameY = Math.abs(a.y - b.y) < 0.5 && Math.abs(b.y - c.y) < 0.5;
      if (sameX || sameY) {
        out.splice(i, 1);
        i--;
      }
    }
    return out;
  }

  function orthoRoute(s, t, via, fromPort) {
    const raw = [];
    const push = (p) => {
      if (!raw.length || !samePoint(raw[raw.length - 1], p)) raw.push(p);
    };
    push(s);
    let cur = s;
    via.forEach((w, i) => {
      if (i === 0 && (fromPort === 'yes' || fromPort === 'no')) {
        push({ x: w.x, y: cur.y });
      } else {
        push({ x: cur.x, y: w.y });
      }
      push(w);
      cur = w;
    });
    if (Math.abs(cur.x - t.x) < 0.5) {
      push(t);
    } else {
      let midY = (cur.y + t.y) / 2;
      if (Math.abs(cur.y - t.y) < 0.5) midY = t.y - 24;
      if (midY < 0) midY = t.y + 24;
      push({ x: cur.x, y: midY });
      push({ x: t.x, y: midY });
      push(t);
    }
    const points = simplifyOrtho(raw);
    const first = points.length > 1 ? points[1] : s;
    const dx = first.x - s.x, dy = first.y - s.y;
    const len = Math.hypot(dx, dy);
    const lead = len > 0.5 ? Math.min(24, len / 2) : 0;
    return {
      points,
      d: points.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' '),
      labelX: s.x + (len > 0.5 ? dx / len * lead : 0),
      labelY: s.y + (len > 0.5 ? dy / len * lead : 0)
    };
  }

  function layout(editor, qid, state, readOnly) {
    const svg = editor.querySelector('.flow-svg');
    if (!svg) return;
    svg.querySelectorAll('.flow-edge, .flow-edge-label, .flow-temp, .flow-via').forEach((el) => el.remove());
    const markerId = markerIdFor(qid);
    const byId = new Map(state.nodes.map((n) => [n.id, n]));
    for (const e of state.edges) {
      const from = byId.get(e.from);
      const to = byId.get(e.to);
      if (!from || !to) continue;
      const s = portPoint(from, e.fromPort, 'out');
      const t = portPoint(to, 'in', 'in');
      const via = Array.isArray(e.via) ? e.via : [];
      const geo = via.length ? orthoRoute(s, t, via, e.fromPort) : edgePath(s, t);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'flow-edge');
      path.setAttribute('data-flow-edge', e.id);
      path.setAttribute('d', geo.d);
      path.setAttribute('marker-end', `url(#${markerId})`);
      path.setAttribute('vector-effect', 'non-scaling-stroke');
      if (!readOnly) path.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'title')).textContent = '点击删除连线';
      svg.appendChild(path);
      if (e.fromPort === 'yes' || e.fromPort === 'no') {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('class', 'flow-edge-label');
        text.setAttribute('x', geo.labelX);
        text.setAttribute('y', geo.labelY);
        text.textContent = e.fromPort === 'yes' ? '是' : '否';
        svg.appendChild(text);
      }
      if (!readOnly) {
        via.forEach((p) => {
          const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          dot.setAttribute('class', 'flow-via');
          dot.setAttribute('cx', p.x);
          dot.setAttribute('cy', p.y);
          dot.setAttribute('r', '3.5');
          svg.appendChild(dot);
        });
      }
    }
  }

  function render(q, raw, readOnly) {
    const state = normalizeState(raw);
    states.set(q.id, state);
    const safeId = String(q.id).replace(/[^A-Za-z0-9_-]/g, '_');
    return `<div class="flow-editor" data-flow-qid="${esc(q.id)}" data-flow-readonly="${readOnly ? '1' : '0'}" data-flow-marker="${esc(safeId)}">${editorBody(q.id, state, readOnly)}</div>`;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function setupEditor(editor, onChange) {
    const qid = editor.dataset.flowQid;
    const readOnly = editor.dataset.flowReadonly === '1';
    if (!states.has(qid)) states.set(qid, defaultState());
    const state = states.get(qid);
    const commit = () => onChange(qid, state);
    const rerender = () => {
      cancelPending();
      editor.innerHTML = editorBody(qid, state, readOnly);
      layout(editor, qid, state, readOnly);
    };
    const canvasRect = () => editor.querySelector('.flow-canvas').getBoundingClientRect();
    let pending = null;

    function cancelPending() {
      if (!pending) return;
      window.removeEventListener('pointermove', pending.onMove);
      window.removeEventListener('pointerdown', pending.onDown, true);
      window.removeEventListener('keydown', pending.onKey);
      if (pending.temp && pending.temp.parentNode) pending.temp.remove();
      editor.querySelectorAll('.flow-temp-via').forEach((el) => el.remove());
      if (pending.sourceEl) pending.sourceEl.classList.remove('flow-source');
      editor.querySelectorAll('.flow-target').forEach((el) => el.classList.remove('flow-target'));
      editor.classList.remove('flow-connecting');
      pending = null;
    }

    function focusText(el, x, y) {
      el.focus({ preventScroll: true });
      let range = null;
      if (typeof document.caretRangeFromPoint === 'function') {
        const r = document.caretRangeFromPoint(x, y);
        if (r && el.contains(r.startContainer)) range = r;
      } else if (typeof document.caretPositionFromPoint === 'function') {
        const pos = document.caretPositionFromPoint(x, y);
        if (pos && el.contains(pos.offsetNode)) {
          range = document.createRange();
          range.setStart(pos.offsetNode, pos.offset);
          range.collapse(true);
        }
      }
      if (!range) {
        range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
      }
      const sel = window.getSelection();
      if (sel) { sel.removeAllRanges(); sel.addRange(range); }
    }

    function finishConnection(targetId) {
      if (!pending) return;
      const source = state.nodes.find((n) => n.id === pending.sourceId);
      const target = state.nodes.find((n) => n.id === targetId);
      if (!source || !target || target.id === source.id || target.type === 'start' || source.type === 'end') {
        cancelPending();
        return;
      }
      const fromPort = pending.fromPort;
      if (!state.edges.some((e) => e.from === source.id && e.fromPort === fromPort && e.to === target.id)) {
        const edge = { id: 'e' + state.nextId++, from: source.id, fromPort, to: target.id };
        if (pending.via.length) {
          edge.via = pending.via.map((p) => ({
            x: Math.round(p.x * 10) / 10,
            y: Math.round(p.y * 10) / 10
          }));
        }
        state.edges.push(edge);
        commit();
      }
      cancelPending();
      layout(editor, qid, state, readOnly);
    }

    function startConnection(node, fromPort, event) {
      cancelPending();
      const svg = editor.querySelector('.flow-svg');
      if (!svg) return;
      const temp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      temp.setAttribute('class', 'flow-temp');
      temp.setAttribute('marker-end', `url(#${markerIdFor(qid)})`);
      svg.appendChild(temp);
      const update = (ev) => {
        const rect = canvasRect();
        const s = portPoint(node, fromPort, 'out');
        const cursor = { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
        const geo = pending && pending.via.length
          ? orthoRoute(s, cursor, pending.via, fromPort)
          : edgePath(s, cursor);
        temp.setAttribute('d', geo.d);
      };
      const onMove = (ev) => update(ev);
      const onDown = (ev) => { if (!editor.contains(ev.target)) cancelPending(); };
      const onKey = (ev) => { if (ev.key === 'Escape') cancelPending(); };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerdown', onDown, true);
      window.addEventListener('keydown', onKey);
      pending = {
        sourceId: node.id,
        fromPort,
        temp,
        via: [],
        onMove,
        onDown,
        onKey,
        sourceEl: editor.querySelector(`.flow-node[data-flow-node="${node.id}"]`)
      };
      if (pending.sourceEl) pending.sourceEl.classList.add('flow-source');
      editor.querySelectorAll('.flow-node').forEach((el) => {
        const id = el.getAttribute('data-flow-node');
        if (id === node.id) return;
        const candidate = state.nodes.find((n) => n.id === id);
        if (candidate && candidate.type !== 'start') el.classList.add('flow-target');
      });
      editor.classList.add('flow-connecting');
      update(event);
    }

    function addPendingWaypoint(event) {
      if (!pending) return;
      const rect = canvasRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const last = pending.via[pending.via.length - 1];
      if (last && samePoint(last, point)) return;
      pending.via.push(point);
      const svg = editor.querySelector('.flow-svg');
      if (svg) {
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('class', 'flow-temp-via');
        dot.setAttribute('cx', point.x);
        dot.setAttribute('cy', point.y);
        dot.setAttribute('r', '4');
        svg.appendChild(dot);
      }
      pending.onMove(event);
    }

    editor.addEventListener('click', (event) => {
      if (readOnly) return;
      const del = event.target.closest('[data-flow-del]');
      if (del) {
        const id = del.getAttribute('data-flow-del');
        state.nodes = state.nodes.filter((n) => n.id !== id);
        state.edges = state.edges.filter((e) => e.from !== id && e.to !== id);
        commit();
        rerender();
        return;
      }
      const edge = event.target.closest('[data-flow-edge]');
      if (edge) {
        const id = edge.getAttribute('data-flow-edge');
        state.edges = state.edges.filter((e) => e.id !== id);
        commit();
        layout(editor, qid, state, readOnly);
        return;
      }
      const clear = event.target.closest('[data-flow-clear]');
      if (clear) {
        if (!state.nodes.length && !state.edges.length) return;
        if (!window.confirm('清空当前流程图？')) return;
        state.nodes = [];
        state.edges = [];
        state.nextId = 1;
        commit();
        rerender();
        return;
      }
      const add = event.target.closest('[data-flow-add]');
      if (add) {
        addNode(editor, state, add.getAttribute('data-flow-add'), null);
        return;
      }
    });

    editor.addEventListener('input', (event) => {
      if (readOnly) return;
      const text = event.target.closest('[data-flow-text]');
      if (!text) return;
      const node = state.nodes.find((n) => n.id === text.getAttribute('data-flow-text'));
      if (!node) return;
      node.text = text.innerText.replace(/\u00a0/g, ' ');
      commit();
    });

    editor.addEventListener('dragstart', (event) => {
      if (readOnly) return;
      const add = event.target.closest('[data-flow-add]');
      if (!add) return;
      event.dataTransfer.setData('text/plain', add.getAttribute('data-flow-add'));
      event.dataTransfer.effectAllowed = 'copy';
    });
    editor.addEventListener('dragover', (event) => {
      if (readOnly) return;
      if (event.target.closest('.flow-canvas')) event.preventDefault();
    });
    editor.addEventListener('drop', (event) => {
      if (readOnly) return;
      const canvas = event.target.closest('.flow-canvas');
      if (!canvas) return;
      const type = event.dataTransfer.getData('text/plain');
      if (!TYPES[type]) return;
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      addNode(editor, state, type, {
        x: event.clientX - rect.left - TYPES[type].w / 2,
        y: event.clientY - rect.top - TYPES[type].h / 2
      });
    });

    editor.addEventListener('pointerdown', (event) => {
      if (readOnly) return;
      if (event.button !== undefined && event.button !== 0) return;
      if (pending) {
        if (event.target.closest('[data-flow-del]') || event.target.closest('.flow-toolbar')) {
          cancelPending();
        } else {
          const targetNode = event.target.closest('.flow-node');
          if (targetNode) {
            event.preventDefault();
            event.stopPropagation();
            finishConnection(targetNode.getAttribute('data-flow-node'));
            return;
          }
          if (event.target.closest('.flow-canvas')) {
            event.preventDefault();
            addPendingWaypoint(event);
            return;
          }
          cancelPending();
          return;
        }
      }
      if (event.target.closest('[data-flow-del]') || event.target.closest('.flow-toolbar')) return;
      if (event.target.closest('[data-flow-in]')) {
        event.preventDefault();
        return;
      }
      const connectDot = event.target.closest('[data-flow-connect]');
      if (connectDot) {
        const nodeEl = connectDot.closest('.flow-node');
        const node = nodeEl && state.nodes.find((n) => n.id === nodeEl.getAttribute('data-flow-node'));
        if (node) {
          event.preventDefault();
          startConnection(node, connectDot.getAttribute('data-flow-connect'), event);
        }
        return;
      }
      const nodeEl = event.target.closest('.flow-node');
      if (!nodeEl) return;
      const id = nodeEl.getAttribute('data-flow-node');
      const node = state.nodes.find((n) => n.id === id);
      if (!node) return;
      const textEl = event.target.closest('.flow-text');
      const startX = event.clientX, startY = event.clientY;
      const nodeX = node.x, nodeY = node.y;
      let moved = false;
      event.preventDefault();
      const canvas = editor.querySelector('.flow-canvas');
      const maxX = Math.max(0, canvas.clientWidth - TYPES[validType(node.type)].w);
      const maxY = Math.max(0, canvas.clientHeight - TYPES[validType(node.type)].h);
      const move = (ev) => {
        if (!moved) {
          if (Math.abs(ev.clientX - startX) + Math.abs(ev.clientY - startY) < 4) return;
          moved = true;
          editor.classList.add('flow-dragging');
        }
        node.x = clamp(nodeX + ev.clientX - startX, 0, maxX);
        node.y = clamp(nodeY + ev.clientY - startY, 0, maxY);
        const el = editor.querySelector('.flow-node[data-flow-node="' + id + '"]');
        if (el) { el.style.left = node.x + 'px'; el.style.top = node.y + 'px'; }
        layout(editor, qid, state, readOnly);
      };
      const up = (ev) => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        editor.classList.remove('flow-dragging');
        if (moved) {
          commit();
          return;
        }
        if (textEl) {
          focusText(textEl, ev.clientX, ev.clientY);
          return;
        }
        if (node.type === 'end') return;
        let port = 'out';
        if (node.type === 'decision') {
          const rect = nodeEl.getBoundingClientRect();
          port = ev.clientX < rect.left + rect.width / 2 ? 'yes' : 'no';
        }
        startConnection(node, port, ev);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });

    layout(editor, qid, state, readOnly);
  }

  function addNode(editor, state, type, pos) {
    if (!TYPES[type]) return;
    const count = state.nodes.length;
    const base = {
      x: pos ? pos.x : 34 + (count % 3) * 186,
      y: pos ? pos.y : 34 + Math.floor(count / 3) * 112
    };
    const node = {
      id: 'n' + state.nextId++,
      type,
      x: Math.max(0, Math.round(base.x)),
      y: Math.max(0, Math.round(base.y)),
      text: TYPES[type].label
    };
    state.nodes.push(node);
    const canvas = editor.querySelector('.flow-canvas');
    const maxX = Math.max(0, canvas.clientWidth - TYPES[type].w);
    const maxY = Math.max(0, canvas.clientHeight - TYPES[type].h);
    node.x = clamp(node.x, 0, maxX);
    node.y = clamp(node.y, 0, maxY);
    const readOnly = editor.dataset.flowReadonly === '1';
    editor.innerHTML = editorBody(editor.dataset.flowQid, state, readOnly);
    layout(editor, editor.dataset.flowQid, state, readOnly);
    if (editor.__flowOnChange) editor.__flowOnChange(editor.dataset.flowQid, state);
  }

  function init(root, onChange) {
    root.querySelectorAll('.flow-editor').forEach((editor) => {
      editor.__flowOnChange = onChange;
      setupEditor(editor, onChange);
    });
  }

  window.FlowChartEditor = { render, init };
})();
