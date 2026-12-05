# agy-check

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/github/package-json/v/kid0114/agy-check?label=version)](https://github.com/kid0114/agy-check/releases)
![Runtime dependencies: 0](https://img.shields.io/badge/runtime%20deps-0-brightgreen)

**面向 Google Antigravity CLI（`agy`）的自托管多端实时面板、用量分析、配额监控与多账号一键切换工具。** agy-check 把本地 `agy` 会话日志变成实时面板，可在电脑、平板或手机（可安装为 PWA）上打开，支持局域网、TUN 虚拟组网（Tailscale / ZeroTier / WireGuard），也可通过 SSH 隧道查看远程服务器。

- **16 周用量热力图**：Token、费用与轮次分析，可按服务商、模型和账号筛选
- **Gemini 与 Third-party（3P / Claude）配额监控**：所有已保存账号的 5 小时与每周窗口一目了然，支持智能自动刷新或可选的手动刷新
- **提示词缓存命中率**：逐轮统计并自动诊断未命中原因，附带输出速度与 API 等价费用估算
- **持久化多账号切换**：将 `agy` 登录资料保存在系统钥匙串（macOS Keychain / Linux Secret Service），免重新登录一键切号
- **会话管理**：在任意屏幕搜索、重命名、归档或批量删除会话，支持浅色 / 深色主题

零运行时依赖、无遥测，`agy` 内的 `/check` 不消耗 token；在你主动开启局域网访问之前，只监听 `127.0.0.1`。

[English](./README.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/panel-overview-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/panel-overview-light.png">
  <img alt="agy-check 电脑端面板" src="./assets/panel-overview-dark.png">
</picture>

<p align="center">
  <img src="./assets/phone-overview.png" alt="手机端总览" width="195">
  <img src="./assets/phone-heatmap.png" alt="手机端用量热力图" width="195">
  <img src="./assets/phone-sessions.png" alt="手机端会话卡片" width="195">
  <img src="./assets/phone-detail.png" alt="手机端会话详情" width="195">
</p>

<sub>电脑、平板与手机通过 Server-Sent Events 实时同步。首图会跟随 GitHub 的浅色 / 深色主题切换。所有截图均为虚构的演示数据。</sub>

---

## v0.5.0 新特性

- **浅色 / 深色主题**：默认跟随系统，手动切换后记住你的选择；图表、逐轮迷你走势图和手机配对页同步换肤。
- **用量热力图**：16 周按日日历 + 模型 × 账号矩阵，可在 Token、费用、轮次三种指标间切换。
- **Gemini 与 3P 的 5 小时 + 每周配额**同时显示在配额卡片和顶栏账号菜单中，刷新失败时给出更明确的原因。
- **更聪明的配额刷新**：失败按 30 秒 → 60 秒 → 3 分钟退避重试，配额窗口重置约 5 秒后自动刷新，过期的当前登录自动续期，并新增[手动刷新模式](#配额刷新模式)，可彻底关闭后台配额请求。
- **更安全的 `/check` Hook**：只响应请求开头显式输入的 `/check`，每条命令原子认领、绝不重复执行。详见 [CHECK-HOOK-SAFETY.md](./CHECK-HOOK-SAFETY.md)。
- **更稳的接口移交与后台进程**：接口移交不再丢掉同时打开的多个 `agy` 窗口，忽略一次性的 `agy -p` 运行；`panel stop` 会先核对进程身份再关闭。

---

## 核心优势

- **多端与远程服务器实时同步**：终端状态栏、电脑浏览器、手机 / 平板（PWA、6 位配对码、30 天免重登）全打通，可走局域网、TUN 虚拟组网，也支持无头服务器（`--lan --networks <cidr>` 或 SSH 隧道）。
- **持久化多账号切换**：将多个 Google Antigravity（`agy`）账号的认证资料按原字节保存在系统钥匙串（macOS Keychain / Linux `secret-tool` 中的 `agy-check-vault`，绝不明文落盘）。在电脑端顶栏或命令行即可登录新号或一键切号，切换前自动备份、支持撤销、切换后立即同步配额，并可通过 `agy-check run` 跨终端原地重启会话。
- **用量分析**：GitHub 风格的贡献热力图与模型 × 账号矩阵，Token、估算费用和轮次花在哪里一目了然。
- **深度配额与缓存洞察**：所有已保存账号的 Gemini 与 3P 5 小时 / 每周窗口、切号残留的 **unsynced** 窗口告警、按时间范围估算的 API 费用，以及缓存未命中自动诊断。
- **随时随地管理会话**：搜索、持久化重命名（回写 `agy` 真实数据源）、归档 / 取消归档，以及 **Select all** 全选后批量归档或安全删除（会先检查运行中的窗口）。
- **纯本地、零负担**：零运行时依赖、`/check` 零 token、无遥测，开启 `--lan` 之前只监听 `127.0.0.1`。

| 想在哪里看 | 启动命令 | 说明 |
|---|---|---|
| **本机电脑** | `/check`（或 `agy-check panel`） | 打开 `http://127.0.0.1:18721` |
| **手机 / 平板（同一局域网）** | `/check lan` | 输出局域网地址 + 6 位配对码（30 天免重登，支持 PWA） |
| **远程 / 无头服务器（TUN / 局域网）** | `agy-check panel --daemon --lan --networks 10.0.0.0/24` | 通过 TUN 虚拟组网（Tailscale / ZeroTier / WireGuard）或服务器局域网，从笔记本和手机直接访问 |
| **远程服务器（SSH 隧道）** | `ssh -L 18721:127.0.0.1:18721 user@server` | 服务器仍只监听 `127.0.0.1`，在本机打开 `http://127.0.0.1:18721` |
| **终端 / 命令行** | 底部状态栏、`/check ls`、`agy-check ls` | 实时速度、工具耗时、缓存命中、配额与纯文本会话表 |

---

## 多端与远程服务器接入

无需云账号或第三方中转，按 `agy` 运行的位置选择对应方式即可：

### 1. 本机查看（默认）

在 `agy` 中输入 `/check`（由 Hook 在调用模型之前拦截，不消耗 token）。它会在后台启动或复用 `http://127.0.0.1:18721` 的面板，并自动打开浏览器。

### 2. 同一局域网多端查看（手机 / 平板 / 另一台电脑）

在 `agy` 中输入 `/check lan`（或在终端运行 `agy-check panel --daemon --lan`），会输出可访问的局域网地址（例如 `http://<局域网IP>:18721/`）和一个 6 位配对码：

1. 在手机、平板或另一台电脑上打开该地址并输入配对码（10 分钟内有效、仅限使用一次、输错 5 次即作废）。
2. 配对后通过随机 HttpOnly Cookie 保持 30 天免重登（只保存其 SHA-256 哈希，写入权限为 `0600` 的 `agy-hud-panel-lan.json`）。也可以“添加到主屏幕”作为 PWA 使用，主屏幕应用内需单独配对一次。
3. 随时可通过宿主机的 **Phone** 按钮、`agy-check panel pair` 或 `/check lan --revoke` 管理设备。

<p align="center">
  <img src="./assets/phone-pair.png" alt="手机端一次性配对页面" width="240">
</p>

### 3. 远程 / 无头服务器接入（TUN 组网或 SSH 隧道）

`agy` 跑在远程 Linux/macOS 服务器、HomeLab 或云主机上？有两种安全方式让所有设备都能看到它的面板：

- **通过 TUN 虚拟组网（Tailscale / ZeroTier / WireGuard）或服务器所在局域网段。** 放行一次 CIDR 网段，之后手机、平板和笔记本都能凭 6 位配对码访问（手机无需安装 SSH 客户端）：
  ```bash
  # 在服务器上运行（例如你的 TUN 组网网段，Tailscale 可用 100.64.0.0/10；多个网段用逗号分隔）
  agy-check panel --daemon --lan --networks 10.0.0.0/24
  # 或在 agy 内运行：
  /check lan --networks 10.0.0.0/24
  ```
  <sub>`--lan` 默认只响应物理网卡（`en*` / `eth*` / `wlan*` / `wl*`），虚拟机网桥和 TUN 网卡会返回 `403`。用 `--networks` 添加网段后即可放行 TUN 组网，也能覆盖使用 `ens*` / `enp*` 等新式网卡名的 Linux 服务器。传入 `--networks none` 可清空列表。</sub>
- **通过 SSH 隧道（服务器仍只监听 `127.0.0.1`）。** 适合在笔记本上快速查看，服务器无需开放任何端口：
  ```bash
  # 在服务器上：
  agy-check panel --daemon
  # 在你的笔记本上：
  ssh -L 18721:127.0.0.1:18721 user@your-server
  ```
  然后在本机打开 `http://127.0.0.1:18721`。

> **安全说明**：已配对设备可以查看全部数据、刷新配额，以及重命名、归档或删除会话；账号切换与同步、生成配对码和注销设备仅限运行 `agy` 的宿主机操作。传输为明文 HTTP，请只在可信局域网或加密的 TUN 组网内开启 `--lan`（或改用 SSH 转发），切勿把 `18721` 端口暴露到公网。

---

## 安装

请在普通终端中运行，**不要**在正在运行的 `agy` 会话内执行（`agy` 退出时可能覆盖 `settings.json`）。重复运行安装脚本可安全地更新或修复。

**macOS / Linux**
```bash
bash <(curl -fsSL https://raw.githubusercontent.com/kid0114/agy-check/main/scripts/install.sh)
```

**Windows PowerShell**
```powershell
irm https://raw.githubusercontent.com/kid0114/agy-check/main/scripts/install.ps1 | iex
```

**Windows CMD**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/kid0114/agy-check/main/scripts/install.ps1 | iex"
```

**从本地克隆安装**
```bash
git clone https://github.com/kid0114/agy-check.git
cd agy-check
agy plugin install .
node scripts/bootstrap.js
```

安装脚本会部署插件、运行时（`~/.gemini/antigravity-cli/agy-hud-runtime/`）、`statusLine.command`、计时 Hook，以及零 token 的 `/check` Hook 与技能。你已有的 Hook、自定义的 `check` 技能，以及手动禁用（`enabled: false`）的 `/check` Hook 都会原样保留。新开一个 `agy` 会话即可看到状态栏。

---

## 面板与会话管理

- **实时同步**：通过 Server-Sent Events 监听 `agy` 会话日志、标题、annotations、锁文件与在线状态，变化约 1 秒内推送到所有已连接设备。内置 20 秒心跳、手机或笔记本休眠唤醒后自动重连并补拉、重连期间 5 秒轮询兜底，也可点击 **Live** 标记手动同步。
- **全局总览**：可滑动切换的全页时间范围（`Active`、`24h`、`Today`、`7d`、`30d`、`All`）驱动带动画的 KPI：加权缓存命中率、平均 `out` / `net≈` 速度、API 等价费用阶梯（今天 / 7 天 / 30 天 / 本月）以及按模型拆分。
- **浅色 / 深色主题**：顶栏主题按钮可在浅色与深色之间切换。点击之前面板跟随系统的 `prefers-color-scheme`，点击之后会记住你的选择。图表、逐轮迷你走势图和手机配对页都会同步换肤。
- **各种屏幕都顺手**：滚动时自适应的顶栏、覆盖手机到宽屏桌面的响应式断点，并支持 `prefers-reduced-motion` 与 `prefers-reduced-transparency`。

### 用量热力图

卡片可在 **Tokens**、**Cost**、**Turns** 三种指标之间切换，并提供两种视图：

- **按日（Daily）**：16 周贡献日历并附每周合计，可按服务商（Gemini / 3P）、模型和账号筛选。悬停预览某一天，点击固定选中，方向键按天（`↑` / `↓`）或按周（`←` / `→`）移动。侧边详情面板会把所选日期与平均值对比，并列出当天用量最多的模型和账号。
- **矩阵（Matrix）**：所选时间范围内的模型 × 账号拆分（前 10 个模型 + Other）。3P 模型带有标记；在 Cost 模式下，未定价的单元格显示为 `—`，而不是容易误导的 `$0`。

<p align="center">
  <img src="./assets/panel-heatmap-daily.png" alt="16 周按日用量热力图与当日详情面板" width="49%">
  <img src="./assets/panel-heatmap-matrix.png" alt="模型 × 账号用量矩阵" width="49%">
</p>

### 配额与账号切换

- **配额卡片**：按账号列出 Gemini 与 Third-party（3P）两类配额各自的 5 小时窗口和每周窗口，标出过时的 **unsynced** 窗口；刷新失败时会明确给出原因。
- **顶栏账号菜单（仅限本机电脑）**：同样展示每个已保存账号的 Gemini 与 3P 5 小时 / 每周配额，并提供保存、登录新号、一键切换和撤销。
- **后台刷新（默认 `auto` 模式）**：只要有面板页面打开，配额超过约 3 分钟就会刷新；失败时按 30 秒 → 60 秒 → 3 分钟退避重试，配额窗口重置约 5 秒后自动刷新，当前登录过期且存在 refresh token 时自动续期。不想要任何后台请求？切换到[手动模式](#配额刷新模式)即可。

![账号切换弹窗：显示 Gemini 与 3P 的 5 小时和每周配额](./assets/panel-accounts.png)

### 会话详情与批量操作

- **会话详情与缓存诊断**：点击任意行（`↑` / `↓` 切换、`Esc` 关闭）即可查看逐轮命中率、单轮费用，以及被标注出来的缓存未命中原因。
- **持久化重命名与归档**：重命名（`F2`，或点击标题 / 铅笔图标）和归档 / 取消归档会直接写入 `agy` 的真实数据源（有可用的本地回环接口时调用 `ConversationService/UpdateConversation`，否则原子改写 `annotations/<id>.pbtxt`），刷新页面或 `/resume` 都保持一致。
- **多选与批量删除**：点击 **Select** 开启多选（或 **Select all** 全选），即可批量归档、取消归档，或通过 `agy` 的 `DeleteConversation` 接口永久删除。删除前需输入 `DELETE` 确认，并会检测正在打开这些会话的 `agy` 窗口、允许先关闭再删除。随时可用 `agy-check panel handoff` 移交一个可用的本地接口。

<p align="center">
  <img src="./assets/panel-session-detail.png" alt="会话详情与逐轮缓存命中率" width="49%">
  <img src="./assets/panel-bulk-ops.png" alt="搜索筛选、全选与批量归档或删除" width="49%">
</p>

### 常用命令

在 `agy` 内使用（零 token）：

| 斜杠命令 | 作用 |
|---|---|
| `/check` 或 `/check panel` | 启动或复用面板并在浏览器中打开 |
| `/check lan [--networks <cidr,...>\|none] [--revoke]` | 开启多端局域网 / TUN 访问，输出地址与配对码 |
| `/check ls [active\|24h\|today\|7d\|30d\|all]` | 在对话中输出会话表 |
| `/check session [id]` | 查看某个会话的逐轮缓存详情（默认当前会话） |
| `/check refresh` | 刷新配额并输出会话表 |
| `/check sync [--apply]` | 预览或执行可选的账号同步 |
| `/check stop` | 停止后台面板 |

Hook 只响应请求开头显式输入的 `/check`，即使 `agy` 重复进入 Hook，每条命令也只会执行一次。详见 [CHECK-HOOK-SAFETY.md](./CHECK-HOOK-SAFETY.md)。

独立命令行（可选软链：`ln -s ~/.gemini/antigravity-cli/agy-hud-runtime/runtime/bin/agy-check.js ~/.local/bin/agy-check`）：

```text
agy-check panel [--port 18721] [--daemon] [--open]   启动面板（127.0.0.1）
   [--lan] [--networks <cidr,...>|none]              开启多端局域网 / TUN 模式与配对码
agy-check panel pair | revoke                        生成新配对码 | 注销所有已配对设备
agy-check panel handoff                              把当前 agy 窗口的本地接口移交给面板（用于永久删除）
agy-check panel stop                                 停止后台面板
agy-check ls [--range 24h] [--sort recent]           输出会话表
   [--account all|unsynced|email] [--q text] [--limit 20] [--refresh] [--json]
agy-check session <id-prefix> [--json]               逐轮缓存命中率与未命中诊断
agy-check account [list|save|switch|sign-in|remove]  在系统钥匙串中管理已保存的 agy 凭证（仅限本机）
agy-check run [--owned-surface] [--] [agy args...]   以受管模式启动 agy（同步时原地重启）
agy-check managed [list|replace|stop|close] [--json] 查看或控制受管的 agy 会话
agy-check sync [--apply]                             预览（默认）或执行账号同步
agy-check config                                     状态栏配置向导
agy-check update                                     更新运行时
```

---

## 终端状态栏与多账号同步

![状态栏](./assets/demo.png)

相比上游 [`agy-hud`](https://github.com/icebear0828/agy-hud)，状态栏新增基于 Hook 计时的输出速度（含思考的总速 `out`，以及扣除工具等待后的可见文本速度 `net≈`）、累计工具耗时 `tooltime`、默认开启的精确缓存命中率（冷启动轮次记为 `0.0%`，另附整会话 `avg`）、原生 `antigravity-cli` 会话日志解析，以及按账号隔离的配额缓存。

- **多账号配额与凭证保存**：配额快照按账号邮箱缓存，并按服务商窗口合并（过期窗口会被丢弃；尚未使用、没有重置倒计时的 100% 3P 配额会保留），切号后仍可把非活跃账号上次记录的余量与当前登录对照查看。在 macOS（以及装有 `secret-tool` 的 Linux）上，本机电脑面板的账号菜单和 `agy-check account` 可将账号保存到系统钥匙串（`agy-check-vault`，绝不明文落盘，也绝不下发给浏览器）、在自动备份当前登录后开始登录新账号，并一键切换当前 `agy` 登录。每次切换都会先备份再覆盖、写入后回读校验、弹出可撤销提示，并立即刷新配额：token 未过期则直接拉取，已过期则串行执行一次 0 token 的 `agy models` 续期。切换严格限定在 `127.0.0.1`，已配对手机会收到 `403`。内存中仍持有旧登录的 `agy` 窗口，会在面板、命令行和它自己的状态栏中标记为 **unsynced**。
- **跨终端受管启动器与可选同步脚本**：通过 `agy-check run` 启动交互式 `agy`（兼容 iTerm2、Apple Terminal、Ghostty、WezTerm、Kitty、VS Code、tmux 及 Linux/SSH），账号同步时会在同一标签页**原地重启**会话（`agy-check managed replace`），并以退出码 `0` 干净关闭空的受管标签页。如果你提供了同步脚本（默认是 Antigravity 数据目录下的 `agy-sync.sh`，通常为 `~/.gemini/antigravity-cli/agy-sync.sh`，也可用 `AGY_SYNC_SCRIPT` 指定任意路径），面板会先以 `--dry-run` 预览，经本机明确确认后才真正执行，随后按顺序触发一次配额刷新。本仓库不附带同步脚本，脚本不存在时 Sync 按钮保持隐藏。

---

## 指标来源与配置一览

| 项目 | 数据来源 | 说明 |
|---|---|---|
| **输出速度（`out` / `net≈`）与 `tooltime`** | `agy` Hook（`speed-cache/`）+ 会话日志 | 将模型解码时间与工具等待分开；`out` 含思考，`net≈` 为可见文本 |
| **缓存命中率与未命中原因** | `transcript.jsonl` | 精确计算 `cache_read / (input + cache_read + cache_write)`（冷启动轮次为 `0.0%`）；标出切换模型、5 分钟 TTL、上下文缩减 >25% 或前缀变化 |
| **估算 API 费用** | `transcript.jsonl` + [`runtime/cost.js`](./runtime/cost.js) | 按每轮发生时的 Google API / 合作伙伴模型牌价估算；未知模型显示 **unpriced**；会员额度不按 token 计费 |
| **用量热力图与矩阵** | 逐轮会话日志数据，按账号归属 | 16 周按日日历与模型 × 账号矩阵；Tokens / Cost / Turns |
| **配额与多账号漂移** | Antigravity 配额接口 + 本地钥匙串 / 会话锁 | 按服务商区分 5 小时与每周窗口，按账号邮箱缓存；仍持有旧登录的已打开窗口标记为 **unsynced** |
| **会话标题、归档与删除** | `agy` 本地接口 / `annotations/*.pbtxt` | 写回 `agy` 真实数据源；永久删除走 `DeleteConversation`（必要时用 `agy-check panel handoff`） |
| **已保存账号与切换** | 系统钥匙串（`agy-check-vault`）+ `agy-check-vault-meta.json`（`0600`） | 纯钥匙串原样切换（不扫描二进制）；当前登录过期且存在 refresh token 时自动续期，仅更新已保存账号的钥匙串条目；仅限本机电脑（局域网 / TUN 返回 `403`） |
| **状态栏** | `agy-check config` 或 `agy-hud.config.json` | 交互式向导调整主题、速度 / 缓存 / 费用开关、配额样式（`table` / `compact` / `models`）及 Nerd Fonts |
| **配额刷新模式** | `AGY_CHECK_QUOTA_REFRESH` 或 `agy-hud-settings.json` | `auto`（默认）或 `manual` |

## 配置

agy-check 读取三类设置：

| 设置 | 位置 | 用途 |
|---|---|---|
| 状态栏显示 | `agy-hud.config.json`（或 `agy-check config`） | 速度、缓存、费用、配额样式、Nerd Fonts、阈值、语言 |
| 配额刷新模式 | Antigravity 数据目录下的 `agy-hud-settings.json` | `"quotaRefresh": "auto"` 或 `"manual"` |
| 环境变量 | `AGY_CHECK_QUOTA_REFRESH`、`AGY_HUD_DATA_DIR`、`AGY_SYNC_SCRIPT` | 覆盖设置与路径，见[下文](#环境变量) |

### 状态栏（`agy-hud.config.json`）

运行 `agy-check config`，或编辑 `~/.gemini/antigravity-cli/agy-hud-runtime/runtime/agy-hud.config.json`。工作目录下的项目级 `./agy-hud.config.json` 优先生效。

<details>
<summary>查看默认 <code>agy-hud.config.json</code> 示例</summary>

```json
{
  "display": {
    "useNerdFonts": false,
    "showSpeed": true,
    "showToolTime": true,
    "showTurnCacheHitRate": true,
    "showSessionCacheHitRate": true,
    "cacheSmoothing": false,
    "quotaStyle": "table",
    "showCost": false
  },
  "thresholds": {
    "warning": 0.7,
    "critical": 0.9
  },
  "language": "auto"
}
```

</details>

### 配额刷新模式

- **`auto`（默认）**：状态栏与面板在后台刷新配额，调度规则见[配额与账号切换](#配额与账号切换)。
- **`manual`**：状态栏与面板都不发起任何后台配额请求。只有在你点击 **Refresh**、运行 `agy-check ls --refresh`（或 `/check refresh`）、切换账号，或尚无任何配额缓存时才会刷新。

要启用手动模式，在 Antigravity 数据目录下创建 `agy-hud-settings.json`（通常为 `~/.gemini/antigravity-cli/agy-hud-settings.json`）：

```json
{
  "quotaRefresh": "manual"
}
```

也可以设置 `AGY_CHECK_QUOTA_REFRESH=manual`，它的优先级高于该文件。状态栏由 `agy` 拉起，只能看到 `agy` 启动时的环境变量，因此设置文件更可靠。修改文件后，下一次刷新检查即生效；环境变量只对设置之后启动的进程生效（可用 `/check stop` 再 `/check` 重启面板）。

### 环境变量

| 变量 | 默认值 | 作用 |
|---|---|---|
| `AGY_CHECK_QUOTA_REFRESH` | 未设置（`auto`） | `auto` 或 `manual`；优先于 `agy-hud-settings.json` 中的 `quotaRefresh` |
| `AGY_HUD_DATA_DIR` | `~/.gemini/antigravity-cli`（也会查找 `$XDG_DATA_HOME`、`%APPDATA%`、`%LOCALAPPDATA%`） | Antigravity 数据目录，用于会话日志、缓存、`agy-hud-settings.json` 以及默认同步脚本路径 |
| `AGY_SYNC_SCRIPT` | `<数据目录>/agy-sync.sh` | 可选账号同步脚本的路径；只有该文件存在时面板才显示 Sync 按钮 |

---

## 隐私、排查与卸载

- **隐私**：纯本地运行、无遥测。agy-check 自身的对外请求仅限于用你当前的登录访问 Google Antigravity 配额与 userinfo 接口（钥匙串中的 token 从不打印），以及每天一次对照本仓库 `package.json` 检查版本。过期登录的续期由 `agy` 自己完成。在 `manual` 配额模式下，不会发起任何后台配额请求。面板默认只绑定 `127.0.0.1`，除非你开启 `/check lan`（见[多端与远程服务器接入](#多端与远程服务器接入)）。所有写接口都会校验同源，移交过来的 `agy` 接口信息（`agy-check-ls-endpoints.json`，权限 `0600`）始终只留在服务端进程内。
- **排查**：
  ```bash
  node ~/.gemini/antigravity-cli/agy-hud-runtime/runtime/bin/agy-hud.js < /dev/null   # 测试状态栏渲染
  node ~/.gemini/antigravity-cli/agy-hud-runtime/runtime/bin/agy-check.js panel       # 在前台运行面板
  npm test                                                                            # 运行单元测试（在仓库根目录）
  ```
  如果配额刷新失败，配额卡片和账号菜单会显示具体原因（例如登录已过期且没有 refresh token）。
- **卸载**（请先用 `/check stop` 停止面板）：
  ```bash
  # macOS / Linux
  bash <(curl -fsSL https://raw.githubusercontent.com/kid0114/agy-check/main/uninstall.sh)
  ```
  ```powershell
  # Windows PowerShell
  irm https://raw.githubusercontent.com/kid0114/agy-check/main/uninstall.ps1 | iex
  ```
  会移除 `statusLine`、agy-check 自身的 Hook 与技能（你自己的 Hook 和自定义 `check` 技能不受影响）、运行时与缓存，以及插件。

---

## 许可与致谢

基于 [MIT License](./LICENSE) 发布。最初基于 [`icebear0828/agy-hud`](https://github.com/icebear0828/agy-hud)（MIT）开发。
