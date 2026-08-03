// ============================================================
// 知識圖譜的 HTML 外殼與控制項
//
// 分工：rail 是宣告式 HTML（每次重繪重出，免費繼承 app 的 CSS），
//       stage 是命令式 SVG（由 kbGraph.js 領養，不隨重繪重建）。
// 控制項一律不呼叫 rerender() —— 為了一個核取方塊重繪整頁太浪費，
// 它們改 module-level 的 uiState 後直接對活著的 instance 做 class 切換。
// ============================================================
import { register, icon, esc } from '../dom.js';
import { graphAction, DEFAULT_LAYERS } from './kbGraph.js';
import { CARDS, DIMS, REL_LABEL } from '../lib/kbQuery.js';

const LAYER_ORDER = ['module', 'member', 'endpoint', 'causal', 'depends', 'hierarchy', 'related', 'mention'];

function dimLegend() {
  const n = (t) => CARDS.filter((c) => c.type === t).length;
  return DIMS.map((d) => `
    <div class="kbg-leg__row" title="${esc(d.desc)}">
      <span class="kbg-leg__sw kbg-leg__sw--${d.type}"></span>
      <span class="kbg-leg__lbl">${d.zh} <span class="muted">${d.d}</span></span>
      <span class="kbg-leg__n">${n(d.type)}</span>
    </div>`).join('');
}

function layerChips(key) {
  return LAYER_ORDER.map((rel) => {
    const on = DEFAULT_LAYERS.includes(rel);
    return `<button class="kbg-chip ${on ? 'on' : ''} kbg-chip--${rel}"
      data-action="kbg-layer" data-key="${key}" data-rel="${rel}"
      title="切換「${esc(REL_LABEL[rel])}」關係的顯示">${esc(REL_LABEL[rel])}</button>`;
  }).join('');
}

// opts: { key, scope:'all'|'ego'|'plane', root, depth, height, rail }
export function renderGraphHost(opts = {}) {
  const {
    key = 'global', scope = 'all', root = '', depth = 1,
    height = 560, rail = true,
  } = opts;

  const railHtml = rail ? `
    <aside class="kbg__rail" data-kbg-rail>
      <div class="kbg-leg">
        <div class="kbg-leg__head">維度</div>
        ${dimLegend()}
      </div>
      <div class="kbg-leg">
        <div class="kbg-leg__head">關係</div>
        <div class="kbg-chips">${layerChips(key)}</div>
      </div>
      <div class="kbg-ctrls">
        <button class="kbg-chip on" data-action="kbg-band" data-key="${key}"
          title="弱的維度重力：把體往上拉、點往下沉，關掉就是純自由浮動">維度分層</button>
        <button class="kbg-chip" data-action="kbg-labels" data-key="${key}">標籤：自動</button>
        <button class="kbg-chip" data-action="kbg-reset" data-key="${key}" title="清除拖曳位移並重跑佈局">重排</button>
      </div>
      <div class="kbg-detail" data-kbg-detail></div>
    </aside>` : '';

  return `
  <div class="kbg ${rail ? '' : 'kbg--bare'}" data-kbg
       data-kbg-key="${esc(key)}" data-kbg-scope="${esc(scope)}"
       data-kbg-root="${esc(root)}" data-kbg-depth="${depth}" data-kbg-height="${height}">
    <div class="kbg__boot" style="height:${height}px">圖譜載入中…</div>
    ${railHtml}
    <div class="kbg__zoom">
      <button class="kbg-zbtn" data-action="kbg-zoom-in" data-key="${key}" title="放大">+</button>
      <button class="kbg-zbtn" data-action="kbg-zoom-out" data-key="${key}" title="縮小">−</button>
      <button class="kbg-zbtn" data-action="kbg-fit" data-key="${key}" title="置中">${icon('target')}</button>
    </div>
  </div>`;
}

register({
  'kbg-zoom-in': (ds, e) => graphAction(ds.key, 'zoom-in', ds, e),
  'kbg-zoom-out': (ds, e) => graphAction(ds.key, 'zoom-out', ds, e),
  'kbg-fit': (ds, e) => graphAction(ds.key, 'fit', ds, e),
  'kbg-reset': (ds, e) => graphAction(ds.key, 'reset', ds, e),
  'kbg-band': (ds, e) => graphAction(ds.key, 'band', ds, e),
  'kbg-labels': (ds, e) => graphAction(ds.key, 'labels', ds, e),
  'kbg-layer': (ds, e) => graphAction(ds.key, 'layer', ds, e),
  'kbg-select': (ds, e) => graphAction(ds.key, 'select', ds, e),
});
