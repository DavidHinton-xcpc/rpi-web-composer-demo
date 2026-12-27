/* Shared stage renderer for the rpi-web composer redesign demo.
   One renderer, five schemes, two viewports (390x844 phone, 1008x560 desktop).
   Every visible control maps to a feature that already exists in rpi-web 0.2.x;
   dashed cells are reserved plugin slots, never new features. */
(function () {
  "use strict";

  const P = {
    panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/>',
    chevron: '<polyline points="6 9 12 15 18 9"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    maximize: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    timeline: '<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    files: '<path d="M15.5 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><polyline points="14 3 14 8 20 8"/>',
    clip: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    gear: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    up: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    trace: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    todo: '<rect x="3" y="5" width="6" height="6" rx="1"/><rect x="3" y="13" width="6" height="6" rx="1"/><path d="M13 6h8"/><path d="M13 14h8"/>',
    subagent: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 15h.01"/><path d="M16 15h.01"/>',
    plan: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.34V16h14v-.66a2 2 0 0 0-1.11-1.89l-1.78-.9A2 2 0 0 1 15 10.76V6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1z"/>',
    grip: '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 0 20"/><path d="M12 2a15.3 15.3 0 0 1 0 20"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    collapse: '<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    gauges: '<path d="M12 13l3-3"/><circle cx="12" cy="13" r="8"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  };

  function svg(name, size) {
    size = size || 16;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }

  /* ---------------- plugin catalogue (future + current) ---------------- */
  const PLUGINS = [
    { id: "mic", name: "按住说话", scope: "composer", icon: "mic", desc: "Voice Input · 录音转文字" },
    { id: "polish", name: "润色提示词", scope: "composer", icon: "sparkles", desc: "Voice Input · 整理语气词" },
    { id: "trace", name: "执行轨迹", scope: "toolbar", icon: "trace", desc: "常用 · 置顶在顶部工具栏" },
    { id: "todo", name: "待办", scope: "toolbar", icon: "todo", desc: "常用 · 置顶在顶部工具栏" },
    { id: "subagent", name: "子代理", scope: "toolbar", icon: "subagent", desc: "折叠 · 点击展开后可见" },
    { id: "plan", name: "计划模式", scope: "toolbar", icon: "plan", desc: "折叠 · 点击展开后可见" },
  ];
  const COMPOSER_ACTIONS = { mic: PLUGINS[0], polish: PLUGINS[1] };

  /* ---------------- state ---------------- */
  const state = {
    scheme: (document.body && document.body.dataset.scheme) || "current",
    mode: "voice",        // none | voice | full
    showSlots: false,
    scene: "welcome",     // welcome | chat
    pinned: ["trace", "todo"],
    overflow: ["subagent", "plan"],
    popover: false,
    drawer: false,
    collapsedD: true,
    pinnedEditor: false,
    eExpanded: false,
    eFoldOpen: false,
    sheet: null,          // null | "settings"
  };

  function pluginCount() {
    return state.mode === "none" ? 0 : state.mode === "voice" ? 2 : state.mode === "mode4" ? 3 : 6;
  }
  function toolbarPlugins() { return state.mode === "full"; }
  function capacity(isPhone) { return isPhone ? 2 : 4; }

  /* ---------------- slot cells ---------------- */
  function composerSlots(isPhone) {
    const count = pluginCount();
    const cells = [];
    const labels = ["按住说话", "润色提示词", "预留 3", "预留 4", "预留 5", "扩展设置"];
    for (let i = 0; i < 6; i++) {
      let btn = "";
      if (i === 0 && count >= 2) btn = '<button class="slot-btn" data-action="mic" title="' + labels[0] + '">' + svg("mic", 13) + "</button>";
      else if (i === 1 && count >= 2) btn = '<button class="slot-btn" data-action="polish" title="' + labels[1] + '">' + svg("sparkles", 13) + "</button>";
      else if (i === 5 && count >= 2) btn = '<button class="slot-btn" data-action="settings" title="扩展设置">' + svg("gear", 13) + "</button>";
      const hasSlot = count > 0 || state.showSlots;
      if (!hasSlot) continue;
      cells.push(
        '<span class="slot-cell' + (btn ? " has-plugin" : "") + '" data-slot="composer-' + (i + 1) + '">' +
          btn +
          '<span class="slot-ph" aria-hidden="true"></span>' +
        "</span>"
      );
    }
    return cells.join("");
  }

  function composerRail(isPhone) {
    const inner = composerSlots(isPhone);
    if (!inner) return "";
    return '<div class="plugin-rail" aria-label="插件操作槽位">' + inner + "</div>";
  }

  function toolbarSlotsHTML(isPhone) {
    const cap = capacity(isPhone);
    const items = state.pinned.slice(0, cap).map(function (id) {
      const p = PLUGINS.find(function (x) { return x.id === id; });
      return '<button class="tb-slot" data-action="plugin-' + id + '" title="' + p.name + '">' + svg(p.icon, 16) + "</button>";
    }).join("");
    return items;
  }

  function toolbarMoreHTML(isPhone) {
    const cap = capacity(isPhone);
    const hidden = state.pinned.slice(cap).length + state.overflow.length;
    if (!toolbarPlugins()) return "";
    return (
      '<button class="tb-slot tb-more" data-action="toggle-popover" aria-label="更多插件" title="展开全部插件">' +
        svg("more", 16) + (hidden > 0 ? '<span class="tb-badge"></span>' : "") +
      "</button>"
    );
  }

  function manageList() {
    function row(id, pinned) {
      const p = PLUGINS.find(function (x) { return x.id === id; });
      return (
        '<div class="tb-pop-row" data-plugin="' + id + '">' +
          '<span class="grip">' + svg("grip", 12) + "</span>" +
          '<span class="name">' + p.name + "</span>" +
          '<button class="pin' + (pinned ? " on" : "") + '" data-action="' + (pinned ? "unpin" : "pin") + '" data-plugin="' + id + '" title="' + (pinned ? "从工具栏移出" : "置顶到工具栏") + '">' + svg("pin", 12) + "</button>" +
        "</div>"
      );
    }
    return (
      '<div class="tb-pop-title"><span>已置顶 · 第一层工具栏</span><span>' + state.pinned.length + "</span></div>" +
      '<div class="tb-pop-list">' + state.pinned.map(function (id) { return row(id, true); }).join("") + "</div>" +
      (state.pinned.length > 1
        ? '<div class="tb-pop-title" style="padding-top:6px"><span>折叠 · 展开后可见</span><span>' + state.overflow.length + "</span></div>"
        : "") +
      '<div class="tb-pop-list">' + state.overflow.map(function (id) { return row(id, false); }).join("") + "</div>"
    );
  }

  function popoverHTML() {
    if (!state.popover) return "";
    if (state.scheme === "e") {
      /* shelf: pinned grid + folded list */
      return (
        '<div class="tb-popover open" data-popover>' +
          '<div class="tb-pop-title"><span>插件架 · 常用</span><span>第一层</span></div>' +
          '<div class="tb-pop-list">' + state.pinned.map(function (id) {
            const p = PLUGINS.find(function (x) { return x.id === id; });
            return '<div class="tb-pop-row"><span class="grip">' + svg(p.icon, 13) + '</span><span class="name">' + p.name + '</span><span class="slot-badge">置顶</span></div>';
          }).join("") + "</div>" +
          '<div class="tb-pop-title" style="padding-top:6px"><span>折叠 · 点击展开</span><span>' + state.overflow.length + "</span></div>" +
          '<div class="tb-pop-list">' + state.overflow.map(function (id) {
            const p = PLUGINS.find(function (x) { return x.id === id; });
            return '<div class="tb-pop-row"><span class="grip">' + svg(p.icon, 13) + '</span><span class="name">' + p.name + '</span></div>';
          }).join("") + "</div>" +
          '<div class="tb-pop-foot"><span>排序：长按拖动</span><a href="#" data-action="open-settings">扩展设置 →</a></div>' +
        "</div>"
      );
    }
    if (state.scheme === "b") {
      /* grid of all plugins + manage rows */
      const all = state.pinned.concat(state.overflow);
      return (
        '<div class="tb-popover open" data-popover>' +
          '<div class="tb-pop-title"><span>插件</span><span>' + all.length + " 个已安装</span></div>" +
          '<div class="tb-pop-grid">' + all.map(function (id) {
            const p = PLUGINS.find(function (x) { return x.id === id; });
            const isPinned = state.pinned.indexOf(id) >= 0;
            return '<button data-action="plugin-' + id + '" title="' + p.name + '">' + svg(p.icon, 16) + '<span>' + p.name + "</span></button>";
          }).join("") + "</div>" +
          '<div class="tb-pop-title" style="padding-top:8px"><span>排序与折叠</span></div>' +
          manageList() +
          '<div class="tb-pop-foot"><span>点图钉切换层级</span><a href="#" data-action="open-settings">扩展设置 →</a></div>' +
        "</div>"
      );
    }
    /* a / c / d: ordered manage list */
    return (
      '<div class="tb-popover open" data-popover>' +
        manageList() +
        '<div class="tb-pop-foot"><span>图钉 = 第一层</span><a href="#" data-action="open-settings">扩展设置 →</a></div>' +
      "</div>"
    );
  }

  /* ---------------- toolbar ---------------- */
  function toolbarHTML(isPhone) {
    const icon = function (name, title, extra) {
      return '<button class="rw-icon-btn" title="' + title + '" aria-label="' + title + '"' + (extra || "") + ">" + svg(name, 17) + "</button>";
    };
    let pluginGroup = "";
    if (toolbarPlugins() || state.showSlots) {
      pluginGroup =
        '<span class="tb-plugin-group" aria-label="工具栏插件槽位">' +
          toolbarSlotsHTML(isPhone) +
          toolbarMoreHTML(isPhone) +
        (state.showSlots && toolbarPlugins()
          ? Array.from({ length: Math.max(0, capacity(isPhone) - state.pinned.length) }).map(function () {
              return '<span class="tb-slot slot-outline" style="opacity:.5">' + svg("more", 13) + "</span>";
            }).join("")
          : "") +
        "</span>" +
        '<span class="tb-plugin-divider"></span>';
    }
    let left = "";
    if (isPhone) {
      left =
        '<div class="rw-toolbar-left">' +
          icon("panel", "切换侧栏") +
          '<button class="rw-switcher" title="切换会话">' +
            "<span>" +
              '<small>pi-rust</small>' +
              '<strong>' + (state.scene === "welcome" ? "新建会话" : "审阅 composer 槽位方案") + "</strong>" +
            "</span>" + svg("chevron", 15) +
          "</button>" +
        "</div>";
    } else {
      left =
        '<div class="d-toolbar-left">' +
          '<button class="rw-icon-btn" title="切换侧栏">' + svg("panel", 17) + "</button>" +
          '<span>pi-rust · <b>' + (state.scene === "welcome" ? "新建会话" : "审阅 composer 槽位方案") + "</b></span>" +
        "</div>";
    }
    let conn = "";
    if (isPhone) {
      conn = '<span class="rw-conn" title="就绪"><span class="rw-dot"></span></span>';
    } else {
      conn = '<span class="d-conn"><span class="rw-dot"></span> 就绪</span>';
    }
    let drawerToggle = "";
    if (state.scheme === "c" && toolbarPlugins()) {
      drawerToggle =
        '<button class="tb-slot" data-action="toggle-drawer" aria-pressed="' + state.drawer + '" title="展开全部插件（第二层）" aria-label="展开全部插件">' +
          svg(state.drawer ? "collapse" : "chevron", 15) +
        "</button>";
    }
    const actions =
      '<div class="' + (isPhone ? "rw-toolbar-actions" : "d-toolbar-actions") + '">' +
        (state.scheme === "c" ? drawerToggle : "") +
        pluginGroup +
        conn +
        icon("search", "搜索消息") +
        icon("maximize", isPhone ? "全屏" : "沉浸视图") +
        icon("timeline", "会话时间线") +
        icon("files", "文件") +
      "</div>";
    return (
      '<header class="' + (isPhone ? "rw-toolbar" : "d-toolbar") + '">' +
        left + actions +
        popoverHTML() +
      "</header>"
    );
  }

  function drawerHTML(isPhone) {
    if (state.scheme !== "c" || !state.drawer || !toolbarPlugins()) return "";
    const all = state.pinned.concat(state.overflow);
    return (
      '<div class="tb-drawer open" data-drawer>' +
        '<div class="tb-drawer-head"><span>全部插件 · 点击图钉移入/移出第一层</span><span>可排序</span></div>' +
        '<div class="tb-drawer-row">' +
          all.map(function (id) {
            const p = PLUGINS.find(function (x) { return x.id === id; });
            const isPinned = state.pinned.indexOf(id) >= 0;
            return (
              '<div class="tb-drawer-item">' +
                '<button class="tb-slot' + (isPinned ? " pinned" : "") + '" data-action="' + (isPinned ? "unpin" : "pin") + '" data-plugin="' + id + '" title="' + p.name + '">' + svg(p.icon, 16) + "</button>" +
                "<em>" + p.name + "</em>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
      "</div>"
    );
  }

  /* ---------------- transcript ---------------- */
  function transcriptHTML(isPhone) {
    if (state.scene === "chat") {
      return (
        '<div class="' + (isPhone ? "rw-transcript" : "d-transcript") + '">' +
          '<div class="d-msg user">把输入框默认的 4 行空白收掉，同时给插件留 6 个位置</div>' +
          '<div class="d-row">' + svg("trace", 13) + ' <span>工具调用 · 2 Read</span><span class="ok">✓</span><span class="ms">2.7s</span></div>' +
          '<div class="d-assistant">已按方案改动：输入区最小高度降到 1 行（聚焦自适应到 6 行），插件槽位固定在底部 <code>composer.actions</code>，设置入口移到扩展设置。</div>' +
          '<div class="d-row">' + svg("files", 13) + ' <span>App.tsx</span><span class="ok">✓</span><span class="ms">+42 −18</span></div>' +
        "</div>"
      );
    }
    const welcome =
      '<div class="' + (isPhone ? "rw-transcript" : "d-transcript") + '">' +
        '<div class="rw-welcome">' +
          '<div class="proj">pi-rust</div>' +
          "<h1>今天想做点什么？</h1>" +
          "<p>描述一个任务，从当前项目开始。</p>" +
          '<div class="rw-suggestions">' +
            "<button>" + svg("sparkles", 15) + "<span>了解当前项目</span></button>" +
            "<button>" + svg("trace", 15) + "<span>审阅代码变更</span></button>" +
            '<button class="span">' + svg("todo", 15) + "<span>寻找下一项工作</span></button>" +
          "</div>" +
        "</div>" +
      "</div>";
    return welcome;
  }

  /* ---------------- composer pieces ---------------- */
  function metricsHTML() {
    return (
      '<div class="rw-metrics">' +
        '<div class="readouts">' +
          '<span class="rw-metric">' + svg("gauges", 11) + "<strong>75%</strong></span>" +
          '<span class="rw-metric">' + svg("gauges", 11) + "<strong>0 / 1.0M</strong></span>" +
          '<span class="rw-metric">' + svg("timer", 11) + "<strong>0s</strong></span>" +
        "</div>" +
        '<button class="more" title="会话明细">明细</button>' +
      "</div>"
    );
  }

  function optionsHTML(isPhone, withSettings) {
    const model = '<button class="rw-opt rw-model" title="切换模型"><span class="trunc">DeepSeek V4.1 Flash</span>' + svg("chevron", 11) + "</button>";
    const think = '<button class="rw-opt rw-think" title="思考深度">高 ' + svg("chevron", 11) + "</button>";
    return (
      '<div class="rw-options">' +
        '<button class="rw-opt rw-icopt" title="添加附件" aria-label="添加附件">' + svg("clip", 14) + "</button>" +
        model + think +
      "</div>"
    );
  }

  function sendHTML() {
    return '<button class="rw-send" title="发送" aria-label="发送">' + svg("up", 17) + "</button>";
  }

  function textareaHTML(placeholder, extraClass) {
    return '<textarea class="' + (extraClass || "") + '" placeholder="' + placeholder + '" rows="1" spellcheck="false"></textarea>';
  }

  /* current baseline: 4-line fixed textarea + plugin buttons appended into options */
  function currentComposerHTML(isPhone) {
    const count = pluginCount();
    let pluginBtns = "";
    if (count >= 2) {
      pluginBtns =
        '<button class="rw-opt vi-tool-btn" title="按住说话">' + svg("mic", 12) + "</button>" +
        '<button class="rw-opt vi-tool-btn" title="润色提示词">' + svg("sparkles", 12) + "</button>" +
        '<button class="rw-opt vi-tool-btn" title="语音输入接口设置">' + svg("gear", 12) + "</button>";
    }
    return (
      '<form class="rw-composer-area d-composer-area" onsubmit="return false">' +
        '<div class="rw-composer current">' +
          '<textarea placeholder="描述一项任务，从当前项目开始。" rows="4"></textarea>' +
          '<div class="rw-composer-foot">' +
            '<div class="rw-options">' +
              '<button class="rw-opt rw-icopt" title="添加附件">' + svg("clip", 14) + "</button>" +
              '<button class="rw-opt rw-model"><span class="trunc">DeepSeek V4.1 Flash</span>' + svg("chevron", 11) + "</button>" +
              '<button class="rw-opt rw-think">高 ' + svg("chevron", 11) + "</button>" +
              (count >= 2 && isPhone
                ? '<button class="rw-opt vi-tool-btn" title="按住说话">' + svg("mic", 12) + "</button>"
                : "") +
              (!isPhone ? pluginBtns : pluginBtns.slice(0)) +
            "</div>" +
            sendHTML() +
          "</div>" +
          metricsHTML() +
        "</div>" +
        (isPhone ? '<span class="note" style="display:block;margin-top:6px;font-size:10px">插件按钮被塞进 .composer-options 后换行：语音占一行，润色+设置又占一行。</span>' : "") +
      "</form>"
    );
  }

  /* scheme A: auto-grow single line + fixed 6-cell slot rail */
  function composerA(isPhone) {
    const count = pluginCount();
    const hasRail = count > 0 || state.showSlots;
    return (
      '<form class="rw-composer-area d-composer-area' + (isPhone ? "" : " ea") + '" onsubmit="return false">' +
        '<div class="rw-composer a">' +
          '<div class="c-input">' + textareaHTML("描述一项任务，从当前项目开始。", "auto") + "</div>" +
          '<div class="rw-composer-foot">' +
            optionsHTML(isPhone) +
            sendHTML() +
            (isPhone && hasRail ? '<div class="plugin-rail">' + composerSlots(isPhone) + "</div>" : "") +
            (!isPhone && hasRail ? '<div class="slot-rail-row">' + composerSlots(isPhone) + "</div>" : "") +
          "</div>" +
          metricsHTML() +
        "</div>" +
      "</form>"
    );
  }

  /* scheme B: plugin strip on top of the composer card (6 preallocated slots) */
  function composerB(isPhone) {
    const count = pluginCount();
    const cells = [];
    const FILLED = ["mic", "polish"];
    for (let i = 0; i < 6; i++) {
      let inner = "";
      let cls = "slot-cell";
      if (i < 2 && count >= 2) {
        const p = COMPOSER_ACTIONS[FILLED[i]];
        inner = '<button class="slot-btn" data-action="' + p.id + '" title="' + p.name + '">' + svg(p.icon, 13) + "</button>";
        if (!isPhone) {
          inner = '<span class="chip">' + svg(p.icon, 13) + '<span class="chip-label">' + p.name + "</span></span>";
        }
        cls += " has-plugin";
      } else if (i === 5 && count >= 2) {
        inner = '<button class="slot-btn" data-action="settings" title="扩展设置">' + svg("gear", 13) + "</button>";
        cls += " has-plugin";
      }
      const visible = count >= 2 || state.showSlots;
      if (!visible) continue;
      cells.push('<span class="' + cls + '" data-slot="strip-' + (i + 1) + '">' + inner + '<span class="slot-ph"></span></span>');
    }
    const strip = cells.length
      ? '<div class="plugin-strip" aria-label="插件条（6 槽）">' + cells.join("") + "</div>"
      : "";
    return (
      '<form class="rw-composer-area d-composer-area' + (isPhone ? "" : " eb") + '" onsubmit="return false">' +
        '<div class="rw-composer b">' + strip +
          textareaHTML("描述一项任务，从当前项目开始。", "b-ta") +
          '<div class="rw-composer-foot">' +
            optionsHTML(isPhone) +
            sendHTML() +
          "</div>" +
          metricsHTML() +
        "</div>" +
      "</form>"
    );
  }

  /* scheme C: 2-line rest + pin-to-expand editor + slot tray */
  function composerC(isPhone) {
    const rail = composerRail(isPhone);
    return (
      '<form class="rw-composer-area d-composer-area' + (isPhone ? "" : " ec") + '" onsubmit="return false">' +
        '<div class="rw-composer c' + (state.pinnedEditor ? " pinned" : "") + '">' +
          '<div class="c-input">' +
            textareaHTML("描述一项任务，从当前项目开始。", "c-ta") +
            '<button class="c-pin" data-action="toggle-pin" aria-pressed="' + state.pinnedEditor + '" title="' + (state.pinnedEditor ? "恢复两行高度" : "固定展开到 6 行") + '" aria-label="固定展开输入框">' + svg(state.pinnedEditor ? "collapse" : "maximize", 13) + "</button>" +
          "</div>" +
          '<div class="rw-composer-foot">' +
            optionsHTML(isPhone) +
            (!isPhone && rail ? '<div class="slot-tray">' + composerSlots(isPhone) + "</div>" : "") +
            sendHTML() +
          "</div>" +
          (isPhone && rail ? '<div class="slot-tray phone-tray">' + composerSlots(isPhone) + "</div>" : "") +
          metricsHTML() +
        "</div>" +
      "</form>"
    );
  }

  /* scheme D: focus-expand pill */
  function composerD(isPhone) {
    const count = pluginCount();
    const pillSlots =
      count >= 2
        ? '<span class="slot-cell"><button class="slot-btn" data-action="mic" title="按住说话">' + svg("mic", 14) + "</button></span>"
        : "";
    const pill =
      '<div class="d-pill" data-action="expand-d" role="button" tabindex="0" title="点击展开输入框">' +
        '<div class="pill-row">' +
          '<span class="pill-text">描述一项任务，从当前项目开始。</span>' +
          '<span class="slot-cell"><button class="slot-btn" title="添加附件">' + svg("clip", 14) + "</button></span>" +
          pillSlots +
          sendHTML() +
        "</div>" +
        metricsHTML() +
      "</div>";
    const card =
      '<div class="rw-composer d">' +
        '<div class="c-input">' +
          textareaHTML("描述一项任务，从当前项目开始。", "auto") +
          '<button class="d-collapse" data-action="collapse-d" title="收起输入框" aria-label="收起输入框">' + svg("collapse", 13) + "</button>" +
        "</div>" +
        '<div class="rw-composer-foot">' +
          optionsHTML(isPhone) +
          sendHTML() +
          composerRail(isPhone) +
        "</div>" +
        metricsHTML() +
      "</div>";
    return (
      '<form class="rw-composer-area d-composer-area' + (isPhone ? "" : " ed") + '" onsubmit="return false">' +
        pill + card +
      "</form>"
    );
  }

  /* scheme E: plugin dock outside the composer */
  function composerE(isPhone) {
    const hasSlots = pluginCount() > 0 || state.showSlots;
    const dock = hasSlots
      ? '<div class="e-rail' + (isPhone ? " plugin-rail" : "") + '">' + composerSlots(isPhone) + "</div>"
      : "";
    return (
      '<form class="rw-composer-area d-composer-area e' + (isPhone ? "" : " ee") + '" onsubmit="return false">' +
        dock +
        '<div class="rw-composer e">' +
          textareaHTML("描述一项任务，从当前项目开始。", "auto") +
          '<div class="rw-composer-foot">' +
            optionsHTML(isPhone) +
            sendHTML() +
          "</div>" +
          metricsHTML() +
        "</div>" +
      "</form>"
    );
  }

  /* ---------------- scheme E adaptive variants (e1..e5) ----------------
     Slot model: normal 1..4, collapsed 5 (overflow), fixed settings 6.
     Only used slots are rendered; reserved slots appear only when
     "显示预留槽位" is on. Layout shape adapts to the used count. */
  const E_NORMAL = [
    { id: "mic", icon: "mic", label: "按住说话" },
    { id: "polish", icon: "sparkles", label: "润色提示词" },
    { id: "subagent", icon: "subagent", label: "子代理（设想）" },
    { id: "plan", icon: "plan", label: "计划模式（设想）" },
  ];

  function eDockModel() {
    const on = state.mode !== "none";
    const full = state.mode === "full";
    const mid = state.mode === "mode4";
    return {
      on: on,
      full: full,
      mid: mid,
      normal: E_NORMAL.map(function (p, i) {
        return { id: p.id, icon: p.icon, label: p.label, used: on && (i < 2 || full || (mid && i === 2)) };
      }),
      collapsedUsed: on && full,
      folded: full ? 2 : 0,
      settingsUsed: on,
      usedCount: !on ? 0 : full ? 6 : mid ? 4 : 3,
    };
  }

  function eCellsHTML(variant) {
    const m = eDockModel();
    if (!m.on) return { html: "", count: 0, used: 0, model: m, foldedShown: 0 };
    const e3Inline = variant === "e3" && state.eExpanded && m.full;
    const foldedShown = e3Inline ? 2 : m.collapsedUsed ? 1 : 0;
    const items = [];
    const showGhost = state.showSlots;
    const ghost = function (key) {
      return '<span class="slot-cell e-ghost" data-slot="' + key + '"><span class="slot-ph" aria-hidden="true"></span></span>';
    };
    const cell = function (p) {
      return (
        '<span class="slot-cell has-plugin" data-slot="' + p.id + '">' +
          '<button class="slot-btn" data-action="' + p.id + '" title="' + p.label + '" aria-label="' + p.label + '">' + svg(p.icon, 13) + "</button>" +
        "</span>"
      );
    };
    const foldedCell = function () {
      const e3 = variant === "e3";
      const expanded = e3 ? state.eExpanded : state.eFoldOpen;
      const label = expanded ? "收起折叠插槽" : "折叠插槽（" + m.folded + " 个折叠插件）";
      return (
        '<span class="slot-cell has-plugin e-collapsed-cell" data-slot="collapsed">' +
          '<button class="slot-btn" data-action="toggle-efold" title="' + label + '" aria-label="' + label + '" aria-pressed="' + expanded + '">' +
            svg(expanded ? "collapse" : "more", 13) +
            (expanded ? "" : '<span class="e-cbadge">' + m.folded + "</span>") +
          "</button>" +
        "</span>"
      );
    };
    /* E3: ordinary slots 3/4 are represented by the folded cells once expanded,
       so they are always folded behind slot 5 in full mode. */
    const hideExtra = variant === "e3" && m.full;
    m.normal.forEach(function (p, i) {
      if (p.used) {
        if (hideExtra && i >= 2) return;
        items.push(cell(p));
      } else if (showGhost) {
        items.push(ghost("normal-" + (i + 1)));
      }
    });
    if (m.collapsedUsed) {
      if (e3Inline) {
        items.push(cell({ id: "todo", icon: "todo", label: "待办（折叠槽位 5 · 设想）" }));
        items.push(cell({ id: "files", icon: "files", label: "引用文件（折叠槽位 5 · 设想）" }));
      }
      items.push(foldedCell());
    } else if (showGhost) {
      items.push(ghost("collapsed"));
    }
    if (m.settingsUsed) {
      items.push(cell({ id: "settings", icon: "gear", label: "扩展设置" }));
    } else if (showGhost) {
      items.push(ghost("settings"));
    }
    return { html: items.join(""), count: items.length, used: m.usedCount, model: m, foldedShown: foldedShown };
  }

  function eFoldPopHTML() {
    return (
      '<div class="e-fold-pop" data-popover>' +
        '<div class="tb-pop-title"><span>折叠插槽 · 槽位 5</span><span>' + eDockModel().folded + " 个</span></div>" +
        '<div class="tb-pop-row"><span class="grip">' + svg("todo", 13) + '</span><span class="name">待办（设想）</span></div>' +
        '<div class="tb-pop-row"><span class="grip">' + svg("files", 13) + '</span><span class="name">引用文件（设想）</span></div>' +
        '<div class="tb-pop-foot"><span>插件收起时不占位</span><span>固定槽位 6</span></div>' +
      "</div>"
    );
  }

  function eGapFor(variant, count) {
    if (variant === "e2") return 0;
    if (variant === "e3") return count <= 4 ? 4 : 3;
    if (variant === "e4") return count <= 3 ? 6 : count === 4 ? 4 : 2;
    if (variant === "e5") return count <= 3 ? 6 : count === 4 ? 4 : 3;
    return count <= 3 ? 6 : count === 4 ? 4 : 3;
  }

  function eVariantHTML(variant, isPhone) {
    const cells = eCellsHTML(variant);
    const model = cells.model;
    if (!model.on) {
      /* no plugins: composer card alone, no dock */
      return (
        '<form class="rw-composer-area d-composer-area ev ' + variant + (isPhone ? " is-phone" : " is-desk") + '" onsubmit="return false">' +
          '<div class="rw-composer e">' +
            textareaHTML("描述一项任务，从当前项目开始。", "auto") +
            '<div class="rw-composer-foot">' + optionsHTML(isPhone) + sendHTML() + "</div>" +
            metricsHTML() +
          "</div>" +
        "</form>"
      );
    }
    const count = cells.count;
    const ghosting = state.showSlots && model.usedCount < 6;
    const outer = eGapFor(variant, count);
    const usedN = model.usedCount;
    let style = "--e-outer:" + outer + "px;";
    if (variant === "e4") {
      /* corner dock: 1 x N horizontal, 3 slots 36px / 4 slots 34px / 5-6 slots 32px & 2x3 */
      const cellSize = usedN <= 3 ? 36 : usedN === 4 ? 34 : 32;
      const innerGap = usedN <= 3 ? 6 : usedN === 4 ? 4 : 2;
      const cols = isPhone ? count : usedN <= 4 ? count : 2;
      style += "--e-cell:" + cellSize + "px;--e-gap:" + innerGap + "px;--e-cols:" + cols + ";";
    } else if (variant === "e5") {
      /* frameless side strip: 1 x N vertical on desktop, 1 x N horizontal on phone */
      const cellSize = isPhone ? 32 : 32;
      const innerGap = count <= 3 ? 4 : count === 4 ? 3 : 2;
      const cols = isPhone ? count : (usedN <= 4 && count <= 4) ? 1 : 2;
      style += "--e-cell:" + cellSize + "px;--e-gap:" + innerGap + "px;--e-cols:" + cols + ";";
    } else {
      const cols = isPhone ? count : (usedN <= 4 && count <= 4) ? 1 : 2;
      style += "--e-cols:" + cols + ";";
    }
    const foldOpen = state.eFoldOpen && variant !== "e3" && model.collapsedUsed;
    const dock =
      '<div class="e-dock e-dock-' + variant + (isPhone ? " is-phone" : " is-desk") + (ghosting ? " is-ghost" : "") + '" role="group" aria-label="插件坞（已用 ' + cells.used + " / 6 槽）" + '" data-used="' + cells.used + '" data-cells="' + cells.count + '" style="' + style + '">' +
        cells.html +
        (foldOpen ? eFoldPopHTML() : "") +
      "</div>";
    return (
      '<form class="rw-composer-area d-composer-area ev ' + variant + (isPhone ? " is-phone" : " is-desk") + ' has-dock" onsubmit="return false" style="' + style + '">' +
        dock +
        '<div class="rw-composer e">' +
          textareaHTML("描述一项任务，从当前项目开始。", "auto") +
          '<div class="rw-composer-foot">' + optionsHTML(isPhone) + sendHTML() + "</div>" +
          metricsHTML() +
        "</div>" +
      "</form>"
    );
  }

  function composerHTML(isPhone) {
    /* current page: baseline; A..E: scheme */
    if (state.scheme === "current") return currentComposerHTML(isPhone);
    switch (state.scheme) {
      case "a": return composerA(isPhone);
      case "b": return composerB(isPhone);
      case "c": return composerC(isPhone);
      case "d": return composerD(isPhone);
      case "e": return composerE(isPhone);
      case "e1": case "e2": case "e3": case "e4": case "e5": return eVariantHTML(state.scheme, isPhone);
      default: return composerA(isPhone);
    }
  }

  /* ---------------- phone + desktop shells ---------------- */
  function phoneHTML() {
    const shellbar =
      '<div class="rw-shellbar" style="flex:none;display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:var(--bg);color:var(--text)">' +
        '<span style="display:inline-flex;align-items:center;gap:8px;font-weight:550;font-size:14px"><span class="rw-dot"></span>ThinkPad</span>' +
        '<span style="display:inline-flex;align-items:center;gap:14px;color:var(--muted)">' + svg("chevron", 18) + svg("refresh", 18) + svg("download", 18) + svg("sliders", 18) + "</span>" +
      "</div>";
    return (
      '<div class="phone">' +
        '<div class="statusbar"><span>10:37</span><span class="sb-icons">5G <span class="batt"></span></span></div>' +
        '<div class="wsapp">' +
          shellbar +
          toolbarHTML(true) +
          drawerHTML(true) +
          transcriptHTML(true) +
          composerHTML(true) +
        "</div>" +
        '<div class="homebar"><i></i></div>' +
      "</div>"
    );
  }

  function deskHTML() {
    const side =
      '<aside class="d-sidebar">' +
        '<div class="d-brand"><span class="logo">r</span> rpi</div>' +
        '<div class="d-side-row">' + svg("panel", 14) + ' 新建会话 <span class="kbd">Ctrl N</span></div>' +
        '<div class="d-side-row">' + svg("search", 14) + ' 搜索会话 <span class="kbd">Ctrl K</span></div>' +
        '<div class="d-side-row">' + svg("timeline", 14) + ' 最近会话 <span class="kbd">⌄</span></div>' +
        '<div class="d-side-label">项目 · demo-api</div>' +
        '<div class="d-side-sess active"><span class="rw-dot"></span><span class="t">审阅 composer 槽位方案</span><span class="age">2m</span></div>' +
        '<div class="d-side-sess"><span class="t">检查登录流程</span><span class="age">51m</span></div>' +
        '<div class="d-side-sess"><span class="t">重构重试辅助函数</span><span class="age">3h</span></div>' +
        '<div class="d-side-label">项目 · demo-docs</div>' +
        '<div class="d-side-sess"><span class="t">发布说明草稿</span><span class="age">Dec 19</span></div>' +
        '<div class="d-side-bottom">' +
          '<div class="d-side-row" data-action="open-settings">' + svg("gear", 14) + ' 设置 <span class="kbd">Ctrl ,</span></div>' +
        "</div>" +
      "</aside>";
    return (
      '<div class="desk">' + side +
        '<div class="d-main">' +
          toolbarHTML(false) +
          drawerHTML(false) +
          transcriptHTML(false) +
          composerHTML(false) +
        "</div>" +
      "</div>"
    );
  }

  /* ---------------- settings mock sheets ---------------- */
  const SHEETS = {
    a: {
      title: "运行时设置 › 扩展（host 级）",
      where: "入口：检查器 · 运行时设置面板",
      rows: [
        ["语音输入 · 语音识别 STT", "Base URL · Model · API Key · 语言提示"],
        ["语音输入 · 提示词润色", "预设 · Base URL · Model · API Key · 润色指令"],
        ["（未来）执行轨迹", "保留位置：扩展分区，按插件分组"],
        ["（未来）待办 / 子代理 / 计划模式", "同分区，每插件一张折叠卡"],
      ],
    },
    b: {
      title: "设置 › 扩展",
      where: "入口：侧栏底部「设置」对话框新增「扩展」分组",
      rows: [
        ["语音输入", "已启用 · 2 个输入框按钮 + 扩展设置"],
        ["语音输入 · 识别接口", "Base URL / Model / API Key / 语言提示"],
        ["语音输入 · 润色接口", "预设 / Base URL / Model / API Key / 润色指令"],
        ["（未来）扩展管理", "已安装 / 默认展开 / 置顶"],
      ],
    },
    c: {
      title: "扩展设置（插件自带卡片）",
      where: "入口：输入框槽位托盘的第 6 格 ＋ 工具栏抽屉",
      rows: [
        ["语音输入 - 语音识别 STT", "Base URL · Model · API Key · 语言提示"],
        ["语音输入 - 提示词润色", "预设 · Base URL · Model · API Key · 润色指令"],
        ["宿主级设置", "全局「设置 › 扩展」聚合入口保留"],
      ],
    },
    d: {
      title: "扩展中心",
      where: "入口：顶部工具栏「⋯」→ 扩展设置；与运行时设置分开",
      rows: [
        ["已安装插件", "语音输入（2 个输入框槽位）· 执行轨迹 · 待办 · 子代理 · 计划模式"],
        ["语音输入设置", "STT / 润色 两段表单"],
        ["会话级运行时设置", "维持原样：模型 / 思考深度 / 启用的工具"],
      ],
    },
    e: {
      title: "扩展设置 · 独立一级入口",
      where: "入口：侧栏底部「扩展」独立条目 + 输入框插件坞末尾齿轮",
      rows: [
        ["语音输入", "按住说话 · 润色提示词"],
        ["语音输入接口", "STT / 润色 两段表单"],
        ["插件坞排序", "拖拽排序 · 移出/放入折叠层"],
        ["工具设置", "维持原样：运行时设置只负责会话运行时"],
      ],
    },
    e1: {
      title: "扩展设置 · 独立一级入口（E1）",
      where: "入口：侧栏底部「扩展」+ 坞尾固定槽位 6 齿轮（只显示已用槽位）",
      rows: [
        ["语音输入", "按住说话 · 润色提示词（槽位 1 / 2）"],
        ["语音输入接口", "STT / 润色 两段表单"],
        ["折叠插槽 · 槽位 5", "仅在 5–6 槽时出现；多余插件折入此槽"],
        ["工具设置", "维持原样：运行时设置只负责会话运行时"],
      ],
    },
    e2: {
      title: "扩展设置 · 共边坞入口（E2）",
      where: "入口：侧栏底部「扩展」+ 坞内固定槽位 6 齿轮",
      rows: [
        ["语音输入", "按住说话 · 润色提示词（槽位 1 / 2）"],
        ["语音输入接口", "STT / 润色 两段表单"],
        ["坞与卡片", "零间距共边；槽位 1–4 普通、5 折叠、6 固定设置"],
        ["工具设置", "维持原样"],
      ],
    },
    e3: {
      title: "扩展设置 · 折叠坞入口（E3）",
      where: "入口：侧栏底部「扩展」+ 坞内固定槽位 6 齿轮",
      rows: [
        ["语音输入", "按住说话 · 润色提示词（槽位 1 / 2）"],
        ["折叠插槽（槽位 5）", "默认不出现；第 3/4 个普通插件折进 +N，点开就地展开"],
        ["语音输入接口", "STT / 润色 两段表单"],
        ["工具设置", "维持原样"],
      ],
    },
    e4: {
      title: "扩展设置 · 顶角坞入口（E4）",
      where: "入口：侧栏底部「扩展」+ 坞内固定槽位 6 齿轮",
      rows: [
        ["语音输入", "按住说话 · 润色提示词（槽位 1 / 2）"],
        ["坞位置", "卡片右上角外侧横排（1×3），卡片保持全宽"],
        ["折叠插槽 · 槽位 5", "仅 6 槽满载时出现"],
        ["工具设置", "维持原样"],
      ],
    },
    e5: {
      title: "扩展设置 · 自适应宫格坞入口（E5）",
      where: "入口：侧栏底部「扩展」+ 坞内固定槽位 6 齿轮",
      rows: [
        ["语音输入", "按住说话 · 润色提示词（槽位 1 / 2）"],
        ["宫格规则", "3 格→1×3（36px，gap6）；4 格→2×2（34px，gap5）；5–6 格→2×3（32px，gap4）"],
        ["折叠插槽 · 槽位 5", "满载 6 槽时显示 +2，点开小弹层"],
        ["工具设置", "维持原样"],
      ],
    },
    current: {
      title: "语音输入接口设置",
      where: "入口：voice 插件自己注入在 .composer-options 的齿轮按钮",
      rows: [
        ["语音识别 STT", "Base URL · Model · API Key · 语言提示"],
        ["提示词润色", "预设 · Base URL · Model · API Key · 润色指令"],
        ["问题", "三个按钮全部挤进输入框 .composer-options，换行两张行"],
      ],
    },
  };

  function sheetHTML() {
    if (!state.sheet) return "";
    const data = SHEETS[state.scheme] || SHEETS.current;
    return (
      '<div class="mock-sheet-backdrop" data-action="close-sheet" style="position:fixed;inset:0;z-index:200;background:#11131866;display:flex;align-items:center;justify-content:center;padding:16px">' +
        '<div class="mock-sheet" role="dialog" aria-modal="true" style="width:min(520px,100%);max-height:86vh;overflow:auto;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px 20px;box-shadow:var(--shadow);cursor:default" onclick="event.stopPropagation()">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:4px">' +
            '<h3 style="font-size:15px">' + data.title + "</h3>" +
            '<button class="rw-icon-btn" data-action="close-sheet" aria-label="关闭">' + svg("x", 16) + "</button>" +
          "</div>" +
          '<p class="note" style="margin:0 0 12px">' + data.where + "</p>" +
          data.rows.map(function (r) {
            return '<div style="border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-top:8px;background:var(--soft)"><b style="font-size:12.5px">' + r[0] + '</b><div class="note" style="margin-top:2px">' + r[1] + "</div></div>";
          }).join("") +
        "</div>" +
      "</div>"
    );
  }

  /* ---------------- render + wiring ---------------- */
  function autoGrow(ta) {
    if (!ta) return;
    ta.style.height = "auto";
    const line = parseFloat(getComputedStyle(ta).lineHeight) || 26;
    const max = line * 6 + 24;
    const min = line + 21;
    ta.style.height = Math.max(min, Math.min(max, ta.scrollHeight)) + "px";
    ta.style.overflowY = ta.scrollHeight > max ? "auto" : "hidden";
  }

  function render() {
    const root = document.getElementById("stage");
    if (!root) return;
    const active = document.activeElement;
    const keepFocus = active && active.tagName === "TEXTAREA" && root.contains(active);
    const draft = keepFocus ? active.value : null;
    root.innerHTML =
      '<div class="phone-wrap">' +
        '<div class="phone-col"><p class="phone-label">手机 390 × 844 · rpi-web 移动布局</p>' + phoneHTML() + "</div>" +
        '<div class="phone-col desk-col"><p class="phone-label">桌面 1008 × 560 · rpi-web 桌面布局</p><div class="desk-scroll">' + deskHTML() + "</div></div>" +
      "</div>" +
      sheetHTML() +
      '<div class="measure-line" style="margin-top:12px;font-size:12px;color:var(--muted)"></div>';

    root.querySelectorAll("textarea").forEach(function (ta) {
      if (draft !== null && ta.classList.contains("auto")) ta.value = draft;
    });
    root.querySelectorAll("textarea.auto").forEach(autoGrow);
    var dta = root.querySelector("textarea.c-ta");
    if (dta) {
      dta.style.height = state.pinnedEditor ? "152px" : "74px";
      dta.style.overflowY = state.pinnedEditor ? "auto" : "hidden";
    }
    var bta = root.querySelector("textarea.b-ta");
    if (bta) {
      bta.style.height = "auto";
      const line = parseFloat(getComputedStyle(bta).lineHeight) || 26;
      const min = line * 2 + 21;
      const max = line * 6 + 24;
      bta.style.height = Math.max(min, Math.min(max, bta.scrollHeight)) + "px";
      bta.style.overflowY = bta.scrollHeight > max ? "auto" : "hidden";
    }
    if (draft !== null) {
      const ta = root.querySelector("textarea.auto");
      if (ta) { ta.focus(); ta.setSelectionRange(draft.length, draft.length); }
    }
    measure();
    root.querySelectorAll("textarea").forEach(function (ta) {
      ta.addEventListener("input", function () {
        if (ta.classList.contains("auto") || ta.classList.contains("b-ta")) {
          ta.style.height = "auto";
          const line = parseFloat(getComputedStyle(ta).lineHeight) || 26;
          const min = (ta.classList.contains("b-ta") ? line * 2 : line) + 21;
          const max = line * 6 + 24;
          ta.style.height = Math.max(min, Math.min(max, ta.scrollHeight)) + "px";
          ta.style.overflowY = ta.scrollHeight > max ? "auto" : "hidden";
          ta.style.overflowY = ta.scrollHeight > max ? "auto" : "hidden";
        }
        measure();
      });
    });
  }

  function measure() {
    const out = document.querySelector(".measure-line");
    if (!out) return;
    const phone = document.querySelector(".phone");
    const area = phone && phone.querySelector(".rw-composer-area");
    const desk = document.querySelector(".desk");
    const darea = desk && desk.querySelector(".d-composer-area");
    if (!area) return;
    /* measure in layout px (zoom-independent) on the unscaled elements */
    const ph = area.getBoundingClientRect().height / (phone.getBoundingClientRect().width / 390 || 1);
    const dh = darea ? darea.getBoundingClientRect().height : 0;
    const zoom = darea ? darea.closest(".desk").getBoundingClientRect().width / 1008 : 1;
    var dockInfo = "";
    var pdock = phone.querySelector(".e-dock");
    if (pdock) {
      var pscale = phone.getBoundingClientRect().width / 390 || 1;
      var pr = pdock.getBoundingClientRect();
      dockInfo = " · 手机坞 <b>" + pdock.dataset.used + "/6 槽" + (pdock.classList.contains("is-ghost") ? "（含预留）" : Number(pdock.dataset.cells) > Number(pdock.dataset.used) ? "（展开 " + pdock.dataset.cells + " 格）" : "") + " · " + Math.round(pr.width / pscale) + "×" + Math.round(pr.height / pscale) + "px</b>";
    }
    var ddock = desk && desk.querySelector(".e-dock");
    if (ddock) {
      var dscale = desk.getBoundingClientRect().width / 1008 || 1;
      var dr = ddock.getBoundingClientRect();
      dockInfo += " · 桌面坞 <b>" + ddock.dataset.used + "/6 槽" + (ddock.classList.contains("is-ghost") ? "（含预留）" : Number(ddock.dataset.cells) > Number(ddock.dataset.used) ? "（展开 " + ddock.dataset.cells + " 格）" : "") + " · " + Math.round(dr.width / dscale) + "×" + Math.round(dr.height / dscale) + "px</b>";
    }
    out.innerHTML = "实测：手机输入区高 <b>" + Math.round(ph) + "px</b> · 桌面输入区高 <b>" + Math.round(dh / zoom) + "px</b>" + dockInfo + "（含输入框、插件坞与指标行；随「显示预留槽位」、插件载荷与已输入行数实时变化）";
  }

  document.addEventListener("click", function (event) {
    const target = event.target.closest("[data-action]");
    if (!target) {
      let changed = false;
      if (state.popover && !event.target.closest("[data-popover]") && !event.target.closest(".tb-more")) {
        state.popover = false;
        changed = true;
      }
      if (state.eFoldOpen && !event.target.closest(".e-dock")) {
        state.eFoldOpen = false;
        changed = true;
      }
      if (changed) render();
      return;
    }
    const action = target.dataset.action;
    if (action === "toggle-popover") {
      event.stopPropagation();
      state.popover = !state.popover;
    } else if (action === "pin" || action === "unpin") {
      const id = target.dataset.plugin;
      if (action === "pin") {
        state.overflow = state.overflow.filter(function (x) { return x !== id; });
        state.pinned.push(id);
      } else {
        state.pinned = state.pinned.filter(function (x) { return x !== id; });
        state.overflow.push(id);
      }
      state.popover = true;
    } else if (action === "toggle-drawer") {
      state.drawer = !state.drawer;
    } else if (action === "toggle-pin") {
      state.pinnedEditor = !state.pinnedEditor;
    } else if (action === "expand-d") {
      state.collapsedD = false;
    } else if (action === "collapse-d") {
      state.collapsedD = true;
    } else if (action === "settings" || action === "open-settings") {
      state.sheet = "settings";
    } else if (action === "close-sheet") {
      state.sheet = null;
    } else if (action === "toggle-efold") {
      event.stopPropagation();
      if (state.scheme === "e3") state.eExpanded = !state.eExpanded;
      else state.eFoldOpen = !state.eFoldOpen;
    } else if (action === "mic" || action === "polish" || action === "future") {
      /* visual press feedback only */
      target.classList.add("pressed");
      setTimeout(function () { target.classList.remove("pressed"); }, 180);
    } else if (action.indexOf("plugin-") === 0) {
      target.setAttribute("aria-pressed", target.getAttribute("aria-pressed") === "true" ? "false" : "true");
    }
    syncControls();
    render();
  });

  /* controls rendered by each page via [data-ctl] buttons */
  function syncControls() {
    const count = pluginCount();
    document.body.classList.toggle("show-slots", state.showSlots);
    document.body.classList.toggle("plugins-0", count === 0);
    document.body.classList.toggle("plugins-3", count > 0 && count < 6);
    document.body.classList.toggle("d-collapsed", state.collapsedD);
    document.querySelectorAll("[data-ctl]").forEach(function (btn) {
      const k = btn.dataset.ctl;
      if (k === "slots") btn.setAttribute("aria-pressed", String(state.showSlots));
      if (k === "mode-none") btn.setAttribute("aria-pressed", String(state.mode === "none"));
      if (k === "mode-voice") btn.setAttribute("aria-pressed", String(state.mode === "voice"));
      if (k === "mode-4") btn.setAttribute("aria-pressed", String(state.mode === "mode4"));
      if (k === "mode-full") btn.setAttribute("aria-pressed", String(state.mode === "full"));
      if (k === "scene-welcome") btn.setAttribute("aria-pressed", String(state.scene === "welcome"));
      if (k === "scene-chat") btn.setAttribute("aria-pressed", String(state.scene === "chat"));
    });
    const d = document.body.dataset.scheme;
    if (d === "d") {
      document.body.classList.toggle("d-collapsed", state.collapsedD);
    }
  }

  document.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-ctl]");
    if (!btn) return;
    const k = btn.dataset.ctl;
    if (k === "slots") state.showSlots = !state.showSlots;
    else if (k === "mode-none") state.mode = "none";
    else if (k === "mode-voice") state.mode = "voice";
    else if (k === "mode-full") state.mode = "full";
    else if (k === "mode-4") state.mode = "mode4";
    else if (k === "scene-welcome") state.scene = "welcome";
    else if (k === "scene-chat") state.scene = "chat";
    syncControls();
    render();
  });

  window.__rpiStage = { state: state, render: function () { syncControls(); render(); } };

  document.addEventListener("DOMContentLoaded", function () {
    syncControls();
    render();
    document.body.classList.toggle("d-collapsed", state.collapsedD);
  });
})();
