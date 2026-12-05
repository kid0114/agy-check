'use strict';

function renderPanelHtml() {
  const LIGHT_THEME_VARS = `
      color-scheme: light;
      --bg: #f2f5fb;
      --surface: rgba(255, 255, 255, 0.94);
      --surface-solid: #ffffff;
      --surface-2: #f4f7fc;
      --surface-3: #e7edf7;
      --border: rgba(15, 23, 42, 0.09);
      --border-strong: rgba(15, 23, 42, 0.16);
      --card-top-border: rgba(255, 255, 255, 0.95);
      --card-specular: rgba(255, 255, 255, 0.95);
      --card-hover-border: rgba(59, 102, 245, 0.30);
      --modal-top-border: #ffffff;
      --text: #0f172a;
      --text-2: #3b475c;
      --muted: #5b677c;
      --muted-2: #758196;
      --accent: #3b66f5;
      --accent-hover: #2952e3;
      --accent-fg: #ffffff;
      --accent-soft: rgba(59, 102, 245, 0.10);
      --accent-border: rgba(59, 102, 245, 0.34);
      --accent-row-checked: rgba(59, 102, 245, 0.08);
      --green: #15803d;
      --green-soft: rgba(21, 128, 61, 0.12);
      --amber: #b45309;
      --amber-soft: rgba(217, 119, 6, 0.12);
      --amber-soft-hover: rgba(217, 119, 6, 0.19);
      --amber-border: rgba(217, 119, 6, 0.36);
      --amber-text: #92400e;
      --amber-strong: #78350f;
      --red: #dc2626;
      --red-hover: #b91c1c;
      --red-fg: #ffffff;
      --red-soft: rgba(220, 38, 38, 0.10);
      --red-soft-hover: rgba(220, 38, 38, 0.18);
      --red-border: rgba(220, 38, 38, 0.34);
      --red-text: #991b1b;
      --cyan: #0284c7;
      --cyan-soft: rgba(2, 132, 199, 0.11);
      --violet: #7c3aed;
      --violet-soft: rgba(124, 58, 237, 0.10);
      --violet-border: rgba(124, 58, 237, 0.28);
      --grad-green: linear-gradient(90deg, #16a34a 0%, #10b981 100%);
      --grad-amber: linear-gradient(90deg, #d97706 0%, #f59e0b 100%);
      --grad-red: linear-gradient(90deg, #dc2626 0%, #f43f5e 100%);
      --grad-accent: linear-gradient(90deg, #3b66f5 0%, #0ea5e9 100%);
      --grad-logo: linear-gradient(135deg, rgba(59, 102, 245, 0.14) 0%, rgba(14, 165, 233, 0.12) 100%);
      --seg-bg: rgba(255, 255, 255, 0.78);
      --seg-thumb: linear-gradient(180deg, #ffffff 0%, #f4f7ff 100%);
      --seg-thumb-shadow: 0 2px 8px rgba(59, 102, 245, 0.14), 0 1px 2px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff;
      --dot-idle: #c1cbd9;
      --chip-bg: rgba(255, 255, 255, 0.75);
      --chip-border: rgba(15, 23, 42, 0.11);
      --chip-bg-hover: #ffffff;
      --chip-border-hover: rgba(59, 102, 245, 0.34);
      --pop-bg: #ffffff;
      --pop-border: rgba(15, 23, 42, 0.12);
      --pop-divider: rgba(15, 23, 42, 0.07);
      --pop-shadow: 0 18px 42px -8px rgba(15, 23, 42, 0.16), 0 4px 12px rgba(15, 23, 42, 0.06);
      --pop-foot-bg: #f8fafd;
      --pop-btn-bg: rgba(15, 23, 42, 0.03);
      --pop-btn-border: rgba(15, 23, 42, 0.14);
      --pop-btn-bg-hover: rgba(59, 102, 245, 0.08);
      --pop-btn-border-hover: rgba(59, 102, 245, 0.32);
      --pop-active-bg: rgba(59, 102, 245, 0.065);
      --card-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 10px 28px -12px rgba(15, 23, 42, 0.09);
      --card-hover-shadow: 0 2px 6px rgba(15, 23, 42, 0.05), 0 18px 36px -14px rgba(59, 102, 245, 0.18);
      --modal-shadow: 0 0 0 1px rgba(15, 23, 42, 0.06), 0 28px 64px -16px rgba(15, 23, 42, 0.24);
      --drawer-shadow: -20px 0 48px rgba(15, 23, 42, 0.14);
      --float-shadow: 0 12px 32px rgba(15, 23, 42, 0.15);
      --backdrop: rgba(15, 23, 42, 0.42);
      --backdrop-blur: rgba(15, 23, 42, 0.26);
      --topbar-glass: rgba(242, 245, 251, 0.78);
      --topbar-glass-border: rgba(15, 23, 42, 0.08);
      --float-glass: rgba(255, 255, 255, 0.88);
      --float-glass-border: rgba(15, 23, 42, 0.11);
      --ambient-1: rgba(59, 102, 245, 0.095);
      --ambient-1-mid: rgba(14, 165, 233, 0.05);
      --ambient-1-fade: rgba(59, 102, 245, 0.014);
      --ambient-2: rgba(139, 92, 246, 0.06);
      --ambient-2-fade: rgba(139, 92, 246, 0.015);
      --hm-0: #e7edf6;
      --hm-0-ring: rgba(15, 23, 42, 0.065);
      --hm-active-col: rgba(15, 23, 42, 0.032);
      --hm-tok-accent: #10b981;
      --hm-tok-1: #d1fae5;
      --hm-tok-2: #6ee7b7;
      --hm-tok-3: #10b981;
      --hm-tok-4: #047857;
      --hm-tok-fg3: #0f172a;
      --hm-tok-fg4: #ffffff;
      --hm-cost-accent: #3b66f5;
      --hm-cost-1: #dbe4ff;
      --hm-cost-2: #a5b8ff;
      --hm-cost-3: #6383f5;
      --hm-cost-4: #2f4bd6;
      --hm-cost-fg3: #0f172a;
      --hm-cost-fg4: #ffffff;
      --hm-turn-accent: #7c3aed;
      --hm-turn-1: #ede9fe;
      --hm-turn-2: #c4b5fd;
      --hm-turn-3: #a78bfa;
      --hm-turn-4: #6d28d9;
      --hm-turn-fg3: #0f172a;
      --hm-turn-fg4: #ffffff;`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="theme-color" content="#0b0d13" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="agy-check" />
  <title>agy-check · Sessions &amp; Quota</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #0b0d13;
      --surface: rgba(20, 23, 33, 0.88);
      --surface-solid: #141721;
      --surface-2: #1a1f2d;
      --surface-3: #242a3b;
      --border: rgba(255, 255, 255, 0.08);
      --border-strong: rgba(255, 255, 255, 0.15);
      --card-top-border: rgba(255, 255, 255, 0.12);
      --card-specular: rgba(255, 255, 255, 0.065);
      --card-hover-border: rgba(124, 156, 255, 0.34);
      --modal-top-border: rgba(255, 255, 255, 0.18);
      --text: #eef1f7;
      --text-2: #bcc4d4;
      --muted: #8a94a8;
      --muted-2: #727d92;
      --accent: #7c9cff;
      --accent-hover: #96b0ff;
      --accent-fg: #0b0d13;
      --accent-soft: rgba(124, 156, 255, 0.13);
      --accent-border: rgba(124, 156, 255, 0.44);
      --accent-row-checked: rgba(124, 156, 255, 0.085);
      --green: #4ade80;
      --green-soft: rgba(74, 222, 128, 0.14);
      --amber: #f5b041;
      --amber-soft: rgba(245, 176, 65, 0.13);
      --amber-soft-hover: rgba(245, 176, 65, 0.22);
      --amber-border: rgba(245, 176, 65, 0.44);
      --amber-text: #f7cb7f;
      --amber-strong: #ffe0a8;
      --red: #fb7185;
      --red-hover: #fda4af;
      --red-fg: #0b0d13;
      --red-soft: rgba(251, 113, 133, 0.13);
      --red-soft-hover: rgba(251, 113, 133, 0.22);
      --red-border: rgba(251, 113, 133, 0.44);
      --red-text: #fda4af;
      --cyan: #38bdf8;
      --cyan-soft: rgba(56, 189, 248, 0.13);
      --violet: #a78bfa;
      --violet-soft: rgba(167, 139, 250, 0.14);
      --violet-border: rgba(167, 139, 250, 0.34);
      --grad-green: linear-gradient(90deg, #22c55e 0%, #34d399 55%, #5eead4 100%);
      --grad-amber: linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%);
      --grad-red: linear-gradient(90deg, #f43f5e 0%, #fb7185 100%);
      --grad-accent: linear-gradient(90deg, #638cff 0%, #38bdf8 100%);
      --grad-logo: linear-gradient(135deg, rgba(124, 156, 255, 0.22) 0%, rgba(56, 189, 248, 0.16) 100%);
      --seg-bg: rgba(20, 23, 33, 0.85);
      --seg-thumb: linear-gradient(180deg, rgba(46, 54, 76, 0.96) 0%, rgba(34, 40, 56, 0.96) 100%);
      --seg-thumb-shadow: 0 3px 10px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      --dot-idle: #515a6b;
      --chip-bg: rgba(255, 255, 255, 0.04);
      --chip-border: rgba(255, 255, 255, 0.10);
      --chip-bg-hover: rgba(255, 255, 255, 0.08);
      --chip-border-hover: rgba(124, 156, 255, 0.36);
      --pop-bg: #181c28;
      --pop-border: rgba(255, 255, 255, 0.12);
      --pop-divider: rgba(255, 255, 255, 0.07);
      --pop-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 20px 48px rgba(0, 0, 0, 0.58);
      --pop-foot-bg: rgba(255, 255, 255, 0.02);
      --pop-btn-bg: rgba(255, 255, 255, 0.05);
      --pop-btn-border: rgba(255, 255, 255, 0.14);
      --pop-btn-bg-hover: rgba(124, 156, 255, 0.14);
      --pop-btn-border-hover: rgba(124, 156, 255, 0.38);
      --pop-active-bg: rgba(124, 156, 255, 0.075);
      --card-shadow: 0 2px 4px rgba(0, 0, 0, 0.28), 0 16px 36px -18px rgba(0, 0, 0, 0.65);
      --card-hover-shadow: 0 4px 12px rgba(0, 0, 0, 0.35), 0 22px 44px -16px rgba(124, 156, 255, 0.16);
      --modal-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45), 0 32px 72px -16px rgba(0, 0, 0, 0.78);
      --drawer-shadow: -24px 0 56px rgba(0, 0, 0, 0.50);
      --float-shadow: 0 14px 36px rgba(0, 0, 0, 0.52);
      --backdrop: rgba(5, 7, 11, 0.72);
      --backdrop-blur: rgba(5, 7, 11, 0.54);
      --topbar-glass: rgba(11, 13, 19, 0.72);
      --topbar-glass-border: rgba(255, 255, 255, 0.07);
      --float-glass: rgba(24, 29, 41, 0.84);
      --float-glass-border: rgba(255, 255, 255, 0.11);
      --ambient-1: rgba(110, 148, 255, 0.13);
      --ambient-1-mid: rgba(56, 189, 248, 0.065);
      --ambient-1-fade: rgba(110, 148, 255, 0.02);
      --ambient-2: rgba(167, 139, 250, 0.075);
      --ambient-2-fade: rgba(167, 139, 250, 0.02);
      --hm-0: #1b202e;
      --hm-0-ring: rgba(255, 255, 255, 0.045);
      --hm-active-col: rgba(255, 255, 255, 0.032);
      --hm-tok-accent: #34d399;
      --hm-tok-1: color-mix(in oklab, #34d399 20%, var(--surface-solid));
      --hm-tok-2: color-mix(in oklab, #34d399 44%, var(--surface-solid));
      --hm-tok-3: color-mix(in oklab, #34d399 80%, var(--surface-solid));
      --hm-tok-4: #6ee7b7;
      --hm-tok-fg3: #062118;
      --hm-tok-fg4: #062118;
      --hm-cost-accent: #7c9cff;
      --hm-cost-1: color-mix(in oklab, #7c9cff 22%, var(--surface-solid));
      --hm-cost-2: color-mix(in oklab, #7c9cff 46%, var(--surface-solid));
      --hm-cost-3: color-mix(in oklab, #7c9cff 82%, var(--surface-solid));
      --hm-cost-4: #a8c0ff;
      --hm-cost-fg3: #0a1026;
      --hm-cost-fg4: #0a1026;
      --hm-turn-accent: #a78bfa;
      --hm-turn-1: color-mix(in oklab, #a78bfa 22%, var(--surface-solid));
      --hm-turn-2: color-mix(in oklab, #a78bfa 46%, var(--surface-solid));
      --hm-turn-3: color-mix(in oklab, #a78bfa 82%, var(--surface-solid));
      --hm-turn-4: #c4b5fd;
      --hm-turn-fg3: #140b2c;
      --hm-turn-fg4: #140b2c;
      --radius: 16px;
      --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
      --mono: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      --sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    :root[data-theme="light"] {${LIGHT_THEME_VARS}
    }
    @media (prefers-color-scheme: light) {
      :root:not([data-theme="dark"]) {${LIGHT_THEME_VARS}
      }
    }
    * { box-sizing: border-box; }
    [hidden] { display: none !important; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--text);
      font-family: var(--sans);
      font-size: 15px;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
      font-variant-numeric: tabular-nums;
      -webkit-text-size-adjust: 100%;
      text-size-adjust: 100%;
    }
    .muted { color: var(--muted); }
    .mono { font-family: var(--mono); }
    .nw { white-space: nowrap; }
    code {
      font-family: var(--mono);
      font-size: 13px;
      background: var(--surface-3);
      padding: 2px 6px;
      border-radius: 5px;
    }

    /* Controls */
    button, select, input { font: inherit; font-size: 14px; color: var(--text); }
    :focus-visible { outline: none; box-shadow: 0 0 0 3px var(--accent-soft), 0 0 0 1.5px var(--accent); }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 36px;
      padding: 0 15px;
      border-radius: 10px;
      border: 1px solid var(--border-strong);
      background: var(--surface-2);
      cursor: pointer;
      font-weight: 500;
      white-space: nowrap;
      transition: background-color 0.16s var(--ease-spring), border-color 0.16s var(--ease-spring), color 0.16s, transform 0.16s var(--ease-spring), box-shadow 0.18s var(--ease-spring);
    }
    .btn:hover:not(:disabled) { background: var(--surface-3); border-color: var(--card-hover-border); }
    .btn:active:not(:disabled) { transform: scale(0.975); }
    .btn:disabled { opacity: 0.48; cursor: not-allowed; }
    .btn svg { width: 16px; height: 16px; flex: none; transition: transform 0.22s var(--ease-spring); }
    .btn.sm { height: 33px; padding: 0 13px; font-size: 13.5px; }
    .btn.icon { width: 36px; padding: 0; justify-content: center; }
    .btn.icon.sm { width: 33px; padding: 0; justify-content: center; }
    .btn.ghost { background: transparent; border-color: transparent; color: var(--text-2); }
    .btn.ghost:hover:not(:disabled) { background: var(--surface-2); border-color: transparent; color: var(--text); }
    .btn.primary { background: var(--grad-accent); border-color: transparent; color: var(--accent-fg); box-shadow: 0 4px 14px -4px var(--accent-border); }
    .btn.primary:hover:not(:disabled) { filter: brightness(1.06); }
    .btn.warn { background: var(--amber-soft); border-color: var(--amber-border); color: var(--amber); }
    .btn.warn:hover:not(:disabled) { background: var(--amber-soft-hover); }
    .btn.toggle[aria-pressed="true"] { background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent); }
    #btnTheme:hover svg { transform: rotate(-18deg) scale(1.1); }
    .field {
      height: 36px;
      padding: 0 13px;
      border-radius: 10px;
      border: 1px solid var(--border-strong);
      background-color: var(--surface-2);
      outline: none;
      transition: border-color 0.16s, box-shadow 0.16s, background-color 0.16s;
    }
    .field:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    select.field {
      appearance: none;
      -webkit-appearance: none;
      -moz-appearance: none;
      line-height: 34px;
      padding-top: 0;
      padding-bottom: 0;
      padding-right: 34px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238a94a8' stroke-width='1.5'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 12px center;
      cursor: pointer;
    }
    select.field::picker-icon { display: none; }
    .field.search {
      width: 310px;
      padding-left: 36px;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='%238a94a8' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: 12px center;
    }

    /* Gliding segmented control */
    .seg {
      position: relative;
      display: inline-flex;
      gap: 2px;
      padding: 4px;
      background: var(--seg-bg);
      border: 1px solid var(--border);
      border-radius: 13px;
      box-shadow: inset 0 1px 0 var(--card-specular);
    }
    .seg-thumb {
      position: absolute;
      top: 4px;
      bottom: 4px;
      left: 0;
      width: 0;
      border-radius: 9px;
      background: var(--seg-thumb);
      box-shadow: var(--seg-thumb-shadow);
      pointer-events: none;
      opacity: 0;
      transition: transform 0.3s var(--ease-spring), width 0.3s var(--ease-spring), opacity 0.18s ease;
    }
    .seg-thumb.ready { opacity: 1; }
    .seg-thumb.no-anim { transition: none; }
    .seg button {
      position: relative;
      z-index: 1;
      height: 34px;
      padding: 0 16px;
      border: 0;
      border-radius: 9px;
      background: transparent;
      color: var(--muted);
      font-size: 13.5px;
      font-weight: 550;
      cursor: pointer;
      transition: color 0.16s;
    }
    .seg button:hover { color: var(--text); }
    .seg button.on { color: var(--text); font-weight: 600; }

    /* Status vocabulary & GPU-composited breathing pulse */
    @keyframes pulse-halo {
      0% { transform: scale(1); opacity: 0.65; }
      75% { transform: scale(2.4); opacity: 0; }
      100% { transform: scale(2.4); opacity: 0; }
    }
    .dot { position: relative; width: 8px; height: 8px; border-radius: 50%; background: var(--dot-idle); flex: none; display: inline-block; }
    .dot.generating, .dot.live { background: var(--green); }
    .dot.generating::after, .dot.live::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: var(--green);
      pointer-events: none;
      will-change: transform, opacity;
      animation: pulse-halo 2.4s var(--ease-spring) infinite;
    }
    .dot.live::after { animation-duration: 3s; }
    .dot.running { background: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    .dot.recent { background: var(--amber); }
    .dot.warn { background: var(--amber); }
    .pill {
      display: inline-flex;
      align-items: center;
      height: 22px;
      padding: 0 9px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text-2);
      background: var(--surface-3);
    }
    .pill.warn { color: var(--amber); background: var(--amber-soft); }
    .pill.bad { color: var(--red); background: var(--red-soft); }
    .pill.ok { color: var(--green); background: var(--green-soft); }
    .pill.info { color: var(--accent); background: var(--accent-soft); }

    /* Luminous gradient meters */
    .meter {
      height: 8px;
      border-radius: 999px;
      background: var(--surface-3);
      overflow: hidden;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
    }
    .meter > span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--grad-green);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.30);
      transition: width 0.52s var(--ease-spring);
    }
    .meter > span.warn { background: var(--grad-amber); }
    .meter > span.bad { background: var(--grad-red); }
    .meter > span.info { background: var(--grad-accent); }
    .meter.sm { width: 58px; height: 5px; flex: none; }
    .meter.xs { width: 50px; height: 4px; margin: 6px 0 0 auto; }

    /* Top bar */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: transparent;
      border-bottom: 1px solid transparent;
      transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .topbar.scrolled {
      background: var(--bg);
      border-bottom-color: var(--border);
      box-shadow: 0 4px 20px -10px rgba(0, 0, 0, 0.22);
    }
    .topbar-inner {
      max-width: 1560px;
      margin: 0 auto;
      padding: 13px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .brand, .top-right { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
    .logo {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      color: var(--accent);
      background: var(--grad-logo);
      border: 1px solid var(--accent-border);
      box-shadow: inset 0 1px 0 var(--card-specular);
      transition: transform 0.24s var(--ease-spring), box-shadow 0.24s var(--ease-spring);
    }
    .brand:hover .logo { transform: rotate(-6deg) scale(1.06); box-shadow: 0 4px 14px -4px var(--accent-border); }
    .logo svg { width: 18px; height: 18px; }
    .brand-name { font-size: 16px; font-weight: 700; letter-spacing: -0.015em; }
    .conn { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; color: var(--muted); }
    .acct { display: inline-flex; align-items: center; gap: 10px; font-size: 13.5px; color: var(--text-2); }
    .acct[hidden] { display: none; }
    .acct-menu-wrap { position: relative; display: inline-flex; align-items: center; }
    .acct-chip-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 34px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid var(--chip-border);
      background: var(--chip-bg);
      color: var(--text);
      font-size: 13.5px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.16s, border-color 0.16s, transform 0.16s var(--ease-spring), opacity 0.15s;
    }
    .acct-chip-btn[hidden] { display: none; }
    .acct-chip-btn:hover,
    .acct-chip-btn[aria-expanded="true"] {
      background: var(--chip-bg-hover);
      border-color: var(--chip-border-hover);
    }
    .acct-chip-btn:active { transform: scale(0.98); }
    .acct-chip-btn.switching { opacity: 0.55; }
    .acct-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; background: var(--green); }
    .acct-dot.warn { background: var(--amber); box-shadow: 0 0 0 2px var(--amber-soft); }
    .acct-dot.muted { background: var(--dot-idle); }
    .acct-menu-label { max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-chip-btn .tier { padding: 1px 8px; font-size: 11px; }
    .acct-chev { width: 13px; height: 13px; color: var(--muted); flex: none; transition: transform 0.2s var(--ease-spring); }
    .acct-chip-btn[aria-expanded="true"] .acct-chev { transform: rotate(180deg); color: var(--text-2); }

    .acct-pop {
      position: absolute;
      top: calc(100% + 10px);
      right: 0;
      z-index: 45;
      width: 384px;
      max-width: calc(100vw - 24px);
      background: var(--pop-bg);
      border: 1px solid var(--pop-border);
      border-radius: 16px;
      box-shadow: var(--pop-shadow);
      overflow: hidden;
      opacity: 0;
      transform: translateY(-6px) scale(0.98);
      transform-origin: top right;
      transition: opacity 0.18s var(--ease-spring), transform 0.22s var(--ease-spring);
    }
    .acct-pop.open { opacity: 1; transform: translateY(0) scale(1); }
    .acct-pop[hidden] { display: none; }
    .acct-pop-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 16px 11px;
      border-bottom: 1px solid var(--pop-divider);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .acct-pop-head .sub { font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--muted-2); }
    .acct-pop-unsaved {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 16px;
      background: var(--amber-soft);
      border-bottom: 1px solid var(--amber-border);
      font-size: 13px;
      color: var(--amber-text);
    }
    .acct-pop-unsaved span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-pop-unsaved strong { color: var(--amber-strong); font-weight: 600; }
    .acct-pop-list { max-height: min(440px, 65dvh); overflow-y: auto; overscroll-behavior: contain; }
    .acct-pop-empty { padding: 16px; font-size: 13px; color: var(--muted); }
    .acct-pop-item { border-bottom: 1px solid var(--pop-divider); transition: background-color 0.14s; }
    .acct-pop-item:last-child { border-bottom: 0; }
    .acct-pop-item:hover { background: var(--surface-2); }
    .acct-pop-item.is-active { box-shadow: inset 3px 0 0 var(--accent); background: var(--pop-active-bg); }
    .acct-pop-row {
      display: grid;
      grid-template-columns: 10px minmax(0, 1fr) auto;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
    }
    .acct-pop-info { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
    .acct-pop-email { font-size: 13.5px; font-weight: 550; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-pop-meta { font-size: 12.5px; color: var(--muted); font-variant-numeric: tabular-nums; line-height: 1.45; overflow-wrap: break-word; }
    .acct-pop-meta .warn-txt { color: var(--amber); }
    .acct-pop-acts { display: inline-flex; align-items: center; gap: 6px; }
    .acct-pop-active-lbl { font-size: 12px; font-weight: 600; color: var(--green); padding: 0 5px; }
    .btn.acct-pop-btn {
      min-width: 64px;
      height: 29px;
      min-height: 29px;
      padding: 0 11px;
      font-size: 12.5px;
      justify-content: center;
      background: var(--pop-btn-bg);
      border-color: var(--pop-btn-border);
      color: var(--text);
    }
    .btn.acct-pop-btn:hover {
      background: var(--pop-btn-bg-hover);
      border-color: var(--pop-btn-border-hover);
    }
    .acct-pop-del {
      width: 28px;
      height: 28px;
      min-height: 28px;
      padding: 0;
      color: var(--muted);
      opacity: 0;
      transition: opacity 0.14s, color 0.14s, background-color 0.14s;
    }
    .acct-pop-row:hover .acct-pop-del,
    .acct-pop-row:focus-within .acct-pop-del { opacity: 1; }
    .acct-pop-del:hover { color: var(--red); background: var(--red-soft); border-color: var(--red-border); }
    .acct-pop-rm-confirm { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--red-text); }
    .acct-pop-rm-confirm .btn.xs { height: 26px; min-height: 26px; padding: 0 9px; font-size: 12px; }
    .acct-pop-expand {
      padding: 0 16px 12px 36px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 12.5px;
      color: var(--amber-text);
    }
    .acct-pop-expand strong { color: var(--amber-strong); }
    .acct-pop-expand-acts { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .acct-pop-expand-acts .btn.xs { height: 28px; min-height: 28px; padding: 0 10px; font-size: 12px; }
    .acct-pop-foot {
      padding: 10px 12px;
      border-top: 1px solid var(--pop-divider);
      background: var(--pop-foot-bg);
    }
    .acct-pop-signin-btn {
      width: 100%;
      justify-content: flex-start;
      height: 34px;
      min-height: 34px;
      padding: 0 10px;
      font-size: 13px;
      color: var(--text-2);
    }
    .acct-pop-signin-btn:hover { color: var(--text); }
    .acct-pop-signin-box {
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 12.5px;
      color: var(--text-2);
      line-height: 1.48;
    }
    .acct-pop-signin-box strong { color: var(--text); }
    .acct-pop-signin-acts { display: flex; align-items: center; gap: 6px; }
    .acct-pop-signin-acts .btn.xs { height: 28px; min-height: 28px; padding: 0 11px; font-size: 12px; }
    .quota-vault-foot {
      margin-top: 20px;
      padding-top: 14px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 13px;
      color: var(--muted);
    }
    .quota-vault-foot .link-btn {
      background: none;
      border: 0;
      padding: 4px 8px;
      border-radius: 7px;
      color: var(--text-2);
      font-size: 13px;
      font-weight: 550;
      cursor: pointer;
      transition: color 0.14s, background-color 0.14s;
    }
    .quota-vault-foot .link-btn:hover { color: var(--accent); background: var(--accent-soft); }
    .tier {
      font-size: 11.5px;
      font-weight: 600;
      padding: 2px 9px;
      border-radius: 999px;
      color: var(--violet);
      background: var(--violet-soft);
      border: 1px solid var(--violet-border);
    }

    /* Page */
    .app {
      max-width: 1560px;
      margin: 0 auto;
      padding: 30px 40px 76px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .page-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; flex-wrap: wrap; }
    .page-head h1 { margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.15; }
    .page-sub { margin-top: 6px; font-size: 14.5px; color: var(--muted); }
    .banner {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 15px 20px;
      border-radius: var(--radius);
      border: 1px solid var(--amber-border);
      background: var(--amber-soft);
      color: var(--amber-text);
      font-size: 14px;
    }
    .banner.show { display: flex; flex-wrap: wrap; }
    .banner strong { color: var(--amber-strong); }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-top-color: var(--card-top-border);
      border-radius: var(--radius);
      box-shadow: inset 0 1px 0 var(--card-specular), var(--card-shadow);
      min-width: 0;
      transition: border-color 0.22s var(--ease-spring), box-shadow 0.24s var(--ease-spring), transform 0.24s var(--ease-spring);
    }
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 18px 24px;
      border-bottom: 1px solid var(--border);
    }
    .card-title { font-size: 16px; font-weight: 650; letter-spacing: -0.01em; }
    .card-sub { font-size: 13px; color: var(--muted); margin-top: 3px; }
    .card-title-row { display: flex; align-items: baseline; gap: 12px; }
    .card-title-row .card-sub { margin-top: 0; }
    .card-body { padding: 22px 24px; }
    .grid-2 { display: grid; grid-template-columns: minmax(0, 5.2fr) minmax(0, 6.8fr); gap: 22px; }

    /* Floating KPI cards */
    @keyframes kpi-bump {
      from { opacity: 0.45; transform: translateY(3px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(282px, 1.3fr); gap: 14px; }
    .kpis.range-bump .kpi-value { animation: kpi-bump 0.22s var(--ease-spring) both; }
    .kpi {
      padding: 20px 22px;
      min-width: 0;
      background: var(--surface);
      border: 1px solid var(--border);
      border-top-color: var(--card-top-border);
      border-radius: var(--radius);
      box-shadow: inset 0 1px 0 var(--card-specular), var(--card-shadow);
      transition: transform 0.24s var(--ease-spring), border-color 0.22s var(--ease-spring), box-shadow 0.24s var(--ease-spring);
    }
    .kpi:active { transform: scale(0.985); }
    .kpi-label { font-size: 13.5px; font-weight: 550; color: var(--muted); }
    .kpi-value { margin-top: 8px; font-size: clamp(25px, 2.2vw, 32px); font-weight: 700; letter-spacing: -0.025em; line-height: 1.12; white-space: nowrap; }
    .unit { margin-left: 6px; font-size: 14px; font-weight: 500; letter-spacing: 0; color: var(--muted); }
    .kpi-meter { margin-top: 14px; }
    .kpi-sub { margin-top: 11px; font-size: 13px; color: var(--muted); line-height: 1.5; }
    .kpi-note { margin-top: 7px; font-size: 12.5px; }
    .cost-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 30px;
      padding: 0 12px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      background: var(--surface-2);
      border: 1px solid var(--border-strong);
      box-shadow: inset 0 1px 0 var(--card-specular);
    }
    .cost-pill .k { font-weight: 500; color: var(--muted); font-size: 12.5px; }
    .cost-ladder { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 12px; font-size: 13px; }
    .cost-ladder > span { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; min-width: 0; white-space: nowrap; color: var(--text-2); }
    .cost-ladder > span > span { color: var(--muted); }
    .cost-ladder > span.on, .cost-ladder > span.on > span { color: var(--text); font-weight: 600; }

    @media (hover: hover) and (pointer: fine) {
      .kpi:hover,
      .grid-2 > .card:hover {
        transform: translateY(-2px);
        border-color: var(--card-hover-border);
        box-shadow: inset 0 1px 0 var(--card-specular), var(--card-hover-shadow);
      }
      .kpi:active { transform: translateY(-1px) scale(0.99); }
    }

    /* Quota */
    .providers { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 24px 32px; }
    .prov-name { font-size: 13.5px; font-weight: 650; color: var(--text-2); margin-bottom: 16px; }
    .qrow + .qrow { margin-top: 22px; }
    .qrow-top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; font-size: 14px; color: var(--text-2); }
    .qpct { font-size: 19px; font-weight: 700; letter-spacing: -0.015em; }
    .qrow-foot { margin-top: 7px; font-size: 12.5px; color: var(--muted); }
    .acct-list { margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 4px; }
    .acct-head, .acct-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 122px 122px 66px;
      align-items: center;
      column-gap: 12px;
    }
    .acct-head { font-size: 12.5px; font-weight: 600; color: var(--muted); padding: 0 0 6px; }
    .acct-head > span:not(:first-child) { text-align: right; white-space: nowrap; }
    .acct-head .acct-sub { opacity: 0.72; font-weight: 400; margin-left: 4px; font-size: 12px; }
    .acct-row {
      font-size: 13.5px;
      color: var(--text-2);
      padding: 8px 10px;
      margin: 0 -10px;
      border-radius: 10px;
      transition: background-color 0.15s var(--ease-spring);
    }
    .acct-row:hover { background: var(--surface-2); }
    .acct-row.is-active { background: var(--accent-soft); }
    .acct-id { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .acct-row .acct-email { font-weight: 550; color: var(--text); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acct-cell { display: flex; justify-content: flex-end; align-items: baseline; white-space: nowrap; font-size: 13.5px; }
    .acct-m-lbl { display: none; color: var(--muted); font-size: 12.5px; margin-right: 6px; }
    .acct-pair { display: inline-grid; grid-template-columns: 44px 14px 44px; align-items: baseline; justify-items: end; }
    .acct-pair .acct-q-sep { justify-self: center; color: var(--muted); opacity: 0.45; }
    .acct-pair .acct-q-val { font-weight: 600; }
    .acct-age { text-align: right; white-space: nowrap; font-size: 12.5px; }

    /* Models */
    .mtable { width: 100%; border-collapse: collapse; }
    .mtable th { text-align: left; font-size: 13px; font-weight: 600; color: var(--muted); padding: 0 0 12px 16px; white-space: nowrap; }
    .mtable td { padding: 11px 0 11px 16px; border-top: 1px solid var(--border); font-size: 14px; white-space: nowrap; transition: background-color 0.14s; }
    .mtable tbody tr:hover td { background: var(--surface-2); }
    .mtable th:first-child, .mtable td:first-child { padding-left: 0; }
    .mtable td:first-child { font-weight: 550; }
    .mtable .r { text-align: right; }
    .mtable .hitcol { width: 34%; }
    .hitbar { display: flex; align-items: center; gap: 12px; }
    .hitbar .meter { flex: 1; height: 7px; }
    .hitbar span:last-child { width: 56px; text-align: right; font-weight: 600; font-size: 13.5px; }
    .more { margin-top: 12px; font-size: 13px; }

    /* Usage heatmap (Daily calendar + Model x Account matrix) */
    .hm-card[data-metric="tokens"] { --hm-accent: var(--hm-tok-accent); --hm-1: var(--hm-tok-1); --hm-2: var(--hm-tok-2); --hm-3: var(--hm-tok-3); --hm-4: var(--hm-tok-4); --hm-fg-3: var(--hm-tok-fg3); --hm-fg-4: var(--hm-tok-fg4); --hm-bar: var(--grad-green); }
    .hm-card[data-metric="cost"] { --hm-accent: var(--hm-cost-accent); --hm-1: var(--hm-cost-1); --hm-2: var(--hm-cost-2); --hm-3: var(--hm-cost-3); --hm-4: var(--hm-cost-4); --hm-fg-3: var(--hm-cost-fg3); --hm-fg-4: var(--hm-cost-fg4); --hm-bar: var(--grad-accent); }
    .hm-card[data-metric="turns"] { --hm-accent: var(--hm-turn-accent); --hm-1: var(--hm-turn-1); --hm-2: var(--hm-turn-2); --hm-3: var(--hm-turn-3); --hm-4: var(--hm-turn-4); --hm-fg-3: var(--hm-turn-fg3); --hm-fg-4: var(--hm-turn-fg4); --hm-bar: linear-gradient(90deg, #8b5cf6 0%, #a78bfa 100%); }
    .hm-head-left { min-width: 0; }
    .hm-title-bar { display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; }
    .hm-tabs { display: inline-flex; align-items: center; gap: 14px; }
    .hm-tabs button {
      position: relative;
      border: 0;
      background: transparent;
      padding: 2px 0 6px;
      font: inherit;
      font-size: 13.5px;
      font-weight: 550;
      color: var(--muted);
      cursor: pointer;
      white-space: nowrap;
      transition: color 0.16s ease;
    }
    .hm-tabs button:hover { color: var(--text); }
    .hm-tabs button::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      border-radius: 999px;
      background: var(--hm-accent);
      transform: scaleX(0);
      transform-origin: center;
      transition: transform 0.22s var(--ease-spring), background-color 0.2s ease;
    }
    .hm-tabs button.on { color: var(--text); font-weight: 650; }
    .hm-tabs button.on::after { transform: scaleX(1); }
    .hm-controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .hm-seg {
      display: inline-flex;
      gap: 2px;
      padding: 3px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    .hm-seg button {
      position: relative;
      height: 30px;
      padding: 0 12px;
      border: 0;
      border-radius: 7px;
      background: transparent;
      color: var(--muted);
      font-size: 13px;
      font-weight: 550;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 0.16s var(--ease-spring), color 0.16s, box-shadow 0.16s;
    }
    .hm-seg button:hover { color: var(--text); }
    .hm-seg button.on {
      background: var(--surface-solid);
      color: var(--text);
      font-weight: 650;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14), inset 0 -2px 0 var(--hm-accent), inset 0 1px 0 var(--card-specular);
    }
    .hm-filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }
    .hm-filter-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    select.hm-select {
      -webkit-appearance: none;
      appearance: none;
      height: 34px;
      line-height: 32px;
      padding: 0 30px 0 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 550;
      max-width: 210px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
      background-color: var(--chip-bg);
      border: 1px solid var(--chip-border);
      color: var(--text-2);
      vertical-align: middle;
      transition: border-color 0.16s, background-color 0.16s, color 0.16s;
    }
    select.hm-select:hover { border-color: var(--border-strong); color: var(--text); }
    select.hm-select.is-active {
      border-color: color-mix(in oklab, var(--hm-accent) 55%, var(--border));
      background-color: color-mix(in oklab, var(--hm-accent) 12%, var(--surface-solid));
      color: var(--text);
    }
    .hm-reset-btn {
      height: 34px;
      padding: 0 10px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: var(--muted);
      font-size: 12.5px;
      font-weight: 550;
      cursor: pointer;
      transition: color 0.14s, background-color 0.14s;
    }
    .hm-reset-btn:hover { color: var(--text); background: var(--surface-2); }
    .hm-legend { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--muted); }
    .hm-swatch { display: inline-block; width: 13px; height: 13px; border-radius: 4px; background: var(--hm-0); box-shadow: inset 0 0 0 1px var(--hm-0-ring); }
    .hm-swatch.lv1 { background: var(--hm-1); box-shadow: none; }
    .hm-swatch.lv2 { background: var(--hm-2); box-shadow: none; }
    .hm-swatch.lv3 { background: var(--hm-3); box-shadow: none; }
    .hm-swatch.lv4 { background: var(--hm-4); box-shadow: none; }

    .hm-daily-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.24fr) minmax(360px, 1fr);
      gap: 28px;
      align-items: stretch;
    }
    .hm-cal-col {
      container-type: inline-size;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
    }
    .hm-cal-scroll {
      overflow-x: auto;
      padding: 4px 4px 8px;
      margin: -4px -4px -8px;
      max-width: calc(100% + 8px);
      overscroll-behavior-x: contain;
      scrollbar-width: thin;
    }
    .hm-cal-inner {
      --hm-gut: 34px;
      --hm-gap: 6px;
      --hm-cell: clamp(20px, calc((100cqi - var(--hm-gut) - 15 * var(--hm-gap) - 10px) / 16), 31px);
      display: inline-grid;
      grid-template-columns: var(--hm-gut) auto;
      column-gap: 8px;
      row-gap: 10px;
      align-items: start;
    }
    .hm-cal-corner { grid-column: 1; grid-row: 1; height: 18px; }
    .hm-months {
      grid-column: 2;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: var(--hm-cell);
      gap: var(--hm-gap);
      font-size: 12px;
      font-weight: 500;
      color: var(--muted);
      height: 18px;
      align-items: end;
    }
    .hm-months span { white-space: nowrap; overflow: visible; transition: color 0.14s; }
    .hm-months span.is-hot { color: var(--text); font-weight: 600; }
    .hm-days-lbl {
      grid-column: 1;
      display: grid;
      grid-template-rows: repeat(7, var(--hm-cell));
      gap: var(--hm-gap);
      font-size: 12px;
      color: var(--muted);
      align-items: center;
      text-align: right;
      padding-right: 2px;
    }
    .hm-days-lbl span { transition: color 0.14s; }
    .hm-days-lbl span.is-hot { color: var(--text); font-weight: 600; }
    .hm-weeks {
      grid-column: 2;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: var(--hm-cell);
      gap: var(--hm-gap);
    }
    .hm-week { display: grid; grid-template-rows: repeat(7, var(--hm-cell)); gap: var(--hm-gap); }
    .hm-cell {
      width: var(--hm-cell);
      height: var(--hm-cell);
      padding: 0;
      border: 0;
      border-radius: calc(var(--hm-cell) * 0.24);
      background: var(--hm-0);
      box-shadow: inset 0 0 0 1px var(--hm-0-ring);
      cursor: pointer;
      transition: transform 0.16s var(--ease-spring), background-color 0.22s ease, box-shadow 0.16s ease, outline-color 0.16s ease;
    }
    .hm-card.hm-sweeping .hm-cell {
      transition: transform 0.16s var(--ease-spring), background-color 0.24s ease calc(var(--i, 0) * 12ms), box-shadow 0.16s ease;
    }
    .hm-cell.lv1 { background: var(--hm-1); box-shadow: none; }
    .hm-cell.lv2 { background: var(--hm-2); box-shadow: none; }
    .hm-cell.lv3 { background: var(--hm-3); box-shadow: none; }
    .hm-cell.lv4 { background: var(--hm-4); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24); }
    .hm-cell.is-today { box-shadow: inset 0 0 0 1.5px var(--text-2); }
    .hm-cell.lv4.is-today { box-shadow: inset 0 0 0 1.5px var(--hm-fg-4); }
    .hm-cell.is-selected { outline: 2px solid var(--hm-accent); outline-offset: 2px; transform: scale(1.05); z-index: 2; }
    .hm-cell:focus-visible { outline: 2px dashed var(--text); outline-offset: 2px; z-index: 3; }
    .hm-cell.is-selected:focus-visible { outline: 2px solid var(--hm-accent); outline-offset: 2px; box-shadow: 0 0 0 5px color-mix(in oklab, var(--hm-accent) 30%, transparent); }
    .hm-cell.is-future { opacity: 0.28; cursor: default; pointer-events: none; }
    @media (hover: hover) and (pointer: fine) {
      .hm-cell:not(.is-future):hover {
        transform: scale(1.14);
        z-index: 3;
        box-shadow: 0 3px 10px color-mix(in oklab, var(--hm-accent) 32%, transparent);
      }
      .hm-cell.is-today:not(.is-future):hover {
        box-shadow: inset 0 0 0 1.5px var(--text-2), 0 3px 10px color-mix(in oklab, var(--hm-accent) 32%, transparent);
      }
    }
    .hm-wk-lbl {
      grid-column: 1;
      font-size: 11px;
      font-weight: 500;
      color: var(--muted-2);
      text-align: right;
      padding-right: 2px;
      align-self: end;
      line-height: 1;
      padding-bottom: 2px;
    }
    .hm-week-bars {
      grid-column: 2;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: var(--hm-cell);
      gap: var(--hm-gap);
      height: 39px;
      align-items: end;
      padding-top: 2px;
    }
    .hm-wbar-slot {
      height: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
    .hm-wbar {
      width: 68%;
      min-height: 2px;
      border-radius: 3px 3px 1px 1px;
      background: var(--hm-3);
      opacity: 0.42;
      transition: height 0.26s var(--ease-spring), opacity 0.16s ease, background-color 0.22s ease, transform 0.16s var(--ease-spring);
    }
    .hm-card.hm-sweeping .hm-wbar {
      transition: height 0.26s var(--ease-spring) calc(var(--i, 0) * 12ms), opacity 0.16s ease, background-color 0.24s ease calc(var(--i, 0) * 12ms);
    }
    .hm-wbar.is-zero { height: 2px; opacity: 0.18; background: var(--muted-2); }
    .hm-wbar.is-hot { opacity: 1; background: var(--hm-accent); transform: scaleX(1.15); }

    .hm-inspector {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 18px 20px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .hm-ins-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 24px; }
    .hm-ins-title { font-size: 13.5px; font-weight: 600; color: var(--text-2); }
    .hm-ins-clear {
      border: 0;
      background: transparent;
      color: var(--accent);
      font-size: 13px;
      font-weight: 550;
      cursor: pointer;
      padding: 2px 8px;
      border-radius: 6px;
    }
    .hm-ins-clear:hover { background: var(--accent-soft); }
    .hm-ins-hero {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 6px;
      min-height: 36px;
      flex-wrap: wrap;
    }
    .hm-ins-val {
      position: relative;
      padding-left: 11px;
      font-size: 29px;
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 34px;
      font-variant-numeric: tabular-nums;
      color: var(--text);
    }
    .hm-ins-val::before {
      content: "";
      position: absolute;
      left: 0;
      top: 4px;
      bottom: 4px;
      width: 3px;
      border-radius: 999px;
      background: var(--hm-accent);
      transition: background-color 0.22s ease;
    }
    .hm-ins-ratio {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--text-2);
      background: var(--surface-3);
    }
    .hm-ins-sub { margin-top: 6px; font-size: 13px; color: var(--muted); min-height: 19px; }
    .hm-ins-cols {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px 20px;
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid var(--border);
    }
    .hm-ins-sec-title { font-size: 11.5px; font-weight: 650; color: var(--muted); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
    .hm-bar-list { display: flex; flex-direction: column; gap: 9px; }
    .hm-bar-item { display: flex; flex-direction: column; gap: 4px; min-width: 0; min-height: 29px; }
    .hm-bar-item.is-empty { visibility: hidden; pointer-events: none; }
    .hm-bar-item.is-empty-msg { justify-content: center; color: var(--muted); font-size: 12.5px; }
    .hm-bar-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 13px; line-height: 1.3; }
    .hm-bar-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text); font-weight: 500; }
    .hm-bar-val { flex: none; color: var(--text-2); font-weight: 600; font-size: 12.5px; font-variant-numeric: tabular-nums; }
    .hm-bar-track { height: 5px; border-radius: 999px; background: var(--surface-3); overflow: hidden; }
    .hm-bar-track > span {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      background: var(--hm-bar);
      transform-origin: left center;
      transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    /* Model x Account matrix */
    .hm-matrix-scroll { overflow-x: auto; max-width: 100%; overscroll-behavior-x: contain; }
    table.hm-matrix { width: 100%; border-collapse: separate; border-spacing: 6px; }
    table.hm-matrix th {
      font-size: 13px;
      font-weight: 600;
      color: var(--muted);
      padding: 6px 8px 8px;
      text-align: center;
      white-space: nowrap;
      border-radius: 8px 8px 0 0;
      transition: color 0.14s, background-color 0.14s;
    }
    table.hm-matrix th.is-active-col { background: var(--hm-active-col); color: var(--text-2); }
    table.hm-matrix td.is-active-col { background: var(--hm-active-col); border-radius: 10px; }
    table.hm-matrix tfoot td.is-active-col { background: var(--hm-active-col); border-radius: 0 0 8px 8px; }
    table.hm-matrix th.is-col-hot { color: var(--text); }
    table.hm-matrix tr.is-row-hot td.hm-row-model { color: var(--hm-accent); }
    table.hm-matrix th.hm-col-model { text-align: left; padding-left: 0; min-width: 196px; }
    table.hm-matrix th.hm-col-acct { min-width: 104px; }
    table.hm-matrix th.hm-col-tot { text-align: right; min-width: 84px; padding-left: 14px; border-left: 1px solid var(--border); border-radius: 0; }
    .hm-acct-th { display: inline-flex; align-items: center; gap: 6px; max-width: 140px; }
    .hm-acct-th span:last-child { overflow: hidden; text-overflow: ellipsis; }
    table.hm-matrix td { padding: 0; vertical-align: middle; }
    table.hm-matrix td.hm-row-model {
      padding: 6px 12px 6px 0;
      font-size: 14px;
      font-weight: 550;
      color: var(--text);
      transition: color 0.14s;
    }
    .hm-model-cell { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .hm-model-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .hm-tier-tag {
      flex: none;
      display: inline-flex;
      align-items: center;
      padding: 1px 5px;
      border-radius: 4px;
      font-family: var(--mono);
      font-size: 10.5px;
      font-weight: 650;
      letter-spacing: 0.02em;
      color: var(--text-2);
      background: var(--surface-3);
      line-height: 1.4;
    }
    .hm-prov-tag {
      flex: none;
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 5px;
      font-size: 10.5px;
      font-weight: 650;
      color: var(--muted);
      background: var(--surface-3);
      line-height: 1.4;
    }
    .hm-prov-tag.p-3p { color: var(--text-2); border: 1px solid var(--border-strong); background: var(--surface-2); }
    .hm-mcell {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 36px;
      padding: 0 10px;
      border-radius: 9px;
      background: var(--hm-0);
      box-shadow: inset 0 0 0 1px var(--hm-0-ring);
      color: var(--muted);
      font-size: 13px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      transition: transform 0.16s var(--ease-spring), opacity 0.16s ease, background-color 0.22s ease, color 0.18s ease;
    }
    .hm-card.hm-sweeping .hm-mcell {
      transition: transform 0.16s var(--ease-spring), opacity 0.16s ease, background-color 0.24s ease calc(var(--i, 0) * 10ms), color 0.18s ease calc(var(--i, 0) * 10ms);
    }
    .hm-mcell.is-unpriced { font-weight: 500; font-size: 12px; color: var(--muted); }
    .hm-mcell.lv1 { background: var(--hm-1); color: var(--text); box-shadow: none; }
    .hm-mcell.lv2 { background: var(--hm-2); color: var(--text); box-shadow: none; }
    .hm-mcell.lv3 { background: var(--hm-3); color: var(--hm-fg-3); box-shadow: none; }
    .hm-mcell.lv4 { background: var(--hm-4); color: var(--hm-fg-4); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24); }
    @media (hover: hover) and (pointer: fine) {
      table.hm-matrix tbody:has(.hm-mcell:hover) .hm-mcell:not(:hover) { opacity: 0.68; }
      .hm-mcell:not(.lv0):hover { transform: scale(1.045); z-index: 2; }
    }
    table.hm-matrix td.hm-row-tot {
      padding: 6px 8px 6px 14px;
      border-left: 1px solid var(--border);
      text-align: right;
      font-size: 13.5px;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
      color: var(--text);
      white-space: nowrap;
    }
    table.hm-matrix tfoot td {
      padding: 10px 8px 4px;
      border-top: 1px solid var(--border);
      font-size: 13px;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
      color: var(--text-2);
      text-align: center;
      white-space: nowrap;
    }
    table.hm-matrix tfoot td.hm-row-model { text-align: left; color: var(--muted); padding-left: 0; }
    table.hm-matrix tfoot td.hm-row-tot { text-align: right; color: var(--text); border-left: 1px solid var(--border); padding-left: 14px; }
    .hm-foot {
      margin-top: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      font-size: 12.5px;
      color: var(--muted);
    }

    @media (max-width: 1140px) {
      .hm-daily-grid { grid-template-columns: minmax(0, 1fr); gap: 18px; }
      .hm-cal-col { justify-content: flex-start; }
      .hm-ins-cols { max-width: 740px; }
    }

    /* Sessions table */
    .toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .table-scroll { overflow-x: auto; }
    table.sessions { width: 100%; min-width: 1120px; border-collapse: collapse; }
    table.sessions th {
      text-align: left;
      font-size: 13px;
      font-weight: 600;
      color: var(--muted);
      padding: 14px 16px;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
      transition: color 0.14s;
    }
    table.sessions th[data-sort] { cursor: pointer; user-select: none; }
    table.sessions th[data-sort]:hover, table.sessions th.sorted { color: var(--text); }
    .ind { margin-left: 5px; color: var(--accent); font-size: 12px; }
    table.sessions td { padding: 15px 16px; border-bottom: 1px solid var(--border); vertical-align: middle; font-size: 14px; transition: background-color 0.14s; }
    table.sessions tbody tr:last-child td { border-bottom: 0; }
    table.sessions .r { text-align: right; }
    table.sessions.hide-cost .col-cost { display: none; }
    #sessionsBody > tr[data-id] { cursor: pointer; scroll-margin-top: 76px; }
    #sessionsBody > tr[data-id]:hover > td { background: var(--surface-2); }
    #sessionsBody > tr[data-id]:hover > td:first-child { box-shadow: inset 3px 0 0 var(--accent-border); }
    #sessionsBody > tr.unsynced > td:first-child { box-shadow: inset 3px 0 0 var(--amber); }
    #sessionsBody > tr.selected > td { background: var(--accent-soft); }
    #sessionsBody > tr.selected > td:first-child { box-shadow: inset 3px 0 0 var(--accent); }
    .col-session { width: 100%; max-width: 0; }
    .title { font-size: 14.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .meta { margin-top: 4px; font-family: var(--mono); font-size: 12.5px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .status { display: inline-flex; align-items: center; gap: 8px; font-weight: 550; white-space: nowrap; }
    .status .pill { margin-left: 2px; }
    .v { font-weight: 550; white-space: nowrap; }
    .v.model { font-weight: 450; color: var(--text-2); }
    .s { margin-top: 4px; font-size: 12.5px; color: var(--muted); white-space: nowrap; }
    .hit { display: inline-flex; align-items: center; gap: 10px; }
    .empty { padding: 48px 20px; text-align: center; color: var(--muted); font-size: 14.5px; }
    .table-foot { padding: 14px 24px; border-top: 1px solid var(--border); font-size: 13px; line-height: 1.55; }

    /* Detail drawer */
    .drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      z-index: 50;
      width: min(1000px, max(640px, calc(100vw - 420px)));
      display: flex;
      flex-direction: column;
      background: var(--surface-solid);
      border-left: 1px solid var(--border-strong);
      box-shadow: var(--drawer-shadow);
      transform: translateX(100%);
      visibility: hidden;
      transition: transform 0.28s var(--ease-spring), visibility 0.28s;
    }
    .drawer.open { transform: none; visibility: visible; }
    .drawer-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      padding: 20px 24px 18px;
      border-bottom: 1px solid var(--border);
    }
    .drawer-kicker { display: flex; align-items: flex-start; flex-wrap: nowrap; gap: 8px; font-size: 13px; color: var(--muted); }
    .drawer-kicker > .dot { margin-top: calc((1lh - 8px) / 2); }
    .drawer-kicker > span:last-child { min-width: 0; }
    .drawer-kicker .pill { margin-left: 6px; vertical-align: middle; white-space: nowrap; }
    .drawer-title-row { display: flex; align-items: center; gap: 8px; margin-top: 6px; min-width: 0; }
    .drawer-title-row[hidden], .rename-form[hidden], .rename-note[hidden] { display: none; }
    .drawer-title { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.015em; overflow-wrap: anywhere; }
    .drawer-title.editable { cursor: text; transition: color 0.14s; }
    .drawer-title.editable:hover { color: var(--accent); }
    .btn.icon.sm-icon { width: 28px; height: 28px; flex: none; color: var(--muted); }
    .btn.icon.sm-icon:hover { color: var(--text); }
    .rename-form { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
    .rename-input { flex: 1 1 220px; min-width: 0; height: 34px; }
    .rename-actions { display: flex; align-items: center; gap: 6px; flex: none; }
    .rename-note { margin-top: 6px; font-size: 13px; color: var(--muted); line-height: 1.45; }
    .rename-note.warn { color: var(--amber); }
    .rename-note.bad { color: var(--red); }
    .drawer-actions { display: flex; align-items: center; gap: 6px; flex: none; }
    .drawer-body { flex: 1; overflow-y: auto; overscroll-behavior: contain; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; padding: 16px 24px; }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      max-width: 100%;
      height: 30px;
      padding: 0 11px;
      border-radius: 9px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-size: 12.5px;
      color: var(--text-2);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      transition: border-color 0.14s, color 0.14s, background-color 0.14s;
    }
    .chip[data-copy] { cursor: copy; }
    .chip[data-copy]:hover { border-color: var(--card-hover-border); color: var(--text); background: var(--surface-3); }
    .chip.copied { border-color: var(--green); color: var(--green); }
    .chip .k { color: var(--muted); }
    .chip.mono { font-family: var(--mono); font-size: 12px; }
    .chip.warn { border-color: var(--amber-border); color: var(--amber); }
    .stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .stat { padding: 15px 22px; border-left: 1px solid var(--border); min-width: 0; }
    .stat:nth-child(4n + 1) { border-left: 0; }
    .stat:nth-child(n + 5) { border-top: 1px solid var(--border); }
    .stat-label { font-size: 13px; color: var(--muted); }
    .stat-value { margin-top: 5px; font-size: 19px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .stat-value .unit { font-size: 12.5px; margin-left: 4px; }
    .stat-note { font-size: 12.5px; font-weight: 500; margin-left: 6px; }
    .chart-wrap { padding: 20px 24px 16px; border-bottom: 1px solid var(--border); }
    .chart-body { display: flex; }
    .chart-axis { flex: none; display: block; }
    .chart-scroll { flex: 1; min-width: 0; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; margin-left: 6px; }
    .chart-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; font-size: 13.5px; font-weight: 600; color: var(--text-2); }
    .legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12.5px; font-weight: 400; color: var(--muted); }
    .lg-item { display: inline-flex; align-items: center; white-space: nowrap; }
    .lg { display: inline-block; width: 9px; height: 9px; border-radius: 3px; margin-right: 6px; }
    .lg.ok { background: var(--green); }
    .lg.warn { background: var(--amber); }
    .lg.bad { background: var(--red); }
    .lg.mk-model { border-radius: 50%; background: var(--violet); }
    .lg.mk-ttl { border-radius: 50%; border: 2px solid var(--amber); }
    .chart-empty { padding: 8px 0; font-size: 14px; color: var(--muted); }
    svg.chart rect.bar { transition: opacity 0.14s, filter 0.14s; }
    svg.chart rect.bar:hover { filter: brightness(1.16); }
    .turns-head { padding: 18px 24px 10px; font-size: 13.5px; font-weight: 600; color: var(--text-2); }
    .turns-scroll { overflow-x: auto; max-width: 100%; overscroll-behavior-x: contain; }
    table.turns { width: 100%; border-collapse: collapse; }
    table.turns th {
      position: sticky;
      top: 0;
      z-index: 1;
      background: var(--surface-solid);
      text-align: left;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--muted);
      padding: 11px 14px;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }
    table.turns td { padding: 11px 14px; border-bottom: 1px solid var(--border); font-size: 13.5px; white-space: nowrap; vertical-align: top; }
    table.turns th:first-child, table.turns td:first-child { padding-left: 24px; }
    table.turns th:last-child, table.turns td:last-child { padding-right: 24px; }
    table.turns .r { text-align: right; }
    table.turns td.diag { white-space: normal; min-width: 220px; }
    table.turns tbody tr:hover td { background: var(--surface-2); }
    .tag {
      display: inline-block;
      margin: 0 5px 5px 0;
      padding: 3px 9px;
      border-radius: 7px;
      font-size: 12.5px;
      line-height: 1.45;
      color: var(--red);
      background: var(--red-soft);
    }
    .tag.ttl { color: var(--amber); background: var(--amber-soft); }
    .tag.model { color: var(--violet); background: var(--violet-soft); }
    .tag.drop { color: var(--cyan); background: var(--cyan-soft); }

    /* Modals */
    @keyframes modal-pop {
      from { opacity: 0; transform: translateY(10px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .modal-backdrop {
      display: none;
      position: fixed;
      top: var(--vv-top, 0px);
      left: 0;
      right: 0;
      height: var(--vv-h, 100dvh);
      z-index: 100;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: var(--backdrop);
    }
    .modal-backdrop.open { display: flex; }
    .modal-backdrop.open .modal { animation: modal-pop 0.24s var(--ease-spring) both; }
    .modal {
      width: 100%;
      max-width: 720px;
      max-height: calc(var(--vv-h, 100dvh) - 48px);
      overflow-y: auto;
      overscroll-behavior: contain;
      background: var(--surface-solid);
      border: 1px solid var(--border-strong);
      border-top-color: var(--modal-top-border);
      border-radius: 18px;
      box-shadow: var(--modal-shadow);
      padding: 24px 26px;
    }
    .modal h2 { margin: 0 0 10px; font-size: 18px; font-weight: 700; }
    .modal p { margin: 0 0 16px; font-size: 14px; color: var(--text-2); }
    .modal-summary { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
    .pre-box {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 13px 15px;
      font-family: var(--mono);
      font-size: 12.5px;
      white-space: pre-wrap;
      word-break: break-all;
      max-height: 280px;
      overflow-y: auto;
      color: var(--text-2);
    }
    .modal-status { margin-top: 12px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }

    /* Selection, bulk actions and session ops (archive / delete) */
    table.sessions.select-mode { min-width: 1160px; }
    table.sessions:not(.select-mode) th.c-sel, table.sessions:not(.select-mode) td.c-sel { display: none; }
    table.sessions th.c-sel, table.sessions td.c-sel { width: 48px; padding: 0 0 0 6px; text-align: center; }
    .sel-hit { display: inline-flex; align-items: center; justify-content: center; width: 40px; min-height: 40px; cursor: pointer; }
    .sel-hit input, #selectAll { width: 17px; height: 17px; margin: 0; accent-color: var(--accent); cursor: pointer; }
    #selectAll:disabled { cursor: default; opacity: 0.4; }
    #sessionsBody > tr.checked:not(.selected) > td { background: var(--accent-row-checked); }
    #sessionsBody > tr.archived > td:not(.c-sel) { opacity: 0.55; }
    #sessionsBody > tr.archived:hover > td:not(.c-sel), #sessionsBody > tr.archived.selected > td:not(.c-sel) { opacity: 0.85; }
    .btn.danger { background: var(--red-soft); border-color: var(--red-border); color: var(--red); }
    .btn.danger:hover:not(:disabled) { background: var(--red-soft-hover); }
    .btn.danger.solid { background: var(--red); border-color: var(--red); color: var(--red-fg); }
    .btn.danger.solid:hover:not(:disabled) { background: var(--red-hover); }
    .ops-wrap { display: inline-flex; }
    .ops-wrap > .btn:disabled { pointer-events: none; }
    .ops-wrap.blocked { cursor: not-allowed; }
    .bulk-bar {
      position: fixed;
      left: 50%;
      bottom: calc(20px + env(safe-area-inset-bottom));
      transform: translateX(-50%);
      z-index: 40;
      display: flex;
      align-items: center;
      gap: 8px 12px;
      flex-wrap: wrap;
      max-width: calc(100vw - 24px);
      padding: 10px 12px 10px 18px;
      background: var(--surface-2);
      border: 1px solid var(--border-strong);
      border-radius: 14px;
      box-shadow: var(--float-shadow);
    }
    .bulk-head { display: flex; align-items: center; gap: 8px; }
    .bulk-count { font-weight: 600; font-size: 14px; white-space: nowrap; }
    .bulk-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    body.bulk-open .app { padding-bottom: 124px; }
    .toast {
      position: fixed;
      bottom: calc(24px + env(safe-area-inset-bottom));
      right: 24px;
      z-index: 120;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      width: min(460px, calc(100vw - 24px));
      padding: 14px 12px 14px 18px;
      background: var(--surface-2);
      border: 1px solid var(--border-strong);
      border-left: 4px solid var(--accent);
      border-radius: 14px;
      box-shadow: var(--float-shadow);
      font-size: 14px;
      animation: modal-pop 0.22s var(--ease-spring) both;
    }
    .toast.ok { border-left-color: var(--green); }
    .toast.warn { border-left-color: var(--amber); }
    .toast.bad { border-left-color: var(--red); }
    .toast-body { flex: 1; min-width: 0; padding-top: 3px; overflow-wrap: anywhere; }
    .op-list { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
    .handoff { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; color: var(--text-2); }
    .handoff code { font-size: 12.5px; overflow-wrap: anywhere; }
    .ops-note { margin-top: 6px; font-size: 13px; color: var(--amber); line-height: 1.45; }
    .conn-btn { border: 0; background: transparent; cursor: pointer; padding: 4px 10px; border-radius: 999px; transition: background 0.14s, color 0.14s; }
    .conn-btn:hover { background: var(--surface-2); color: var(--text); }
    .toast-action { margin-top: 8px; }
    #deleteModal .modal { max-width: 600px; }
    .del-list { list-style: none; margin: 0 0 14px; padding: 0; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); max-height: 240px; overflow-y: auto; }
    .del-list li { display: flex; align-items: baseline; gap: 10px; min-width: 0; padding: 9px 14px; border-top: 1px solid var(--border); font-size: 13.5px; }
    .del-list li:first-child { border-top: 0; }
    .del-list .t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .del-list .id { flex: none; font-family: var(--mono); font-size: 12px; color: var(--muted); }
    .del-list li.more-row { color: var(--muted); }
    .del-list li.run { flex-direction: column; align-items: stretch; gap: 4px; }
    .run-head { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
    .run-meta { font-size: 12.5px; color: var(--muted); overflow-wrap: anywhere; }
    .run-gen { margin-top: 4px; font-size: 12.5px; font-weight: 600; color: var(--red); }
    .del-warn { margin: 0 0 12px; padding: 11px 14px; border-radius: 10px; border: 1px solid var(--red-border); background: var(--red-soft); color: var(--red-text); font-size: 13.5px; }
    .del-warn strong { color: var(--red); }
    .del-confirm-label { display: block; margin-bottom: 6px; font-size: 13.5px; color: var(--text-2); }
    .del-input { width: 100%; font-family: var(--mono); letter-spacing: 0.08em; }
    .check-row { display: flex; align-items: flex-start; gap: 10px; margin: 0 0 14px; padding: 11px 14px; border-radius: 10px; border: 1px solid var(--red-border); background: var(--surface-2); font-size: 13.5px; font-weight: 500; cursor: pointer; }
    .check-row input { flex: none; width: 18px; height: 18px; margin: 2px 0 0; accent-color: var(--red); cursor: pointer; }
    .del-status { margin-top: 12px; font-size: 13.5px; color: var(--text-2); overflow-wrap: anywhere; }
    .del-status:empty { display: none; }
    .del-status.ok { color: var(--green); }
    .del-status.warn { color: var(--amber); }
    .del-status.bad { color: var(--red); }
    #deleteResults { margin: 10px 0 0; }
    .spin { display: inline-block; width: 13px; height: 13px; margin-right: 8px; vertical-align: -2px; border: 2px solid var(--border-strong); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* Semantic text tones (declared last so they win over muted defaults) */
    .t-ok { color: var(--green); }
    .t-warn { color: var(--amber); }
    .t-bad { color: var(--red); }
    .t-muted { color: var(--muted); }

    @media (max-width: 1360px) {
      .kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .kpi:last-child { grid-column: span 2; }
    }
    @media (max-width: 1200px) {
      .grid-2 { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 900px) {
      .topbar-inner, .app { padding-left: 22px; padding-right: 22px; }
      .page-head h1 { font-size: 25px; }
      .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .kpi:last-child { grid-column: 1 / -1; }
      .drawer { width: 100vw; }
      .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .stat:nth-child(n) { border-left: 0; border-top: 1px solid var(--border); }
      .field.search { width: 100%; }
    }
    @media (hover: none) {
      .kbd-hint { display: none; }
    }
    .lan-links { display: flex; flex-direction: column; gap: 8px; margin: 4px 0 14px; }
    .lan-link { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-radius: 10px; background: var(--bg); border: 1px solid var(--border); }
    .lan-link code { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; background: none; padding: 0; font-size: 13px; color: var(--text); }
    .pair-code-box { margin: 0 0 12px; padding: 16px; text-align: center; border-radius: 12px; background: var(--bg); border: 1px solid var(--border); }
    .pair-code { margin: 4px 0; font-size: 36px; font-weight: 700; letter-spacing: 0.3em; text-indent: 0.3em; }
    .modal .small { font-size: 13px; }

    /* Phones: fluid scaling across compact Android (320-360px), standard (375-430px), and landscape/foldables (up to 760px). */
    @media (max-width: 760px) {
      .topbar-inner { padding: calc(11px + env(safe-area-inset-top)) clamp(12px, 3.8vw, 16px) 11px; gap: 10px; }
      .top-right { width: 100%; justify-content: space-between; gap: 8px 10px; flex-wrap: wrap; }
      .acct { min-width: 0; flex: 1 1 120px; justify-content: flex-end; }
      .acct > .muted, #tierBadge { display: none !important; }
      #acctEmail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13.5px; }
      .app { padding: 18px clamp(10px, 3.6vw, 16px) calc(44px + env(safe-area-inset-bottom)); gap: clamp(12px, 3.6vw, 16px); }
      .page-head { gap: 12px; }
      .page-head h1 { font-size: clamp(21px, 5.8vw, 24px); }
      .page-sub { display: none; }
      .seg { width: 100%; }
      .seg button { flex: 1; padding: 0 2px; height: 40px; font-size: clamp(11.5px, 3.4vw, 13.5px); white-space: nowrap; }
      .btn { min-height: 42px; }
      .btn.sm { min-height: 38px; }
      .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(8px, 2.5vw, 12px); }
      .kpi { padding: clamp(12px, 3.6vw, 16px); border-radius: 14px; overflow-wrap: anywhere; }
      .kpi-label { font-size: clamp(12px, 3.4vw, 13px); }
      .kpi-value { font-size: clamp(20px, 6vw, 26px); white-space: normal; overflow-wrap: anywhere; }
      .kpi .unit { font-size: clamp(11.5px, 3.3vw, 14px); margin-left: 4px; }
      .kpi-sub { font-size: clamp(11.5px, 3.3vw, 13px); overflow-wrap: break-word; }
      .kpi-sub .nw { white-space: normal; }
      .cost-ladder { font-size: clamp(12px, 3.4vw, 13px); gap: 6px 10px; }
      .kpi:last-child { grid-column: 1 / -1; }
      .card { border-radius: 14px; }
      .card-head, .card-body { padding: clamp(12px, 3.8vw, 16px); }
      .card-title { font-size: 15.5px; }
      .card-sub { font-size: 12.5px; }
      .providers { grid-template-columns: 1fr; gap: 20px; }
      .qrow + .qrow { margin-top: 16px; }
      .qpct { font-size: 18px; }
      .mtable th:nth-child(2), .mtable td:nth-child(2), .mtable th:nth-child(4), .mtable td:nth-child(4) { display: none; }
      .mtable th, .mtable td { padding-left: clamp(8px, 2.8vw, 14px); font-size: clamp(12.5px, 3.6vw, 14px); }
      .mtable th:first-child, .mtable td:first-child { padding-left: 0; }
      .mtable td:first-child { white-space: normal; overflow-wrap: anywhere; word-break: break-word; }
      .mtable .hitcol { width: auto; text-align: right; }
      .hitbar { justify-content: flex-end; }
      .hitbar .meter { display: none; }
      .hitbar span:last-child { width: auto; font-size: clamp(12.5px, 3.6vw, 13.5px); }
      .acct-head { display: none; }
      .acct-row { grid-template-columns: minmax(0, 1fr) auto; row-gap: 6px; column-gap: 8px; padding: 10px 8px; margin: 0 -8px; font-size: clamp(12.5px, 3.5vw, 13.5px); }
      .acct-id { grid-column: 1; grid-row: 1; }
      .acct-age { grid-column: 2; grid-row: 1; font-size: 12px; }
      .acct-cell { justify-content: flex-start; grid-row: 2; font-size: clamp(12px, 3.4vw, 13.5px); }
      .acct-cell.acct-g { grid-column: 1; padding-left: clamp(6px, 2.5vw, 18px); }
      .acct-cell.acct-c { grid-column: 2; justify-content: flex-end; }
      .acct-m-lbl { display: inline; font-size: clamp(11.5px, 3.2vw, 12.5px); }
      .acct-pair { grid-template-columns: auto 12px auto; }
      .hm-controls { width: 100%; justify-content: space-between; }
      .hm-seg { flex: 1 1 auto; }
      .hm-seg button { flex: 1; height: 36px; padding: 0 8px; font-size: 13px; }
      .hm-filter-left { width: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
      .hm-filter-left > #hmProviderFilter { grid-column: 1 / -1; }
      select.hm-select {
        width: 100%;
        max-width: none;
        height: 40px;
        line-height: 38px;
        font-size: 16px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }
      .hm-reset-btn { grid-column: 1 / -1; justify-self: start; height: 32px; }
      .hm-cal-scroll { padding: 4px 4px 14px 0; margin: -4px -4px -10px 0; max-width: calc(100% + 4px); }
      .hm-cal-inner {
        --hm-gut: 34px;
        --hm-gap: 4px;
        --hm-cell: clamp(18px, calc((100cqi - var(--hm-gut) - 15 * var(--hm-gap) - 6px) / 16), 28px);
        column-gap: 6px;
        row-gap: 8px;
      }
      .hm-cal-corner, .hm-days-lbl, .hm-wk-lbl {
        position: sticky;
        left: 0;
        z-index: 2;
        background: var(--surface-solid);
        padding-right: 6px;
      }
      .hm-cal-scroll.has-past .hm-cal-corner,
      .hm-cal-scroll.has-past .hm-days-lbl,
      .hm-cal-scroll.has-past .hm-wk-lbl {
        box-shadow: 8px 0 10px -8px rgba(0, 0, 0, 0.3);
      }
      .hm-week-bars { height: 28px; }
      .hm-inspector { padding: clamp(14px, 4vw, 16px); }
      .hm-ins-hero { min-height: 30px; }
      .hm-ins-val { font-size: clamp(22px, 6vw, 26px); line-height: 28px; }
      table.hm-matrix th.hm-col-model, table.hm-matrix td.hm-row-model {
        position: sticky;
        left: 0;
        z-index: 2;
        background: var(--surface-solid);
        width: clamp(108px, 36vw, 184px);
        min-width: 108px;
        max-width: 184px;
      }
      .hm-matrix-scroll.is-scrolled th.hm-col-model,
      .hm-matrix-scroll.is-scrolled td.hm-row-model {
        box-shadow: 10px 0 12px -10px rgba(0, 0, 0, 0.34);
      }
      .hm-model-cell { align-items: flex-start; gap: 5px; }
      .hm-model-name {
        white-space: normal;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        font-size: clamp(12px, 3.4vw, 13.5px);
        line-height: 1.25;
      }
      .hm-tier-tag, .hm-prov-tag { margin-top: 1px; }
      table.hm-matrix th.hm-col-acct { min-width: 74px; }
      .hm-mcell { height: 34px; font-size: 12.5px; padding: 0 7px; }
      .toolbar { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; width: 100%; }
      .toolbar .btn { width: 100%; justify-content: center; padding: 0 8px; font-size: clamp(12.5px, 3.5vw, 13.5px); }
      .toolbar .field.search, .toolbar #accountFilter { grid-column: 1 / -1; width: 100%; height: 40px; }
      .toolbar #accountFilter { line-height: 38px; }
      /* iOS zooms into inputs under 16px on focus, which pushes the page past the screen edge. */
      input.field, select.field { font-size: 16px; }

      .table-scroll { overflow: visible; }
      #sessTable, #sessTable.select-mode, #sessTable:not(.select-mode) { min-width: 0; }
      table.sessions, table.sessions tbody { display: block; width: 100%; }
      table.sessions thead { display: none; }
      #sessionsBody > tr[data-id] {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        grid-template-areas:
          "session session session session cost cost"
          "status status status model model model"
          "hit hit speed speed tokens tokens"
          "turns turns ctx ctx tool tool";
        gap: 12px 14px;
        padding: 16px;
        border-bottom: 1px solid var(--border);
      }
      #sessTable.hide-cost #sessionsBody > tr[data-id] {
        grid-template-areas:
          "session session session session session session"
          "status status status model model model"
          "hit hit speed speed tokens tokens"
          "turns turns ctx ctx tool tool";
      }
      #sessTable.hide-cost #sessionsBody > tr[data-id] > td.c-cost { display: none; }
      #sessionsBody > tr[data-id] > td,
      #sessionsBody > tr[data-id]:hover > td,
      #sessionsBody > tr.selected > td,
      #sessionsBody > tr.checked:not(.selected) > td,
      #sessionsBody > tr.checked:not(.selected):hover > td {
        display: block;
        min-width: 0;
        padding: 0;
        border: 0;
        text-align: left;
        background: transparent;
      }
      #sessionsBody > tr[data-id] > td:first-child { box-shadow: none; }
      #sessionsBody > tr.selected { background: var(--accent-soft); box-shadow: inset 3px 0 0 var(--accent); }
      #sessionsBody > tr.unsynced { box-shadow: inset 3px 0 0 var(--amber); }
      #sessionsBody > tr:not([data-id]) > td { display: block; }
      #sessionsBody > tr[data-id] > td.c-cost, #sessionsBody > tr[data-id] > td.c-model { text-align: right; }
      td.c-session { grid-area: session; width: auto; max-width: none; }
      td.c-cost { grid-area: cost; }
      td.c-status { grid-area: status; }
      td.c-model { grid-area: model; }
      td.c-hit { grid-area: hit; }
      td.c-speed { grid-area: speed; }
      td.c-tokens { grid-area: tokens; }
      td.c-turns { grid-area: turns; }
      td.c-ctx { grid-area: ctx; }
      td.c-tool { grid-area: tool; }
      td[data-label]::before { content: attr(data-label); display: block; margin-bottom: 3px; font-size: 12.5px; font-weight: 500; color: var(--muted); }
      td.c-status .status { flex-wrap: wrap; row-gap: 4px; }
      td.c-status .s { display: inline; margin-left: 8px; }
      td.c-session .title { font-size: 15px; }
      td.c-session .meta { white-space: normal; font-size: 13px; }
      .meta .nw { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: top; }
      td.c-hit .hit { flex-direction: column-reverse; align-items: flex-start; gap: 6px; }
      td.c-hit .meter.sm { width: 48px; height: 4px; }
      td.c-hit .s { margin-top: 6px; }
      .meter.xs { margin: 6px 0 0; }
      td.c-tokens .s { white-space: normal; }
      td.c-model .v { white-space: normal; overflow-wrap: anywhere; }
      .table-foot { padding: 14px 16px; font-size: 12.5px; }

      .drawer-head { position: relative; flex-direction: column; align-items: stretch; gap: 10px; padding: calc(16px + env(safe-area-inset-top)) 16px 14px; }
      .drawer-head > div:first-child { padding-right: 44px; }
      .drawer-title { font-size: 19px; }
      #btnCloseDetail { position: absolute; top: calc(14px + env(safe-area-inset-top)); right: 12px; }
      .drawer-actions { width: 100%; flex-wrap: wrap; gap: 8px; }
      .drawer-actions > .btn, .drawer-actions > .ops-wrap { flex: 1 1 0; min-width: 0; }
      .drawer-actions > .ops-wrap > .btn { flex: 1; }
      .drawer-actions .btn.sm { justify-content: center; padding: 0 10px; }
      .drawer-actions .copy-long { display: none; }
      .btn.icon.sm-icon { width: 34px; height: 34px; min-height: 34px; }
      .rename-input { flex-basis: 100%; height: 40px; font-size: 16px; }
      .chips { padding: 14px 16px; }
      .stat { padding: 14px 16px; }
      .stat-label { font-size: 12.5px; }
      .stat-value { font-size: 17.5px; }
      .chart-wrap { padding: 16px 16px 12px; }
      .turns-head { padding: 16px 16px 8px; }
      table.turns th:nth-child(n + 2):nth-child(-n + 7), table.turns td:nth-child(n + 2):nth-child(-n + 7) { display: none; }
      table.turns th:first-child, table.turns td:first-child { padding-left: 16px; }
      table.turns th:last-child, table.turns td:last-child { padding-right: 16px; }
      table.turns td.diag { min-width: 0; }
      .modal-backdrop { padding: 12px; align-items: flex-start; overflow-y: auto; }
      .modal { max-height: calc(var(--vv-h, 100dvh) - 24px); margin: auto 0; padding: 20px 18px calc(20px + env(safe-area-inset-bottom)); }
      .modal-actions { flex-wrap: wrap; }

      /* Selection checkbox appears only in Select mode, pinned to the card's left edge with a 44px touch target. */
      #sessTable:not(.select-mode) #sessionsBody > tr[data-id] > td.c-sel { display: none; }
      #sessTable.select-mode #sessionsBody > tr[data-id] { position: relative; padding-left: 52px; }
      #sessionsBody > tr.checked:not(.selected) { background: var(--accent-row-checked); }
      #sessTable.select-mode #sessionsBody > tr[data-id] > td.c-sel { display: block; position: absolute; left: 4px; top: 6px; width: 44px; }
      .sel-hit { width: 44px; min-height: 44px; }
      .sel-hit input { width: 20px; height: 20px; }
      .bulk-bar { left: 10px; right: 10px; transform: none; max-width: none; padding: 10px 12px; }
      .bulk-head { flex: 1 1 100%; justify-content: space-between; }
      .bulk-count { flex: 1 1 auto; }
      .bulk-actions { flex: 1 1 100%; flex-wrap: nowrap; }
      .bulk-actions > .btn, .bulk-actions > .ops-wrap { flex: 1 1 0; min-width: 0; }
      .bulk-actions .btn { justify-content: center; padding: 0 8px; }
      .bulk-actions > .ops-wrap > .btn { flex: 1; }
      body.bulk-open .app { padding-bottom: calc(150px + env(safe-area-inset-bottom)); }
      .toast { left: 12px; right: 12px; width: auto; top: calc(10px + env(safe-area-inset-top)); bottom: auto; }
    }
    @media (max-width: 520px) {
      .hm-ins-cols { grid-template-columns: 1fr; gap: 14px; }
      .hm-ins-sub .nw { white-space: normal; }
    }
    @media (max-width: 460px) {
      .hm-filter-left { grid-template-columns: minmax(0, 1fr); }
    }

    /* ---- Depth & translucency (cross-platform progressive enhancement) ---- */
    body {
      background-color: var(--bg);
      background-image:
        radial-gradient(ellipse 65% 100% at 50% 0%, var(--ambient-1) 0%, var(--ambient-1-mid) 34%, var(--ambient-1-fade) 64%, transparent 100%),
        radial-gradient(ellipse 38% 85% at 84% 0%, var(--ambient-2) 0%, var(--ambient-2-fade) 55%, transparent 100%);
      background-repeat: no-repeat;
      background-size: 100% 620px;
    }
    @media (min-width: 761px) {
      .bulk-bar { left: 0; right: 0; margin-inline: auto; width: max-content; transform: none; }
    }
    @media (max-width: 760px) {
      body {
        background-image:
          radial-gradient(ellipse 120% 100% at 50% 0%, var(--ambient-1) 0%, var(--ambient-1-mid) 36%, var(--ambient-1-fade) 66%, transparent 100%);
        background-size: 100% 420px;
      }
    }
    @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
      .topbar.scrolled {
        background: var(--topbar-glass);
        border-bottom-color: var(--topbar-glass-border);
        -webkit-backdrop-filter: blur(16px) saturate(150%);
        backdrop-filter: blur(16px) saturate(150%);
      }
      .bulk-bar {
        background: var(--float-glass);
        border-color: var(--float-glass-border);
        -webkit-backdrop-filter: blur(16px) saturate(150%);
        backdrop-filter: blur(16px) saturate(150%);
      }
      .toast {
        background: var(--float-glass);
        border-top-color: var(--float-glass-border);
        border-right-color: var(--float-glass-border);
        border-bottom-color: var(--float-glass-border);
        -webkit-backdrop-filter: blur(16px) saturate(150%);
        backdrop-filter: blur(16px) saturate(150%);
      }
      @media (hover: hover) and (pointer: fine) {
        .modal-backdrop {
          background: var(--backdrop-blur);
          -webkit-backdrop-filter: blur(8px) saturate(125%);
          backdrop-filter: blur(8px) saturate(125%);
        }
      }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation: none !important;
        transition-duration: 0.01ms !important;
      }
    }
    @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
      .topbar.scrolled { background: var(--bg); border-bottom-color: var(--border); }
      .card, .kpi { background: var(--surface-solid); }
      .bulk-bar { background: var(--surface-2); border-color: var(--border-strong); }
      .toast {
        background: var(--surface-2);
        border-top-color: var(--border-strong);
        border-right-color: var(--border-strong);
        border-bottom-color: var(--border-strong);
      }
      .modal-backdrop { background: var(--backdrop); }
      .topbar.scrolled, .bulk-bar, .toast, .modal-backdrop { -webkit-backdrop-filter: none; backdrop-filter: none; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <span class="logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4.5-6"/></svg></span>
        <span class="brand-name">agy-check</span>
        <button id="connState" class="conn conn-btn" type="button" title="Live sync status — click to sync now"><span class="dot"></span>Connecting</button>
      </div>
      <div class="top-right">
        <span id="rangeCost" class="cost-pill" title="Estimated API cost for the selected range; updates after every completed turn"><span class="k">24h</span>--</span>
        <div id="acctMenuWrap" class="acct-menu-wrap">
          <button id="btnAcctMenu" class="acct-chip-btn" type="button" aria-haspopup="dialog" aria-expanded="false" hidden>
            <span id="acctMenuDot" class="acct-dot"></span>
            <span id="acctMenuLabel" class="acct-menu-label">--</span>
            <span id="acctMenuTier" class="tier" hidden></span>
            <svg class="acct-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5 6 7.5 9 4.5"/></svg>
          </button>
          <span id="acctStatic" class="acct"><span class="muted">Account</span><span id="acctEmail">--</span><span id="tierBadge" class="tier" hidden></span></span>
          <div id="acctPopover" class="acct-pop" role="dialog" aria-label="Accounts" hidden></div>
        </div>
        <button id="btnPhone" class="btn ghost sm" hidden title="Open this panel on a phone on the same network">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>
          Phone
        </button>
        <button id="btnSyncModal" class="btn ghost sm" hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h13l-3-3"/><path d="M20 17H7l3 3"/></svg>
          Sync sessions
        </button>
        <button id="btnTheme" class="btn ghost icon sm" type="button" title="Switch light / dark theme" aria-label="Switch theme"></button>
      </div>
    </div>
  </header>

  <main class="app">
    <div id="driftBanner" class="banner">
      <div><strong>Account drift.</strong> <span id="driftText"></span></div>
      <button id="btnDriftSync" class="btn warn">Review &amp; sync</button>
    </div>

    <div class="page-head">
      <div>
        <h1 id="rangeTitle">Last 24 hours</h1>
        <div class="page-sub">Cache efficiency, output speed and quota across every agy session</div>
      </div>
      <div id="rangeSeg" class="seg">
        <span id="rangeThumb" class="seg-thumb" aria-hidden="true"></span>
        <button data-range="active">Active</button>
        <button data-range="24h">24h</button>
        <button data-range="today">Today</button>
        <button data-range="7d">7d</button>
        <button data-range="30d">30d</button>
        <button data-range="all">All</button>
      </div>
    </div>

    <section id="kpis" class="kpis"></section>

    <div class="grid-2">
      <section class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Quota remaining</div>
            <div id="quotaUpdated" class="card-sub">--</div>
          </div>
          <button id="btnRefreshQuota" class="btn sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 4v5h-5"/></svg>
            <span id="btnRefreshQuotaLabel">Refresh</span>
          </button>
        </div>
        <div id="quotaBody" class="card-body"></div>
      </section>
      <section class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Models</div>
            <div class="card-sub">Cost counts turns inside the range; tokens and hit rate cover sessions in range</div>
          </div>
        </div>
        <div id="modelsBody" class="card-body"></div>
      </section>
    </div>

    <section id="heatmapCard" class="card hm-card" data-metric="tokens">
      <div class="card-head">
        <div class="hm-head-left">
          <div class="hm-title-bar">
            <div class="card-title">Usage heatmap</div>
            <div id="hmViewSeg" class="hm-tabs" role="tablist" aria-label="Heatmap view">
              <button type="button" role="tab" aria-selected="true" aria-controls="heatmapBody" tabindex="0" data-hm-view="daily" class="on">Daily</button>
              <button type="button" role="tab" aria-selected="false" aria-controls="heatmapBody" tabindex="-1" data-hm-view="matrix">Matrix</button>
            </div>
          </div>
          <div id="hmSub" class="card-sub">--</div>
        </div>
        <div class="hm-controls">
          <div id="hmMetricSeg" class="hm-seg" role="group" aria-label="Heatmap metric">
            <button type="button" aria-pressed="true" data-hm-metric="tokens" class="on">Tokens</button>
            <button type="button" aria-pressed="false" data-hm-metric="cost">Cost</button>
            <button type="button" aria-pressed="false" data-hm-metric="turns">Turns</button>
          </div>
        </div>
      </div>
      <div id="heatmapBody" class="card-body"></div>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-title-row"><span class="card-title">Sessions</span><span id="sessCount" class="card-sub"></span></div>
        <div class="toolbar">
          <input id="searchInput" class="field search" type="search" placeholder="Search title, dir, branch, model, ID" />
          <select id="accountFilter" class="field" hidden></select>
          <button id="btnToggleEmpty" class="btn toggle" aria-pressed="false">Show empty</button>
          <button id="btnToggleArchived" class="btn toggle" aria-pressed="false">Show archived</button>
          <button id="btnToggleCost" class="btn toggle" aria-pressed="false">Show cost</button>
          <button id="btnSelectMode" class="btn toggle" type="button" aria-pressed="false">Select</button>
        </div>
      </div>
      <div class="table-scroll">
        <table id="sessTable" class="sessions hide-cost">
          <thead>
            <tr>
              <th class="c-sel"><label class="sel-hit" title="Select all visible sessions"><input id="selectAll" type="checkbox" aria-label="Select all visible sessions" /></label></th>
              <th data-sort="recent" title="Sort by activity">Status<span class="ind"></span></th>
              <th>Session</th>
              <th>Model</th>
              <th class="r" data-sort="turns">Turns<span class="ind"></span></th>
              <th class="r" data-sort="hit" title="Session cache hit rate; last turn below. Click again to reverse.">Cache hit<span class="ind"></span></th>
              <th class="r" data-sort="tokens" title="Prompt tokens; uncached input and output below">Tokens<span class="ind"></span></th>
              <th class="r" title="Context window used">Context</th>
              <th class="r" data-sort="speed" title="Output t/s incl. thinking; visible (net) t/s below. Click again to sort by net.">Speed<span class="ind"></span></th>
              <th class="r" title="Tool time; API time below">Tool</th>
              <th class="r col-cost" data-sort="cost" title="Cost of this session's turns inside the selected range; whole-session total below (today's share for All/Active)">Cost<span class="ind"></span></th>
            </tr>
          </thead>
          <tbody id="sessionsBody">
            <tr><td colspan="11" class="empty">Loading sessions…</td></tr>
          </tbody>
        </table>
      </div>
      <div class="table-foot muted"><span class="kbd-hint">Click a session for turn-by-turn detail · ↑ ↓ to step through sessions · Esc to close · </span>Costs are API-equivalent estimates: every model Antigravity serves (Gemini and 3P such as Opus) is priced at its Google list rate for each turn's time. Antigravity membership usage is not billed per token; models without a known price show as unpriced, never as free.<span id="accessNote"></span></div>
    </section>
  </main>

  <aside id="drawer" class="drawer" aria-hidden="true">
    <div class="drawer-head">
      <div style="min-width:0;flex:1">
        <div id="detailKicker" class="drawer-kicker"></div>
        <div id="detailTitleRow" class="drawer-title-row">
          <h2 id="detailTitle" class="drawer-title">Session</h2>
          <button id="btnRenameTitle" class="btn ghost icon sm-icon" type="button" title="Rename session (F2)" aria-label="Rename session" hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </button>
        </div>
        <form id="renameForm" class="rename-form" hidden>
          <input id="renameInput" class="field rename-input" type="text" maxlength="200" autocomplete="off" aria-label="Session title" />
          <div class="rename-actions">
            <button id="btnRenameSave" class="btn sm primary" type="submit">Save</button>
            <button id="btnRenameCancel" class="btn sm" type="button">Cancel</button>
          </div>
        </form>
        <div id="renameNote" class="rename-note" hidden></div>
        <div id="detailOpsNote" class="ops-note" hidden></div>
      </div>
      <div class="drawer-actions">
        <button id="btnArchiveDetail" class="btn sm" type="button" hidden aria-label="Archive session">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>
          <span id="btnArchiveDetailLabel" class="act-label">Archive</span>
        </button>
        <span id="detailDeleteWrap" class="ops-wrap" hidden>
          <button id="btnDeleteDetail" class="btn sm danger" type="button" aria-label="Delete session permanently">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            <span class="act-label">Delete</span>
          </button>
        </span>
        <button id="btnCopyResume" class="btn sm" aria-label="Copy resume command">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
          <span id="btnCopyResumeLabel">Copy<span class="copy-long"> resume command</span></span>
        </button>
        <button id="btnCloseDetail" class="btn ghost icon" title="Close (Esc)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
    <div id="drawerBody" class="drawer-body">
      <div id="detailChips" class="chips"></div>
      <div id="detailStats" class="stats"></div>
      <div id="detailChart" class="chart-wrap"></div>
      <div class="turns-head">Turns <span class="muted">· newest first</span></div>
      <div class="turns-scroll">
        <table class="turns">
          <thead>
            <tr>
              <th>Turn</th>
              <th>Time</th>
              <th class="r">Gap</th>
              <th>Model</th>
              <th class="r">Uncached</th>
              <th class="r">Cache read</th>
              <th class="r">Output</th>
              <th class="r">Cost</th>
              <th class="r">Hit</th>
              <th>Miss diagnosis</th>
            </tr>
          </thead>
          <tbody id="detailTurnsBody"></tbody>
        </table>
      </div>
    </div>
  </aside>

  <div id="bulkBar" class="bulk-bar" role="region" aria-label="Bulk session actions" hidden>
    <div class="bulk-head">
      <span id="bulkCount" class="bulk-count">0 selected</span>
      <button id="btnBulkSelectAll" class="btn sm ghost" type="button" aria-label="Select all visible sessions">Select all</button>
      <button id="btnBulkClear" class="btn sm ghost" type="button" aria-label="Exit selection mode">Done</button>
    </div>
    <div class="bulk-actions">
      <button id="btnBulkArchive" class="btn sm" type="button" aria-label="Archive selected sessions">Archive</button>
      <button id="btnBulkUnarchive" class="btn sm" type="button" aria-label="Unarchive selected sessions">Unarchive</button>
      <span id="bulkDeleteWrap" class="ops-wrap">
        <button id="btnBulkDelete" class="btn sm danger" type="button" aria-label="Delete selected sessions permanently">Delete</button>
      </span>
    </div>
  </div>

  <div id="opToast" class="toast" role="status" aria-live="polite" hidden>
    <div id="opToastBody" class="toast-body"></div>
    <button id="btnToastClose" class="btn ghost icon sm-icon" type="button" aria-label="Dismiss notification">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
  </div>

  <div id="deleteModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="deleteModalTitle">
    <div class="modal">
      <h2 id="deleteModalTitle">Permanently delete session</h2>
      <div id="deleteWarn" class="del-warn"></div>
      <ul id="deleteList" class="del-list"></ul>
      <div id="deleteConfirmWrap">
        <label for="deleteConfirmInput" class="del-confirm-label">Type <code>DELETE</code> to confirm permanent deletion</label>
        <input id="deleteConfirmInput" class="field del-input" type="text" autocomplete="off" spellcheck="false" placeholder="DELETE" aria-label="Type DELETE to confirm" />
      </div>
      <label id="deleteCloseRow" class="check-row" hidden>
        <input id="deleteCloseCheck" type="checkbox" />
        <span id="deleteCloseLabel">Close these open agy window(s) and permanently delete the selected session(s)</span>
      </label>
      <div id="deleteStatus" class="del-status" role="status"></div>
      <div id="deleteHandoff" class="handoff" hidden></div>
      <ul id="deleteResults" class="del-list" hidden></ul>
      <div class="modal-actions">
        <button id="btnDeleteCancel" class="btn" type="button">Cancel</button>
        <button id="btnDeleteConfirm" class="btn danger solid" type="button" disabled>Delete permanently</button>
      </div>
    </div>
  </div>

  <div id="lanModal" class="modal-backdrop">
    <div class="modal">
      <h2>Open on a phone</h2>
      <p>On the phone, open one of these addresses and enter the pairing code. A paired phone stays signed in for 30 days and can view this panel, refresh quota, rename, archive and delete sessions; account sync stays on this Mac.</p>
      <div id="lanLinks" class="lan-links"></div>
      <div class="pair-code-box">
        <div class="muted small">Pairing code</div>
        <div id="pairCode" class="pair-code">------</div>
        <div id="pairExpiry" class="muted small"></div>
      </div>
      <p id="pairDevices" class="muted small"></p>
      <div class="modal-actions">
        <button id="btnRevokeDevices" class="btn">Sign out all phones</button>
        <button id="btnNewCode" class="btn">New code</button>
        <button id="btnLanClose" class="btn primary">Done</button>
      </div>
    </div>
  </div>

  <div id="syncModal" class="modal-backdrop">
    <div class="modal">
      <h2>Sync stale agy sessions with the active Keychain account</h2>
      <p>
        Your configured sync script restarts managed <code>agy</code> sessions in-place on the same tab, closes empty owned tabs cleanly, and stops any unmanaged interactive <code>agy</code> processes (leaving their shells open) while reopening non-empty conversations in new managed tabs.
      </p>
      <div id="syncPreviewSummary" class="modal-summary"></div>
      <div id="syncRawOutput" class="pre-box">Loading dry-run preview…</div>
      <div id="syncExecStatus" class="modal-status"></div>
      <div class="modal-actions">
        <button id="btnSyncCancel" class="btn">Close</button>
        <button id="btnSyncConfirm" class="btn primary" disabled>Confirm &amp; sync</button>
      </div>
    </div>
  </div>

  <script>
    const $ = (id) => document.getElementById(id);
    const LOCAL_VAULT_TOKEN = document.querySelector('meta[name="agy-local-token"]')?.getAttribute('content') || '';
    const SESSION_COLS = 11;
    const PREFS_KEY = 'agy-check.panel.prefs.v2';
    const RANGES = { active: 'Active sessions', '24h': 'Last 24 hours', today: 'Today', '7d': 'Last 7 days', '30d': 'Last 30 days', all: 'All time' };
    const RANGE_COST_UNIT = { active: 'active sessions', '24h': 'last 24h', today: 'today', '7d': 'last 7 days', '30d': 'last 30 days', all: 'all time' };
    const RANGE_PILL = { active: 'Active', '24h': '24h', today: 'Today', '7d': '7 days', '30d': '30 days', all: 'All time' };
    const COST_WINDOW = { '24h': 'last24h', today: 'today', '7d': 'last7d', '30d': 'last30d' };
    const SORTS = ['recent', 'hit_asc', 'hit_desc', 'speed_out_desc', 'speed_net_desc', 'tokens_desc', 'turns_desc', 'cost_desc'];
    const STATUS_LABEL = { generating: 'Generating', running: 'Running', recent: 'Recent', idle: 'Idle' };
    const CHART_PALETTES = {
      dark: { ok: '#4ade80', ok2: '#22c55e', warn: '#fbbf24', warn2: '#d97706', bad: '#fb7185', bad2: '#e11d48', grid: 'rgba(255,255,255,0.08)', text: '#8a94a8', violet: '#a78bfa' },
      light: { ok: '#10b981', ok2: '#15803d', warn: '#f59e0b', warn2: '#b45309', bad: '#f43f5e', bad2: '#dc2626', grid: 'rgba(15,23,42,0.09)', text: '#5b677c', violet: '#7c3aed' },
    };
    const THEME_ICONS = {
      sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
      moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    };

    const state = {
      range: '24h',
      sort: 'recent',
      theme: null,
      query: '',
      account: 'all',
      showCost: true,
      showEmpty: false,
      showArchived: false,
      selectMode: false,
      hmView: 'daily',
      hmMetric: 'tokens',
      hmProvider: 'all',
      hmModel: 'all',
      hmAccount: 'all',
      hmDay: null,
      hmHoverDay: null,
      selectedId: null,
      checkedIds: new Set(),
      ops: { archiveAvailable: true, deleteAvailable: false, endpointCount: 0, handoffCommand: 'agy-check panel handoff' },
      delModal: null,
      opsBusy: false,
      vaultBusy: false,
      acctMenuOpen: false,
      acctMenuKey: '',
      acctInline: null,
      acctSignInConfirm: false,
      quotaRefreshNotice: null,
      overview: null,
      detail: null,
    };

    try {
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (RANGES[prefs.range]) state.range = prefs.range;
      if (SORTS.includes(prefs.sort)) state.sort = prefs.sort;
      if (prefs.theme === 'light' || prefs.theme === 'dark') state.theme = prefs.theme;
      if (prefs.hmView === 'daily' || prefs.hmView === 'matrix') state.hmView = prefs.hmView;
      if (prefs.hmMetric === 'tokens' || prefs.hmMetric === 'cost' || prefs.hmMetric === 'turns') state.hmMetric = prefs.hmMetric;
      state.showEmpty = prefs.showEmpty === true;
      state.showArchived = prefs.showArchived === true;
      state.showCost = prefs.showCost !== false;
    } catch {}

    function resolveTheme() {
      if (state.theme === 'light' || state.theme === 'dark') return state.theme;
      return (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: light)').matches)
        ? 'light'
        : 'dark';
    }

    function getChartColors() {
      return resolveTheme() === 'light' ? CHART_PALETTES.light : CHART_PALETTES.dark;
    }

    function applyTheme() {
      const resolved = resolveTheme();
      if (state.theme === 'light' || state.theme === 'dark') {
        document.documentElement.dataset.theme = state.theme;
      } else {
        delete document.documentElement.dataset.theme;
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', resolved === 'light' ? '#f4f6fa' : '#0b0c0f');
      const btn = $('btnTheme');
      if (btn) {
        btn.innerHTML = resolved === 'light' ? THEME_ICONS.moon : THEME_ICONS.sun;
        const label = resolved === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
        btn.title = label;
        btn.setAttribute('aria-label', label);
      }
    }

    applyTheme();
    if (typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-color-scheme: light)');
      if (mq && typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', () => {
          if (!state.theme) {
            applyTheme();
            if (state.detail) renderDetail();
          }
        });
      }
    }

    function savePrefs() {
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify({
          range: state.range,
          sort: state.sort,
          theme: state.theme,
          hmView: state.hmView,
          hmMetric: state.hmMetric,
          showEmpty: state.showEmpty,
          showArchived: state.showArchived,
          showCost: state.showCost,
        }));
      } catch {}
    }

    function esc(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function fmtTok(n) {
      const v = Number(n || 0);
      if (v >= 999950) return (v / 1e6).toFixed(1).replace(/\\.0$/, '') + 'M';
      if (v >= 999.5) return (v / 1e3).toFixed(1).replace(/\\.0$/, '') + 'k';
      return String(Math.round(v));
    }

    function fmtInt(n) {
      return Number(n || 0).toLocaleString('en-US');
    }

    function fmtPct(v) {
      return typeof v === 'number' ? v.toFixed(1) + '%' : '--';
    }

    function fmtUsd(v) {
      const n = Number(v || 0);
      if (n <= 0) return '$0.00';
      if (n >= 1) return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (n >= 0.1) return '$' + n.toFixed(3);
      return '$' + n.toFixed(4);
    }

    function fmtRel(ms) {
      if (!ms) return '--';
      const diff = Math.max(0, Math.floor((Date.now() - ms) / 1000));
      if (diff < 60) return diff + 's ago';
      if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
      if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
      return Math.floor(diff / 86400) + 'd ago';
    }

    function fmtStamp(ms) {
      return ms ? new Date(ms).toLocaleString('en-GB', { hour12: false }) : '';
    }

    function fmtGap(ms) {
      if (ms === null || ms === undefined) return '--';
      const sec = Math.round(ms / 1000);
      if (sec < 60) return sec + 's';
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      if (m < 60) return s > 0 ? m + 'm' + s + 's' : m + 'm';
      const h = Math.floor(m / 60);
      return h + 'h' + (m % 60) + 'm';
    }

    function fmtDur(ms) {
      if (ms === null || ms === undefined) return '--';
      if (ms < 60000) return (ms / 1000).toFixed(1) + 's';
      const s = Math.floor(ms / 1000);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      return h > 0 ? h + 'h' + m + 'm' : m + 'm' + (s % 60) + 's';
    }

    function hitTone(v) {
      if (typeof v !== 'number') return 'muted';
      if (v >= 80) return 'ok';
      if (v >= 50) return 'warn';
      return 'bad';
    }

    function quotaTone(v) {
      if (v <= 10) return 'bad';
      if (v <= 30) return 'warn';
      return 'ok';
    }

    function meter(pct, tone, cls) {
      const w = Math.max(0, Math.min(100, Number(pct) || 0));
      return '<div class="meter' + (cls ? ' ' + cls : '') + '"><span class="' + (tone || 'ok') + '" style="width:' + w + '%"></span></div>';
    }

    // Joins HTML parts with " · " so wrapped lines break only between parts, never inside one.
    function segs(parts) {
      return parts.filter(Boolean).map(p => '<span class="nw">' + p + '</span>').join('&nbsp;· ');
    }

    function statusOf(s) {
      return STATUS_LABEL[s && s.status] ? s.status : 'idle';
    }

    function speedParts(sp) {
      const s = sp || {};
      return {
        out: typeof s.totalSpeed === 'number' ? s.totalSpeed.toFixed(1) : null,
        net: typeof s.visibleSpeed === 'number' ? s.visibleSpeed.toFixed(1) : null,
        avgOut: typeof s.avgTotalSpeed === 'number' ? s.avgTotalSpeed.toFixed(1) : null,
        avgNet: typeof s.avgVisibleSpeed === 'number' ? s.avgVisibleSpeed.toFixed(1) : null,
        source: s.source || null,
      };
    }

    // ---------- Overview ----------

    function renderOverview(data) {
      state.overview = data;
      updateConnTitle();
      handleUiHash(data.uiHash);
      if (data.ops) state.ops = data.ops;
      const auth = data.auth || {};
      const quota = data.quota || {};
      const summary = data.summary || {};
      const vault = data.vault || null;
      renderTopbar(auth, quota, summary, vault);
      state.lanUrls = data.lan?.urls || [];
      $('btnPhone').hidden = !data.lan;
      const expiresAt = data.viewer && data.viewer.local === false ? data.viewer.accessExpiresAt : null;
      $('accessNote').textContent = expiresAt
        ? ' · This device is signed in until ' + new Date(expiresAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + '.'
        : '';
      renderBanner(auth, summary);
      $('rangeTitle').textContent = RANGES[state.range] || state.range;
      $('rangeSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.range === state.range));
      syncRangeThumb();
      renderKpis(summary);
      renderQuota(quota, data.accounts || [], vault);
      renderModels(summary.byModel || [], summary.cost?.byModel || {});
      renderHeatmap(data.heatmap || null);
      renderSessions(data, summary);
      if (state.acctMenuOpen) {
        const nextKey = computeVaultMenuKey(vault);
        if (nextKey !== state.acctMenuKey) {
          state.acctMenuKey = nextKey;
          renderAcctPopover();
        }
      }
      if (state.detail && $('drawer').classList.contains('open')) {
        renderDetailOps(state.detail);
      }
    }

    function shortTierLabel(tier) {
      if (!tier) return '';
      const s = String(tier).trim();
      if (/ultra/i.test(s)) return 'Ultra';
      if (/pro/i.test(s)) return 'Pro';
      if (/free/i.test(s)) return 'Free';
      return s.length > 12 ? s.slice(0, 12) : s;
    }

    function emailLocalPart(email) {
      if (!email) return '';
      const at = String(email).indexOf('@');
      return at > 0 ? String(email).slice(0, at) : String(email);
    }

    function canManageVault(vault) {
      return Boolean(vault && vault.supported && LOCAL_VAULT_TOKEN);
    }

    function computeVaultMenuKey(vault) {
      if (!vault) return '';
      const list = (vault.accounts || []).map(a => a.email + ':' + a.status + ':' + (a.hasRefreshToken ? 1 : 0)).join('|');
      return (vault.activeEmail || '') + '|' + (vault.activeSaved ? 1 : 0) + '|' + (vault.activeExpired ? 1 : 0) + '|' + list;
    }

    function renderTopbar(auth, quota, summary, vault = null) {
      const emailText = auth.activeEmail
        ? auth.activeEmail + (auth.expired ? ' (expired)' : '')
        : (auth.loggedIn ? 'Signed in' : 'Not logged in');
      $('acctEmail').textContent = emailText;
      $('acctEmail').className = auth.expired ? 't-bad' : (auth.loggedIn ? '' : 't-warn');
      $('tierBadge').hidden = !quota.tier;
      $('tierBadge').textContent = quota.tier || '';

      const interactive = canManageVault(vault);
      $('btnAcctMenu').hidden = !interactive;
      $('acctStatic').hidden = interactive;
      if (interactive) {
        const active = vault.activeEmail || auth.activeEmail || null;
        const unsaved = Boolean(active && !vault.activeSaved);
        const dot = $('acctMenuDot');
        dot.className = 'acct-dot' + (!active ? ' muted' : ((unsaved || auth.expired) ? ' warn' : ''));
        $('acctMenuLabel').textContent = active ? emailLocalPart(active) : 'Sign in';
        const shortTier = shortTierLabel(quota.tier);
        $('acctMenuTier').hidden = !shortTier;
        $('acctMenuTier').textContent = shortTier;
        const aria = active
          ? active + (unsaved ? ' (not saved in vault)' : '') + (auth.expired ? ' (refresh needed)' : '') + ' — manage accounts'
          : 'Not signed in — manage accounts';
        $('btnAcctMenu').title = aria;
        $('btnAcctMenu').setAttribute('aria-label', aria);
      } else if (state.acctMenuOpen) {
        closeAcctPopover(false);
      }

      const syncBtn = $('btnSyncModal');
      syncBtn.hidden = !auth.syncBridgeAvailable;
      syncBtn.className = 'btn sm ' + ((summary.unsyncedCount || 0) > 0 ? 'warn' : 'ghost');
      const quotaNotice = state.quotaRefreshNotice && Date.now() < state.quotaRefreshNotice.until
        ? state.quotaRefreshNotice
        : null;
      if (!quotaNotice) state.quotaRefreshNotice = null;
      const quotaEl = $('quotaUpdated');
      if (quotaNotice) {
        quotaEl.textContent = quotaNotice.text;
        quotaEl.className = 'card-sub ' + (quotaNotice.tone === 'bad' ? 't-bad' : 't-warn');
      } else {
        quotaEl.textContent = quota.lastRefreshed ? 'Updated ' + fmtRel(quota.lastRefreshed) : 'Not cached yet';
        quotaEl.className = 'card-sub';
      }
      $('rangeCost').innerHTML = '<span class="k">' + (RANGE_PILL[state.range] || '') + '</span>' + fmtUsd(summary.cost?.range);
    }

    function renderBanner(auth, summary) {
      const n = summary.unsyncedCount || 0;
      $('driftBanner').classList.toggle('show', n > 0);
      $('btnDriftSync').hidden = !auth.syncBridgeAvailable;
      if (n > 0) {
        $('driftText').textContent = n + ' running agy session(s) still hold an older account while Keychain is now ' +
          (auth.activeEmail || 'a different account') +
          '. Avoid prompting in those tabs until synced, or they may overwrite Keychain backwards.';
      }
    }

    function kpi(label, value, sub, extra, title) {
      return '<div class="kpi"' + (title ? ' title="' + esc(title) + '"' : '') + '>' +
        '<div class="kpi-label">' + label + '</div>' +
        '<div class="kpi-value">' + value + '</div>' +
        (extra || '') +
        '<div class="kpi-sub">' + sub + '</div>' +
      '</div>';
    }

    function renderKpis(summary) {
      const wHit = summary.weightedHitRate;
      const avgOut = typeof summary.avgOutSpeed === 'number' ? summary.avgOutSpeed.toFixed(1) : '--';
      const avgNet = typeof summary.avgNetSpeed === 'number' ? summary.avgNetSpeed.toFixed(1) : '--';
      const unsynced = summary.unsyncedCount || 0;
      const cost = summary.cost || {};
      $('kpis').innerHTML = [
        kpi('Cache hit rate',
          '<span class="t-' + hitTone(wHit) + '">' + fmtPct(wHit) + '</span>',
          segs([fmtTok(summary.totalCacheRead) + ' / ' + fmtTok(summary.totalPrompt) + ' read', fmtInt(summary.totalMissTurns) + ' misses']),
          typeof wHit === 'number' ? meter(wHit, hitTone(wHit), 'kpi-meter') : ''),
        kpi('Sessions',
          fmtInt(summary.sessionCount) + '<span class="unit">of ' + fmtInt(summary.totalSessionsAll) + '</span>',
          segs([fmtInt(summary.runningCount) + ' running', fmtInt(summary.totalTurns) + ' turns',
            unsynced > 0 ? '<span class="t-warn">' + unsynced + ' unsynced</span>' : ''])),
        kpi('Output speed',
          avgOut + '<span class="unit">t/s</span>',
          segs(['Net ' + avgNet + ' t/s', 'visible text only']),
          '',
          'out: total output incl. thinking | net: visible output excl. thinking'),
        kpi('Tokens',
          fmtTok((summary.totalPrompt || 0) + (summary.totalOutput || 0)),
          segs([fmtTok(summary.totalCacheRead) + ' cache', fmtTok(summary.totalUncachedInput) + ' unc', fmtTok(summary.totalOutput) + ' out'])),
        kpi('Est. API cost',
          fmtUsd(cost.range) + '<span class="unit">' + (RANGE_COST_UNIT[state.range] || '') + '</span>',
          '<div class="cost-ladder">' + [
            ['today', 'Today', cost.today],
            ['7d', '7 days', cost.last7d],
            ['30d', '30 days', cost.last30d],
            ['month', 'Month', cost.month],
          ].map(([key, label, v]) => '<span class="' + (key === state.range ? 'on' : '') + '"><span>' + label + '</span>' + fmtUsd(v) + '</span>').join('') + '</div>' +
            (cost.unpricedTurns > 0 ? '<div class="kpi-note t-warn">' + fmtInt(cost.unpricedTurns) + ' turns on unpriced models excluded</div>' : ''),
          '',
          'API-equivalent estimate: every model Antigravity serves (Gemini and 3P such as Opus) is priced at its Google list rate in effect when each turn ran.'),
      ].join('');
    }

    function quotaRow(label, win) {
      if (!win) {
        return '<div class="qrow"><div class="qrow-top"><span>' + label + '</span><span class="qpct t-muted">n/a</span></div>' +
          meter(0, 'ok') + '<div class="qrow-foot">Not reported</div></div>';
      }
      const tone = quotaTone(win.percent);
      const foot = win.resetIn
        ? 'Resets in ' + esc(win.resetIn)
        : (win.percent === 100 ? 'Full · starts on use' : '&nbsp;');
      return '<div class="qrow"><div class="qrow-top"><span>' + label + '</span><span class="qpct t-' + tone + '">' + win.percent + '%</span></div>' +
        meter(win.percent, tone) +
        '<div class="qrow-foot">' + foot + '</div></div>';
    }

    function fmtAcctWinVal(win) {
      if (!win || typeof win.percent !== 'number') return '<span class="t-muted">--</span>';
      return '<span class="acct-q-val t-' + quotaTone(win.percent) + '">' + win.percent + '%</span>';
    }

    function fmtAcctProviderCell(label, prov, cls) {
      const fh = prov?.fiveHour || null;
      const wk = prov?.weekly || null;
      const tipParts = [
        fh ? ('5h: ' + fh.percent + '%' + (fh.resetIn ? ' (resets in ' + fh.resetIn + ')' : '')) : '5h: n/a',
        wk ? ('weekly: ' + wk.percent + '%' + (wk.resetIn ? ' (resets in ' + wk.resetIn + ')' : '')) : 'weekly: n/a',
      ];
      return '<span class="acct-cell ' + cls + '" title="' + esc(label + ' — ' + tipParts.join(' · ')) + '">' +
        '<span class="acct-m-lbl">' + esc(label) + '</span>' +
        '<span class="acct-pair">' +
          fmtAcctWinVal(fh) +
          '<span class="acct-q-sep">/</span>' +
          fmtAcctWinVal(wk) +
        '</span>' +
      '</span>';
    }

    function fmtPopProviderHtml(label, prov) {
      const fh = prov?.fiveHour || null;
      const wk = prov?.weekly || null;
      if (!fh && !wk) return '';
      const fhHtml = fh ? '<span class="t-' + quotaTone(fh.percent) + '">' + fh.percent + '%</span>' : '--';
      const wkHtml = wk ? '<span class="t-' + quotaTone(wk.percent) + '">' + wk.percent + '%w</span>' : '--w';
      return esc(label) + ' ' + fhHtml + '/' + wkHtml;
    }

    function renderQuota(quota, accounts, vault = null) {
      const providers = quota.providers || [];
      let html;
      if (providers.length === 0 || (quota.unavailableReason && providers.every(p => !p.fiveHour && !p.weekly))) {
        html = '<div class="t-warn">Quota unavailable' + (quota.unavailableReason ? ': ' + esc(quota.unavailableReason) : '') + '</div>';
      } else {
        html = '<div class="providers">' + providers.map(p =>
          '<div class="prov"><div class="prov-name">' + esc(p.label) + '</div>' +
          quotaRow('5-hour window', p.fiveHour) +
          quotaRow('Weekly', p.weekly) +
          '</div>').join('') + '</div>';
      }

      if (accounts.length > 1) {
        html += '<div class="acct-list">' +
          '<div class="acct-head">' +
            '<span>Account</span>' +
            '<span>Gemini<span class="acct-sub">5h/wk</span></span>' +
            '<span>3P<span class="acct-sub">5h/wk</span></span>' +
            '<span>Cached</span>' +
          '</div>' +
          accounts.map(a => {
            const g = (a.quota?.providers || []).find(p => p.key === 'google');
            const c = (a.quota?.providers || []).find(p => p.key === 'claude');
            return '<div class="acct-row' + (a.isActive ? ' is-active' : '') + '">' +
              '<span class="acct-id"><span class="dot ' + (a.isActive ? 'live' : '') + '"></span>' +
              '<span class="acct-email" title="' + esc(a.email) + '">' + esc(a.email) + '</span></span>' +
              fmtAcctProviderCell('Gemini', g, 'acct-g') +
              fmtAcctProviderCell('3P', c, 'acct-c') +
              '<span class="muted acct-age">' + esc(fmtRel(a.lastRefreshed)) + '</span>' +
            '</div>';
          }).join('') + '</div>';
      }

      if (canManageVault(vault)) {
        const savedCount = (vault.accounts || []).length;
        const parts = [savedCount + ' saved'];
        if (vault.activeEmail && !vault.activeSaved) parts.push('current unsaved');
        const refreshCnt = (vault.accounts || []).filter(a => !a.isActive && a.expired).length;
        if (refreshCnt > 0) parts.push(refreshCnt + ' refresh needed');
        html += '<div class="quota-vault-foot">' +
          '<span>' + esc(parts.join(' · ')) + '</span>' +
          '<button class="link-btn" type="button" data-open-acct-menu="1">Manage ↗</button>' +
        '</div>';
      }

      $('quotaBody').innerHTML = html;
    }

    function renderModels(byModel, costByModel) {
      if (byModel.length === 0) {
        $('modelsBody').innerHTML = '<div class="muted">No model activity in this range.</div>';
        return;
      }
      const rows = byModel.slice().sort((a, b) => (b.totalPrompt || 0) - (a.totalPrompt || 0)).slice(0, 6);
      $('modelsBody').innerHTML =
        '<table class="mtable"><thead><tr>' +
          '<th>Model</th><th class="r">Sessions</th><th class="r">Turns</th><th class="r">Input</th><th class="r">Cost</th><th class="hitcol">Cache hit</th>' +
        '</tr></thead><tbody>' +
        rows.map(m => {
          const tone = hitTone(m.hitRate);
          return '<tr>' +
            '<td>' + esc(m.modelLabel) + '</td>' +
            '<td class="r">' + fmtInt(m.sessions) + '</td>' +
            '<td class="r">' + fmtInt(m.turns) + '</td>' +
            '<td class="r">' + fmtTok(m.totalPrompt) + '</td>' +
            '<td class="r">' + (m.unpricedTurns >= m.turns
              ? '<span class="t-muted" title="No known price for this model">unpriced</span>'
              : fmtUsd(costByModel[m.model] ?? m.estimatedCostUsd) + (m.unpricedTurns > 0 ? '<span class="t-warn" title="' + m.unpricedTurns + ' unpriced turns"> *</span>' : '')) + '</td>' +
            '<td class="hitcol"><div class="hitbar">' + meter(m.hitRate ?? 0, tone) + '<span class="t-' + tone + '">' + fmtPct(m.hitRate) + '</span></div></td>' +
          '</tr>';
        }).join('') +
        '</tbody></table>' +
        (byModel.length > 6 ? '<div class="more muted">+' + (byModel.length - 6) + ' more models</div>' : '');
    }

    // ---------- Usage heatmap ----------

    const HM_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const HM_DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const HM_SLOTS = 4;
    let hmDayMapCache = null;
    let hmCalRO = null;
    let hmCalPinnedRight = true;
    let hmSweepTimer = null;

    function hmMetricVal(row, metric) {
      if (metric === 'cost') return row.cost || 0;
      if (metric === 'turns') return row.turns || 0;
      return row.tokens || 0;
    }

    function hmHasActivity(row) {
      return Boolean(row && ((row.tokens || 0) > 0 || (row.turns || 0) > 0 || (row.cost || 0) > 0));
    }

    function hmFmtMetric(val, metric) {
      if (metric === 'cost') return fmtUsd(val);
      if (metric === 'turns') return fmtInt(val);
      return fmtTok(val);
    }

    function hmFmtMetricUnit(val, metric) {
      if (metric === 'cost') return fmtUsd(val);
      if (metric === 'turns') return fmtInt(val) + ' turns';
      return fmtTok(val) + ' tokens';
    }

    function hmBuildScale(values, mode) {
      const pos = (values || []).filter(v => v > 0).sort((a, b) => a - b);
      if (pos.length === 0) return { level: () => 0, cuts: [0, 0, 0, 0] };
      const minV = pos[0];
      const maxV = pos[pos.length - 1];
      if (pos.length === 1 || minV === maxV) {
        return { level: (v) => (v > 0 ? 4 : 0), cuts: [minV, minV, minV, maxV] };
      }
      if (mode === 'quantile' && pos.length >= 8) {
        const q = (p) => pos[Math.min(pos.length - 1, Math.floor((pos.length - 1) * p))];
        const c2 = q(0.25);
        const c3 = q(0.50);
        const c4 = q(0.75);
        if (c2 < c3 && c3 < c4) {
          return {
            level: (v) => (v <= 0 ? 0 : v >= c4 ? 4 : v >= c3 ? 3 : v >= c2 ? 2 : 1),
            cuts: [minV, c2, c3, c4],
          };
        }
      }
      const maxLog = Math.log1p(maxV);
      return {
        level: (v) => {
          if (!v || v <= 0) return 0;
          const r = Math.log1p(v) / maxLog;
          return r >= 0.78 ? 4 : r >= 0.52 ? 3 : r >= 0.26 ? 2 : 1;
        },
        cuts: [minV, Math.expm1(maxLog * 0.26), Math.expm1(maxLog * 0.52), Math.expm1(maxLog * 0.78)],
      };
    }

    function hmRenderLegend(scale, metric) {
      const cuts = scale?.cuts || [0, 0, 0, 0];
      const tips = [
        metric === 'cost' ? 'No recorded cost' : 'No activity',
        cuts[0] > 0 ? 'Lv 1: >= ' + hmFmtMetric(cuts[0], metric) : 'Lv 1',
        cuts[1] > 0 ? 'Lv 2: >= ' + hmFmtMetric(cuts[1], metric) : 'Lv 2',
        cuts[2] > 0 ? 'Lv 3: >= ' + hmFmtMetric(cuts[2], metric) : 'Lv 3',
        cuts[3] > 0 ? 'Lv 4: >= ' + hmFmtMetric(cuts[3], metric) : 'Lv 4',
      ];
      return '<div class="hm-legend"><span>Less</span>' +
        [0, 1, 2, 3, 4].map(i => '<span class="hm-swatch lv' + i + '" title="' + esc(tips[i]) + '"></span>').join('') +
        '<span>More</span></div>';
    }

    function hmSplitModelLabel(label) {
      const s = String(label || 'Unknown');
      const m = s.match(/^(.*?)\\s*\\(([A-Za-z0-9]{1,3})\\)$/);
      if (!m) return { name: s, tier: '' };
      return { name: m[1].trim() || s, tier: m[2].toUpperCase() };
    }

    function hmParseDay(key) {
      const parts = String(key || '').split('-').map(Number);
      return new Date(parts[0] || 1970, (parts[1] || 1) - 1, parts[2] || 1);
    }

    function hmFmtDayHeading(key) {
      const d = hmParseDay(key);
      return HM_DOW[d.getDay()] + ', ' + d.getDate() + ' ' + HM_MONTHS[d.getMonth()] + ' ' + d.getFullYear();
    }

    function hmDayKeyOf(d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function hmRenderBarList(items, totalVal, metric, emptyText) {
      const list = (items || []).slice(0, HM_SLOTS);
      const max = list.length > 0 ? (list[0].val || 1) : 1;
      const rows = [];
      if (list.length === 0) {
        rows.push('<div class="hm-bar-item is-empty-msg">' + esc(emptyText) + '</div>');
        for (let i = 1; i < HM_SLOTS; i++) {
          rows.push('<div class="hm-bar-item is-empty" aria-hidden="true"><div class="hm-bar-top"><span>&nbsp;</span><span>&nbsp;</span></div><div class="hm-bar-track"><span></span></div></div>');
        }
        return '<div class="hm-bar-list">' + rows.join('') + '</div>';
      }
      for (const it of list) {
        const ratio = Math.max(0.04, Math.min(1, it.val / max));
        const share = totalVal > 0 ? Math.round((it.val / totalVal) * 100) : 0;
        rows.push(
          '<div class="hm-bar-item" title="' + esc(it.title || it.label) + ' — ' + esc(hmFmtMetricUnit(it.val, metric)) + ' (' + share + '%)">' +
            '<div class="hm-bar-top"><span class="hm-bar-name">' + esc(it.label) + '</span><span class="hm-bar-val">' + hmFmtMetric(it.val, metric) + '</span></div>' +
            '<div class="hm-bar-track"><span style="transform:scaleX(' + ratio.toFixed(3) + ')"></span></div>' +
          '</div>'
        );
      }
      for (let i = list.length; i < HM_SLOTS; i++) {
        rows.push('<div class="hm-bar-item is-empty" aria-hidden="true"><div class="hm-bar-top"><span>&nbsp;</span><span>&nbsp;</span></div><div class="hm-bar-track"><span></span></div></div>');
      }
      return '<div class="hm-bar-list">' + rows.join('') + '</div>';
    }

    function hmSyncHotCalendar(dayKey) {
      const body = $('heatmapBody');
      if (!body) return;
      body.querySelectorAll('.hm-wbar.is-hot, .hm-days-lbl .is-hot, .hm-months .is-hot').forEach(el => el.classList.remove('is-hot'));
      if (!dayKey) return;
      const cell = body.querySelector('button.hm-cell[data-hm-day="' + dayKey + '"]');
      if (!cell) return;
      const wIdx = cell.dataset.hmWeek;
      const dow = cell.dataset.hmDow;
      if (wIdx != null) {
        const bar = body.querySelector('.hm-wbar[data-hm-week="' + wIdx + '"]');
        if (bar) bar.classList.add('is-hot');
      }
      if (dow != null) {
        const dl = body.querySelector('.hm-days-lbl > span[data-hm-dow="' + dow + '"]');
        if (dl) dl.classList.add('is-hot');
      }
    }

    function hmRenderInspectorHtml(hm, dayKey) {
      const metric = state.hmMetric;
      const cache = hmDayMapCache;
      if (!cache) return '';
      const models = hm.models || [];
      const accounts = hm.accounts || [];
      const isSingleDay = Boolean(dayKey);
      const bucket = isSingleDay
        ? (cache.byDay.get(dayKey) || { tokens: 0, cost: 0, turns: 0, byModel: new Map(), byAcct: new Map() })
        : cache.total;

      const mainVal = hmMetricVal(bucket, metric);
      const avgVal = cache.activeDays > 0 ? (hmMetricVal(cache.total, metric) / cache.activeDays) : 0;
      const ratioNum = avgVal > 0 ? (mainVal / avgVal) : 0;
      const ratioTxt = ratioNum < 0.1
        ? '<0.1× avg'
        : ratioNum < 10
          ? ('×' + ratioNum.toFixed(1) + ' avg')
          : ('×' + Math.round(ratioNum) + ' avg');
      const ratioChip = isSingleDay && avgVal > 0 && mainVal > 0
        ? '<span class="hm-ins-ratio" title="Compared to active-day average">' + ratioTxt + '</span>'
        : '';

      const secondary = [];
      if (metric !== 'tokens') secondary.push(fmtTok(bucket.tokens) + ' tokens');
      if (metric !== 'cost') secondary.push(fmtUsd(bucket.cost));
      if (metric !== 'turns') secondary.push(fmtInt(bucket.turns) + ' turns');
      if (!isSingleDay) {
        secondary.push(fmtInt(cache.activeDays) + ' active days');
        if (cache.peakDay && cache.peakVal > 0) {
          secondary.push('peak ' + hmFmtMetric(cache.peakVal, metric));
        }
      }

      const sortVal = (r) => hmMetricVal(r, metric) || (metric === 'cost' ? (r.tokens || r.turns || 0) * 1e-12 : 0);
      const modelItems = Array.from(bucket.byModel.entries())
        .map(([idx, r]) => ({ label: models[idx]?.label || 'Unknown', val: hmMetricVal(r, metric), sort: sortVal(r), has: hmHasActivity(r) }))
        .filter(x => x.val > 0 || (metric === 'cost' && x.has))
        .sort((a, b) => b.sort - a.sort);

      const acctItems = Array.from(bucket.byAcct.entries())
        .map(([idx, r]) => ({
          label: accounts[idx]?.label || 'Unattributed',
          title: accounts[idx]?.email || accounts[idx]?.label || 'Unattributed',
          val: hmMetricVal(r, metric),
          sort: sortVal(r),
          has: hmHasActivity(r),
        }))
        .filter(x => x.val > 0 || (metric === 'cost' && x.has))
        .sort((a, b) => b.sort - a.sort);

      const heading = isSingleDay
        ? hmFmtDayHeading(dayKey) + (dayKey === hm.todayKey ? ' · Today' : '')
        : ('Last ' + (hm.weeks || 16) + ' weeks summary');

      return '<div class="hm-ins-top">' +
          '<div class="hm-ins-head">' +
            '<span class="hm-ins-title">' + esc(heading) + '</span>' +
            (state.hmDay ? '<button type="button" class="hm-ins-clear" data-hm-clear-day="1">Clear day</button>' : '') +
          '</div>' +
          '<div class="hm-ins-hero">' +
            '<div class="hm-ins-val">' + hmFmtMetricUnit(mainVal, metric) + '</div>' +
            ratioChip +
          '</div>' +
          '<div class="hm-ins-sub">' + segs(secondary) + '</div>' +
        '</div>' +
        '<div class="hm-ins-cols">' +
          '<div><div class="hm-ins-sec-title">Top models</div>' + hmRenderBarList(modelItems, mainVal, metric, 'No model activity') + '</div>' +
          '<div><div class="hm-ins-sec-title">By account</div>' + hmRenderBarList(acctItems, mainVal, metric, 'No account activity') + '</div>' +
        '</div>';
    }

    function hmTriggerSweep(card) {
      if (!card) return;
      if (hmSweepTimer) clearTimeout(hmSweepTimer);
      card.classList.add('hm-sweeping');
      hmSweepTimer = setTimeout(() => {
        card.classList.remove('hm-sweeping');
        hmSweepTimer = null;
      }, 420);
    }

    function hmPatchDailyMetric(hm) {
      const card = $('heatmapCard');
      const body = $('heatmapBody');
      const sub = $('hmSub');
      if (!card || !body || !hmDayMapCache || !body.querySelector('.hm-weeks')) return false;
      const metric = state.hmMetric;
      const { byDay, total, weekDays } = hmDayMapCache;
      const dayVals = [];
      let maxVal = 0;
      let peakDay = null;
      let activeDays = 0;
      for (const [k, b] of byDay.entries()) {
        if (hmHasActivity(b)) activeDays += 1;
        const v = hmMetricVal(b, metric);
        if (v > 0) {
          dayVals.push(v);
          if (v > maxVal) {
            maxVal = v;
            peakDay = k;
          }
        }
      }
      const scale = hmBuildScale(dayVals, 'quantile');
      hmDayMapCache.activeDays = activeDays;
      hmDayMapCache.peakDay = peakDay;
      hmDayMapCache.peakVal = maxVal;
      hmDayMapCache.scale = scale;

      hmTriggerSweep(card);
      card.dataset.metric = metric;

      body.querySelectorAll('button.hm-cell[data-hm-day]').forEach(btn => {
        const dk = btn.dataset.hmDay;
        const isFuture = btn.classList.contains('is-future');
        const b = byDay.get(dk);
        const val = b ? hmMetricVal(b, metric) : 0;
        const lv = isFuture ? 0 : scale.level(val);
        btn.classList.remove('lv0', 'lv1', 'lv2', 'lv3', 'lv4');
        btn.classList.add('lv' + lv);
      });

      const weekTotals = weekDays.map(days => days.reduce((acc, dk) => {
        const b = byDay.get(dk);
        return acc + (b ? hmMetricVal(b, metric) : 0);
      }, 0));
      const maxWk = Math.max(0, ...weekTotals);
      body.querySelectorAll('.hm-wbar[data-hm-week]').forEach(bar => {
        const wi = Number(bar.dataset.hmWeek);
        const wv = weekTotals[wi] || 0;
        const pct = maxWk > 0 && wv > 0 ? Math.max(12, Math.round((wv / maxWk) * 100)) : 0;
        bar.classList.toggle('is-zero', wv <= 0);
        bar.style.height = wv > 0 ? pct + '%' : '2px';
        bar.title = 'Week of ' + (weekDays[wi]?.[0] || '') + ': ' + hmFmtMetricUnit(wv, metric);
      });

      const legendEl = body.querySelector('.hm-legend');
      if (legendEl) legendEl.outerHTML = hmRenderLegend(scale, metric);
      sub.textContent = 'Last ' + (hm.weeks || 16) + ' weeks · ' + hmFmtMetricUnit(hmMetricVal(total, metric), metric) +
        ' · ' + fmtInt(activeDays) + (activeDays === 1 ? ' active day' : ' active days');

      const ins = $('hmInspector');
      if (ins) ins.innerHTML = hmRenderInspectorHtml(hm, state.hmHoverDay || state.hmDay);
      hmSyncHotCalendar(state.hmHoverDay || state.hmDay);
      return true;
    }

    function renderHeatmap(hm, opts) {
      const card = $('heatmapCard');
      const body = $('heatmapBody');
      const sub = $('hmSub');
      if (!card || !body) return;

      const prevView = card.dataset.hmRenderedView || null;
      const metricOnly = Boolean(opts && opts.metricOnly);

      $('hmViewSeg')?.querySelectorAll('button').forEach(b => {
        const on = b.dataset.hmView === state.hmView;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      $('hmMetricSeg')?.querySelectorAll('button').forEach(b => {
        const on = b.dataset.hmMetric === state.hmMetric;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (metricOnly && state.hmView === 'daily' && prevView === 'daily' && hm && hmPatchDailyMetric(hm)) {
        return;
      }

      card.dataset.metric = state.hmMetric;

      if (hmCalRO) {
        hmCalRO.disconnect();
        hmCalRO = null;
      }

      if (!hm || ((!hm.calendarCells || hm.calendarCells.length === 0) && (!hm.matrixCells || hm.matrixCells.length === 0))) {
        sub.textContent = 'No usage history recorded yet';
        body.innerHTML = '<div class="muted">Complete a turn in agy to populate the usage heatmap.</div>';
        hmDayMapCache = null;
        card.dataset.hmRenderedView = '';
        return;
      }

      const metric = state.hmMetric;
      const models = hm.models || [];
      const accounts = hm.accounts || [];
      const providerSelectHtml =
        '<select id="hmProviderFilter" class="field hm-select' + (state.hmProvider !== 'all' ? ' is-active' : '') + '" aria-label="Filter heatmap by provider">' +
          '<option value="all"' + (state.hmProvider === 'all' ? ' selected' : '') + '>All providers</option>' +
          '<option value="gemini"' + (state.hmProvider === 'gemini' ? ' selected' : '') + '>Gemini</option>' +
          '<option value="3p"' + (state.hmProvider === '3p' ? ' selected' : '') + '>3P</option>' +
        '</select>';

      if (state.hmView === 'matrix') {
        hmDayMapCache = null;
        const prevMatScroll = body.querySelector('.hm-matrix-scroll');
        const savedMatLeft = prevMatScroll ? prevMatScroll.scrollLeft : 0;

        const cells = (hm.matrixCells || []).filter(([mIdx]) => {
          if (state.hmProvider === 'all') return true;
          const m = models[mIdx];
          return m && m.provider === state.hmProvider;
        });

        const scopeNotes = [];
        if (state.account && state.account !== 'all') scopeNotes.push('account filter active');
        if (state.query) scopeNotes.push('search active');
        const scopeSuffix = scopeNotes.length > 0 ? (' · ' + scopeNotes.join(', ')) : '';

        if (cells.length === 0) {
          const emptyLegend = hmRenderLegend(hmBuildScale([], 'log'), metric);
          sub.textContent = (RANGES[state.range] || state.range) + ' · No activity in this range' + scopeSuffix;
          body.innerHTML =
            '<div class="hm-filters"><div class="hm-filter-left">' + providerSelectHtml +
              (state.hmProvider !== 'all' ? '<button type="button" class="hm-reset-btn" data-hm-reset="1">Reset</button>' : '') +
            '</div>' + emptyLegend + '</div>' +
            '<div class="muted">No model or account usage in this range. Try switching to 7d, 30d or All time.</div>';
          card.dataset.hmRenderedView = 'matrix';
          return;
        }

        const rowMap = new Map();
        const colTotals = new Map();
        const grand = { tokens: 0, cost: 0, turns: 0 };

        for (const [mIdx, aIdx, tokens, cost, turns] of cells) {
          let row = rowMap.get(mIdx);
          if (!row) {
            row = { mIdx, tokens: 0, cost: 0, turns: 0, byAcct: new Map() };
            rowMap.set(mIdx, row);
          }
          row.tokens += tokens;
          row.cost += cost;
          row.turns += turns;
          let cell = row.byAcct.get(aIdx);
          if (!cell) {
            cell = { tokens: 0, cost: 0, turns: 0 };
            row.byAcct.set(aIdx, cell);
          }
          cell.tokens += tokens;
          cell.cost += cost;
          cell.turns += turns;

          let ct = colTotals.get(aIdx);
          if (!ct) {
            ct = { tokens: 0, cost: 0, turns: 0 };
            colTotals.set(aIdx, ct);
          }
          ct.tokens += tokens;
          ct.cost += cost;
          ct.turns += turns;
          grand.tokens += tokens;
          grand.cost += cost;
          grand.turns += turns;
        }

        const activeColIdxs = accounts
          .map((a, idx) => ({ a, idx, tot: colTotals.get(idx) || { tokens: 0, cost: 0, turns: 0 } }))
          .filter(x => x.a.attributed || hmHasActivity(x.tot));

        const sortedRows = Array.from(rowMap.values())
          .filter(r => hmHasActivity(r))
          .sort((a, b) => (hmMetricVal(b, metric) - hmMetricVal(a, metric)) || ((b.tokens + b.turns) - (a.tokens + a.turns)));

        const MAX_ROWS = 10;
        const displayRows = sortedRows.slice(0, MAX_ROWS).map(r => ({
          label: models[r.mIdx]?.label || 'Unknown',
          provider: models[r.mIdx]?.provider || 'gemini',
          tokens: r.tokens,
          cost: r.cost,
          turns: r.turns,
          byAcct: r.byAcct,
        }));
        if (sortedRows.length > MAX_ROWS) {
          const rest = {
            label: 'Other (+' + (sortedRows.length - MAX_ROWS) + ' models)',
            provider: null,
            tokens: 0,
            cost: 0,
            turns: 0,
            byAcct: new Map(),
          };
          for (const r of sortedRows.slice(MAX_ROWS)) {
            rest.tokens += r.tokens;
            rest.cost += r.cost;
            rest.turns += r.turns;
            for (const [aIdx, c] of r.byAcct.entries()) {
              let rc = rest.byAcct.get(aIdx);
              if (!rc) {
                rc = { tokens: 0, cost: 0, turns: 0 };
                rest.byAcct.set(aIdx, rc);
              }
              rc.tokens += c.tokens;
              rc.cost += c.cost;
              rc.turns += c.turns;
            }
          }
          displayRows.push(rest);
        }

        const matVals = [];
        for (const r of displayRows) {
          for (const c of r.byAcct.values()) {
            const v = hmMetricVal(c, metric);
            if (v > 0) matVals.push(v);
          }
        }
        const scale = hmBuildScale(matVals, 'log');
        const grandVal = hmMetricVal(grand, metric);
        const activeAcctCount = activeColIdxs.filter(x => hmHasActivity(x.tot)).length;

        sub.textContent = (RANGES[state.range] || state.range) + ' · ' +
          sortedRows.length + (sortedRows.length === 1 ? ' model' : ' models') + ' × ' +
          activeAcctCount + '/' + activeColIdxs.length + (activeColIdxs.length === 1 ? ' account' : ' accounts') + ' · ' +
          hmFmtMetricUnit(grandVal, metric) + scopeSuffix;

        const headHtml = '<thead><tr><th class="hm-col-model">Model</th>' +
          activeColIdxs.map(({ a }, ci) =>
            '<th class="hm-col-acct' + (a.isActive ? ' is-active-col' : '') + '" data-hm-col="' + ci + '" title="' + esc(a.email || a.label) + '"><span class="hm-acct-th">' +
              (a.attributed ? '<span class="dot ' + (a.isActive ? 'live' : '') + '"></span>' : '') +
              '<span>' + esc(a.label) + '</span></span></th>'
          ).join('') +
          '<th class="hm-col-tot">Total</th></tr></thead>';

        let hasUnpricedCell = false;
        const hmTotText = (active, val) => (metric === 'cost' && active && val <= 0)
          ? '<span class="t-muted" title="No recorded price for these turns">—</span>'
          : hmFmtMetric(val, metric);
        const rowsHtml = '<tbody>' + displayRows.map((r, ri) => {
          const split = r.provider ? hmSplitModelLabel(r.label) : { name: r.label, tier: '' };
          const tierTag = split.tier ? '<span class="hm-tier-tag">' + esc(split.tier) + '</span>' : '';
          const provTag = r.provider === '3p' ? '<span class="hm-prov-tag p-3p">3P</span>' : '';
          return '<tr><td class="hm-row-model" title="' + esc(r.label) + '"><div class="hm-model-cell"><span class="hm-model-name">' + esc(split.name) + '</span>' + tierTag + provTag + '</div></td>' +
            activeColIdxs.map(({ a, idx }, ci) => {
              const c = r.byAcct.get(idx);
              const v = c ? hmMetricVal(c, metric) : 0;
              const colCls = a.isActive ? ' class="is-active-col"' : '';
              const sweepStyle = ' style="--i:' + (ri + ci) + '"';
              if (!c || !hmHasActivity(c)) {
                return '<td' + colCls + ' data-hm-col="' + ci + '"><div class="hm-mcell lv0"' + sweepStyle + ' title="' + esc(r.label + ' × ' + (a.email || a.label) + ': 0') + '"></div></td>';
              }
              if (v <= 0) {
                hasUnpricedCell = true;
                const zeroTip = r.label + ' × ' + (a.email || a.label) + ': Unpriced (' + fmtUsd(c.cost) + ') · ' +
                  fmtTok(c.tokens) + ' tokens · ' + fmtInt(c.turns) + ' turns';
                return '<td' + colCls + ' data-hm-col="' + ci + '"><div class="hm-mcell lv0 is-unpriced"' + sweepStyle + ' title="' + esc(zeroTip) + '">—</div></td>';
              }
              const lv = scale.level(v);
              const pct = grandVal > 0 ? ((v / grandVal) * 100).toFixed(1) + '%' : '0%';
              const tip = r.label + ' × ' + (a.email || a.label) + ': ' +
                fmtTok(c.tokens) + ' tokens · ' + fmtUsd(c.cost) + ' · ' + fmtInt(c.turns) + ' turns (' + pct + ')';
              return '<td' + colCls + ' data-hm-col="' + ci + '"><div class="hm-mcell lv' + lv + '"' + sweepStyle + ' title="' + esc(tip) + '">' + hmFmtMetric(v, metric) + '</div></td>';
            }).join('') +
            '<td class="hm-row-tot">' + hmTotText(hmHasActivity(r), hmMetricVal(r, metric)) + '</td></tr>';
        }).join('') + '</tbody>';

        const footHtml = '<tfoot><tr><td class="hm-row-model">Account total</td>' +
          activeColIdxs.map(({ a, tot }) =>
            '<td' + (a.isActive ? ' class="is-active-col"' : '') + '>' + (hmHasActivity(tot) ? hmTotText(true, hmMetricVal(tot, metric)) : '') + '</td>'
          ).join('') +
          '<td class="hm-row-tot">' + hmTotText(displayRows.some(hmHasActivity), grandVal) + '</td></tr></tfoot>';

        const noteParts = [
          hm.unattributedSessions > 0
            ? fmtInt(hm.unattributedSessions) + ' older session(s) without a saved account snapshot appear under Unattributed.'
            : 'Each cell reflects turns inside the selected range.',
        ];
        if (hasUnpricedCell) noteParts.push('— marks activity with no recorded price.');
        const noteHtml = '<span>' + esc(noteParts.join(' ')) + '</span>';

        if (metricOnly) hmTriggerSweep(card);
        body.innerHTML =
          '<div class="hm-filters"><div class="hm-filter-left">' + providerSelectHtml +
            (state.hmProvider !== 'all' ? '<button type="button" class="hm-reset-btn" data-hm-reset="1">Reset</button>' : '') +
          '</div>' + hmRenderLegend(scale, metric) + '</div>' +
          '<div class="hm-matrix-scroll"><table class="hm-matrix">' + headHtml + rowsHtml + footHtml + '</table></div>' +
          '<div class="hm-foot">' + noteHtml + '</div>';

        const ms = body.querySelector('.hm-matrix-scroll');
        if (ms) {
          if (savedMatLeft > 0) ms.scrollLeft = Math.min(savedMatLeft, Math.max(0, ms.scrollWidth - ms.clientWidth));
          const syncMatScroll = () => ms.classList.toggle('is-scrolled', ms.scrollLeft > 2);
          syncMatScroll();
          ms.addEventListener('scroll', syncMatScroll, { passive: true });
        }
        card.dataset.hmRenderedView = 'matrix';
        return;
      }

      // Daily 16-week calendar view
      if (state.hmModel !== 'all' && !models.some(m => m.key === state.hmModel && (state.hmProvider === 'all' || m.provider === state.hmProvider))) {
        state.hmModel = 'all';
      }
      if (state.hmAccount !== 'all' && !accounts.some(a => a.key === state.hmAccount)) state.hmAccount = 'all';
      if (state.hmDay && (state.hmDay < hm.calendarStart || state.hmDay > hm.todayKey)) state.hmDay = null;
      if (state.hmHoverDay && (state.hmHoverDay < hm.calendarStart || state.hmHoverDay > hm.todayKey)) state.hmHoverDay = null;

      const byDay = new Map();
      const total = { tokens: 0, cost: 0, turns: 0, byModel: new Map(), byAcct: new Map() };
      const addToMap = (map, key, tokens, cost, turns) => {
        let cur = map.get(key);
        if (!cur) {
          cur = { tokens: 0, cost: 0, turns: 0 };
          map.set(key, cur);
        }
        cur.tokens += tokens;
        cur.cost += cost;
        cur.turns += turns;
      };

      for (const [dayKey, mIdx, aIdx, tokens, cost, turns] of hm.calendarCells || []) {
        const m = models[mIdx];
        const a = accounts[aIdx];
        if (!m || !a) continue;
        if (state.hmProvider !== 'all' && m.provider !== state.hmProvider) continue;
        if (state.hmModel !== 'all' && m.key !== state.hmModel) continue;
        if (state.hmAccount !== 'all' && a.key !== state.hmAccount) continue;

        let dBucket = byDay.get(dayKey);
        if (!dBucket) {
          dBucket = { tokens: 0, cost: 0, turns: 0, byModel: new Map(), byAcct: new Map() };
          byDay.set(dayKey, dBucket);
        }
        dBucket.tokens += tokens;
        dBucket.cost += cost;
        dBucket.turns += turns;
        addToMap(dBucket.byModel, mIdx, tokens, cost, turns);
        addToMap(dBucket.byAcct, aIdx, tokens, cost, turns);

        total.tokens += tokens;
        total.cost += cost;
        total.turns += turns;
        addToMap(total.byModel, mIdx, tokens, cost, turns);
        addToMap(total.byAcct, aIdx, tokens, cost, turns);
      }

      const dayVals = [];
      let maxVal = 0;
      let peakDay = null;
      let activeDays = 0;
      for (const [k, b] of byDay.entries()) {
        if (hmHasActivity(b)) activeDays += 1;
        const v = hmMetricVal(b, metric);
        if (v > 0) {
          dayVals.push(v);
          if (v > maxVal) {
            maxVal = v;
            peakDay = k;
          }
        }
      }
      const scale = hmBuildScale(dayVals, 'quantile');

      const weeksCount = hm.weeks || 16;
      const startDate = hmParseDay(hm.calendarStart);
      const weeksHtml = [];
      const monthsHtml = [];
      const weekDays = [];
      const weekTotals = [];
      let lastMonth = -1;

      const rovingTarget = state.hmDay || hm.todayKey;
      let assignedTabStop = false;

      for (let w = 0; w < weeksCount; w++) {
        const weekCells = [];
        const wKeys = [];
        let weekMonthLabel = '';
        let wSum = 0;
        for (let dow = 0; dow < 7; dow++) {
          const cur = new Date(startDate);
          cur.setDate(startDate.getDate() + w * 7 + dow);
          const dk = hmDayKeyOf(cur);
          wKeys.push(dk);
          if (dow === 0) {
            if (cur.getMonth() !== lastMonth) {
              weekMonthLabel = HM_MONTHS[cur.getMonth()];
              lastMonth = cur.getMonth();
            }
          } else if (cur.getDate() === 1 && !weekMonthLabel) {
            weekMonthLabel = HM_MONTHS[cur.getMonth()];
            lastMonth = cur.getMonth();
          }
          const isFuture = dk > hm.todayKey;
          const b = byDay.get(dk);
          const val = b ? hmMetricVal(b, metric) : 0;
          if (!isFuture) wSum += val;
          const lv = isFuture ? 0 : scale.level(val);
          const cls = ['hm-cell', 'lv' + lv, dk === hm.todayKey ? 'is-today' : '', dk === state.hmDay ? 'is-selected' : '', isFuture ? 'is-future' : ''].filter(Boolean).join(' ');
          const tip = isFuture
            ? dk
            : (hmFmtDayHeading(dk) + ': ' + (b ? (fmtTok(b.tokens) + ' tokens · ' + fmtUsd(b.cost) + ' · ' + fmtInt(b.turns) + ' turns') : 'No activity'));
          const isStop = !isFuture && dk === rovingTarget;
          if (isStop) assignedTabStop = true;
          const idx = w * 7 + dow;
          weekCells.push('<button type="button" class="' + cls + '" style="--i:' + w + '" tabindex="' + (isStop ? '0' : '-1') + '" data-hm-idx="' + idx + '" data-hm-day="' + dk + '" data-hm-week="' + w + '" data-hm-dow="' + dow + '" title="' + esc(tip) + '" aria-label="' + esc(tip) + '"' + (isFuture ? ' disabled' : '') + '></button>');
        }
        weekDays.push(wKeys);
        weekTotals.push(wSum);
        monthsHtml.push('<span data-hm-week="' + w + '">' + esc(weekMonthLabel) + '</span>');
        weeksHtml.push('<div class="hm-week">' + weekCells.join('') + '</div>');
      }

      hmDayMapCache = { byDay, total, activeDays, peakDay, peakVal: maxVal, scale, weekDays };

      const maxWk = Math.max(0, ...weekTotals);
      const weekBarsHtml = weekTotals.map((wv, wi) => {
        const pct = maxWk > 0 && wv > 0 ? Math.max(12, Math.round((wv / maxWk) * 100)) : 0;
        const tip = 'Week of ' + (weekDays[wi]?.[0] || '') + ': ' + hmFmtMetricUnit(wv, metric);
        return '<div class="hm-wbar-slot"><span class="hm-wbar' + (wv <= 0 ? ' is-zero' : '') + '" style="--i:' + wi + ';height:' + (wv > 0 ? pct + '%' : '2px') + '" data-hm-week="' + wi + '" title="' + esc(tip) + '"></span></div>';
      }).join('');

      const modelOptions = '<option value="all">All models</option>' +
        models
          .filter(m => state.hmProvider === 'all' || m.provider === state.hmProvider)
          .map(m => '<option value="' + esc(m.key) + '"' + (m.key === state.hmModel ? ' selected' : '') + '>' + esc(m.label) + '</option>')
          .join('');

      const accountOptions = '<option value="all">All accounts</option>' +
        accounts.map(a => '<option value="' + esc(a.key) + '"' + (a.key === state.hmAccount ? ' selected' : '') + '>' + esc(a.email || a.label) + '</option>').join('');

      const hasFilter = state.hmProvider !== 'all' || state.hmModel !== 'all' || state.hmAccount !== 'all';

      sub.textContent = 'Last ' + weeksCount + ' weeks · ' + hmFmtMetricUnit(hmMetricVal(total, metric), metric) +
        ' · ' + fmtInt(activeDays) + (activeDays === 1 ? ' active day' : ' active days');

      const prevCalScroll = body.querySelector('.hm-cal-scroll');
      const hadScroll = Boolean(prevCalScroll);
      const savedLeft = prevCalScroll ? prevCalScroll.scrollLeft : 0;
      if (!hadScroll || prevView !== 'daily') hmCalPinnedRight = true;

      body.innerHTML =
        '<div class="hm-filters">' +
          '<div class="hm-filter-left">' +
            providerSelectHtml +
            '<select id="hmModelFilter" class="field hm-select' + (state.hmModel !== 'all' ? ' is-active' : '') + '" aria-label="Filter heatmap by model">' + modelOptions + '</select>' +
            '<select id="hmAccountFilter" class="field hm-select' + (state.hmAccount !== 'all' ? ' is-active' : '') + '" aria-label="Filter heatmap by account">' + accountOptions + '</select>' +
            (hasFilter ? '<button type="button" class="hm-reset-btn" data-hm-reset="1">Reset</button>' : '') +
          '</div>' +
          hmRenderLegend(scale, metric) +
        '</div>' +
        '<div class="hm-daily-grid">' +
          '<div class="hm-cal-col">' +
            '<div class="hm-cal-scroll"><div class="hm-cal-inner">' +
              '<div class="hm-cal-corner" aria-hidden="true"></div>' +
              '<div class="hm-months">' + monthsHtml.join('') + '</div>' +
              '<div class="hm-days-lbl"><span data-hm-dow="0">Mon</span><span data-hm-dow="1"></span><span data-hm-dow="2">Wed</span><span data-hm-dow="3"></span><span data-hm-dow="4">Fri</span><span data-hm-dow="5"></span><span data-hm-dow="6"></span></div>' +
              '<div class="hm-weeks">' + weeksHtml.join('') + '</div>' +
              '<div class="hm-wk-lbl" title="Weekly totals">Wk</div>' +
              '<div class="hm-week-bars">' + weekBarsHtml + '</div>' +
            '</div></div>' +
          '</div>' +
          '<div id="hmInspector" class="hm-inspector">' + hmRenderInspectorHtml(hm, state.hmHoverDay || state.hmDay) + '</div>' +
        '</div>';

      if (!assignedTabStop) {
        const enabledCells = body.querySelectorAll('button.hm-cell:not(:disabled)');
        if (enabledCells.length > 0) enabledCells[enabledCells.length - 1].tabIndex = 0;
      }
      hmSyncHotCalendar(state.hmHoverDay || state.hmDay);
      const sc = body.querySelector('.hm-cal-scroll');
      if (sc) {
        const applyCalScroll = () => {
          if (hmCalPinnedRight) sc.scrollLeft = sc.scrollWidth;
          sc.classList.toggle('has-past', sc.scrollLeft > 2);
        };
        if (hmCalPinnedRight) sc.scrollLeft = sc.scrollWidth;
        else sc.scrollLeft = Math.min(savedLeft, Math.max(0, sc.scrollWidth - sc.clientWidth));
        sc.classList.toggle('has-past', sc.scrollLeft > 2);
        sc.addEventListener('scroll', () => {
          const maxLeft = Math.max(0, sc.scrollWidth - sc.clientWidth);
          hmCalPinnedRight = maxLeft <= 2 || sc.scrollLeft >= maxLeft - 4;
          sc.classList.toggle('has-past', sc.scrollLeft > 2);
        }, { passive: true });
        if (typeof ResizeObserver === 'function') {
          hmCalRO = new ResizeObserver(() => applyCalScroll());
          hmCalRO.observe(sc);
        }
      }
      card.dataset.hmRenderedView = 'daily';
    }

    // ---------- Sessions table ----------

    let acctOptionsKey = '';
    function updateAccountFilter(accounts, sessions, summary) {
      const emails = new Set();
      for (const a of accounts) if (a.email) emails.add(a.email);
      for (const s of sessions) if (s.accountEmail) emails.add(s.accountEmail);
      const list = Array.from(emails).sort();
      const unsynced = summary.unsyncedCount || 0;
      const sel = $('accountFilter');
      // A single account with nothing unsynced has nothing to filter.
      sel.hidden = list.length <= 1 && unsynced === 0 && state.account === 'all';
      const key = list.join('|') + '#' + unsynced;
      if (key !== acctOptionsKey) {
        acctOptionsKey = key;
        sel.innerHTML =
          '<option value="all">All accounts</option>' +
          '<option value="unsynced">Unsynced only (' + unsynced + ')</option>' +
          list.map(e => '<option value="' + esc(e) + '">' + esc(e) + '</option>').join('');
      }
      sel.value = Array.from(sel.options).some(o => o.value === state.account) ? state.account : 'all';
    }

    function sortGroup(sort) {
      if (sort.startsWith('hit_')) return 'hit';
      if (sort.startsWith('speed_')) return 'speed';
      return sort.replace(/_desc$/, '');
    }

    function nextSort(key) {
      if (key === 'hit') return state.sort === 'hit_desc' ? 'hit_asc' : 'hit_desc';
      if (key === 'speed') return state.sort === 'speed_out_desc' ? 'speed_net_desc' : 'speed_out_desc';
      if (key === 'recent') return 'recent';
      return key + '_desc';
    }

    function updateSortHeaders() {
      const group = sortGroup(state.sort);
      document.querySelectorAll('#sessTable th[data-sort]').forEach(th => {
        const on = th.dataset.sort === group;
        th.classList.toggle('sorted', on);
        let ind = '';
        if (on) {
          ind = state.sort === 'hit_asc' ? '↑' : '↓';
          if (group === 'speed') ind += state.sort === 'speed_net_desc' ? ' net' : ' out';
        }
        th.querySelector('.ind').textContent = ind;
      });
    }

    function costCell(s) {
      const unpriced = s.unpricedTurnCount || 0;
      if (s.turnsCount > 0 && unpriced >= s.turnsCount) {
        return '<div class="v t-muted" title="No known price for this model">unpriced</div>';
      }
      const win = COST_WINDOW[state.range];
      const value = win ? (s.costPeriods?.[win] || 0) : s.estimatedCostUsd;
      const note = win ? 'total ' + fmtUsd(s.estimatedCostUsd) : 'today ' + fmtUsd(s.costPeriods?.today);
      const partial = unpriced > 0
        ? ' <span class="t-warn" title="' + unpriced + ' turn(s) on models without a known price">partial</span>'
        : '';
      return '<div class="v">' + fmtUsd(value) + '</div><div class="s">' + note + partial + '</div>';
    }

    function isSelectableSession(s) {
      return Boolean(s && s.conversationId && !String(s.conversationId).startsWith('pid-') && (s.canArchive !== false || s.canDelete !== false));
    }

    function opsState() {
      return state.overview?.ops || state.ops;
    }

    function handoffCmd() {
      return opsState().handoffCommand || 'agy-check panel handoff';
    }

    function deleteBlockedTip() {
      return 'Permanent delete needs a live agy API connection. Ask an agy agent to run: ' + handoffCmd();
    }

    function handoffHtml(cmd) {
      const c = cmd || handoffCmd();
      return '<span>In any open agy window, ask the agent to run</span> <code>' + esc(c) + '</code> ' +
        '<button class="btn sm" type="button" data-copy-handoff="' + esc(c) + '">Copy</button>';
    }

    function sessionRow(s) {
      const st = statusOf(s);
      const selectable = isSelectableSession(s);
      const checked = selectable && state.checkedIds.has(s.conversationId);
      const syncPill = s.syncStatus === 'unsynced'
        ? '<span class="pill warn" title="Running process holds an older account">unsynced</span>'
        : (s.syncStatus === 'other_account' && s.accountEmail
          ? '<span class="pill" title="' + esc(s.accountEmail) + '">' + esc(s.accountEmail.split('@')[0]) + '</span>'
          : '');
      const archPill = s.archived ? '<span class="pill">archived</span>' : '';
      const meta = segs([
        s.shortId,
        s.currentDir,
        s.branch,
        s.pid ? 'pid ' + s.pid : '',
        !s.hasTranscript && s.steps > 0 ? s.steps + ' steps (summary only)' : '',
      ].map(v => v && esc(v)));

      const hit = s.sessionHitRate;
      const hitCell = typeof hit === 'number'
        ? '<div class="hit">' + meter(hit, hitTone(hit), 'sm') + '<span class="v t-' + hitTone(hit) + '">' + fmtPct(hit) + '</span></div>' +
          '<div class="s">last ' + fmtPct(s.lastTurnHitRate) + '</div>'
        : '<div class="v t-muted">--</div>';

      const ctx = s.contextWindow && typeof s.contextWindow.usedPercentage === 'number' ? s.contextWindow.usedPercentage : null;
      const ctxCell = ctx === null
        ? '<div class="v t-muted">--</div>'
        : '<div class="v">' + Math.round(ctx) + '%</div>' + meter(ctx, ctx >= 80 ? 'warn' : 'info', 'xs');

      const sp = speedParts(s.speed);
      const speedTip = [
        sp.out !== null ? 'out (incl. thinking): ' + sp.out + ' t/s' : '',
        sp.net !== null ? 'net (visible): ' + sp.net + ' t/s' : '',
        sp.avgOut !== null ? 'session avg: out ' + sp.avgOut + ' / net ' + (sp.avgNet ?? '--') + ' t/s' : '',
        sp.source ? 'source: ' + sp.source : '',
      ].filter(Boolean).join(' | ');
      const speedCell = sp.out === null && sp.net === null
        ? '<div class="v t-muted">--</div>'
        : '<div class="v">' + (sp.out ?? '--') + '</div><div class="s">net ' + (sp.net ?? '--') + '</div>';

      const tokTip = 'Prompt ' + fmtInt(s.totalPrompt) + ' = cache ' + fmtInt(s.totalCacheRead) +
        ' + uncached ' + fmtInt(s.totalUncachedInput) + ' | output ' + fmtInt(s.totalOutput);
      const rowCls = [
        state.selectedId === s.conversationId ? 'selected' : '',
        checked ? 'checked' : '',
        s.archived ? 'archived' : '',
        s.syncStatus === 'unsynced' ? 'unsynced' : '',
      ].filter(Boolean).join(' ');

      const selCell = selectable
        ? '<td class="c-sel"><label class="sel-hit"><input class="row-check" type="checkbox" data-check-id="' + esc(s.conversationId) + '" aria-label="Select ' + esc(s.title || s.shortId) + '"' + (checked ? ' checked' : '') + ' /></label></td>'
        : '<td class="c-sel"></td>';

      return '<tr class="' + rowCls + '" data-id="' + esc(s.conversationId) + '">' +
        selCell +
        '<td class="c-status"><div class="status"><span class="dot ' + st + '"></span>' + STATUS_LABEL[st] + syncPill + archPill + '</div>' +
          '<div class="s" title="' + esc(fmtStamp(s.lastActivityMs)) + '">' + fmtRel(s.lastActivityMs) + '</div></td>' +
        '<td class="col-session c-session"><div class="title" title="' + esc(s.title) + '">' + esc(s.title || s.shortId) + '</div>' +
          '<div class="meta">' + meta + '</div></td>' +
        '<td class="c-model"><div class="v model">' + esc(s.modelLabel || '--') + '</div></td>' +
        '<td class="r c-turns" data-label="Turns"><div class="v">' + fmtInt(s.turnsCount) + '</div>' +
          (s.missTurnCount > 0 ? '<div class="s t-warn" title="Turns with a diagnosed cache miss">' + s.missTurnCount + ' miss</div>' : '') + '</td>' +
        '<td class="r c-hit" data-label="Cache hit">' + hitCell + '</td>' +
        '<td class="r c-tokens" data-label="Tokens" title="' + esc(tokTip) + '"><div class="v">' + fmtTok(s.totalPrompt) + '</div>' +
          '<div class="s">' + segs([fmtTok(s.totalUncachedInput) + ' unc', fmtTok(s.totalOutput) + ' out']) + '</div></td>' +
        '<td class="r c-ctx" data-label="Context">' + ctxCell + '</td>' +
        '<td class="r c-speed" data-label="Speed t/s" title="' + esc(speedTip) + '">' + speedCell + '</td>' +
        '<td class="r c-tool" data-label="Tool"><div class="v">' + (s.toolDurationMs ? fmtDur(s.toolDurationMs) : '--') + '</div>' +
          (s.apiDurationMs ? '<div class="s">api ' + fmtDur(s.apiDurationMs) + '</div>' : '') + '</td>' +
        '<td class="r col-cost c-cost">' + costCell(s) + '</td>' +
      '</tr>';
    }

    function renderSessions(data, summary) {
      const sessions = data.sessions || [];
      $('sessCount').textContent = fmtInt(sessions.length) + ' shown · ' + fmtInt(summary.totalSessionsAll) + ' total';
      const hiddenEmpty = summary.hiddenEmptyCount || 0;
      $('btnToggleEmpty').textContent = 'Show empty' + (!state.showEmpty && hiddenEmpty > 0 ? ' (' + hiddenEmpty + ')' : '');
      $('btnToggleEmpty').setAttribute('aria-pressed', String(state.showEmpty));
      const archivedCount = summary.archivedCount || 0;
      $('btnToggleArchived').textContent = 'Show archived' + (archivedCount > 0 ? ' (' + archivedCount + ')' : '');
      $('btnToggleArchived').setAttribute('aria-pressed', String(state.showArchived));
      $('btnToggleCost').setAttribute('aria-pressed', String(state.showCost));
      $('sessTable').classList.toggle('hide-cost', !state.showCost);
      $('sessTable').classList.toggle('select-mode', state.selectMode);
      $('btnSelectMode').setAttribute('aria-pressed', String(state.selectMode));
      $('btnSelectMode').textContent = state.selectMode ? 'Done' : 'Select';
      updateAccountFilter(data.accounts || [], sessions, summary);
      updateSortHeaders();

      const visibleSelectable = new Set(sessions.filter(isSelectableSession).map(s => s.conversationId));
      for (const id of Array.from(state.checkedIds)) {
        if (!visibleSelectable.has(id)) state.checkedIds.delete(id);
      }

      $('sessionsBody').innerHTML = sessions.length === 0
        ? '<tr><td colspan="' + (state.selectMode ? SESSION_COLS : SESSION_COLS - 1) + '" class="empty">No sessions match the current filter.</td></tr>'
        : sessions.map(sessionRow).join('');
      updateBulkBar();
    }

    function markSelectedRow() {
      document.querySelectorAll('#sessionsBody > tr[data-id]').forEach(tr => {
        tr.classList.toggle('selected', tr.dataset.id === state.selectedId);
      });
    }

    // ---------- Detail drawer ----------

    function chip(label, value, opts = {}) {
      const cls = ['chip', opts.mono ? 'mono' : '', opts.tone || ''].filter(Boolean).join(' ');
      return '<span class="' + cls + '" title="' + esc(opts.copy ? 'Click to copy: ' + value : value) + '"' +
        (opts.copy ? ' data-copy="' + esc(value) + '"' : '') + '>' +
        '<span class="k">' + esc(label) + '</span>' + esc(value) + '</span>';
    }

    function stat(label, value, tone) {
      return '<div class="stat"><div class="stat-label">' + label + '</div>' +
        '<div class="stat-value' + (tone ? ' t-' + tone : '') + '">' + value + '</div></div>';
    }

    function renderTurnChart(turns, d) {
      if (!turns || turns.length === 0) {
        if (d && String(d.conversationId || '').startsWith('pid-')) {
          return '<div class="chart-empty">Live idle agy window: no conversation started yet.</div>';
        }
        if (d && d.hasTranscript === false) {
          return '<div class="chart-empty">Historical summary from conversation_summaries.db (' + (d.steps || 0) + ' steps); transcript.jsonl is not on disk.</div>';
        }
        return '<div class="chart-empty">No PLANNER_RESPONSE turns recorded in transcript.jsonl yet.</div>';
      }
      const n = turns.length;
      const axisW = 42;
      const padIn = 12;
      const padR = 10;
      const padT = 20;
      const chartH = 150;
      // Fit bars to the drawer width; only very long sessions scroll sideways, with the % axis pinned.
      const wrap = $('detailChart');
      const wrapStyle = getComputedStyle(wrap);
      const avail = Math.max(240, wrap.clientWidth - parseFloat(wrapStyle.paddingLeft) - parseFloat(wrapStyle.paddingRight)) - axisW - 6;
      const slot = Math.max(3, Math.min(56, (avail - padIn - padR) / n));
      const gap = slot >= 12 ? 4 : 1;
      const barW = Math.max(1, Math.min(36, slot - gap));
      const width = Math.max(avail, Math.ceil(padIn + n * slot + padR));
      const height = padT + chartH + 26;
      const labelEvery = Math.max(1, Math.ceil(30 / slot));
      const yOf = (p) => padT + chartH - (p / 100) * chartH;

      const chart = getChartColors();
      const defs = '<defs>' +
        '<linearGradient id="bgOk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + chart.ok + '"/><stop offset="100%" stop-color="' + chart.ok2 + '"/></linearGradient>' +
        '<linearGradient id="bgWarn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + chart.warn + '"/><stop offset="100%" stop-color="' + chart.warn2 + '"/></linearGradient>' +
        '<linearGradient id="bgBad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + chart.bad + '"/><stop offset="100%" stop-color="' + chart.bad2 + '"/></linearGradient>' +
      '</defs>';
      const axis = [0, 50, 100].map(p =>
        '<text x="' + (axisW - 8) + '" y="' + (yOf(p) + 4) + '" fill="' + chart.text + '" font-size="11" text-anchor="end">' + p + '%</text>'
      ).join('') +
        '<text x="' + (axisW - 8) + '" y="' + (yOf(80) + 4) + '" fill="' + chart.ok + '" font-size="11" font-weight="600" text-anchor="end">80%</text>';
      const grid = [0, 50, 100].map(p =>
        '<line x1="0" y1="' + yOf(p) + '" x2="' + (width - padR) + '" y2="' + yOf(p) + '" stroke="' + chart.grid + '" />'
      ).join('') +
        '<line x1="0" y1="' + yOf(80) + '" x2="' + (width - padR) + '" y2="' + yOf(80) + '" stroke="' + chart.ok + '" stroke-opacity="0.5" stroke-dasharray="4,4" />';

      const bars = turns.map((t, idx) => {
        const rate = typeof t.hitRate === 'number' ? t.hitRate : 0;
        const x = padIn + idx * slot + (slot - barW) / 2;
        const cx = x + barW / 2;
        const h = Math.max(3, (rate / 100) * chartH);
        const tone = hitTone(rate);
        const fill = tone === 'ok' ? 'url(#bgOk)' : (tone === 'warn' ? 'url(#bgWarn)' : 'url(#bgBad)');
        const reasons = t.missReasons || [];
        const marker = reasons.some(r => r.code === 'model_switch')
          ? '<circle cx="' + cx + '" cy="' + (padT - 10) + '" r="3.5" fill="' + chart.violet + '" />'
          : (reasons.some(r => r.code === 'ttl_gap')
            ? '<circle cx="' + cx + '" cy="' + (padT - 10) + '" r="3" fill="none" stroke="' + chart.warn + '" stroke-width="1.8" />'
            : '');
        const tip = 'Turn #' + t.turnIndex + ' (step ' + (t.stepIndex ?? '?') + '): ' + fmtPct(t.hitRate) + ' | ' + t.modelLabel +
          ' | cache ' + fmtTok(t.cacheReadTokens) + ' of ' + fmtTok(t.totalPrompt);
        const lbl = idx % labelEvery === 0
          ? '<text x="' + cx + '" y="' + (padT + chartH + 17) + '" fill="' + chart.text + '" font-size="11" text-anchor="middle">' + t.turnIndex + '</text>'
          : '';
        return '<g><title>' + esc(tip) + '</title>' + marker +
          '<rect class="bar" x="' + x + '" y="' + (padT + chartH - h) + '" width="' + barW + '" height="' + h + '" rx="' + Math.min(4, barW / 2.5) + '" fill="' + fill + '" />' +
          lbl + '</g>';
      }).join('');

      return '<div class="chart-head"><span>Cache hit rate per turn</span><span class="legend">' +
          [['ok', '80%+'], ['warn', '50-80%'], ['bad', 'under 50%'], ['mk-model', 'model switch'], ['mk-ttl', 'TTL gap 5m+']]
            .map(([cls, label]) => '<span class="lg-item"><i class="lg ' + cls + '"></i>' + label + '</span>').join('') +
        '</span></div>' +
        '<div class="chart-body">' +
          '<svg class="chart-axis" width="' + axisW + '" height="' + height + '" viewBox="0 0 ' + axisW + ' ' + height + '" font-family="-apple-system, BlinkMacSystemFont, sans-serif">' + axis + '</svg>' +
          '<div class="chart-scroll">' +
            '<svg class="chart" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" style="display:block" font-family="-apple-system, BlinkMacSystemFont, sans-serif">' +
            defs + grid + bars + '</svg>' +
          '</div>' +
        '</div>';
    }

    // Redraws the turn chart, keeping the sideways scroll: a new session or a view already at the
    // newest turn lands on the newest turn; otherwise the reader's position is kept.
    function drawTurnChart(d) {
      const old = $('detailChart').querySelector('.chart-scroll');
      const keep = old && state.chartFor === d.conversationId
        ? { left: old.scrollLeft, atEnd: old.scrollLeft + old.clientWidth >= old.scrollWidth - 2 }
        : null;
      $('detailChart').innerHTML = renderTurnChart(d.turns || [], d);
      state.chartFor = d.conversationId;
      const sc = $('detailChart').querySelector('.chart-scroll');
      if (sc) sc.scrollLeft = !keep || keep.atEnd ? sc.scrollWidth : keep.left;
    }

    function canRenameSession(d) {
      return Boolean(d && d.conversationId && !String(d.conversationId).startsWith('pid-') && d.canRename !== false);
    }

    function setRenameNote(text, tone) {
      const el = $('renameNote');
      if (!text) {
        el.hidden = true;
        el.textContent = '';
        el.className = 'rename-note';
        return;
      }
      el.hidden = false;
      el.textContent = text;
      el.className = 'rename-note' + (tone ? ' ' + tone : '');
    }

    function showRenameNotice(id) {
      const n = state.renameNotice;
      if (n && n.id === id && Date.now() < n.until) setRenameNote(n.text, n.tone);
    }

    function cancelRename() {
      state.renamingId = null;
      $('renameForm').hidden = true;
      $('detailTitleRow').hidden = false;
      $('btnRenameSave').disabled = false;
      $('btnRenameCancel').disabled = false;
      $('renameInput').disabled = false;
      setRenameNote('', '');
    }

    function startRename() {
      const d = state.detail;
      if (!canRenameSession(d)) return;
      state.renamingId = d.conversationId;
      $('detailTitleRow').hidden = true;
      $('renameForm').hidden = false;
      $('renameInput').disabled = false;
      $('btnRenameSave').disabled = false;
      $('btnRenameCancel').disabled = false;
      $('renameInput').value = d.title || '';
      setRenameNote('', '');
      $('renameInput').focus();
      $('renameInput').select();
    }

    async function submitRename(e) {
      e.preventDefault();
      const d = state.detail;
      if (!canRenameSession(d)) return;
      const nextTitle = $('renameInput').value.replace(/[\\r\\n\\t]+/g, ' ').trim();
      if (!nextTitle) {
        setRenameNote('Title cannot be empty.', 'bad');
        $('renameInput').focus();
        return;
      }
      if (nextTitle === (d.title || '').trim()) {
        cancelRename();
        return;
      }
      $('renameInput').disabled = true;
      $('btnRenameSave').disabled = true;
      $('btnRenameCancel').disabled = true;
      setRenameNote('Saving title…', '');
      try {
        const res = await fetch('/api/session/' + encodeURIComponent(d.conversationId) + '/title', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: nextTitle }),
        });
        if (res.status === 401) {
          location.reload();
          return;
        }
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) {
          $('renameInput').disabled = false;
          $('btnRenameSave').disabled = false;
          $('btnRenameCancel').disabled = false;
          setRenameNote(out.error || 'Rename failed.', 'bad');
          $('renameInput').focus();
          return;
        }
        d.title = out.title;
        $('detailTitle').textContent = out.title;
        cancelRename();
        state.renameNotice = {
          id: d.conversationId,
          text: out.warning || (out.via === 'agy-api' ? 'Saved and synced to agy (agy API).' : 'Saved and synced to agy (annotations file).'),
          tone: out.warning ? 'warn' : '',
          until: Date.now() + (out.warning ? 15000 : 6000),
        };
        showRenameNotice(d.conversationId);
        await fetchOverview();
      } catch {
        $('renameInput').disabled = false;
        $('btnRenameSave').disabled = false;
        $('btnRenameCancel').disabled = false;
        setRenameNote('Could not reach the panel.', 'bad');
        $('renameInput').focus();
      }
    }

    function renderDetailOps(d) {
      const canArch = Boolean(d && isSelectableSession(d) && d.canArchive !== false);
      const canDel = Boolean(d && isSelectableSession(d) && d.canDelete !== false);
      const delReady = Boolean(opsState().deleteAvailable);
      const archBtn = $('btnArchiveDetail');
      archBtn.hidden = !canArch;
      if (canArch) {
        const label = d.archived ? 'Unarchive' : 'Archive';
        $('btnArchiveDetailLabel').textContent = label;
        archBtn.setAttribute('aria-label', label + ' session');
        archBtn.title = label + ' session';
        archBtn.disabled = state.opsBusy;
      }
      const delWrap = $('detailDeleteWrap');
      const delBtn = $('btnDeleteDetail');
      delWrap.hidden = !canDel;
      if (canDel) {
        delBtn.disabled = !delReady || state.opsBusy;
        delWrap.classList.toggle('blocked', !delReady);
        delWrap.title = delReady ? 'Permanently delete session' : deleteBlockedTip();
      }
      const note = $('detailOpsNote');
      if (canDel && !delReady) {
        note.hidden = false;
        note.innerHTML = 'Permanent delete unavailable (no agy API connection). ' + handoffHtml();
      } else {
        note.hidden = true;
        note.innerHTML = '';
      }
    }

    function renderDetail(d) {
      const st = statusOf(d);
      $('detailKicker').innerHTML = '<span class="dot ' + st + '"></span><span>' +
        segs([STATUS_LABEL[st], esc(d.modelLabel || '--'), 'updated ' + esc(fmtRel(d.lastActivityMs))]) +
        (d.archived ? '<span class="pill">archived</span>' : '') + '</span>';
      const editable = canRenameSession(d);
      const isEditingThis = state.renamingId && state.renamingId === d.conversationId;
      $('detailTitle').textContent = d.title || d.conversationId;
      $('detailTitle').classList.toggle('editable', editable);
      $('detailTitle').title = editable ? 'Click or press F2 to rename' : '';
      $('btnRenameTitle').hidden = !editable;
      if (!isEditingThis) {
        cancelRename();
        showRenameNotice(d.conversationId);
      }
      renderDetailOps(d);

      const sp = speedParts(d.speed);
      const syncTone = d.syncStatus === 'unsynced' ? 'warn' : '';
      $('detailChips').innerHTML = [
        d.archived ? chip('state', 'Archived', { tone: 'warn' }) : '',
        chip('id', d.conversationId, { mono: true, copy: true }),
        d.cwd ? chip('cwd', d.cwd, { mono: true, copy: true }) : '',
        d.branch ? chip('branch', d.branch) : '',
        d.pid ? chip('pid', String(d.pid)) : '',
        d.accountEmail
          ? chip('account', d.accountEmail + (d.syncStatus && d.syncStatus !== 'synced' ? ' (' + d.syncStatus + ')' : ''), { tone: syncTone })
          : chip('sync', d.syncStatus || 'unknown', { tone: syncTone }),
        sp.source ? chip('speed source', sp.source) : '',
      ].join('');

      const ctx = d.contextWindow && typeof d.contextWindow.usedPercentage === 'number' ? Math.round(d.contextWindow.usedPercentage) + '%' : '--';
      $('detailStats').innerHTML = [
        stat('Session cache hit', fmtPct(d.sessionHitRate), hitTone(d.sessionHitRate)),
        stat('Last turn hit', fmtPct(d.lastTurnHitRate), hitTone(d.lastTurnHitRate)),
        stat('Turns', fmtInt(d.turnsCount) + (d.missTurnCount > 0 ? '<span class="stat-note t-warn">' + d.missTurnCount + ' miss</span>' : '')),
        stat('Context used', ctx),
        stat('Speed out / net', (sp.out ?? '--') + ' / ' + (sp.net ?? '--') + '<span class="unit">t/s</span>'),
        stat('Session avg out / net', (sp.avgOut ?? '--') + ' / ' + (sp.avgNet ?? '--') + '<span class="unit">t/s</span>'),
        stat('Tool / API time', fmtDur(d.toolDurationMs) + ' / ' + fmtDur(d.apiDurationMs)),
        stat('Est. cost', d.turnsCount > 0 && (d.unpricedTurnCount || 0) >= d.turnsCount
          ? '<span class="t-muted">unpriced</span>'
          : fmtUsd(d.estimatedCostUsd) + '<span class="unit">today ' + fmtUsd(d.costPeriods?.today) + '</span>'),
      ].join('');

      const turns = d.turns || [];
      drawTurnChart(d);
      if (turns.length === 0) {
        $('detailTurnsBody').innerHTML = '<tr><td colspan="10" class="empty">' +
          (String(d.conversationId || '').startsWith('pid-')
            ? 'No conversation started in this window yet.'
            : (d.hasTranscript === false ? 'No transcript.jsonl on disk for this historical session.' : 'No turn token data recorded.')) +
          '</td></tr>';
        return;
      }
      $('detailTurnsBody').innerHTML = turns.slice().reverse().map(t => {
        const reasons = (t.missReasons || []).map(r => {
          const cls = r.code === 'ttl_gap' ? 'ttl' : r.code === 'model_switch' ? 'model' : r.code === 'context_drop' ? 'drop' : '';
          return '<span class="tag ' + cls + '" title="' + esc(r.detail) + '">' + esc(r.label) + ': ' + esc(r.detail) + '</span>';
        }).join('');
        const time = t.createdAt ? new Date(t.createdAt).toLocaleTimeString('en-GB', { hour12: false }) : '--';
        return '<tr>' +
          '<td><div class="v">#' + t.turnIndex + '</div><div class="s">step ' + (t.stepIndex ?? '--') + '</div></td>' +
          '<td class="muted">' + esc(time) + '</td>' +
          '<td class="r ' + (t.gapMs >= 300000 ? 't-warn' : 'muted') + '">' + fmtGap(t.gapMs) + '</td>' +
          '<td>' + esc(t.modelLabel) + '</td>' +
          '<td class="r">' + fmtTok(t.inputTokens) + '</td>' +
          '<td class="r">' + fmtTok(t.cacheReadTokens) + '</td>' +
          '<td class="r muted">' + fmtTok(t.outputTokens) + '</td>' +
          '<td class="r">' + (typeof t.estimatedCostUsd === 'number'
            ? fmtUsd(t.estimatedCostUsd)
            : '<span class="muted" title="No known price for this model">--</span>') + '</td>' +
          '<td class="r"><span class="v t-' + hitTone(t.hitRate) + '">' + fmtPct(t.hitRate) + '</span></td>' +
          '<td class="diag">' + (reasons || '<span class="muted">--</span>') + '</td>' +
        '</tr>';
      }).join('');
    }

    function setDrawer(open) {
      $('drawer').classList.toggle('open', open);
      $('drawer').setAttribute('aria-hidden', String(!open));
    }

    async function fetchDetail(id) {
      const switching = state.selectedId !== id;
      state.selectedId = id;
      markSelectedRow();
      let detail = null;
      try {
        const res = await fetch('/api/session/' + encodeURIComponent(id));
        if (res.ok) detail = await res.json();
      } catch {}
      if (state.selectedId !== id) return;
      if (!detail) {
        // Fall back to the overview row so the drawer still opens with what is known.
        const row = (state.overview?.sessions || []).find(s => s.conversationId === id);
        if (!row) {
          closeDetail();
          return;
        }
        detail = Object.assign({}, row, { turns: [] });
      }
      state.detail = detail;
      setDrawer(true);
      renderDetail(detail);
      if (switching) $('drawerBody').scrollTop = 0;
    }

    function closeDetail() {
      cancelRename();
      state.selectedId = null;
      state.detail = null;
      state.chartFor = null;
      setDrawer(false);
      markSelectedRow();
    }

    function moveSelection(delta) {
      const rows = Array.from(document.querySelectorAll('#sessionsBody > tr[data-id]'));
      if (rows.length === 0) return;
      let idx = rows.findIndex(tr => tr.dataset.id === state.selectedId);
      idx = idx < 0 ? (delta > 0 ? 0 : rows.length - 1) : Math.max(0, Math.min(rows.length - 1, idx + delta));
      rows[idx].scrollIntoView({ block: 'nearest' });
      fetchDetail(rows[idx].dataset.id);
    }

    // ---------- Data ----------

    let overviewSeq = 0;
    async function fetchOverview() {
      const seq = ++overviewSeq;
      const qs = new URLSearchParams({
        range: state.range,
        sort: state.sort,
        q: state.query,
        account: state.account,
      });
      if (state.showEmpty) qs.set('empty', '1');
      if (state.showArchived) qs.set('archived', '1');
      try {
        const res = await fetch('/api/overview?' + qs.toString());
        if (res.status === 401) {
          location.reload(); // this device was signed out; the server now shows the pairing page
          return;
        }
        if (!res.ok) return;
        const data = await res.json();
        if (seq !== overviewSeq) return; // a newer request superseded this one
        lastSyncedAt = Date.now();
        renderOverview(data);
      } catch {
        return;
      }
      if (state.selectedId) await fetchDetail(state.selectedId);
    }

    async function openSyncModal() {
      $('syncModal').classList.add('open');
      $('syncRawOutput').textContent = 'Running sync script --dry-run …';
      $('syncPreviewSummary').innerHTML = '';
      $('syncExecStatus').innerHTML = '';
      $('btnSyncConfirm').disabled = true;

      let data;
      try {
        const res = await fetch('/api/sync/preview');
        data = await res.json();
      } catch (err) {
        $('syncPreviewSummary').innerHTML = '<span class="pill bad">' + esc(err.message) + '</span>';
        return;
      }
      $('syncRawOutput').textContent = data.rawOutput || data.error || '(empty output)';
      if (!data.available || data.error) {
        $('syncPreviewSummary').innerHTML = '<span class="pill bad">' + esc(data.error || 'Sync helper unavailable') + '</span>';
        return;
      }
      const plan = data.plan || {};
      const pills = ['<span class="pill info">Keychain: ' + esc(plan.keychain?.email || 'unknown') + '</span>'];
      const repCount = (plan.replace || []).length;
      const reoCount = (plan.reopen || []).length;
      const clsCount = (plan.close || []).length;
      const skpCount = (plan.skipped || []).length;
      if (repCount > 0) pills.push('<span class="pill ok">In-place restart: ' + repCount + '</span>');
      if (reoCount > 0) pills.push('<span class="pill warn">Reopen in managed tab: ' + reoCount + '</span>');
      if (clsCount > 0) pills.push('<span class="pill">Close empty owned tab: ' + clsCount + '</span>');
      if (skpCount > 0) pills.push('<span class="pill">Stop (not reopened): ' + skpCount + '</span>');
      if (repCount + reoCount + clsCount + skpCount === 0) pills.push('<span class="pill">No other sessions to restart</span>');
      $('syncPreviewSummary').innerHTML = pills.join('');
      $('btnSyncConfirm').disabled = false;
    }

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
      // Phones open the panel over plain http on the LAN, where the Clipboard API is unavailable.
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {}
      ta.remove();
      return ok;
    }

    // ---------- Session archive / delete & bulk selection ----------

    let toastTimer = null;
    function hideToast() {
      clearTimeout(toastTimer);
      toastTimer = null;
      $('opToast').hidden = true;
    }

    function showToast(text, opts = {}) {
      clearTimeout(toastTimer);
      toastTimer = null;
      const el = $('opToast');
      el.className = 'toast' + (opts.tone ? ' ' + opts.tone : '');
      let body = '<div>' + esc(text) + '</div>';
      if (Array.isArray(opts.failures) && opts.failures.length > 0) {
        body += '<ul class="op-list">' + opts.failures.slice(0, 6).map(f =>
          '<li class="t-bad">' + esc(f.label) + ': ' + esc(f.error) + '</li>'
        ).join('') + (opts.failures.length > 6 ? '<li class="muted">+' + (opts.failures.length - 6) + ' more failures</li>' : '') + '</ul>';
      }
      if (opts.handoff) {
        body += '<div class="handoff">' + handoffHtml(opts.handoff) + '</div>';
      }
      if (opts.action) {
        body += '<div class="toast-action"><button class="btn sm primary" type="button" ' + opts.action.attr + '>' + esc(opts.action.label) + '</button></div>';
      }
      $('opToastBody').innerHTML = body;
      el.hidden = false;
      if (!opts.sticky) {
        toastTimer = setTimeout(hideToast, opts.duration || 6500);
      }
    }

    function showHandoffToast(message, cmd) {
      showToast(message || 'Permanent delete needs a live agy API connection.', {
        tone: 'warn',
        handoff: cmd || handoffCmd(),
        sticky: true,
      });
    }

    function sessionLookup(id) {
      const fromOv = (state.overview?.sessions || []).find(s => s.conversationId === id);
      if (fromOv) return fromOv;
      if (state.detail && state.detail.conversationId === id) return state.detail;
      return { conversationId: id, shortId: id.slice(0, 8), title: id.slice(0, 8) };
    }

    function syncRowChecks() {
      document.querySelectorAll('#sessionsBody > tr[data-id]').forEach(tr => {
        const id = tr.dataset.id;
        const checked = state.checkedIds.has(id);
        tr.classList.toggle('checked', checked);
        const cb = tr.querySelector('input.row-check');
        if (cb) cb.checked = checked;
      });
    }

    function setSelectMode(on) {
      state.selectMode = Boolean(on);
      if (!state.selectMode) state.checkedIds.clear();
      $('sessTable').classList.toggle('select-mode', state.selectMode);
      $('btnSelectMode').setAttribute('aria-pressed', String(state.selectMode));
      $('btnSelectMode').textContent = state.selectMode ? 'Done' : 'Select';
      syncRowChecks();
      updateBulkBar();
    }

    function toggleSelectAllVisible() {
      const sessions = (state.overview?.sessions || []).filter(isSelectableSession);
      const allSelected = sessions.length > 0 && sessions.every(s => state.checkedIds.has(s.conversationId));
      if (allSelected) {
        state.checkedIds.clear();
      } else {
        for (const s of sessions) state.checkedIds.add(s.conversationId);
      }
      syncRowChecks();
      updateBulkBar();
    }

    function updateBulkBar() {
      const sessions = state.overview?.sessions || [];
      const selectable = sessions.filter(isSelectableSession);
      const count = state.checkedIds.size;
      const allSelected = selectable.length > 0 && selectable.every(s => state.checkedIds.has(s.conversationId));
      const selectAll = $('selectAll');
      selectAll.disabled = selectable.length === 0;
      selectAll.checked = allSelected;
      selectAll.indeterminate = count > 0 && !allSelected;

      const showBar = state.selectMode || count > 0;
      const bar = $('bulkBar');
      bar.hidden = !showBar;
      document.body.classList.toggle('bulk-open', showBar);
      if (!showBar) return;

      $('bulkCount').textContent = count + (count === 1 ? ' selected' : ' selected');
      $('btnBulkSelectAll').disabled = state.opsBusy || selectable.length === 0;
      $('btnBulkSelectAll').textContent = allSelected ? 'Deselect all' : 'Select all';

      const selectedRows = selectable.filter(s => state.checkedIds.has(s.conversationId));
      const anyActive = selectedRows.some(s => !s.archived);
      const anyArchived = selectedRows.some(s => s.archived);
      $('btnBulkArchive').disabled = state.opsBusy || count === 0 || !anyActive;
      $('btnBulkUnarchive').disabled = state.opsBusy || count === 0 || !anyArchived;

      const delReady = Boolean(opsState().deleteAvailable);
      $('btnBulkDelete').disabled = state.opsBusy || count === 0 || !delReady;
      $('bulkDeleteWrap').classList.toggle('blocked', count > 0 && !delReady);
      $('bulkDeleteWrap').title = delReady ? 'Permanently delete selected sessions' : deleteBlockedTip();
    }

    function clearSelection() {
      setSelectMode(false);
    }

    async function runArchive(ids, archived, opts = {}) {
      if (!Array.isArray(ids) || ids.length === 0 || state.opsBusy) return;
      state.opsBusy = true;
      updateBulkBar();
      if (state.detail) renderDetailOps(state.detail);
      const verb = archived ? 'Archiving' : 'Unarchiving';
      showToast(verb + ' ' + ids.length + (ids.length === 1 ? ' session…' : ' sessions…'), { sticky: true });
      try {
        const res = await fetch('/api/sessions/archive', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids, archived }),
        });
        if (res.status === 401) {
          location.reload();
          return;
        }
        const out = await res.json().catch(() => ({}));
        if (!Array.isArray(out.results)) {
          showToast(out.error || 'Archive request failed.', { tone: 'bad', sticky: true });
          return;
        }
        const okItems = out.results.filter(r => r.ok);
        const badItems = out.results.filter(r => !r.ok);
        if (state.detail && okItems.some(r => r.conversationId === state.detail.conversationId)) {
          state.detail.archived = archived;
          renderDetail(state.detail);
        }
        if (opts.fromBulk) {
          for (const r of okItems) state.checkedIds.delete(r.conversationId);
          if (badItems.length === 0 && state.checkedIds.size === 0) setSelectMode(false);
        }
        const past = archived ? 'Archived' : 'Unarchived';
        if (badItems.length === 0) {
          const via = okItems.every(r => r.via === 'agy-api') ? ' (agy API)' : '';
          showToast(past + ' ' + okItems.length + (okItems.length === 1 ? ' session' : ' sessions') + via + '.', { tone: 'ok' });
        } else {
          const summary = okItems.length > 0
            ? past + ' ' + okItems.length + ' of ' + out.results.length + ' sessions; ' + badItems.length + ' failed:'
            : (archived ? 'Archive' : 'Unarchive') + ' failed for ' + badItems.length + (badItems.length === 1 ? ' session:' : ' sessions:');
          showToast(summary, {
            tone: okItems.length > 0 ? 'warn' : 'bad',
            failures: badItems.map(r => {
              const s = sessionLookup(r.conversationId);
              return { label: s.title || s.shortId, error: r.error || 'Failed' };
            }),
            sticky: true,
          });
        }
        await fetchOverview();
      } catch {
        showToast('Could not reach the panel.', { tone: 'bad', sticky: true });
      } finally {
        state.opsBusy = false;
        updateBulkBar();
        if (state.detail) renderDetailOps(state.detail);
      }
    }

    function updateDeleteConfirmBtn() {
      const m = state.delModal;
      if (!m) return;
      const btn = $('btnDeleteConfirm');
      if (m.busy || m.doneWithErrors) {
        btn.disabled = true;
        return;
      }
      if (m.step === 'running') {
        btn.disabled = !$('deleteCloseCheck').checked;
      } else {
        btn.disabled = $('deleteConfirmInput').value.trim() !== 'DELETE';
      }
    }

    function renderDeleteModal() {
      const m = state.delModal;
      if (!m) return;
      const n = m.ids.length;
      const plural = n === 1 ? 'session' : n + ' sessions';
      if (m.step === 'running') {
        const rn = m.running.length;
        $('deleteModalTitle').textContent = 'Close open agy window' + (rn === 1 ? '' : 's') + ' and delete';
        $('deleteWarn').innerHTML = '<strong>' + rn + ' selected ' + (rn === 1 ? 'session is' : 'sessions are') +
          ' still open in a running agy window.</strong> Closing them sends SIGTERM (then SIGKILL after 5s) and will interrupt any unsaved or ongoing work in those windows before permanently deleting ' + esc(plural) + '.';
        $('deleteList').innerHTML = m.running.map(r => {
          const metaParts = [
            'PID ' + r.pid,
            r.startedAtMs ? 'open since ' + fmtRel(r.startedAtMs) : '',
            r.cwd || '',
          ].filter(Boolean);
          return '<li class="run">' +
            '<div class="run-head"><span class="t" title="' + esc(r.title || r.conversationId) + '">' + esc(r.title || r.conversationId) + '</span>' +
            '<span class="id">' + esc(String(r.conversationId || '').slice(0, 8)) + '</span></div>' +
            '<div class="run-meta" title="' + esc(fmtStamp(r.startedAtMs)) + '">' + esc(metaParts.join(' · ')) + '</div>' +
            (r.isGenerating ? '<div class="run-gen">Currently generating a response — closing now will interrupt it.</div>' : '') +
          '</li>';
        }).join('');
        $('deleteConfirmWrap').hidden = true;
        $('deleteCloseRow').hidden = false;
        $('deleteCloseCheck').disabled = m.busy;
        $('deleteCloseLabel').textContent = 'Close ' + (rn === 1 ? 'this open agy window' : 'these ' + rn + ' open agy windows') + ' and permanently delete ' + plural;
        $('btnDeleteConfirm').textContent = m.busy ? 'Closing & deleting…' : 'Close windows & delete';
      } else {
        $('deleteModalTitle').textContent = n === 1 ? 'Permanently delete session' : 'Permanently delete ' + n + ' sessions';
        $('deleteWarn').innerHTML = '<strong>This cannot be undone.</strong> The selected ' + (n === 1 ? 'session' : n + ' sessions') +
          ' will be permanently removed via agy (transcript, database, annotations, and search index).';
        const cap = 8;
        const shown = m.items.slice(0, cap).map(item =>
          '<li><span class="t" title="' + esc(item.title) + '">' + esc(item.title) + '</span><span class="id">' + esc(item.shortId) + '</span></li>'
        );
        if (m.items.length > cap) {
          shown.push('<li class="more-row">+' + (m.items.length - cap) + ' more sessions</li>');
        }
        $('deleteList').innerHTML = shown.join('');
        $('deleteConfirmWrap').hidden = false;
        $('deleteConfirmInput').disabled = m.busy;
        $('deleteCloseRow').hidden = true;
        $('btnDeleteConfirm').textContent = m.busy ? 'Deleting…' : 'Delete permanently';
      }
      $('btnDeleteCancel').disabled = m.busy;
      $('btnDeleteCancel').textContent = m.doneWithErrors ? 'Close' : 'Cancel';
      $('btnDeleteConfirm').hidden = Boolean(m.doneWithErrors);
      updateDeleteConfirmBtn();
    }

    function openDeleteModal(ids) {
      if (!Array.isArray(ids) || ids.length === 0) return;
      if (!opsState().deleteAvailable) {
        showHandoffToast();
        return;
      }
      const items = ids.map(id => {
        const s = sessionLookup(id);
        return { conversationId: id, shortId: s.shortId || id.slice(0, 8), title: s.title || s.shortId || id.slice(0, 8) };
      });
      state.delModal = { ids: ids.slice(), items, step: 'confirm', running: [], busy: false, doneWithErrors: false };
      $('deleteConfirmInput').value = '';
      $('deleteCloseCheck').checked = false;
      $('deleteStatus').className = 'del-status';
      $('deleteStatus').innerHTML = '';
      $('deleteHandoff').hidden = true;
      $('deleteHandoff').innerHTML = '';
      $('deleteResults').hidden = true;
      $('deleteResults').innerHTML = '';
      renderDeleteModal();
      syncVisualViewport();
      $('deleteModal').classList.add('open');
      $('deleteConfirmInput').focus();
    }

    function closeDeleteModal() {
      if (state.delModal && state.delModal.busy) return;
      state.delModal = null;
      $('deleteModal').classList.remove('open');
    }

    async function submitDeleteModal() {
      const m = state.delModal;
      if (!m || m.busy || $('btnDeleteConfirm').disabled) return;
      const closeRunning = m.step === 'running';
      m.busy = true;
      $('deleteHandoff').hidden = true;
      $('deleteHandoff').innerHTML = '';
      $('deleteResults').hidden = true;
      $('deleteResults').innerHTML = '';
      $('deleteStatus').className = 'del-status';
      $('deleteStatus').innerHTML = '<span class="spin"></span>' +
        (closeRunning ? 'Closing agy window(s) and deleting through agy (this may take a few seconds)…' : 'Deleting through agy…');
      renderDeleteModal();

      try {
        const res = await fetch('/api/sessions/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids: m.ids, closeRunning, confirm: 'DELETE' }),
        });
        if (res.status === 401) {
          location.reload();
          return;
        }
        const out = await res.json().catch(() => ({}));
        if (res.status === 409 && out.code === 'running') {
          m.busy = false;
          m.step = 'running';
          m.running = Array.isArray(out.running) ? out.running : [];
          $('deleteCloseCheck').checked = false;
          $('deleteStatus').className = 'del-status';
          $('deleteStatus').innerHTML = '';
          renderDeleteModal();
          $('deleteCloseCheck').focus();
          return;
        }
        if (res.status === 409 && (out.code === 'no_endpoint' || out.code === 'endpoint_would_close')) {
          m.busy = false;
          $('deleteStatus').className = 'del-status warn';
          $('deleteStatus').textContent = out.error || 'No usable agy API connection.';
          $('deleteHandoff').hidden = false;
          $('deleteHandoff').innerHTML = handoffHtml(out.handoffCommand);
          renderDeleteModal();
          return;
        }
        if (!Array.isArray(out.results)) {
          m.busy = false;
          $('deleteStatus').className = 'del-status bad';
          $('deleteStatus').textContent = out.error || 'Permanent delete failed.';
          renderDeleteModal();
          return;
        }

        const okItems = out.results.filter(r => r.ok);
        const badItems = out.results.filter(r => !r.ok);
        const closedCount = Array.isArray(out.closedPids) ? out.closedPids.length : 0;
        for (const r of okItems) {
          state.checkedIds.delete(r.conversationId);
          if (state.selectedId === r.conversationId) closeDetail();
        }
        await fetchOverview();

        if (badItems.length === 0) {
          m.busy = false;
          closeDeleteModal();
          if (state.selectMode && state.checkedIds.size === 0) setSelectMode(false);
          const msg = 'Deleted ' + okItems.length + (okItems.length === 1 ? ' session' : ' sessions') +
            (closedCount > 0 ? ' and closed ' + closedCount + (closedCount === 1 ? ' agy window' : ' agy windows') : '') + '.';
          showToast(msg, { tone: 'ok' });
          return;
        }

        m.busy = false;
        m.doneWithErrors = true;
        $('deleteStatus').className = 'del-status ' + (okItems.length > 0 ? 'warn' : 'bad');
        $('deleteStatus').textContent = (okItems.length > 0
          ? 'Deleted ' + okItems.length + ' of ' + out.results.length + ' sessions' + (closedCount > 0 ? ' (closed ' + closedCount + ' window(s))' : '') + '. '
          : 'Delete failed. ') + badItems.length + (badItems.length === 1 ? ' item could not be deleted:' : ' items could not be deleted:');
        $('deleteResults').hidden = false;
        $('deleteResults').innerHTML = badItems.map(r => {
          const item = m.items.find(x => x.conversationId === r.conversationId) || sessionLookup(r.conversationId);
          return '<li class="run"><div class="run-head"><span class="t">' + esc(item.title || item.shortId) + '</span>' +
            '<span class="id">' + esc(item.shortId || r.conversationId.slice(0, 8)) + '</span></div>' +
            '<div class="run-meta t-bad">' + esc(r.error || 'Delete failed') + '</div></li>';
        }).join('');
        renderDeleteModal();
      } catch {
        m.busy = false;
        $('deleteStatus').className = 'del-status bad';
        $('deleteStatus').textContent = 'Could not reach the panel.';
        renderDeleteModal();
      }
    }

    // ---------- Events ----------

    function syncRangeThumb(instant = false) {
      const seg = $('rangeSeg');
      const thumb = $('rangeThumb');
      if (!seg || !thumb) return;
      const on = seg.querySelector('button.on') || seg.querySelector('button[data-range="' + state.range + '"]');
      if (!on) {
        thumb.classList.remove('ready');
        return;
      }
      const segRect = seg.getBoundingClientRect();
      const onRect = on.getBoundingClientRect();
      if (onRect.width <= 0) return;
      const left = onRect.left - segRect.left - seg.clientLeft;
      const skip = instant || !thumb.classList.contains('ready');
      if (skip) thumb.classList.add('no-anim');
      thumb.style.width = onRect.width.toFixed(2) + 'px';
      thumb.style.transform = 'translateX(' + left.toFixed(2) + 'px)';
      thumb.classList.add('ready');
      if (skip) {
        thumb.getBoundingClientRect();
        thumb.classList.remove('no-anim');
      }
    }
    if (typeof ResizeObserver === 'function' && $('rangeSeg')) {
      new ResizeObserver(() => syncRangeThumb(true)).observe($('rangeSeg'));
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncRangeThumb(true));
    }
    const topbarEl = document.querySelector('.topbar');
    function syncTopbarScroll() {
      if (topbarEl) topbarEl.classList.toggle('scrolled', window.scrollY > 4);
    }
    window.addEventListener('scroll', syncTopbarScroll, { passive: true });
    syncTopbarScroll();
    $('rangeSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.range === state.range));
    requestAnimationFrame(() => syncRangeThumb(true));

    let kpiBumpTimer = null;
    function triggerKpiBump() {
      const kpis = $('kpis');
      if (!kpis) return;
      kpis.classList.remove('range-bump');
      kpis.getBoundingClientRect();
      kpis.classList.add('range-bump');
      clearTimeout(kpiBumpTimer);
      kpiBumpTimer = setTimeout(() => kpis.classList.remove('range-bump'), 260);
    }

    $('rangeSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-range]');
      if (!btn || btn.dataset.range === state.range) return;
      state.range = btn.dataset.range;
      savePrefs();
      $('rangeSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
      syncRangeThumb(false);
      triggerKpiBump();
      fetchOverview();
    });

    $('heatmapCard').addEventListener('click', (e) => {
      const viewBtn = e.target.closest('button[data-hm-view]');
      if (viewBtn && viewBtn.dataset.hmView !== state.hmView) {
        state.hmView = viewBtn.dataset.hmView;
        state.hmHoverDay = null;
        savePrefs();
        renderHeatmap(state.overview?.heatmap || null);
        return;
      }
      const metricBtn = e.target.closest('button[data-hm-metric]');
      if (metricBtn && metricBtn.dataset.hmMetric !== state.hmMetric) {
        state.hmMetric = metricBtn.dataset.hmMetric;
        savePrefs();
        renderHeatmap(state.overview?.heatmap || null, { metricOnly: true });
        return;
      }
      if (e.target.closest('button[data-hm-reset]')) {
        state.hmProvider = 'all';
        state.hmModel = 'all';
        state.hmAccount = 'all';
        renderHeatmap(state.overview?.heatmap || null);
        return;
      }
      if (e.target.closest('button[data-hm-clear-day]')) {
        state.hmDay = null;
        state.hmHoverDay = null;
        renderHeatmap(state.overview?.heatmap || null);
        return;
      }
      const dayBtn = e.target.closest('button[data-hm-day]');
      if (dayBtn && !dayBtn.disabled) {
        const dk = dayBtn.dataset.hmDay;
        const fromKeyboard = e.detail === 0;
        state.hmDay = state.hmDay === dk ? null : dk;
        state.hmHoverDay = null;
        renderHeatmap(state.overview?.heatmap || null);
        if (fromKeyboard) {
          const nextBtn = $('heatmapBody')?.querySelector('button.hm-cell[data-hm-day="' + dk + '"]');
          if (nextBtn) {
            $('heatmapBody').querySelectorAll('button.hm-cell[tabindex="0"]').forEach(b => { b.tabIndex = -1; });
            nextBtn.tabIndex = 0;
            nextBtn.focus();
          }
        }
      }
    });

    $('heatmapCard').addEventListener('change', (e) => {
      if (e.target.id === 'hmProviderFilter') {
        state.hmProvider = e.target.value || 'all';
        state.hmModel = 'all';
        renderHeatmap(state.overview?.heatmap || null);
      } else if (e.target.id === 'hmModelFilter') {
        state.hmModel = e.target.value || 'all';
        renderHeatmap(state.overview?.heatmap || null);
      } else if (e.target.id === 'hmAccountFilter') {
        state.hmAccount = e.target.value || 'all';
        renderHeatmap(state.overview?.heatmap || null);
      }
    });

    function hmPreviewDay(dk) {
      if (dk === state.hmHoverDay) return;
      state.hmHoverDay = dk;
      const ins = $('hmInspector');
      if (ins && state.overview?.heatmap) {
        ins.innerHTML = hmRenderInspectorHtml(state.overview.heatmap, dk || state.hmDay);
      }
      hmSyncHotCalendar(dk || state.hmDay);
    }

    $('heatmapCard').addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hmView === 'daily') {
        const dayBtn = e.target.closest('button[data-hm-day]');
        if (!dayBtn || dayBtn.disabled) return;
        hmPreviewDay(dayBtn.dataset.hmDay);
      } else if (state.hmView === 'matrix') {
        const td = e.target.closest('table.hm-matrix tbody td[data-hm-col]');
        if (!td) return;
        const tbl = td.closest('table.hm-matrix');
        const tr = td.parentElement;
        const ci = td.dataset.hmCol;
        tbl?.querySelectorAll('tr.is-row-hot').forEach(r => { if (r !== tr) r.classList.remove('is-row-hot'); });
        tbl?.querySelectorAll('th.is-col-hot').forEach(h => { if (h.dataset.hmCol !== ci) h.classList.remove('is-col-hot'); });
        tr?.classList.add('is-row-hot');
        tbl?.querySelector('thead th[data-hm-col="' + ci + '"]')?.classList.add('is-col-hot');
      }
    });

    $('heatmapCard').addEventListener('pointerout', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hmView === 'daily') {
        const fromWeeks = e.target.closest('.hm-weeks');
        if (!fromWeeks) return;
        const toWeeks = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.hm-weeks') : null;
        if (toWeeks === fromWeeks) return;
        if (state.hmHoverDay) hmPreviewDay(null);
      } else if (state.hmView === 'matrix') {
        const fromTbody = e.target.closest('table.hm-matrix tbody');
        if (!fromTbody) return;
        const toTbody = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('table.hm-matrix tbody') : null;
        if (toTbody === fromTbody) return;
        const tbl = fromTbody.closest('table.hm-matrix');
        tbl?.querySelectorAll('.is-row-hot, .is-col-hot').forEach(el => el.classList.remove('is-row-hot', 'is-col-hot'));
      }
    });

    $('heatmapCard').addEventListener('focusin', (e) => {
      if (state.hmView !== 'daily') return;
      const dayBtn = e.target.closest('button[data-hm-day]');
      if (!dayBtn || dayBtn.disabled) return;
      hmPreviewDay(dayBtn.dataset.hmDay);
    });

    $('heatmapCard').addEventListener('focusout', (e) => {
      if (state.hmView !== 'daily') return;
      const fromWeeks = e.target.closest('.hm-weeks');
      if (!fromWeeks) return;
      const toWeeks = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.hm-weeks') : null;
      if (toWeeks === fromWeeks) return;
      if (state.hmHoverDay) hmPreviewDay(null);
    });

    $('heatmapCard').addEventListener('keydown', (e) => {
      const tabBtn = e.target.closest('#hmViewSeg button[role="tab"]');
      if (tabBtn) {
        const tabs = Array.from($('hmViewSeg')?.querySelectorAll('button[role="tab"]') || []);
        const idx = tabs.indexOf(tabBtn);
        if (idx < 0 || tabs.length < 2) return;
        let nextIdx = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx >= 0 && nextIdx !== idx) {
          e.preventDefault();
          const nextTab = tabs[nextIdx];
          state.hmView = nextTab.dataset.hmView;
          state.hmHoverDay = null;
          savePrefs();
          renderHeatmap(state.overview?.heatmap || null);
          nextTab.focus();
        }
        return;
      }

      const dayBtn = e.target.closest('button.hm-cell[data-hm-day]');
      if (!dayBtn || state.hmView !== 'daily') return;
      if (e.key === 'Escape') {
        if (state.hmDay || state.hmHoverDay) {
          e.preventDefault();
          const dk = dayBtn.dataset.hmDay;
          state.hmDay = null;
          state.hmHoverDay = null;
          renderHeatmap(state.overview?.heatmap || null);
          const restored = $('heatmapBody')?.querySelector('button.hm-cell[data-hm-day="' + dk + '"]');
          if (restored) {
            $('heatmapBody').querySelectorAll('button.hm-cell[tabindex="0"]').forEach(b => { b.tabIndex = -1; });
            restored.tabIndex = 0;
            restored.focus();
          }
        }
        return;
      }
      const curIdx = Number(dayBtn.dataset.hmIdx);
      const cells = Array.from($('heatmapBody')?.querySelectorAll('button.hm-cell:not(:disabled)') || []);
      if (cells.length === 0) return;
      let target = null;
      if (e.key === 'Home') target = cells[0];
      else if (e.key === 'End') target = cells[cells.length - 1];
      else {
        const delta = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' ? -7 : e.key === 'ArrowRight' ? 7 : 0;
        if (!delta) return;
        const wanted = curIdx + delta;
        target = $('heatmapBody')?.querySelector('button.hm-cell[data-hm-idx="' + wanted + '"]:not(:disabled)');
        if (!target && delta > 0) target = cells[cells.length - 1];
        if (!target && delta < 0) target = cells[0];
      }
      if (!target || target === dayBtn) return;
      e.preventDefault();
      dayBtn.tabIndex = -1;
      target.tabIndex = 0;
      target.focus();
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });

    document.querySelector('#sessTable thead').addEventListener('click', (e) => {
      const th = e.target.closest('th[data-sort]');
      if (!th) return;
      state.sort = nextSort(th.dataset.sort);
      savePrefs();
      updateSortHeaders();
      fetchOverview();
    });

    $('accountFilter').addEventListener('change', (e) => {
      state.account = e.target.value;
      fetchOverview();
    });

    let searchTimer = null;
    $('searchInput').addEventListener('input', (e) => {
      state.query = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(fetchOverview, 180);
    });

    $('btnToggleEmpty').addEventListener('click', () => {
      state.showEmpty = !state.showEmpty;
      savePrefs();
      fetchOverview();
    });

    $('btnToggleArchived').addEventListener('click', () => {
      state.showArchived = !state.showArchived;
      savePrefs();
      fetchOverview();
    });

    $('btnToggleCost').addEventListener('click', () => {
      state.showCost = !state.showCost;
      savePrefs();
      $('btnToggleCost').setAttribute('aria-pressed', String(state.showCost));
      $('sessTable').classList.toggle('hide-cost', !state.showCost);
    });

    $('btnSelectMode').addEventListener('click', () => setSelectMode(!state.selectMode));
    $('btnBulkSelectAll').addEventListener('click', toggleSelectAllVisible);

    $('selectAll').addEventListener('change', (e) => {
      const sessions = (state.overview?.sessions || []).filter(isSelectableSession);
      if (e.target.checked) {
        for (const s of sessions) state.checkedIds.add(s.conversationId);
      } else {
        state.checkedIds.clear();
      }
      syncRowChecks();
      updateBulkBar();
    });

    $('sessionsBody').addEventListener('change', (e) => {
      const cb = e.target.closest('input.row-check');
      if (!cb) return;
      const id = cb.dataset.checkId;
      if (!id) return;
      if (cb.checked) state.checkedIds.add(id);
      else state.checkedIds.delete(id);
      const tr = cb.closest('tr[data-id]');
      if (tr) tr.classList.toggle('checked', cb.checked);
      updateBulkBar();
    });

    $('sessionsBody').addEventListener('click', (e) => {
      if (e.target.closest('.c-sel')) return;
      const tr = e.target.closest('tr[data-id]');
      if (!tr) return;
      if (state.selectMode) {
        const id = tr.dataset.id;
        if (!isSelectableSession(sessionLookup(id))) return;
        if (state.checkedIds.has(id)) state.checkedIds.delete(id);
        else state.checkedIds.add(id);
        syncRowChecks();
        updateBulkBar();
        return;
      }
      if (tr.dataset.id === state.selectedId) {
        closeDetail();
        return;
      }
      fetchDetail(tr.dataset.id);
    });

    $('btnBulkArchive').addEventListener('click', () => {
      const ids = Array.from(state.checkedIds).filter(id => !sessionLookup(id).archived);
      runArchive(ids, true, { fromBulk: true });
    });
    $('btnBulkUnarchive').addEventListener('click', () => {
      const ids = Array.from(state.checkedIds).filter(id => sessionLookup(id).archived);
      runArchive(ids, false, { fromBulk: true });
    });
    $('btnBulkDelete').addEventListener('click', () => openDeleteModal(Array.from(state.checkedIds)));
    $('bulkDeleteWrap').addEventListener('click', (e) => {
      if ($('bulkDeleteWrap').classList.contains('blocked')) {
        e.preventDefault();
        showHandoffToast();
      }
    });
    $('btnBulkClear').addEventListener('click', clearSelection);

    $('btnArchiveDetail').addEventListener('click', () => {
      if (!state.detail || !isSelectableSession(state.detail)) return;
      runArchive([state.detail.conversationId], !state.detail.archived, { fromBulk: false });
    });
    $('btnDeleteDetail').addEventListener('click', () => {
      if (!state.detail || !isSelectableSession(state.detail)) return;
      openDeleteModal([state.detail.conversationId]);
    });
    $('detailDeleteWrap').addEventListener('click', (e) => {
      if ($('detailDeleteWrap').classList.contains('blocked')) {
        e.preventDefault();
        showHandoffToast();
      }
    });

    $('deleteConfirmInput').addEventListener('input', updateDeleteConfirmBtn);
    $('deleteConfirmInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !$('btnDeleteConfirm').disabled) {
        e.preventDefault();
        submitDeleteModal();
      }
    });
    $('deleteCloseCheck').addEventListener('change', updateDeleteConfirmBtn);
    $('deleteCloseCheck').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !$('btnDeleteConfirm').disabled) {
        e.preventDefault();
        submitDeleteModal();
      }
    });
    $('btnDeleteCancel').addEventListener('click', closeDeleteModal);
    $('btnDeleteConfirm').addEventListener('click', submitDeleteModal);
    $('deleteModal').addEventListener('click', (e) => {
      if (e.target === $('deleteModal')) closeDeleteModal();
    });
    $('deleteModal').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeDeleteModal();
      }
    });

    function positionAcctPopover() {
      const pop = $('acctPopover');
      const btn = $('btnAcctMenu');
      if (!pop || !btn || pop.hidden) return;
      pop.style.right = '';
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const pad = 12;
      const r1 = pop.getBoundingClientRect();
      if (r1.left < pad) {
        pop.style.right = (-Math.ceil(pad - r1.left)) + 'px';
      }
      const r2 = pop.getBoundingClientRect();
      if (r2.right > vw - pad) {
        const cur = parseFloat(pop.style.right) || 0;
        pop.style.right = (cur + Math.ceil(r2.right - (vw - pad))) + 'px';
      }
    }

    function openAcctPopover() {
      const vault = state.overview?.vault || null;
      if (!canManageVault(vault)) return;
      state.acctMenuOpen = true;
      state.acctInline = null;
      state.acctSignInConfirm = false;
      state.acctMenuKey = computeVaultMenuKey(vault);
      renderAcctPopover();
      const pop = $('acctPopover');
      pop.hidden = false;
      positionAcctPopover();
      $('btnAcctMenu').setAttribute('aria-expanded', 'true');
      requestAnimationFrame(() => {
        positionAcctPopover();
        pop.classList.add('open');
        const firstBtn = pop.querySelector('button:not(:disabled)');
        if (firstBtn) firstBtn.focus();
      });
    }

    function closeAcctPopover(restoreFocus = false) {
      if (!state.acctMenuOpen) return;
      state.acctMenuOpen = false;
      state.acctInline = null;
      state.acctSignInConfirm = false;
      const pop = $('acctPopover');
      pop.classList.remove('open');
      pop.hidden = true;
      pop.style.right = '';
      $('btnAcctMenu').setAttribute('aria-expanded', 'false');
      if (restoreFocus && !$('btnAcctMenu').hidden) {
        $('btnAcctMenu').focus();
      }
    }

    function renderAcctPopover() {
      const pop = $('acctPopover');
      const data = state.overview || {};
      const vault = data.vault || null;
      const auth = data.auth || {};
      const summary = data.summary || {};
      if (!canManageVault(vault)) {
        pop.innerHTML = '';
        return;
      }

      const quotaByEmail = new Map();
      for (const a of data.accounts || []) {
        if (a && a.email) quotaByEmail.set(a.email.toLowerCase(), a);
      }
      const vaultByEmail = new Map();
      for (const v of vault.accounts || []) {
        if (v && v.email) vaultByEmail.set(v.email.toLowerCase(), v);
      }
      const emails = new Set([...vaultByEmail.keys()]);
      if (vault.activeEmail) emails.add(vault.activeEmail.toLowerCase());

      const rows = Array.from(emails).map(key => {
        const v = vaultByEmail.get(key) || null;
        const q = quotaByEmail.get(key) || null;
        const email = v?.email || q?.email || key;
        const isActive = Boolean(vault.activeEmail && email.toLowerCase() === vault.activeEmail.toLowerCase());
        return {
          email,
          saved: Boolean(v),
          isActive,
          expired: v ? Boolean(v.expired) : (isActive && Boolean(vault.activeExpired)),
          hasRefreshToken: v ? Boolean(v.hasRefreshToken) : (isActive && Boolean(vault.activeHasRefreshToken)),
          tier: shortTierLabel(q?.tier || (isActive ? data.quota?.tier : null)),
          lastRefreshed: q?.lastRefreshed || null,
          quota: q?.quota || null,
          sortTime: v?.lastSwitchedAt || v?.updatedAt || v?.savedAt || q?.lastRefreshed || 0,
        };
      }).sort((a, b) => {
        if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
        if (a.saved !== b.saved) return a.saved ? -1 : 1;
        if (b.sortTime !== a.sortTime) return b.sortTime - a.sortTime;
        return a.email.localeCompare(b.email);
      });

      const savedTotal = (vault.accounts || []).length;
      const runningCount = summary.runningCount || 0;
      const syncAvail = Boolean(auth.syncBridgeAvailable);
      const trashSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';

      let html = '<div class="acct-pop-head">' +
        '<span>Accounts · ' + savedTotal + ' saved</span>' +
        '<span class="sub">Local Keychain</span>' +
      '</div>';

      if (vault.activeEmail && !vault.activeSaved) {
        html += '<div class="acct-pop-unsaved">' +
          '<span title="' + esc(vault.activeEmail) + '"><strong>' + esc(emailLocalPart(vault.activeEmail)) + '</strong> is not saved</span>' +
          '<button class="btn sm primary" type="button" data-acct-save="1"' + (state.vaultBusy ? ' disabled' : '') + '>Save</button>' +
        '</div>';
      }

      if (rows.length === 0) {
        html += '<div class="acct-pop-empty">No saved accounts yet. Sign in with agy and save your credentials to switch in one click.</div>';
      } else {
        html += '<div class="acct-pop-list">' + rows.map(a => {
          const g = (a.quota?.providers || []).find(p => p.key === 'google');
          const c = (a.quota?.providers || []).find(p => p.key === 'claude');
          const metaParts = [];
          if (a.tier) metaParts.push(esc(a.tier));
          const gPop = fmtPopProviderHtml('G', g);
          const cPop = fmtPopProviderHtml('3P', c);
          if (gPop) metaParts.push(gPop);
          if (cPop) metaParts.push(cPop);
          if (a.lastRefreshed) metaParts.push(esc(fmtRel(a.lastRefreshed)));
          if (a.expired) metaParts.push('<span class="warn-txt">' + (a.hasRefreshToken ? 'Refresh on next run' : 'Sign in again') + '</span>');
          else if (!a.saved) metaParts.push('<span class="warn-txt">Not saved</span>');

          const dotCls = a.isActive
            ? ((a.expired || !a.saved) ? 'acct-dot warn' : 'acct-dot')
            : (a.expired ? 'acct-dot warn' : (a.saved ? 'acct-dot' : 'acct-dot muted'));

          const inline = state.acctInline;
          const isRemoving = Boolean(inline && inline.email === a.email && inline.mode === 'remove');
          const isExpandingSwitch = Boolean(inline && inline.email === a.email && inline.mode === 'switch');

          let actsHtml = '';
          if (isRemoving) {
            actsHtml = '<div class="acct-pop-rm-confirm">' +
              '<span>Remove?</span>' +
              '<button class="btn xs ghost" type="button" data-acct-inline-cancel="1"' + (state.vaultBusy ? ' disabled' : '') + '>Cancel</button>' +
              '<button class="btn xs danger solid" type="button" data-acct-remove-confirm="' + esc(a.email) + '"' + (state.vaultBusy ? ' disabled' : '') + '>Remove</button>' +
            '</div>';
          } else if (a.isActive) {
            actsHtml = '<div class="acct-pop-acts">' +
              '<span class="acct-pop-active-lbl">Active</span>' +
              (a.saved
                ? '<button class="btn ghost icon acct-pop-del" type="button" data-acct-remove="' + esc(a.email) + '" title="Remove saved copy (does not sign out agy)" aria-label="Remove saved copy for ' + esc(a.email) + '"' + (state.vaultBusy ? ' disabled' : '') + '>' + trashSvg + '</button>'
                : '') +
            '</div>';
          } else if (a.saved) {
            const canSwitch = !a.expired || a.hasRefreshToken;
            actsHtml = '<div class="acct-pop-acts">' +
              (canSwitch
                ? '<button class="btn ghost acct-pop-btn" type="button" data-acct-switch="' + esc(a.email) + '"' + (state.vaultBusy ? ' disabled' : '') + '>Switch</button>'
                : '<button class="btn ghost acct-pop-btn" type="button" data-acct-signin-start="1"' + (state.vaultBusy ? ' disabled' : '') + '>Sign in</button>') +
              '<button class="btn ghost icon acct-pop-del" type="button" data-acct-remove="' + esc(a.email) + '" title="Remove saved copy (does not sign out agy)" aria-label="Remove saved copy for ' + esc(a.email) + '"' + (state.vaultBusy ? ' disabled' : '') + '>' + trashSvg + '</button>' +
            '</div>';
          }

          let expandHtml = '';
          if (isExpandingSwitch) {
            expandHtml = '<div class="acct-pop-expand">' +
              '<div><strong>' + runningCount + ' running agy ' + (runningCount === 1 ? 'window</strong> stays' : 'windows</strong> stay') + ' on ' + esc(emailLocalPart(vault.activeEmail || 'current')) + ' and may overwrite Keychain (~1h).</div>' +
              '<div class="acct-pop-expand-acts">' +
                (syncAvail
                  ? '<button class="btn xs primary" type="button" data-acct-switch-sync="' + esc(a.email) + '" title="Switch account and open Sync sessions review"' + (state.vaultBusy ? ' disabled' : '') + '>Switch &amp; sync (' + runningCount + ')</button>'
                  : '') +
                '<button class="btn xs" type="button" data-acct-switch-only="' + esc(a.email) + '"' + (state.vaultBusy ? ' disabled' : '') + '>Switch only</button>' +
                '<button class="btn xs ghost" type="button" data-acct-inline-cancel="1"' + (state.vaultBusy ? ' disabled' : '') + '>Cancel</button>' +
              '</div></div>';
          } else if (isRemoving) {
            expandHtml = '<div class="acct-pop-expand" style="color:var(--muted)">Removes only the vault copy; active agy login and Google access are untouched.</div>';
          }

          return '<div class="acct-pop-item' + (a.isActive ? ' is-active' : '') + '">' +
            '<div class="acct-pop-row">' +
              '<span class="' + dotCls + '"></span>' +
              '<div class="acct-pop-info">' +
                '<div class="acct-pop-email" title="' + esc(a.email) + '">' + esc(a.email) + '</div>' +
                '<div class="acct-pop-meta">' + (metaParts.length ? segs(metaParts) : 'Saved in Keychain') + '</div>' +
              '</div>' +
              actsHtml +
            '</div>' +
            expandHtml +
          '</div>';
        }).join('') + '</div>';
      }

      if (state.acctSignInConfirm) {
        const desc = vault.activeEmail
          ? 'Saves <strong>' + esc(vault.activeEmail) + '</strong> to local Keychain first, clears the active login slot, and starts <code>agy</code> in a terminal for official Google sign-in.'
          : 'Starts <code>agy</code> in a terminal for official Google sign-in.';
        html += '<div class="acct-pop-foot"><div class="acct-pop-signin-box">' +
          '<div>' + desc + '</div>' +
          '<div class="acct-pop-signin-acts">' +
            '<button class="btn xs primary" type="button" data-acct-signin-confirm="1"' + (state.vaultBusy ? ' disabled' : '') + '>Open sign-in</button>' +
            '<button class="btn xs ghost" type="button" data-acct-signin-cancel="1"' + (state.vaultBusy ? ' disabled' : '') + '>Cancel</button>' +
          '</div></div></div>';
      } else {
        html += '<div class="acct-pop-foot">' +
          '<button class="btn ghost acct-pop-signin-btn" type="button" data-acct-signin-start="1"' + (state.vaultBusy ? ' disabled' : '') + '>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
            'Sign in new account' +
          '</button>' +
        '</div>';
      }

      pop.innerHTML = html;
      if (state.acctInline && state.acctInline.mode === 'remove') {
        const cancelBtn = pop.querySelector('button[data-acct-inline-cancel]');
        if (cancelBtn) cancelBtn.focus();
      }
    }

    async function vaultPost(pathname, body) {
      const res = await fetch(pathname, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Agy-Local-Token': LOCAL_VAULT_TOKEN,
        },
        body: JSON.stringify(body || {}),
      });
      const out = await res.json().catch(() => ({}));
      return { ok: res.ok && out.ok !== false, status: res.status, data: out };
    }

    async function handleSaveAccount() {
      if (state.vaultBusy || !LOCAL_VAULT_TOKEN) return;
      state.vaultBusy = true;
      if (state.acctMenuOpen) renderAcctPopover();
      try {
        const res = await vaultPost('/api/accounts/save', {});
        if (!res.ok) {
          showToast(res.data?.error || 'Could not save current account.', { tone: 'bad', sticky: true });
          return;
        }
        const msg = res.data.keptNewer
          ? 'Kept newer saved credential for ' + res.data.email + '.'
          : 'Saved ' + res.data.email + ' to local Keychain.';
        showToast(msg, { tone: 'ok' });
        await fetchOverview();
        if (state.acctMenuOpen) {
          state.acctMenuKey = computeVaultMenuKey(state.overview?.vault);
          renderAcctPopover();
        }
      } catch {
        showToast('Could not reach the panel.', { tone: 'bad', sticky: true });
      } finally {
        state.vaultBusy = false;
        if (state.acctMenuOpen) renderAcctPopover();
      }
    }

    async function executeAccountSwitch(email, opts = {}) {
      if (!email || state.vaultBusy || !LOCAL_VAULT_TOKEN) return;
      state.vaultBusy = true;
      state.acctInline = null;
      $('btnAcctMenu').classList.add('switching');
      if (state.acctMenuOpen) renderAcctPopover();
      showToast((opts.isUndo ? 'Restoring ' : 'Switching to ') + email + '…', { sticky: true });
      try {
        const res = await vaultPost('/api/accounts/switch', { email, skipBackgroundRefresh: Boolean(opts.openSync) });
        if (!res.ok) {
          showToast(res.data?.error || 'Account switch failed.', { tone: 'bad', sticky: true });
          return;
        }
        closeAcctPopover(false);
        await fetchOverview();
        if (res.data.alreadyActive) {
          showToast(email + ' is already active.', { tone: 'ok' });
          return;
        }
        const suffix = res.data.refreshNeeded
          ? (opts.openSync ? ' (verified · quota syncs after restart)' : ' (verified · syncing quota…)')
          : (res.data.quotaRefreshed ? ' (verified · quota refreshed)' : ' (verified)');
        const toastOpts = { tone: 'ok', duration: 10000 };
        if (!opts.isUndo && res.data.canUndo && res.data.previousEmail) {
          toastOpts.action = {
            label: 'Undo',
            attr: 'data-undo-switch="' + esc(res.data.previousEmail) + '"',
          };
        }
        showToast('Switched to ' + res.data.email + suffix, toastOpts);
        if (opts.openSync && state.overview?.auth?.syncBridgeAvailable) {
          openSyncModal();
        }
      } catch {
        showToast('Could not reach the panel.', { tone: 'bad', sticky: true });
      } finally {
        state.vaultBusy = false;
        $('btnAcctMenu').classList.remove('switching');
        if (state.acctMenuOpen) renderAcctPopover();
      }
    }

    async function handleRemoveAccount(email) {
      if (!email || state.vaultBusy || !LOCAL_VAULT_TOKEN) return;
      state.vaultBusy = true;
      state.acctInline = null;
      if (state.acctMenuOpen) renderAcctPopover();
      try {
        const res = await vaultPost('/api/accounts/remove', { email });
        if (!res.ok) {
          showToast(res.data?.error || 'Could not remove saved account.', { tone: 'bad', sticky: true });
          return;
        }
        showToast('Removed saved copy for ' + res.data.email + ' (agy login unchanged).', { tone: 'ok' });
        await fetchOverview();
        if (state.acctMenuOpen) {
          state.acctMenuKey = computeVaultMenuKey(state.overview?.vault);
          renderAcctPopover();
        }
      } catch {
        showToast('Could not reach the panel.', { tone: 'bad', sticky: true });
      } finally {
        state.vaultBusy = false;
        if (state.acctMenuOpen) renderAcctPopover();
      }
    }

    async function handleSignInNewAccount() {
      if (state.vaultBusy || !LOCAL_VAULT_TOKEN) return;
      state.vaultBusy = true;
      state.acctSignInConfirm = false;
      if (state.acctMenuOpen) renderAcctPopover();
      try {
        const res = await vaultPost('/api/accounts/sign-in', { launchTerminal: true });
        if (!res.ok) {
          showToast(res.data?.error || 'Could not start sign-in.', { tone: 'bad', sticky: true });
          return;
        }
        closeAcctPopover(false);
        await fetchOverview();
        const savedNote = res.data.backedUpEmail ? 'Saved ' + res.data.backedUpEmail + ' to Keychain. ' : '';
        const nextNote = res.data.launchedTerminal
          ? 'Opened agy in a terminal — finish Google sign-in there, then click Save here.'
          : 'Active login cleared — run agy in a terminal to complete Google sign-in, then click Save here.';
        showToast(savedNote + nextNote, { tone: 'ok', duration: 10000 });
      } catch {
        showToast('Could not reach the panel.', { tone: 'bad', sticky: true });
      } finally {
        state.vaultBusy = false;
        if (state.acctMenuOpen) renderAcctPopover();
      }
    }

    $('btnAcctMenu').addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.acctMenuOpen) closeAcctPopover(false);
      else openAcctPopover();
    });

    $('quotaBody').addEventListener('click', (e) => {
      if (e.target.closest('button[data-open-acct-menu]')) {
        e.stopPropagation();
        openAcctPopover();
      }
    });

    $('acctPopover').addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.vaultBusy) return;
      if (e.target.closest('button[data-acct-save]')) {
        handleSaveAccount();
        return;
      }
      if (e.target.closest('button[data-acct-inline-cancel]')) {
        state.acctInline = null;
        renderAcctPopover();
        return;
      }
      if (e.target.closest('button[data-acct-signin-start]')) {
        state.acctInline = null;
        state.acctSignInConfirm = true;
        renderAcctPopover();
        return;
      }
      if (e.target.closest('button[data-acct-signin-cancel]')) {
        state.acctSignInConfirm = false;
        renderAcctPopover();
        return;
      }
      if (e.target.closest('button[data-acct-signin-confirm]')) {
        handleSignInNewAccount();
        return;
      }
      const swBtn = e.target.closest('button[data-acct-switch]');
      if (swBtn) {
        const email = swBtn.dataset.acctSwitch;
        state.acctSignInConfirm = false;
        const running = state.overview?.summary?.runningCount || 0;
        if (running > 0) {
          state.acctInline = (state.acctInline && state.acctInline.email === email && state.acctInline.mode === 'switch')
            ? null
            : { email, mode: 'switch' };
          renderAcctPopover();
        } else {
          executeAccountSwitch(email, { openSync: false });
        }
        return;
      }
      const swOnly = e.target.closest('button[data-acct-switch-only]');
      if (swOnly) {
        executeAccountSwitch(swOnly.dataset.acctSwitchOnly, { openSync: false });
        return;
      }
      const swSync = e.target.closest('button[data-acct-switch-sync]');
      if (swSync) {
        executeAccountSwitch(swSync.dataset.acctSwitchSync, { openSync: true });
        return;
      }
      const rmBtn = e.target.closest('button[data-acct-remove]');
      if (rmBtn) {
        const email = rmBtn.dataset.acctRemove;
        state.acctSignInConfirm = false;
        state.acctInline = (state.acctInline && state.acctInline.email === email && state.acctInline.mode === 'remove')
          ? null
          : { email, mode: 'remove' };
        renderAcctPopover();
        return;
      }
      const rmConfirm = e.target.closest('button[data-acct-remove-confirm]');
      if (rmConfirm) {
        handleRemoveAccount(rmConfirm.dataset.acctRemoveConfirm);
      }
    });

    document.addEventListener('click', (e) => {
      if (state.acctMenuOpen && !e.target.closest('#acctMenuWrap')) {
        closeAcctPopover(false);
      }
    });

    $('btnTheme').addEventListener('click', () => {
      state.theme = resolveTheme() === 'light' ? 'dark' : 'light';
      savePrefs();
      applyTheme();
      if (state.detail) renderDetail();
    });

    $('btnToastClose').addEventListener('click', hideToast);
    document.addEventListener('click', async (e) => {
      if (e.target.closest('button[data-reload-page]')) {
        location.reload();
        return;
      }
      const undoBtn = e.target.closest('button[data-undo-switch]');
      if (undoBtn) {
        const prevEmail = undoBtn.dataset.undoSwitch;
        if (prevEmail) executeAccountSwitch(prevEmail, { openSync: false, isUndo: true });
        return;
      }
      const btn = e.target.closest('button[data-copy-handoff]');
      if (!btn) return;
      if (await copyText(btn.dataset.copyHandoff || handoffCmd())) {
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1200);
      }
    });

    $('btnCloseDetail').addEventListener('click', closeDetail);
    $('btnRenameTitle').addEventListener('click', startRename);
    $('detailTitle').addEventListener('click', () => {
      if (canRenameSession(state.detail)) startRename();
    });
    $('btnRenameCancel').addEventListener('click', cancelRename);
    $('renameForm').addEventListener('submit', submitRename);
    $('renameInput').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        cancelRename();
      }
    });

    $('btnCopyResume').addEventListener('click', async () => {
      if (!state.detail?.resumeCommand) return;
      if (await copyText(state.detail.resumeCommand)) {
        $('btnCopyResumeLabel').textContent = 'Copied';
        setTimeout(() => { $('btnCopyResumeLabel').innerHTML = 'Copy<span class="copy-long"> resume command</span>'; }, 1200);
      }
    });

    $('detailChips').addEventListener('click', async (e) => {
      const el = e.target.closest('[data-copy]');
      if (!el || !(await copyText(el.dataset.copy))) return;
      el.classList.add('copied');
      setTimeout(() => el.classList.remove('copied'), 1000);
    });

    function formatQuotaRefreshError(reason) {
      const code = String(reason || '').toLowerCase();
      if (code === 'expired_token' || code === 'no_refresh_token' || code === 'still_expired') {
        return 'Sign-in expired — run agy or sign in again';
      }
      if (code === 'auth_failed') {
        return 'Auth failed — run agy or sign in again';
      }
      if (code === 'sync_in_progress') {
        return 'Account sync in progress — try again shortly';
      }
      if (code === 'superseded' || code === 'superseded_generation') {
        return 'Account changed — view refreshed';
      }
      if (code === 'no_token') {
        return 'Not signed in — run agy to sign in';
      }
      return 'Refresh failed (offline or network error)';
    }

    $('btnRefreshQuota').addEventListener('click', async () => {
      $('btnRefreshQuota').disabled = true;
      $('btnRefreshQuotaLabel').textContent = 'Refreshing…';
      try {
        const res = await fetch('/api/quota/refresh', { method: 'POST' });
        const data = await res.json().catch(() => null);
        if (!res.ok || (data && data.ok === false)) {
          const reason = data?.reason || data?.error || ('http_' + res.status);
          const isAuth = reason === 'expired_token' || reason === 'no_refresh_token' || reason === 'still_expired' || reason === 'auth_failed';
          state.quotaRefreshNotice = {
            text: formatQuotaRefreshError(reason),
            tone: isAuth ? 'bad' : 'warn',
            until: Date.now() + 8000,
          };
        } else {
          state.quotaRefreshNotice = null;
        }
        await fetchOverview();
      } catch {
        state.quotaRefreshNotice = {
          text: 'Could not reach the panel server',
          tone: 'bad',
          until: Date.now() + 8000,
        };
        if (state.overview) renderTopbar(state.overview.auth || {}, state.overview.quota || {}, state.overview.summary || {}, state.overview.vault);
      } finally {
        $('btnRefreshQuota').disabled = false;
        $('btnRefreshQuotaLabel').textContent = 'Refresh';
      }
    });

    $('btnSyncModal').addEventListener('click', openSyncModal);
    let pairTimer = null;
    function renderPairing(pair) {
      state.lanUrls = pair.urls || state.lanUrls;
      $('lanLinks').innerHTML = state.lanUrls.map((u, i) =>
        '<div class="lan-link"><code>' + esc(u) + '</code><button class="btn sm" data-lan="' + i + '">Copy</button></div>'
      ).join('') || '<div class="muted">No Wi-Fi/Ethernet or saved network address is up right now.</div>';
      $('pairCode').textContent = pair.code || '------';
      $('pairDevices').textContent = (pair.devices || 0) + ' phone(s) currently signed in.';
      clearInterval(pairTimer);
      const tick = () => {
        const left = Math.max(0, Math.round(((pair.expiresAt || 0) - Date.now()) / 1000));
        $('pairExpiry').textContent = left > 0
          ? 'Valid for ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + ' · one use'
          : 'Expired. Get a new code.';
        if (left === 0) clearInterval(pairTimer);
      };
      tick();
      pairTimer = setInterval(tick, 1000);
    }
    async function requestPairCode() {
      try {
        const res = await fetch('/api/pair/code', { method: 'POST' });
        const pair = await res.json();
        if (res.ok) renderPairing(pair);
        else $('pairExpiry').textContent = pair.error || 'Could not get a code.';
      } catch {
        $('pairExpiry').textContent = 'Could not reach the panel.';
      }
    }
    function closeLanModal() {
      clearInterval(pairTimer);
      $('lanModal').classList.remove('open');
    }
    $('btnPhone').addEventListener('click', () => {
      $('lanModal').classList.add('open');
      requestPairCode();
    });
    $('btnNewCode').addEventListener('click', requestPairCode);
    $('btnRevokeDevices').addEventListener('click', async () => {
      try {
        const res = await fetch('/api/pair/revoke', { method: 'POST' });
        if (res.ok) $('pairDevices').textContent = 'All phones signed out.';
      } catch {}
    });
    $('lanLinks').addEventListener('click', async (e) => {
      const btn = e.target.closest('button[data-lan]');
      if (!btn || !(await copyText(state.lanUrls[Number(btn.dataset.lan)]))) return;
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1200);
    });
    $('btnLanClose').addEventListener('click', closeLanModal);
    $('btnDriftSync').addEventListener('click', openSyncModal);
    $('btnSyncCancel').addEventListener('click', () => $('syncModal').classList.remove('open'));
    $('btnSyncConfirm').addEventListener('click', async () => {
      $('btnSyncConfirm').disabled = true;
      $('syncExecStatus').innerHTML = '<span class="pill info">Running sync…</span>';
      try {
        const res = await fetch('/api/sync/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ confirm: true }),
        });
        const out = await res.json();
        if (out.ok) {
          $('syncExecStatus').innerHTML = '<span class="pill ok">Sync completed</span>';
          $('syncRawOutput').textContent = out.output || 'Sync finished.';
          await fetchOverview();
          if (!opsState().deleteAvailable) {
            $('syncExecStatus').innerHTML =
              '<span class="pill ok">Sync completed</span>' +
              '<div class="handoff"><span>Restarted agy windows rotated their local API ports, so permanent delete needs a fresh connection.</span> ' +
              handoffHtml() + '</div>';
          }
        } else {
          $('syncExecStatus').innerHTML = '<span class="pill bad">' + esc(out.error || 'Sync failed') + '</span>';
          if (out.output) $('syncRawOutput').textContent = out.output;
          $('btnSyncConfirm').disabled = false;
        }
      } catch (err) {
        $('syncExecStatus').innerHTML = '<span class="pill bad">' + esc(err.message) + '</span>';
        $('btnSyncConfirm').disabled = false;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.target.closest?.('input, select, textarea')) return;
      if (e.key === 'Escape') {
        if ($('deleteModal').classList.contains('open')) closeDeleteModal();
        else if ($('lanModal').classList.contains('open')) closeLanModal();
        else if ($('syncModal').classList.contains('open')) $('syncModal').classList.remove('open');
        else if (state.acctMenuOpen && (state.acctInline || state.acctSignInConfirm)) {
          state.acctInline = null;
          state.acctSignInConfirm = false;
          renderAcctPopover();
        }
        else if (state.acctMenuOpen) closeAcctPopover(true);
        else if (state.selectedId) closeDetail();
        else if (state.selectMode || state.checkedIds.size > 0) clearSelection();
        return;
      }
      if (!state.selectedId || $('deleteModal').classList.contains('open') || $('syncModal').classList.contains('open') || $('lanModal').classList.contains('open')) return;
      if (e.key === 'F2' && canRenameSession(state.detail)) {
        e.preventDefault();
        startRename();
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        moveSelection(e.key === 'ArrowDown' ? 1 : -1);
      }
    });

    let resizeTimer = null;
    function syncVisualViewport() {
      const vv = window.visualViewport;
      if (!vv) return;
      document.documentElement.style.setProperty('--vv-h', Math.round(vv.height) + 'px');
      document.documentElement.style.setProperty('--vv-top', Math.round(vv.offsetTop) + 'px');
    }
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncVisualViewport);
      window.visualViewport.addEventListener('scroll', syncVisualViewport);
      syncVisualViewport();
    }
    window.addEventListener('resize', () => {
      syncVisualViewport();
      syncRangeThumb(true);
      if (state.acctMenuOpen) positionAcctPopover();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        syncRangeThumb(true);
        if (state.acctMenuOpen) positionAcctPopover();
        if (state.detail && $('drawer').classList.contains('open')) {
          drawTurnChart(state.detail);
        }
      }, 150);
    });

    // ---------- Automatic live sync, wake recovery & UI reload ----------

    const SSE_STALE_MS = 45000;
    const FALLBACK_POLL_MS = 5000;
    let sse = null;
    let sseConnectedOnce = false;
    let lastSseAt = 0;
    let lastSyncedAt = 0;
    let fallbackPollTimer = null;
    let currentUiHash = null;
    let reloadPromptedHash = null;

    function setConn(kind, label) {
      $('connState').innerHTML = '<span class="dot ' + kind + '"></span>' + label;
    }

    function updateConnTitle() {
      const synced = lastSyncedAt ? 'Last synced ' + fmtRel(lastSyncedAt) + ' · ' : '';
      $('connState').title = synced + 'Click to sync now';
    }

    function handleUiHash(hash) {
      if (!hash || typeof hash !== 'string') return;
      if (!currentUiHash) {
        currentUiHash = hash;
        return;
      }
      if (hash === currentUiHash || reloadPromptedHash === hash) return;
      reloadPromptedHash = hash;
      showToast('Panel updated. Refresh the page whenever you are ready.', {
        tone: 'warn',
        action: { label: 'Refresh', attr: 'data-reload-page="1"' },
        sticky: true,
      });
    }

    function stopFallbackPoll() {
      if (fallbackPollTimer) {
        clearInterval(fallbackPollTimer);
        fallbackPollTimer = null;
      }
    }

    function startFallbackPoll() {
      if (fallbackPollTimer) return;
      fallbackPollTimer = setInterval(() => {
        if (!document.hidden) fetchOverview();
      }, FALLBACK_POLL_MS);
    }

    function isSseStale() {
      return !sse || sse.readyState === EventSource.CLOSED || (lastSseAt > 0 && Date.now() - lastSseAt > SSE_STALE_MS);
    }

    function connectSse() {
      if (sse) {
        try { sse.close(); } catch {}
      }
      const es = new EventSource('/api/events');
      sse = es;
      es.onopen = () => {
        if (sse !== es) return;
        const reconnected = sseConnectedOnce;
        sseConnectedOnce = true;
        lastSseAt = Date.now();
        stopFallbackPoll();
        setConn('live', 'Live');
        updateConnTitle();
        if (reconnected) fetchOverview();
      };
      es.addEventListener('ready', (ev) => {
        if (sse !== es) return;
        lastSseAt = Date.now();
        try {
          const data = JSON.parse(ev.data || '{}');
          handleUiHash(data.uiHash);
        } catch {}
      });
      es.addEventListener('ping', () => {
        if (sse !== es) return;
        lastSseAt = Date.now();
        updateConnTitle();
      });
      es.addEventListener('changed', () => {
        if (sse !== es) return;
        lastSseAt = Date.now();
        fetchOverview();
      });
      es.onerror = () => {
        if (sse !== es) return;
        setConn('warn', 'Reconnecting');
        startFallbackPoll();
      };
    }

    async function syncNow(forceReconnect = false) {
      if (forceReconnect || isSseStale()) connectSse();
      setConn('live', 'Syncing…');
      await fetchOverview();
      if (sse && sse.readyState === EventSource.OPEN) {
        setConn('live', 'Live');
      } else {
        setConn('warn', 'Reconnecting');
      }
      updateConnTitle();
    }

    $('connState').addEventListener('click', () => syncNow(true));

    // Recover silently stalled mobile/Safari EventSource on tab wake, focus, or network return.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) return;
      if (isSseStale()) connectSse();
      if (Date.now() - lastSyncedAt > 1500) fetchOverview();
    });
    window.addEventListener('online', () => syncNow(true));
    window.addEventListener('focus', () => {
      if (!document.hidden && Date.now() - lastSyncedAt > 5000) fetchOverview();
    });

    // Heartbeat watchdog: rebuild SSE if no ping/event arrived within SSE_STALE_MS.
    setInterval(() => {
      if (!document.hidden && sse && lastSseAt > 0 && Date.now() - lastSseAt > SSE_STALE_MS) {
        setConn('warn', 'Reconnecting');
        connectSse();
        fetchOverview();
      }
    }, 15000);

    // Keep relative times ("4m ago") honest while no SSE change arrives; skipped while the tab is hidden.
    setInterval(() => {
      if (!document.hidden && state.overview) {
        renderOverview(state.overview);
        updateConnTitle();
      }
    }, 60000);

    fetchOverview();
    connectSse();
  </script>
