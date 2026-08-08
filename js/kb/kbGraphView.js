// ============================================================
// 知識圖譜的 HTML 外殼與控制項
//
// 分工：rail 是宣告式 HTML（每次重繪重出，免費繼承 app 的 CSS），
//       stage 是命令式 SVG（由 kbGraph.js 領養，不隨重繪重建）。
// 控制項一律不呼叫 rerender() —— 為了一個核取方塊重繪整頁太浪費，
// 它們改 module-level 的 uiState 後直接對活著的 instance 做 class 切換。
// ============================================================
import { register, icon, esc } from '../dom.js';
import {
  graphAction, DEFAULT_LAYERS, modeOf, railModeOf, RAIL_MODES, expandedOf, focusOf,
} from './kbGraph.js';
import { atlasStateOf, LAYOUTS, YAXES } from './kbAtlas.js';
import { GROUPS, ROOT_GROUPS, isExpandable } from './kbGroups.js';
import { PLANES, LINES, BODIES, PLANE_COLOR } from './kbRelational.js';
import { CARDS, DIMS, REL_LABEL, RELATION_TYPE_LABEL, shortLabel } from '../lib/kbQuery.js';

const LAYER_ORDER = ['module', 'member', 'endpoint', 'causal', 'depends', 'hierarchy', 'related', 'mention'];
// 群組模式下 module / member / endpoint / adjacent / related 都變成外框了，
// 留在清單上只會讓人以為關掉會有反應。剩下的才是點與點之間真正的關係。
const GROUP_LAYERS = ['causal', 'depends', 'hierarchy', 'mention'];

function dimLegend() {
  const n = (t) => CARDS.filter((c) => c.type === t).length;
  return DIMS.map((d) => `
    <div class="kbg-leg__row" title="${esc(d.desc)}">
      <span class="kbg-leg__sw kbg-leg__sw--${d.type}"></span>
      <span class="kbg-leg__lbl">${d.zh} <span class="muted">${d.d}</span></span>
      <span class="kbg-leg__n">${n(d.type)}</span>
    </div>`).join('');
}

function layerChips(key, order) {
  return order.map((rel) => {
    const on = DEFAULT_LAYERS.includes(rel);
    return `<button class="kbg-chip ${on ? 'on' : ''} kbg-chip--${rel}"
      data-action="kbg-layer" data-key="${key}" data-rel="${rel}"
      title="切換「${esc(REL_LABEL[rel])}」關係的顯示">${esc(REL_LABEL[rel])}</button>`;
  }).join('');
}

// ---------- 群組模式的巢狀清單 ----------
// 一律輸出全部層級，收合的用 class 藏起來（見 kbGraph.js 的 syncTreeDom）。
// 這樣展開狀態只存在 module-level，重繪與即時切換兩條路徑讀的是同一份資料。
function treeRow(key, g, exp, foc, depth, chain) {
  // 同一個容器會出現在多條路徑上（F03 同時掛在 B01 和 B99 底下）。
  // 展開狀態依 id 共用是對的 —— 圖上只有一個 F03 外框。但「這一列看不看得見」
  // 必須依這條路徑判斷：祖先鏈上每一環都展開了才顯示，否則展開 B01 會讓
  // B99 底下那份 F03 也跟著冒出來。chain 存的就是這條祖先鏈。
  const open = exp.has(g.id);
  const shown = chain.every((id) => exp.has(id));
  const kids = g.childIds.map((id) => GROUPS.get(id)).filter(Boolean);
  const meta = g.type === 'line'
    ? `${esc(RELATION_TYPE_LABEL[g.card.relation_type] || '線')} · ${g.points.length} 點`
    : `${kids.length} ${g.type === 'body' ? '面' : '線'} · ${g.points.length} 點`;
  // chain 要一起送出去：展開只該打開「這一條路徑」上的祖先。F03 同時掛在
  // B01 和 B99 底下，若改用 parentIds 把所有父項都展開，點 B01 底下的 F03
  // 會連帶把 B99 也撐開，收合時就收不乾淨。
  const caret = isExpandable(g.id)
    ? `<button class="kbg-tree__caret" data-action="kbg-expand" data-key="${key}"
         data-gid="${esc(g.id)}" data-chain="${esc(chain.join('/'))}"
         title="${open ? '收合' : '展開'}下一層" aria-label="展開">▸</button>`
    : '<span class="kbg-tree__caret kbg-tree__caret--leaf"></span>';

  return `
    <div class="kbg-tree__row kbg-tree__row--${g.type} ${open ? 'is-open' : ''} ${shown ? 'is-shown' : ''} ${g.id === foc ? 'is-focus' : ''}"
         data-gid="${esc(g.id)}" data-chain="${esc(chain.join('/'))}" style="--d:${depth}">
      ${caret}
      <button class="kbg-tree__btn" data-action="kbg-focus" data-key="${key}" data-gid="${esc(g.id)}"
              title="${esc(g.title)}">
        <span class="kbg-tree__num">${esc(g.num)}</span>
        <span class="kbg-tree__lbl">${esc(g.label)}</span>
        <span class="kbg-tree__meta">${meta}</span>
      </button>
    </div>
    ${kids.map((k) => treeRow(key, k, exp, foc, depth + 1, [...chain, g.id])).join('')}`;
}

