import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { renderPanelHtml, renderPairingHtml } = require('../../runtime/panel-ui.js');

const CJK_RE = /[\u3400-\u9fff\uf900-\ufaff]/;

describe('panel UI session ops', () => {
  test('panel HTML stays strictly English and inline script parses cleanly', () => {
    const html = renderPanelHtml();
    assert.equal(CJK_RE.test(html), false, 'Panel HTML must contain no CJK characters');
    const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
    assert.ok(scriptMatch, 'inline script exists');
    new Function(scriptMatch[1]);

    const pairHtml = renderPairingHtml();
    assert.equal(CJK_RE.test(pairHtml), false, 'Pairing HTML must contain no CJK characters');
  });

  test('renders archive, delete, bulk selection, show-archived, and confirmation modal controls', () => {
    const html = renderPanelHtml();
    const requiredIds = [
      'btnToggleArchived',
      'btnSelectMode',
      'selectAll',
      'btnArchiveDetail',
      'btnArchiveDetailLabel',
      'detailDeleteWrap',
      'btnDeleteDetail',
      'detailOpsNote',
      'bulkBar',
      'bulkCount',
      'btnBulkSelectAll',
      'btnBulkArchive',
      'btnBulkUnarchive',
      'bulkDeleteWrap',
      'btnBulkDelete',
      'btnBulkClear',
      'opToast',
      'opToastBody',
      'btnToastClose',
      'deleteModal',
      'deleteModalTitle',
      'deleteWarn',
      'deleteList',
      'deleteConfirmWrap',
      'deleteConfirmInput',
      'deleteCloseRow',
      'deleteCloseCheck',
      'deleteStatus',
      'deleteHandoff',
      'deleteResults',
      'btnDeleteCancel',
      'btnDeleteConfirm',
    ];
    for (const id of requiredIds) {
      assert.ok(html.includes(`id="${id}"`), `missing element #${id}`);
    }
    assert.ok(html.includes('SESSION_COLS = 11'), 'table column count includes checkbox column');
    assert.ok(html.includes('/api/sessions/archive'), 'archive endpoint wired');
    assert.ok(html.includes('/api/sessions/delete'), 'delete endpoint wired');
    assert.ok(html.includes("confirm: 'DELETE'"), 'typed DELETE confirmation wired');
    assert.ok(html.includes('agy-check panel handoff'), 'handoff command present');
    // Mobile CSS regression guards (verified against 390px/375px phone viewports)
    assert.ok(html.includes('#sessTable, #sessTable.select-mode, #sessTable:not(.select-mode) { min-width: 0; }'), 'mobile min-width overrides both select modes');
    assert.ok(html.includes('#sessTable.hide-cost #sessionsBody > tr[data-id] > td.c-cost { display: none; }'), 'mobile hide-cost hides cost cell');
    assert.ok(html.includes('#sessionsBody > tr.checked:not(.selected) > td,'), 'mobile clears checked cell background');
    assert.ok(html.includes('syncVisualViewport'), 'visualViewport modal sizing wired for iOS keyboard');
    assert.ok(html.includes('id="btnTheme"'), 'light/dark theme toggle button present');
    assert.ok(html.includes(':root[data-theme="light"]'), 'light theme CSS tokens present');
    assert.ok(html.includes('prefers-color-scheme: light'), 'system light preference supported');
    assert.ok(renderPairingHtml().includes('prefers-color-scheme: light'), 'pairing screen supports light and dark modes');
  });

  test('renders dual-view usage heatmap card, metric ramps, and interactive controls', () => {
    const html = renderPanelHtml();
    const requiredIds = [
      'heatmapCard',
      'hmViewSeg',
      'hmMetricSeg',
      'hmSub',
      'heatmapBody',
    ];
    for (const id of requiredIds) {
      assert.ok(html.includes(`id="${id}"`), `missing heatmap element #${id}`);
    }
    assert.ok(html.includes('data-metric="tokens"'), 'defaults heatmap metric to tokens');
    assert.ok(html.includes('--hm-tok-4:'), 'token ramp CSS custom properties present');
    assert.ok(html.includes('--hm-cost-4:'), 'cost ramp CSS custom properties present');
    assert.ok(html.includes('--hm-turn-4:'), 'turns ramp CSS custom properties present');
    assert.ok(html.includes('function hmBuildScale('), 'quantile and log1p heatmap scale helper present');
    assert.ok(html.includes('function hmSplitModelLabel('), 'model reasoning-tier split helper present');
    assert.ok(html.includes('s.match(/^(.*?)\\s*\\(([A-Za-z0-9]{1,3})\\)$/)'), 'tier split regex properly escaped in template output');
    assert.ok(html.includes('hm-week-bars'), 'aligned weekly-total bar strip present');
    assert.ok(html.includes('id="hmProviderFilter"'), 'persistent provider chip-select present');
    assert.ok(html.includes('aria-controls="heatmapBody"'), 'view tabs wire aria-controls to heatmapBody');
    assert.ok(html.includes('data-hm-idx="'), 'roving tabindex indices present on calendar tiles');
    assert.ok(html.includes('function positionAcctPopover('), 'account popover viewport clamping present');
    assert.ok(html.includes('.kpi-sub .nw { white-space: normal; }'), 'mobile KPI subtext allows safe wrapping on compact phones');
    assert.ok(html.includes('@media (max-width: 460px)'), 'compact phone full-width filter stacking rule present');
    assert.ok(html.includes('function renderHeatmap('), 'client renderHeatmap renderer present');
    assert.ok(html.includes('function hmRenderInspectorHtml('), 'live hover/pin inspector renderer present');
    assert.ok(html.includes('table class="hm-matrix"'), 'model x account matrix view present');
  });
});
