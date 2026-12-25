/* 东方Project悬浮小人（站点内嵌简化版）。
 * 角色名称与图像取自“东方Project悬浮小人扩展”，不含管理面板。 */
(() => {
  "use strict";

  const CHARACTERS = [
    { id: "001", name: "博丽灵梦", work: "东方红魔乡" },
    { id: "002", name: "雾雨魔理沙", work: "东方红魔乡" },
    { id: "009", name: "琪露诺", work: "东方红魔乡" },
    { id: "011", name: "小恶魔", work: "东方红魔乡" },
    { id: "013", name: "十六夜咲夜", work: "东方红魔乡" },
    { id: "014", name: "蕾米莉亚·斯卡蕾特", work: "东方红魔乡" },
    { id: "015", name: "芙兰朵露·斯卡蕾特", work: "东方红魔乡" },
    { id: "026", name: "八云紫", work: "东方妖妖梦" },
    { id: "045", name: "东风谷早苗", work: "东方风神录" },
    { id: "054", name: "古明地觉", work: "东方地灵殿" },
    { id: "057", name: "古明地恋", work: "东方地灵殿" },
  ];

  const STORAGE_KEY = "cprogram-touhou-float-v1";
  const MARGIN = 14;
  const TOP_GAP = 12;
  const NAME_FLASH_MS = 900;
  const IMAGE_LOADING_DELAY_MS = 120;

  const state = { index: 0, x: 1, y: 1 };
  const preloadedImages = new Map();
  let preloadStarted = false;
  let host = null;
  let shadow = null;
  let wrap = null;
  let art = null;
  let label = null;
  let labelText = null;
  let drag = null;
  let nameTimer = 0;
  let loadingTimer = 0;
  let imageRequest = 0;
  let closeButton = null;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const isNumber = (value) => typeof value === "number" && Number.isFinite(value);

  function characterUrl(character) {
    return new URL(`assets/touhou/${character.id}.png`, document.baseURI).href;
  }

  function preloadCharacterImage(character) {
    if (preloadedImages.has(character.id)) return;
    const image = new Image();
    image.decoding = "async";
    if ("fetchPriority" in image) image.fetchPriority = "low";
    image.src = characterUrl(character);
    preloadedImages.set(character.id, image);
  }

  function preloadCharacters(currentId) {
    for (const character of CHARACTERS) {
      if (character.id !== currentId) preloadCharacterImage(character);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      const index = CHARACTERS.findIndex((c) => c.id === saved.characterId);
      if (index >= 0) state.index = index;
      if (isNumber(saved.x)) state.x = clamp(saved.x, 0, 1);
      if (isNumber(saved.y)) state.y = clamp(saved.y, 0, 1);
    } catch (error) {
      /* localStorage 不可用时使用默认状态 */
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          characterId: CHARACTERS[state.index].id,
          x: state.x,
          y: state.y,
        })
      );
    } catch (error) {
      /* ignore */
    }
  }

  function topbarHeight() {
    const topbar = document.querySelector(".topbar");
    if (!topbar) return 0;
    const height = topbar.getBoundingClientRect().height;
    return Number.isFinite(height) && height > 0 ? height : 0;
  }

  function displaySize() {
    const base = window.innerWidth <= 620 ? 112 : 160;
    const minTop = topbarHeight() + TOP_GAP;
    const max = Math.max(72, Math.min(window.innerWidth - MARGIN * 2, window.innerHeight - minTop - MARGIN));
    return Math.min(base, max);
  }

  function showCharacterImage(character, animate) {
    const requestId = ++imageRequest;
    let done = false;
    window.clearTimeout(loadingTimer);
    wrap.classList.remove("loading");
    wrap.setAttribute("aria-busy", "true");
    art.classList.remove("pop");
    art.alt = "";

    const finish = (loaded) => {
      if (done || requestId !== imageRequest) return;
      done = true;
      window.clearTimeout(loadingTimer);
      wrap.classList.remove("loading");
      wrap.removeAttribute("aria-busy");
      if (!loaded) {
        art.alt = "图片加载失败";
        return;
      }
      art.alt = `${character.name}的Q版小人像`;
      if (!preloadStarted) {
        preloadStarted = true;
        preloadCharacters(character.id);
      }
      if (animate) {
        void art.offsetWidth;
        art.classList.add("pop");
      }
    };

    loadingTimer = window.setTimeout(() => {
      if (requestId === imageRequest) wrap.classList.add("loading");
    }, IMAGE_LOADING_DELAY_MS);

    art.onload = () => finish(true);
    art.onerror = () => finish(false);
    art.src = characterUrl(character);
    if (art.complete) finish(art.naturalWidth > 0);
  }

  function setCharacter(index, animate) {
    if (!CHARACTERS.length || !art || !wrap) return;
    const next = ((index % CHARACTERS.length) + CHARACTERS.length) % CHARACTERS.length;
    const character = CHARACTERS[next];
    state.index = next;

    if (labelText) labelText.textContent = character.name;
    else if (label) label.textContent = character.name;
    host.dataset.character = character.id;
    wrap.setAttribute(
      "aria-label",
      `东方Project悬浮小人：${character.name}。点击切换角色，可拖动，悬停显示名称，右上角按钮可关闭。`
    );

    showCharacterImage(character, animate);
  }

  function clearNameFlash() {
    if (!wrap) return;
    wrap.classList.remove("show-name");
    window.clearTimeout(nameTimer);
  }

  function flashName() {
    wrap.classList.add("show-name");
    window.clearTimeout(nameTimer);
    nameTimer = window.setTimeout(() => wrap.classList.remove("show-name"), NAME_FLASH_MS);
  }

  function switchCharacter() {
    if (!CHARACTERS.length) return;
    setCharacter(state.index + 1, true);
    saveState();
    flashName();
  }

  function closeWidget() {
    window.clearTimeout(nameTimer);
    window.clearTimeout(loadingTimer);
    imageRequest++;
    if (art) {
      art.onload = null;
      art.onerror = null;
    }
    window.removeEventListener("resize", applyGeometry);
    if (host) host.remove();
    host = null;
    shadow = null;
    wrap = null;
    art = null;
    label = null;
    labelText = null;
    closeButton = null;
    drag = null;
    nameTimer = 0;
    loadingTimer = 0;
    /* 关闭只生效到刷新，不写入 localStorage。 */
  }

  function applyGeometry() {
    if (!host || !wrap) return;
    const topbar = topbarHeight();
    const minTop = topbar + TOP_GAP;
    const size = displaySize();
    const maxLeft = Math.max(MARGIN, window.innerWidth - size - MARGIN);
    const maxTop = Math.max(minTop, window.innerHeight - size - MARGIN);
    const left = MARGIN + state.x * Math.max(0, maxLeft - MARGIN);
    const top = minTop + state.y * Math.max(0, maxTop - minTop);

    host.style.setProperty("width", `${size}px`, "important");
    host.style.setProperty("height", `${size}px`, "important");
    host.style.setProperty("left", `${left}px`, "important");
    host.style.setProperty("top", `${top}px`, "important");
    const nameSize = Math.min(24, Math.max(12, size * 0.11));
    host.style.setProperty("--touhou-name-size", `${nameSize.toFixed(2)}px`);
    const closeSize = clamp(size * 0.125, 20, 22);
    host.style.setProperty("--touhou-close-size", `${closeSize.toFixed(2)}px`);
    wrap.classList.toggle("tooltip-below", top < topbar + 64);
  }

  function savePosition() {
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const topbar = topbarHeight();
    const minTop = topbar + TOP_GAP;
    const maxLeft = Math.max(MARGIN, window.innerWidth - rect.width - MARGIN);
    const maxTop = Math.max(minTop, window.innerHeight - rect.height - MARGIN);
    const availableX = maxLeft - MARGIN;
    const availableY = maxTop - minTop;
    state.x = availableX > 0 ? clamp((rect.left - MARGIN) / availableX, 0, 1) : 0;
    state.y = availableY > 0 ? clamp((rect.top - minTop) / availableY, 0, 1) : 0;
    saveState();
  }

  function endDrag(event, save) {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    wrap.classList.remove("dragging");
    if (event && typeof event.pointerId === "number") {
      try {
        wrap.releasePointerCapture(event.pointerId);
      } catch (error) {
        /* ignore */
      }
    }
    if (moved && save) savePosition();
  }

  function onPointerDown(event) {
    if (!host || !wrap) return;
    if (event.button !== 0 || event.isPrimary === false) return;
    const rect = host.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left,
      top: rect.top,
      moved: false,
    };
    clearNameFlash();
    try {
      wrap.setPointerCapture(event.pointerId);
    } catch (error) {
      /* ignore */
    }
    event.preventDefault();
  }

  function onPointerMove(event) {
    if (!drag || event.pointerId !== drag.pointerId || !host || !wrap) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    if (!drag.moved) {
      drag.moved = true;
      wrap.classList.add("dragging");
    }

    const topbar = topbarHeight();
    const minTop = topbar + TOP_GAP;
    const size = host.getBoundingClientRect().width;
    const maxLeft = Math.max(MARGIN, window.innerWidth - size - MARGIN);
    const maxTop = Math.max(minTop, window.innerHeight - size - MARGIN);
    const left = clamp(drag.left + dx, MARGIN, maxLeft);
    const top = clamp(drag.top + dy, minTop, maxTop);
    host.style.setProperty("left", `${left}px`, "important");
    host.style.setProperty("top", `${top}px`, "important");
    wrap.classList.toggle("tooltip-below", top < topbar + 64);
    event.preventDefault();
  }

  function onPointerUp(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const moved = drag.moved;
    endDrag(event, true);
    if (!moved) switchCharacter();
  }

  function onPointerCancel(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    endDrag(event, true);
  }

  function bindWidgetEvents() {
    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("pointercancel", onPointerCancel);
    wrap.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") clearNameFlash();
    });
    wrap.addEventListener("dragstart", (event) => event.preventDefault());
    closeButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      closeWidget();
    });
    wrap.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      switchCharacter();
    });
  }

  function createWidget() {
    if (host) return;

    host = document.createElement("div");
    host.id = "touhou-float";
    host.lang = "zh-CN";
    host.setAttribute("data-touhou-float", "1");
    host.style.cssText = [
      "all:initial",
      "position:fixed!important",
      "z-index:45!important",
      "display:block!important",
      "margin:0!important",
      "padding:0!important",
      "border:0!important",
      "background:transparent!important",
      "pointer-events:auto!important",
    ].join(";");

    shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        :host {
          all: initial;
          font-family: "Segoe UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
          color: #2b2521;
          -webkit-font-smoothing: antialiased;
        }
        *, *::before, *::after { box-sizing: border-box; }
        .wrap {
          position: relative;
          width: 100%;
          height: 100%;
          cursor: grab;
          font-family: "Segoe UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
          user-select: none;
          -webkit-user-select: none;
          touch-action: none;
          outline: none;
        }
        .wrap.dragging { cursor: grabbing; }
        .wrap:focus-visible {
          outline: 2px solid rgba(178, 58, 58, .65);
          outline-offset: 5px;
          border-radius: 18px;
        }
        .art {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
          user-select: none;
          -webkit-user-drag: none;
          opacity: 1;
          transition: opacity .18s ease, transform .18s ease;
        }
        .wrap:hover .art { transform: translateY(-2px); }
        .wrap.loading .art { opacity: .35; transform: scale(.94); }
        .wrap.dragging .art { transform: none; }
        .art.pop { animation: touhou-pop .34s cubic-bezier(.2,.8,.3,1.2); }
        @keyframes touhou-pop {
          0% { transform: scale(.82) translateY(5px); opacity: .3; }
          65% { transform: scale(1.06) translateY(-1px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .loader {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 34px;
          height: 34px;
          margin: -17px 0 0 -17px;
          border: 3px solid rgba(255, 246, 225, .38);
          border-top-color: #ffd88f;
          border-radius: 50%;
          background: rgba(48, 28, 59, .42);
          box-shadow: 0 4px 14px rgba(38, 16, 34, .28);
          opacity: 0;
          pointer-events: none;
          z-index: 2;
          transition: opacity .16s ease;
          animation: touhou-spin .8s linear infinite;
          animation-play-state: paused;
        }
        .wrap.loading .loader {
          opacity: 1;
          animation-play-state: running;
        }
        @keyframes touhou-spin { to { transform: rotate(360deg); } }
        .name {
          position: absolute;
          left: 50%;
          bottom: calc(100% + 8px);
          transform: translate(-50%, 4px);
          display: flex;
          align-items: center;
          justify-content: center;
          max-width: min(300px, 82vw);
          padding: .08em .18em;
          border: 0;
          background: transparent;
          box-shadow: none;
          color: transparent;
          font-size: var(--touhou-name-size, 22px);
          opacity: 0;
          pointer-events: none;
          isolation: isolate;
          transition: opacity .16s ease, transform .16s ease;
        }
        .name::before {
          content: "";
          position: absolute;
          inset: -.28em -.42em;
          z-index: 0;
          border: 1px solid transparent;
          border-radius: .45em;
          background:
            linear-gradient(135deg, rgba(61, 33, 71, .98), rgba(104, 50, 91, .97) 48%, rgba(48, 28, 59, .98)) padding-box,
            linear-gradient(135deg, #ffdf9b, #ffb9d6 36%, #c5b4ff 67%, #a4e7f0) border-box;
          box-shadow:
            0 6px 16px rgba(38, 16, 34, .3),
            0 1px 0 rgba(255, 255, 255, .2) inset;
          pointer-events: none;
        }
        .name::after {
          content: "";
          position: absolute;
          inset: -.1em -.24em;
          z-index: 0;
          border: 1px solid rgba(255, 236, 190, .24);
          border-radius: .3em;
          background:
            radial-gradient(circle at 5% 50%, rgba(255, 226, 160, .7) 0 1.2px, transparent 2.2px),
            radial-gradient(circle at 95% 50%, rgba(255, 226, 160, .7) 0 1.2px, transparent 2.2px);
          pointer-events: none;
        }
        .nameText {
          position: relative;
          z-index: 1;
          max-width: calc(min(300px, 82vw) - 20px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: transparent;
          font-family: "YouYuan", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
          font-size: 1em;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: .06em;
          background-image: linear-gradient(
            112deg,
            #fff8fd 0%,
            #e8fff9 20%,
            #ffe4f2 40%,
            #f2e8ff 60%,
            #e3f8ff 78%,
            #fff0c7 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          text-shadow: none;
        }
        .wrap.tooltip-below .name {
          bottom: auto;
          top: calc(100% + 8px);
          transform: translate(-50%, -4px);
        }
        .wrap:hover .name,
        .wrap:focus-visible .name,
        .wrap.show-name .name {
          opacity: 1;
          transform: translate(-50%, 0);
        }
        .wrap.dragging .name { opacity: 0; }
        @media (prefers-reduced-motion: reduce) {
          .art, .name, .loader { transition: none; }
          .art.pop { animation: none; }
          .wrap.loading .loader { animation: none; }
        }
        @media print {
          :host { display: none !important; }
        }
        .close {
          position: absolute;
          top: 0;
          right: 0;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--touhou-close-size, 20px);
          height: var(--touhou-close-size, 20px);
          margin: 0;
          padding: 0;
          border: 1px solid rgba(255, 236, 190, .55);
          border-radius: 50%;
          background: rgba(48, 28, 59, .76);
          color: #fff3dd;
          cursor: pointer;
          opacity: 0;
          pointer-events: none;
          box-shadow: 0 2px 7px rgba(38, 16, 34, .26);
          transition: opacity .16s ease, background .16s ease, transform .16s ease;
          -webkit-appearance: none;
          appearance: none;
          touch-action: manipulation;
        }
        :host(:hover) .close {
          opacity: 1;
          pointer-events: auto;
        }
        .close:hover,
        .close:focus-visible {
          opacity: 1;
          pointer-events: auto;
          background: rgba(178, 58, 58, .94);
          transform: scale(1.06);
        }
        .close:focus-visible {
          outline: 2px solid rgba(255, 216, 143, .9);
          outline-offset: 2px;
        }
        .closeX {
          position: relative;
          display: block;
          width: 46%;
          height: 46%;
        }
        .closeX::before,
        .closeX::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 100%;
          height: 1.6px;
          border-radius: 999px;
          background: currentColor;
        }
        .closeX::before { transform: translate(-50%, -50%) rotate(45deg); }
        .closeX::after { transform: translate(-50%, -50%) rotate(-45deg); }
        @media (hover: none), (pointer: coarse) {
          .close { opacity: .92; pointer-events: auto; }
        }
        @media (prefers-reduced-motion: reduce) {
          .close { transition: none; }
        }
      </style>
      <div class="wrap" tabindex="0" role="button" aria-label="东方Project悬浮小人，点击切换角色">
        <img class="art" alt="" draggable="false" decoding="async" fetchpriority="high">
        <span class="loader" aria-hidden="true"></span>
        <span class="name" aria-hidden="true">
          <span class="nameText"></span>
        </span>
      </div>
      <button class="close" type="button" data-act="close" aria-label="关闭悬浮小人，刷新后恢复" title="关闭悬浮小人（刷新后恢复）"><span class="closeX" aria-hidden="true"></span></button>
    `;

    wrap = shadow.querySelector(".wrap");
    art = shadow.querySelector(".art");
    label = shadow.querySelector(".name");
    labelText = shadow.querySelector(".nameText");
    closeButton = shadow.querySelector(".close");

    bindWidgetEvents();
    document.documentElement.appendChild(host);
    setCharacter(state.index, false);
    applyGeometry();
    window.addEventListener("resize", applyGeometry, { passive: true });
  }

  function boot() {
    if (document.getElementById("touhou-float")) return;
    loadState();
    createWidget();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