function groupTree(key) {
  const exp = expandedOf(key);
  const foc = focusOf(key);
  return ROOT_GROUPS.map((g) => treeRow(key, g, exp, foc, 0, [])).join('');
}

// ---------- 關係圖模式的 rail ----------
// 面用顏色、線用邊樣式、體用視角，所以圖例要能對應到圖上的三種通道。
const LINE_KIND = {
  evolution: { zh: '演化', hint: '端點順序即時間軸，串成一條帶序號的鏈' },
  debate: { zh: '對立', hint: '端點互為對象，畫成完全圖、雙向箭頭' },
  analogy: { zh: '類比', hint: '端點互為對象，虛線、無方向' },
};

function relationalRail(key) {
  const planeRows = PLANES.map((p) => `
    <button class="kbg-leg__row kbg-leg__row--btn" data-action="kbg-pick" data-key="${key}"
            data-kind="plane" data-gid="${esc(p.id)}"
            title="${esc(p.title)}　點一下：成員點與它宣告的 ${p.childIds.length} 條線一起打亮">
      <span class="kbg-leg__sw kbg-leg__sw--f${PLANE_COLOR.get(p.id)}"></span>
      <span class="kbg-leg__lbl">${esc(p.num)} ${esc(p.label)}</span>
      <span class="kbg-leg__n">${p.points.length}</span>
    </button>`).join('');

  // 每一列自己帶線段樣本，不另外開型別小標 —— 五條線本來就少，
  // 三個小標多佔 70px 卻只是重複「這條是哪一型」，直接畫在列上更省也更好對照。
  const lineRows = Object.keys(LINE_KIND).flatMap((kind) => {
    const meta = LINE_KIND[kind];
    return LINES.filter((l) => l.card.relation_type === kind).map((l) => `
      <button class="kbg-leg__row kbg-leg__row--btn" data-action="kbg-pick" data-key="${key}"
              data-kind="line" data-gid="${esc(l.id)}"
              title="${esc(l.title)}　${esc(meta.zh)}：${esc(meta.hint)}">
        <span class="kbg-leg__spec kbg-leg__spec--${kind}"></span>
        <span class="kbg-leg__lbl">${esc(l.num)} ${esc(l.label)}</span>
        <span class="kbg-leg__n">${esc(meta.zh)} ${l.points.length}</span>
      </button>`);
  }).join('');

  return `
    <div class="kbg-leg">
      <div class="kbg-leg__head">體 3D　<span class="muted">＝視角</span></div>
      <div class="kbg-chips">
        ${BODIES.map((b) => `
          <button class="kbg-chip" data-action="kbg-body" data-key="${key}" data-gid="${esc(b.id)}"
            title="${esc(b.title)}">${esc(shortLabel(b.card))}<span class="muted"> ${b.points.length}</span></button>`).join('')}
      </div>
    </div>
    <div class="kbg-leg">
      <div class="kbg-leg__head">面 2D　<span class="muted">＝節點填色</span></div>
      ${planeRows}
    </div>
    <div class="kbg-leg">
      <div class="kbg-leg__head">線 1D　<span class="muted">＝邊</span></div>
      ${lineRows}
    </div>
    <div class="kbg-leg">
      <div class="kbg-leg__head">點與點的關係</div>
      <div class="kbg-chips">${layerChips(key, GROUP_LAYERS)}</div>
    </div>
    <div class="kbg-ctrls">
      <button class="kbg-chip on" data-action="kbg-cluster" data-key="${key}"
        title="讓同一個面的點互相靠攏，面才會像星座一樣浮現。關掉就是純自由浮動">依面聚攏</button>
      <button class="kbg-chip" data-action="kbg-labels" data-key="${key}">標籤：自動</button>
      <button class="kbg-chip" data-action="kbg-reset" data-key="${key}" title="清除拖曳位移並重跑佈局">重排</button>
    </div>`;
}

