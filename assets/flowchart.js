/* 可拖动节点的程序流程图编辑器。状态由调用方通过 onChange(qid, flow) 保存。 */
(function () {
  'use strict';

  const TYPES = {
    start: { label: '开始', w: 136, h: 48 },
    end: { label: '结束', w: 136, h: 48 },
    io: { label: '输入/输出', w: 156, h: 56 },
    process: { label: '处理', w: 156, h: 56 },
    decision: { label: '条件？', w: 164, h: 88 },
    point: { label: '转折点', w: 28, h: 28 }
  };
  const TYPE_ORDER = ['start', 'end', 'io', 'process', 'decision', 'point'];
  const GRID = 20;
  const PORT_RADIUS = 8;
  const TURN_RADIUS = 10;
  const TURN_HANDLE = 0.5523;
  const states = new Map();

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function validType(type) {
    return Object.prototype.hasOwnProperty.call(TYPES, type) ? type : 'process';
  }

  function snap(value) {
    return Math.round(value / GRID) * GRID;
  }

  function snappedNodeCenter(value, size, extent, margin) {
    const half = size / 2;
    const keep = margin || 0;
    const min = Math.ceil((half + keep) / GRID) * GRID;
    const max = Math.floor((extent - half - keep) / GRID) * GRID;
    if (min > max) return Math.max(half + keep, Math.min(value, extent - half - keep));
    return clamp(snap(value), min, max);
  }

  function snapNodePosition(x, y, type, canvasWidth, canvasHeight) {
    const dims = TYPES[validType(type)];
    const margin = type === 'point' ? 0 : Math.max(portGap(type, 'v'), portGap(type, 'h')) + PORT_RADIUS;
    return {
      x: snappedNodeCenter(x + dims.w / 2, dims.w, canvasWidth, margin) - dims.w / 2,
      y: snappedNodeCenter(y + dims.h / 2, dims.h, canvasHeight, margin) - dims.h / 2
    };
  }

  function portGap(type, axis) {
    const dims = TYPES[validType(type)];
    const half = (axis === 'h' ? dims.w : dims.h) / 2;
    const gap = (GRID - (half % GRID)) % GRID;
    return gap || GRID;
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
      edges.push({ id: String(e.id || ('e' + (edges.length + 1))), from, fromPort: port, to });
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
    const portVars = `--port-gap-v:${portGap(type, 'v')}px;--port-gap-h:${portGap(type, 'h')}px;`;
    if (type === 'point') {
      return `<div class="flow-node type-point" data-flow-node="${esc(n.id)}" title="${readOnly ? '转折点' : '转折点：拖动可移动（中心吸附 20px 网格）；点击节点开始连线；把连线拖到这里可作为拐角'}" style="left:${n.x}px;top:${n.y}px;width:${w}px;height:${h}px;${portVars}">
        <span class="flow-point-dot" aria-hidden="true"></span>
        ${readOnly ? '' : `<button type="button" class="flow-del" data-flow-del="${esc(n.id)}" title="删除转折点">×</button>`}
      </div>`;
    }
    let title = '点击下方圆点开始连线，也可直接拖到目标节点；右键取消连线；点击文字编辑；按住拖动移动（节点中心吸附 20px 网格）';
    if (type === 'start') title = '点击下方圆点开始连线，也可直接拖到目标节点；点击文字编辑；按住拖动移动（节点中心吸附 20px 网格）';
    else if (type === 'end') title = '上方圆点为连线入口；点击文字编辑；按住拖动移动（节点中心吸附 20px 网格）';
    else if (type === 'decision') title = '点击左右圆点分别开始“是/否”分支连线，也可直接拖到目标节点；右键取消连线；点击文字编辑；按住拖动移动（节点中心吸附 20px 网格）';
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
    return `<div class="flow-node type-${type}" data-flow-node="${esc(n.id)}" title="${title}" style="left:${n.x}px;top:${n.y}px;width:${w}px;height:${h}px;${portVars}">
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
      ${readOnly ? '' : '<div class="flow-hint">点击上方模块添加节点，节点中心吸附 20px 网格；各模块的连接圆点位于模块外并用细线接回模块，圆心也落在 20px 网格交点上；点击节点文字编辑内容，按住节点拖动；点击节点圆点开始连线，也可直接拖到目标节点；连线由直线段组成，在转折点处自动用一小段弧线平滑拐弯；上下模块用直线连接时自动对齐；连线过程中点击空白处会在最近的格点创建转折点并接上它，可拖动转折点调整位置；连线未完成时按 Esc 或右键取消；点击连线可删除。</div>'}`;
  }

  function markerIdFor(qid) {
    return 'flow-arrow-' + String(qid).replace(/[^A-Za-z0-9_-]/g, '_');
  }

  function portPoint(n, port, direction, attach) {
    const type = validType(n.type);
    const w = TYPES[type].w;
    const h = TYPES[type].h;
    const gapV = attach ? 0 : portGap(type, 'v');
    const gapH = attach ? 0 : portGap(type, 'h');
    if (type === 'point') return { x: n.x + w / 2, y: n.y + h / 2 };
    if (direction === 'in') return { x: n.x + w / 2, y: n.y - gapV };
    if (port === 'yes') return { x: n.x - gapH, y: n.y + h / 2 };
    if (port === 'no') return { x: n.x + w + gapH, y: n.y + h / 2 };
    return { x: n.x + w / 2, y: n.y + h + gapV };
  }

  function edgePath(s, t) {
    return {
      d: `M ${s.x} ${s.y} L ${t.x} ${t.y}`,
      labelX: (s.x + t.x) / 2,
      labelY: (s.y + t.y) / 2
    };
  }

  function nodeCenter(n) {
    const dims = TYPES[validType(n.type)];
    return { x: n.x + dims.w / 2, y: n.y + dims.h / 2 };
  }

  function unitVector(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy);
    if (!len) return null;
    return { x: dx / len, y: dy / len, len };
  }

  function coords(value) {
    return Math.round(value * 100) / 100;
  }

  function turnPoints(byId, edges, readOnly) {
    const incoming = new Map();
    const outgoing = new Map();
    for (const e of edges) {
      if (!byId.has(e.from) || !byId.has(e.to)) continue;
      if (!incoming.has(e.to)) incoming.set(e.to, []);
      incoming.get(e.to).push(e);
      if (!outgoing.has(e.from)) outgoing.set(e.from, []);
      outgoing.get(e.from).push(e);
    }
    const turns = new Map();
    for (const node of byId.values()) {
      if (node.type !== 'point') continue;
      const ins = incoming.get(node.id) || [];
      const outs = outgoing.get(node.id) || [];
      if (ins.length !== 1 || outs.length !== 1) continue;
      const inEdge = ins[0];
      const outEdge = outs[0];
      if (inEdge.id === outEdge.id) continue;
      const inFrom = byId.get(inEdge.from);
      const outTo = byId.get(outEdge.to);
      if (!inFrom || !outTo) continue;
      const p = nodeCenter(node);
      const a = inFrom.type === 'point' ? nodeCenter(inFrom) : portPoint(inFrom, inEdge.fromPort, 'out', readOnly);
      const b = outTo.type === 'point' ? nodeCenter(outTo) : portPoint(outTo, 'in', 'in', readOnly);
      const vIn = unitVector(a, p);
      const vOut = unitVector(p, b);
      if (!vIn || !vOut) continue;
      if (Math.abs(vIn.x * vOut.y - vIn.y * vOut.x) < 0.02) continue;
      const r = Math.min(TURN_RADIUS, vIn.len / 2, vOut.len / 2);
      if (r < 1) continue;
      const tin = { x: p.x - vIn.x * r, y: p.y - vIn.y * r };
      const tout = { x: p.x + vOut.x * r, y: p.y + vOut.y * r };
      const c1 = { x: tin.x + vIn.x * r * TURN_HANDLE, y: tin.y + vIn.y * r * TURN_HANDLE };
      const c2 = { x: tout.x - vOut.x * r * TURN_HANDLE, y: tout.y - vOut.y * r * TURN_HANDLE };
      turns.set(node.id, { p, tin, tout, c1, c2 });
    }
    return turns;
  }

  function routedEdgePath(s, t, fromTurn, toTurn) {
    const start = fromTurn ? fromTurn.tout : s;
    const straightEnd = toTurn ? toTurn.tin : t;
    let d = `M ${coords(start.x)} ${coords(start.y)} L ${coords(straightEnd.x)} ${coords(straightEnd.y)}`;
    if (toTurn) {
      d += ` C ${coords(toTurn.c1.x)} ${coords(toTurn.c1.y)} ${coords(toTurn.c2.x)} ${coords(toTurn.c2.y)} ${coords(toTurn.tout.x)} ${coords(toTurn.tout.y)}`;
    }
    return {
      d,
      labelX: (start.x + straightEnd.x) / 2,
      labelY: (start.y + straightEnd.y) / 2
    };
  }

  function layout(editor, qid, state, readOnly) {
    const svg = editor.querySelector('.flow-svg');
    if (!svg) return;
    svg.querySelectorAll('.flow-edge, .flow-edge-label').forEach((el) => el.remove());
    const markerId = markerIdFor(qid);
    const byId = new Map(state.nodes.map((n) => [n.id, n]));
    const turns = turnPoints(byId, state.edges, readOnly);
    for (const e of state.edges) {
      const from = byId.get(e.from);
      const to = byId.get(e.to);
      if (!from || !to) continue;
      const s = portPoint(from, e.fromPort, 'out', readOnly);
      const t = portPoint(to, 'in', 'in', readOnly);
      const fromTurn = from.type === 'point' ? turns.get(from.id) : null;
      const toTurn = to.type === 'point' ? turns.get(to.id) : null;
      const geo = routedEdgePath(s, t, fromTurn, toTurn);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'flow-edge');
      path.setAttribute('data-flow-edge', e.id);
      path.setAttribute('d', geo.d);
      if (validType(to.type) !== 'point') path.setAttribute('marker-end', `url(#${markerId})`);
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
      window.removeEventListener('pointerup', pending.onUp);
      window.removeEventListener('pointercancel', pending.onCancel);
      window.removeEventListener('contextmenu', pending.onContext, true);
      window.removeEventListener('keydown', pending.onKey);
      if (pending.temp && pending.temp.parentNode) pending.temp.remove();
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

    function alignDirectTarget(source, target, fromPort) {
      if (fromPort !== 'out') return;
      const targetWidth = TYPES[validType(target.type)].w;
      const sourcePort = portPoint(source, fromPort, 'out');
      const targetPort = portPoint(target, 'in', 'in');
      const dx = targetPort.x - sourcePort.x;
      const dy = targetPort.y - sourcePort.y;
      if (dy <= 0 || Math.abs(dx) >= dy) return;
      const canvas = editor.querySelector('.flow-canvas');
      const maxX = Math.max(0, canvas.clientWidth - targetWidth);
      const alignedX = sourcePort.x - targetWidth / 2;
      if (alignedX < 0 || alignedX > maxX) return;
      if (Math.abs(target.x - alignedX) < 0.01) return;
      target.x = alignedX;
      const targetEl = editor.querySelector('.flow-node[data-flow-node="' + target.id + '"]');
      if (targetEl) {
        targetEl.style.left = target.x + 'px';
        targetEl.style.top = target.y + 'px';
      }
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
        state.edges.push(edge);
        alignDirectTarget(source, target, fromPort);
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
        temp.setAttribute('d', edgePath(s, cursor).d);
      };
      const onMove = (ev) => update(ev);
      const onDown = (ev) => { if (!editor.contains(ev.target)) cancelPending(); };
      const onUp = (ev) => {
        if (!pending) return;
        if (editor.classList.contains('flow-dragging')) return;
        if (ev.button !== undefined && ev.button !== 0) return;
        const el = document.elementFromPoint(ev.clientX, ev.clientY);
        if (!el || !editor.contains(el)) return;
        const targetEl = el.closest('.flow-node');
        if (!targetEl) return;
        const targetId = targetEl.getAttribute('data-flow-node');
        if (!targetId || targetId === pending.sourceId) return;
        finishConnection(targetId);
      };
      const onCancel = () => cancelPending();
      const onContext = (ev) => {
        if (!pending) return;
        ev.preventDefault();
        cancelPending();
      };
      const onKey = (ev) => { if (ev.key === 'Escape') cancelPending(); };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerdown', onDown, true);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onCancel);
      window.addEventListener('contextmenu', onContext, true);
      window.addEventListener('keydown', onKey);
      pending = {
        sourceId: node.id,
        fromPort,
        temp,
        onMove,
        onDown,
        onUp,
        onCancel,
        onContext,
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

    function createTurnNode(event) {
      if (!pending || readOnly) return;
      const canvas = editor.querySelector('.flow-canvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dims = TYPES.point;
      const centerX = snappedNodeCenter(event.clientX - rect.left, dims.w, canvas.clientWidth);
      const centerY = snappedNodeCenter(event.clientY - rect.top, dims.h, canvas.clientHeight);
      const old = pending;
      const point = {
        id: 'n' + state.nextId++,
        type: 'point',
        x: centerX - dims.w / 2,
        y: centerY - dims.h / 2,
        text: ''
      };
      const edge = { id: 'e' + state.nextId++, from: old.sourceId, fromPort: old.fromPort, to: point.id };
      cancelPending();
      state.nodes.push(point);
      state.edges.push(edge);
      commit();
      editor.innerHTML = editorBody(qid, state, readOnly);
      layout(editor, qid, state, readOnly);
      startConnection(point, 'out', event);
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
            const targetId = targetNode.getAttribute('data-flow-node');
            if (targetId !== pending.sourceId) {
              event.preventDefault();
              event.stopPropagation();
              finishConnection(targetId);
              return;
            }
            // Clicking the pending source falls through so it can still be dragged.
          } else if (event.target.closest('.flow-canvas')) {
            if (event.target.closest('.flow-edge, .flow-edge-label')) return;
            event.preventDefault();
            createTurnNode(event);
            return;
          } else {
            cancelPending();
            return;
          }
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
      const move = (ev) => {
        if (!moved) {
          if (Math.abs(ev.clientX - startX) + Math.abs(ev.clientY - startY) < 4) return;
          moved = true;
          editor.classList.add('flow-dragging');
        }
        const snapped = snapNodePosition(nodeX + ev.clientX - startX, nodeY + ev.clientY - startY, node.type, canvas.clientWidth, canvas.clientHeight);
        node.x = snapped.x;
        node.y = snapped.y;
        const el = editor.querySelector('.flow-node[data-flow-node="' + id + '"]');
        if (el) { el.style.left = node.x + 'px'; el.style.top = node.y + 'px'; }
        layout(editor, qid, state, readOnly);
        if (pending && pending.sourceId === node.id) pending.onMove(ev);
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
    const canvas = editor.querySelector('.flow-canvas');
    const snapped = snapNodePosition(base.x, base.y, type, canvas.clientWidth, canvas.clientHeight);
    const node = {
      id: 'n' + state.nextId++,
      type,
      x: snapped.x,
      y: snapped.y,
      text: TYPES[type].label
    };
    state.nodes.push(node);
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