</body>
</html>`;
}

// Shown to other devices that are not paired yet: enter the 6-digit code from `/check lan`.
function renderPairingHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="theme-color" content="#0b0d13" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="agy-check" />
  <title>agy-check · Pair this device</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #0b0d13;
      --surface: rgba(20, 23, 33, 0.92);
      --border: rgba(255, 255, 255, 0.08);
      --border-top: rgba(255, 255, 255, 0.14);
      --border-strong: rgba(255, 255, 255, 0.16);
      --text: #eef1f7;
      --text-2: #bcc4d4;
      --muted: #8a94a8;
      --code-bg: #242a3b;
      --accent: #7c9cff;
      --accent-fg: #0b0d13;
      --accent-soft: rgba(124, 156, 255, 0.14);
      --accent-border: rgba(124, 156, 255, 0.40);
      --grad-accent: linear-gradient(90deg, #638cff 0%, #38bdf8 100%);
      --red: #fb7185;
      --shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 2px 4px rgba(0, 0, 0, 0.35), 0 24px 56px -20px rgba(0, 0, 0, 0.72);
      --glow-1: rgba(110, 148, 255, 0.13);
      --glow-2: rgba(56, 189, 248, 0.065);
      --glow-3: rgba(110, 148, 255, 0.018);
    }
    @media (prefers-color-scheme: light) {
      :root {
        color-scheme: light;
        --bg: #f2f5fb;
        --surface: rgba(255, 255, 255, 0.95);
        --border: rgba(15, 23, 42, 0.09);
        --border-top: #ffffff;
        --border-strong: rgba(15, 23, 42, 0.16);
        --text: #0f172a;
        --text-2: #3b475c;
        --muted: #5b677c;
        --code-bg: #e7edf7;
        --accent: #3b66f5;
        --accent-fg: #ffffff;
        --accent-soft: rgba(59, 102, 245, 0.12);
        --accent-border: rgba(59, 102, 245, 0.34);
        --grad-accent: linear-gradient(90deg, #3b66f5 0%, #0ea5e9 100%);
        --red: #dc2626;
        --shadow: inset 0 1px 0 #ffffff, 0 2px 6px rgba(15, 23, 42, 0.05), 0 20px 44px -16px rgba(59, 102, 245, 0.16);
        --glow-1: rgba(59, 102, 245, 0.095);
        --glow-2: rgba(14, 165, 233, 0.05);
        --glow-3: rgba(59, 102, 245, 0.014);
      }
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      min-height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", Roboto, sans-serif;
      font-size: 15px;
      -webkit-font-smoothing: antialiased;
    }
    .logo {
      width: 48px;
      height: 48px;
      margin-bottom: 20px;
      border-radius: 14px;
      display: grid;
      place-items: center;
      color: var(--accent);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
    }
    .logo svg { width: 26px; height: 26px; }
    h1 { margin: 0 0 10px; font-size: 25px; font-weight: 700; letter-spacing: -0.02em; }
    p { margin: 0 0 24px; color: var(--text-2); font-size: 15px; line-height: 1.55; }
    code { font-family: "SF Mono", ui-monospace, Menlo, monospace; font-size: 13.5px; padding: 2px 6px; border-radius: 6px; background: var(--code-bg); color: var(--text); white-space: nowrap; }
    input {
      width: 100%;
      height: 58px;
      border-radius: 12px;
      border: 1px solid var(--border-strong);
      background: var(--bg);
      color: var(--text);
      font-size: 28px;
      letter-spacing: 0.4em;
      text-indent: 0.4em;
      text-align: center;
      font-variant-numeric: tabular-nums;
      outline: none;
      transition: border-color 0.16s, box-shadow 0.16s;
    }
    input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    button {
      width: 100%;
      height: 52px;
      margin-top: 14px;
      border: 0;
      border-radius: 12px;
      background: var(--grad-accent);
      color: var(--accent-fg);
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 6px 18px -6px var(--accent-border);
      transition: filter 0.16s, transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
    }
    button:hover:not(:disabled) { filter: brightness(1.06); }
    button:active:not(:disabled) { transform: scale(0.98); }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
    .msg { min-height: 22px; margin-top: 14px; font-size: 14px; color: var(--red); text-align: center; }
    .foot { margin-top: 28px; font-size: 13px; color: var(--muted); text-align: center; }
    body {
      padding: calc(48px + env(safe-area-inset-top)) 16px calc(32px + env(safe-area-inset-bottom));
      background-color: var(--bg);
      background-image:
        radial-gradient(ellipse 120% 100% at 50% 0%, var(--glow-1) 0%, var(--glow-2) 36%, var(--glow-3) 66%, transparent 100%);
      background-repeat: no-repeat;
      background-size: 100% 440px;
    }
    main {
      width: min(410px, 100%);
      margin: 0 auto;
      padding: 30px 26px 26px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-top-color: var(--border-top);
      border-radius: 18px;
      box-shadow: var(--shadow);
    }
    button:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <div class="logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4.5-6"/></svg></div>
    <h1>Pair this device</h1>
    <p>On the computer running agy, type <code>/check lan</code> (or open the panel and tap <b>Phone</b>), then enter the 6-digit code shown there.</p>
    <form id="pairForm" autocomplete="off">
      <input id="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" placeholder="000000" aria-label="Pairing code" autofocus />
      <button id="pairBtn" type="submit">Pair</button>
    </form>
    <div id="msg" class="msg" role="status"></div>
    <div class="foot">A paired device stays signed in for 30 days.</div>
  </main>
  <script>
    const form = document.getElementById('pairForm');
    const input = document.getElementById('code');
    const msg = document.getElementById('msg');
    const btn = document.getElementById('pairBtn');
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\\D/g, '').slice(0, 6);
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (input.value.length !== 6) {
        msg.textContent = 'Enter the 6-digit code.';
        return;
      }
      btn.disabled = true;
      msg.textContent = '';
      try {
        const res = await fetch('/api/pair', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: input.value }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          location.replace('/');
          return;
        }
        msg.textContent = data.error || 'Pairing failed.';
      } catch {
        msg.textContent = 'Cannot reach the panel.';
      }
      btn.disabled = false;
      input.select();
    });
  </script>
</body>
</html>`;
}

module.exports = {
  renderPanelHtml,
  renderPairingHtml,
};
