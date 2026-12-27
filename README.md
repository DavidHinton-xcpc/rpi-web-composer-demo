# rpi-web 输入区与插件槽位 · 五套重设计方案

2026-12-26 · 基线 rpi-web 0.2.x（`packages/rpi-web/frontend/src`，Voice Input `0.1.0-voice.2`）。
静态页面，无依赖无构建，design token 取自 `styles.css`，可切换明暗主题。

**在线地址：** https://davidhinton-xcpc.github.io/rpi-web-composer-demo/

## 页面

| 页面 | 说明 |
|---|---|
| [index.html](index.html) | 总览：现状问题、五套方案对比表、四个议题（工具栏 / 输入框 / 底部槽位 / 扩展设置）的逐项回答、统一槽位契约 |
| [current.html](current.html) | 现状 1:1 复刻（390×844 手机 + 1008×560 桌面），标注两处问题点与源码证据 |
| [demo-a.html](demo-a.html) | **方案 A** 单行自适应 + 底部 6 格槽位条（改动最小） |
| [demo-b.html](demo-b.html) | **方案 B** 插件条置顶卡片 + 2 行起输入框 |
| [demo-c.html](demo-c.html) | **方案 C** 两行起 + 📌 固定展开 + 卡片内 6 格小托盘 + 工具栏抽屉 |
| [demo-d.html](demo-d.html) | **方案 D** 48px 胶囊折叠 / 聚焦展开（对话区多约 90px） |
| [demo-e.html](demo-e.html) | **方案 E** 插件坞独立于输入框 + 侧栏「扩展」一级入口 |

## 每页都能玩的开关

- **显示预留槽位**：给所有空孔位画虚线框，区分「预留」与「已占用」。
- **无插件 / 仅 Voice Input / + 工具栏插件**：三种插件载荷（0 个 / 现在 Voice Input 的 3 个按钮 / 再加上执行轨迹、待办、子代理、计划模式 4 个演示插件）。
- **空会话 / 对话中**：切换会话空态与有消息时显示；输入区高度规则不变。
- 方案 C 另有 📌 固定展开；方案 D 点胶囊展开、点右上收起；工具栏「⋯」可图钉切层级、方案 C 展开抽屉、方案 E 吸附弹层分「已置顶 / 折叠」两段。

## 调查结论（源码证据）

- **输入框固定 4 行**：`composer-refinement.css:28-29` `.workspace .composer textarea { min-height:84px; height:84px }`，移动端 `:286` 提到 92px；单行输入时下方约 3 行空白。
- **Voice Input 3 按钮挤进 `.composer-options`**：插件 `UI/voice-input.js` 追加 3 个 `button.vi-tool-btn` 到 `.composer-options`，宿主只声明 `.workspace .composer-options button { padding:4px 8px }`；手机端换行成两层，另增约 38px。
- **插件设置自建弹窗**：`ui/voice-input.js` `openSettings()` 注入 `.vi-settings`，与宿主「设置」「运行时设置」并列却无统一入口。
- **顶部工具栏无插件位**：`App.tsx:7810-7892` 只有 4 个固定按钮。
- **实测手机输入区高度**（1280 视口，空输入，仅 Voice Input）：现状 245px；A 191px；B 211px；C 214px；D 胶囊 91px（展开 191px）；E 190px（不含坞）。无插件时：现状 210px；A 142px；B 169px；C 169px；D 91px；E 142px。

## 统一前提（五套都遵守）

- 不改功能：附件、模型、思考深度、发送 / 停止 / 继续、排队、语音输入三按钮、明细入口、工具栏 4 个按钮、侧栏全部保留。
- 槽位契约：宿主提供固定 6 个输入框槽位（`data-plugin-slot="composer-1..6"`，第 6 格约定为扩展设置）；工具栏第一层 4 格（手机 2 格）+ 1 个「⋯」溢出入口，按插件 `pinned` / `order` 分层与排序。
- 默认不画虚线（不干扰视觉），只在打开「显示预留槽位」时显示全部孔位。
- 插件设置表单必须落在宿主统一入口下，插件不再自建齿轮按钮与全屏弹窗。
