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
    return '<rect class="shape-bg" x="1.5" y="1.5" width="97" height="61" rx="8"/>';
  }

  function nodeHtml(n, readOnly) {
    const type = validType(n.type);
    const w = TYPES[type].w;
    const h = TYPES[type].h;
    const ports = [];
    if (!readOnly) {
      if (type !== 'start') ports.push(`<span class="flow-port in" data-flow-port="in" data-flow-node="${esc(n.id)}" title="连接点"></span>`);
      if (type === 'decision') {
        ports.push(`<span class="flow-port out" data-flow-port="yes" data-flow-node="${esc(n.id)}" data-label="是" title="是"></span>`);
        ports.push(`<span class="flow-port out" data-flow-port="no" data-flow-node="${esc(n.id)}" data-label="否" title="否"></span>`);
      } else if (type !== 'end') {
        ports.push(`<span class="flow-port out" data-flow-port="out" data-flow-node="${esc(n.id)}" title="连接点"></span>`);
      }
    }
    return `<div class="flow-node type-${type}" data-flow-node="${esc(n.id)}" style="left:${n.x}px;top:${n.y}px;width:${w}px;height:${h}px">
      <svg class="flow-shape" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">${shapeSvg(type)}</svg>
      ${readOnly ? '' : `<span class="flow-grip" data-flow-grip="${esc(n.id)}" title="拖动节点">⠿</span><button type="button" class="flow-del" data-flow-del="${esc(n.id)}" title="删除节点">×</button>`}
      <div class="flow-text" contenteditable="${readOnly ? 'false' : 'plaintext-only'}" spellcheck="false" data-flow-text="${esc(n.id)}">${esc(n.text)}</div>
      ${ports.join('')}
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
      ${readOnly ? '' : '<div class="flow-hint">点击上方模块添加节点；拖动节点左上角的手柄移动；从节点边缘圆点拖到另一个节点即可连线；点击连线可删除。</div>'}`;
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

  function layout(editor, qid, state, readOnly) {
    const svg = editor.querySelector('.flow-svg');
    if (!svg) return;
    svg.querySelectorAll('.flow-edge, .flow-edge-label, .flow-temp').forEach((el) => el.remove());
    const markerId = markerIdFor(qid);
    const byId = new Map(state.nodes.map((n) => [n.id, n]));
    for (const e of state.edges) {
      const from = byId.get(e.from);
      const to = byId.get(e.to);
      if (!from || !to) continue;
      const s = portPoint(from, e.fromPort, 'out');
      const t = portPoint(to, 'in', 'in');
      const geo = edgePath(s, t);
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
      editor.innerHTML = editorBody(qid, state, readOnly);
      layout(editor, qid, state, readOnly);
    };
    const canvasRect = () => editor.querySelector('.flow-canvas').getBoundingClientRect();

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
      const grip = event.target.closest('[data-flow-grip]');
      if (grip) {
        event.preventDefault();
        const id = grip.getAttribute('data-flow-grip');
        const node = state.nodes.find((n) => n.id === id);
        if (!node) return;
        const startX = event.clientX;
        const startY = event.clientY;
        const nodeX = node.x;
        const nodeY = node.y;
        const canvas = editor.querySelector('.flow-canvas');
        const maxX = Math.max(0, canvas.clientWidth - TYPES[validType(node.type)].w);
        const maxY = Math.max(0, canvas.clientHeight - TYPES[validType(node.type)].h);
        const move = (ev) => {
          node.x = clamp(nodeX + ev.clientX - startX, 0, maxX);
          node.y = clamp(nodeY + ev.clientY - startY, 0, maxY);
          const el = editor.querySelector(`.flow-node[data-flow-node="${id}"]`);
          if (el) { el.style.left = node.x + 'px'; el.style.top = node.y + 'px'; }
          layout(editor, qid, state, readOnly);
        };
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          commit();
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up, { once: true });
        return;
      }
      const port = event.target.closest('.flow-port.out');
      if (!port) return;
      event.preventDefault();
      const sourceId = port.getAttribute('data-flow-node');
      const sourcePort = port.getAttribute('data-flow-port');
      const source = state.nodes.find((n) => n.id === sourceId);
      if (!source) return;
      const svg = editor.querySelector('.flow-svg');
      const temp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      temp.setAttribute('class', 'flow-temp');
      temp.setAttribute('marker-end', `url(#${markerIdFor(qid)})`);
      temp.setAttribute('d', '');
      svg.appendChild(temp);
      const move = (ev) => {
        const s = portPoint(source, sourcePort, 'out');
        const rect = canvasRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        const geo = edgePath(s, { x, y });
        temp.setAttribute('d', geo.d);
      };
      const up = (ev) => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        temp.remove();
        const el = document.elementFromPoint(ev.clientX, ev.clientY);
        const targetEl = el && el.closest('.flow-node');
        if (!targetEl) return;
        const targetId = targetEl.getAttribute('data-flow-node');
        if (!targetId || targetId === sourceId) return;
        const target = state.nodes.find((n) => n.id === targetId);
        if (!target || target.type === 'start') return;
        if (state.edges.some((e) => e.from === sourceId && e.fromPort === sourcePort && e.to === targetId)) return;
        state.edges.push({ id: 'e' + state.nextId++, from: sourceId, fromPort: sourcePort, to: targetId });
        commit();
        layout(editor, qid, state, readOnly);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up, { once: true });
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