// ---------- 圖冊模式的側欄 ----------
// 所有 on 狀態一律讀 atlasStateOf(key) 的即時值，不從預設常數推。
// 這個 rail 每次 rerender 都會重出，用常數算的話（如 layerChips 的做法）
// 外觀會被重置回預設，跟實際狀態不符。
function atlasRail(key) {
  const st = atlasStateOf(key);

  const layoutBtns = LAYOUTS.map((l) => `
    <button class="kbg-sub__btn ${st.layout === l.id ? 'on' : ''}"
      data-action="kbg-atlas-layout" data-key="${key}" data-layout="${l.id}"
      title="${esc(l.title)}">${esc(l.label)}</button>`).join('');

  const yOpts = YAXES.map((y) => `
    <option value="${y.id}" ${st.yaxis === y.id ? 'selected' : ''}>y = ${esc(y.label)}</option>`).join('');

  const layerBtn = (k, label, title) => `
    <button class="kbg-chip ${st.show[k] ? 'on' : ''}"
      data-action="kbg-atlas-layer" data-key="${key}" data-layer="${k}"
      title="${esc(title)}">${esc(label)}</button>`;

  const filterBtn = (k, label, title) => `
    <button class="kbg-chip ${st.f[k] ? 'on' : ''}"
      data-action="kbg-atlas-filter" data-key="${key}" data-filter="${k}"
      title="${esc(title)}">${esc(label)}</button>`;

  return `
    <div class="kbg-leg">
      <div class="kbg-leg__head">點的排法　<span class="muted">x 軸永遠是面</span></div>
      <div class="kbg-sub">${layoutBtns}</div>
      <select class="kbg-atlas-y ${st.layout === 'coord' ? '' : 'is-hidden'}"
        data-action="kbg-atlas-y" data-key="${key}" data-kba-yaxis
        title="座標排法的 y 軸綁哪個真實欄位">${yOpts}</select>
    </div>
    <div class="kbg-leg">
      <div class="kbg-leg__head">層</div>
      <div class="kbg-chips">
        ${layerBtn('b', '體帶', '上方跨欄的橫桿：一個體涵蓋哪幾個面')}
        ${layerBtn('l', '線帶', '下方欄間的弧：一條線把哪兩個面縫在一起')}
        ${layerBtn('e', '點層連線', '聚焦時才畫的點對點關係與跨面引用')}
      </div>
    </div>
    <div class="kbg-leg">
      <div class="kbg-leg__head">篩選</div>
      <div class="kbg-chips">
        ${filterBtn('sf', '安全', '只留下帶 safety 標籤的點')}
        ${filterBtn('orph', '孤立', '只留下外連度為 0 的點')}
        ${filterBtn('wip', 'wip', '只留下尚未穩定的點')}
      </div>
    </div>
    <div class="kbg-leg">
      <div class="kbg-leg__head">筆觸</div>
      <div class="kbg-leg__row"><span class="kbg-leg__sw kbg-leg__sw--kba-body"></span>
        <span class="kbg-leg__lbl">體 · 跨欄橫桿</span></div>
      <div class="kbg-leg__row"><span class="kbg-leg__sw kbg-leg__sw--kba-line"></span>
        <span class="kbg-leg__lbl">線 · 欄間的弧</span></div>
      <div class="kbg-leg__row"><span class="kbg-leg__sw kbg-leg__sw--kba-xref"></span>
        <span class="kbg-leg__lbl">跨面引用</span></div>
      <div class="kbg-leg__row"><span class="kbg-leg__sw kbg-leg__sw--kba-veto"></span>
        <span class="kbg-leg__lbl">安全維度 · 否決權</span></div>
    </div>
    <div class="kbg-ctrls">
      <button class="kbg-chip" data-action="kbg-atlas-clear" data-key="${key}"
        title="取消釘選的焦點">清除聚焦</button>
    </div>`;
}

// opts: { key, scope:'all'|'ego'|'plane', root, depth, height, rail }
export function renderGraphHost(opts = {}) {
  const {
    key = 'global', scope = 'all', root = '', depth = 1,
    height = 560, rail = true, fill = false,
  } = opts;

  // 有側欄時模式必須落在看得見的頁籤上（RAIL_MODES）；沒有側欄的卡片頁維持原樣，
  // 它那張 ego 圖用的就是已經不出現在頁籤列上的總覽。
  const mode = rail ? railModeOf(key) : modeOf(key);

  // 圖冊需要側欄（排法 / 篩選 / 詳情都在那）與足夠的高度（上下兩條帶加欄頭就要 238px）。
  // 卡片頁的 ego 圖是 rail:false + 260px，兩個條件都不成立，所以那顆按鈕根本不長出來。
  const atlasOk = rail && (fill || height >= 560);
  const tab = (m) => RAIL_MODES.includes(m) && (m !== 'atlas' || atlasOk);

  // 各套 rail 都輸出，用 data-kbg-mode 切換顯示哪一套 —— 切模式不必 rerender()。
  const railHtml = rail ? `
    <aside class="kbg__rail" data-kbg-rail>
      <div class="kbg-modes" role="tablist">
        ${tab('overview') ? `<button class="kbg-mode ${mode === 'overview' ? 'on' : ''}"
          data-action="kbg-mode" data-key="${key}" data-mode="overview"
          title="全部 27 張卡片都是節點，看它們彼此怎麼連">總覽</button>` : ''}
        ${tab('group') ? `<button class="kbg-mode ${mode === 'group' ? 'on' : ''}"
          data-action="kbg-mode" data-key="${key}" data-mode="group"
          title="只有點是節點，線 / 面 / 體 變成把點圈起來的容器">群組</button>` : ''}
        ${tab('relational') ? `<button class="kbg-mode ${mode === 'relational' ? 'on' : ''}"
          data-action="kbg-mode" data-key="${key}" data-mode="relational"
          title="不畫容器也不加節點：線還原成邊、面變成節點填色、體變成視角">關係</button>` : ''}
        ${tab('atlas') ? `<button class="kbg-mode ${mode === 'atlas' ? 'on' : ''}"
          data-action="kbg-mode" data-key="${key}" data-mode="atlas"
          title="不是力導向圖：版面本身就是語意。面是欄、體是上方橫桿、線是下方的弧，位置可重現">圖冊</button>` : ''}
      </div>

      ${tab('overview') ? `<div class="kbg-only-overview">
        <div class="kbg-leg">
          <div class="kbg-leg__head">維度</div>
          ${dimLegend()}
        </div>
        <div class="kbg-leg">
          <div class="kbg-leg__head">關係</div>
          <div class="kbg-chips">${layerChips(key, LAYER_ORDER)}</div>
        </div>
        <div class="kbg-ctrls">
          <button class="kbg-chip on" data-action="kbg-band" data-key="${key}"
            title="弱的維度重力：把體往上拉、點往下沉，關掉就是純自由浮動">維度分層</button>
          <button class="kbg-chip" data-action="kbg-labels" data-key="${key}">標籤：自動</button>
          <button class="kbg-chip" data-action="kbg-reset" data-key="${key}" title="清除拖曳位移並重跑佈局">重排</button>
        </div>
      </div>` : ''}

      <div class="kbg-only-group">
        <div class="kbg-leg__head">層級　<span class="muted">體 ⊃ 面 ⊃ 線 ⊃ 點</span></div>
        <div class="kbg-tree" data-kbg-tree="${esc(key)}">${groupTree(key)}</div>
        <div class="kbg-leg">
          <div class="kbg-leg__head">點與點的關係</div>
          <div class="kbg-chips">${layerChips(key, GROUP_LAYERS)}</div>
        </div>
        <div class="kbg-ctrls">
          <button class="kbg-chip" data-action="kbg-focus" data-key="${key}" data-gid=""
            title="取消聚焦，看回全部">全部顯示</button>
          <button class="kbg-chip" data-action="kbg-labels" data-key="${key}">標籤：自動</button>
          <button class="kbg-chip" data-action="kbg-reset" data-key="${key}" title="清除拖曳位移並重跑佈局">重排</button>
        </div>
      </div>

      ${tab('relational') ? `<div class="kbg-only-relational">${relationalRail(key)}</div>` : ''}

      ${tab('atlas') ? `<div class="kbg-only-atlas">${atlasRail(key)}</div>` : ''}

      <div class="kbg-detail" data-kbg-detail></div>
    </aside>` : '';

  return `
  <div class="kbg ${rail ? '' : 'kbg--bare'} ${fill ? 'kbg--fill' : ''}" data-kbg
       style="--kbg-h:${fill ? '100%' : `${height}px`}"
       data-kbg-key="${esc(key)}" data-kbg-scope="${esc(scope)}" data-kbg-mode="${mode}"
       data-kbg-root="${esc(root)}" data-kbg-depth="${depth}" data-kbg-height="${height}"
       ${fill ? 'data-kbg-fill="1"' : ''}>
    <div class="kbg__boot"${fill ? '' : ` style="height:${height}px"`}>圖譜載入中…</div>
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
  'kbg-mode': (ds, e) => graphAction(ds.key, 'mode', ds, e),
  'kbg-expand': (ds, e) => graphAction(ds.key, 'expand', ds, e),
  'kbg-focus': (ds, e) => graphAction(ds.key, 'focus', ds, e),
  'kbg-body': (ds, e) => graphAction(ds.key, 'body', ds, e),
  'kbg-pick': (ds, e) => graphAction(ds.key, 'pick', ds, e),
  'kbg-cluster': (ds, e) => graphAction(ds.key, 'cluster', ds, e),
  // 圖冊專屬。全部經由 graphAction 轉給當前 renderer 的 inst.action，
  // 這樣「哪個 renderer 在場」只有一個判斷點。
  'kbg-atlas-layout': (ds, e) => graphAction(ds.key, 'atlas-layout', ds, e),
  'kbg-atlas-y': (ds, e) => graphAction(ds.key, 'atlas-y', ds, e),
  'kbg-atlas-layer': (ds, e) => graphAction(ds.key, 'atlas-layer', ds, e),
  'kbg-atlas-filter': (ds, e) => graphAction(ds.key, 'atlas-filter', ds, e),
  'kbg-atlas-clear': (ds, e) => graphAction(ds.key, 'atlas-clear', ds, e),
});
