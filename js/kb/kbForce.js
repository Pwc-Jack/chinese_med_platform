// ============================================================
// 知識圖譜的力導向物理引擎（純運算，不碰 DOM）
//
// 27 個節點 → 斥力 O(n²) 只有 729 次計算，直接算，不需要四叉樹。
// 無隨機數：初始位置用節點索引鋪在圓周上，佈局完全可重現
// （重新整理不會每次長不一樣，但仍保有力導向的動態感）。
// ============================================================

// 四層的目標高度（畫布高度的比例）—— 供「維度重力」把體往上拉、點往下沉。
export const BAND_Y = { body: 0.14, plane: 0.37, line: 0.62, point: 0.86 };

// 節點質量：體最重、點最輕，拖曳時輕的先被帶動
const MASS = { body: 3.2, plane: 2.2, line: 1.3, point: 1 };

// 連線的自然長度依關係型別而異 —— 結構邊拉緊、相關邊放鬆。
// endpoint 刻意不設太短：線節點本來就該浮在它的端點群之上，太短會被吸進點雲裡。
export const REST_LENGTH = {
  module: 163, member: 156, endpoint: 170,
  causal: 224, depends: 224, hierarchy: 214,
  adjacent: 255, related: 303,
};

// 調這組數值時要記得：build() 收斂後會呼叫 fit()，把 bbox 縮放到剛好塞滿舞台。
// 所以「絕對展開量」不影響觀感 —— 決定疏密的只有兩件事：
//   (a) fit 之後的縮放係數 k。節點半徑是世界座標的固定值，k 越小節點畫得越小、
//       相對空隙就越大。但 k 不能低於 0.85，否則觸發 LOD 1 把點的標籤藏掉。
//   (b) bbox 的長寬比要貼近舞台的長寬比（約 1.7）。不貼近就會在左右留白，
//       視覺上整團擠在中間，就是「太聚集」的真正成因。
//
// 因此向心力做成非等向：X 放到很鬆讓雲層橫向攤開，Y 收緊並加強維度重力把四層壓成帶狀。
// 實測（27 節點 / 120 條型別化邊 / 舞台 900×520）：
// 展開 914×470（長寬比 1.75）、fit 後 k=0.871 剛好塞滿 900×514、節點間隙 43px、
// 體 98 → 面 210 → 線 344 → 點 406 四層順序正確且線與點終於分得開，
// 351 tick 收斂、拖曳單一節點帶動 22/26 個鄰居。改資料量時值得用 kb_spread.mjs 重掃。
const DEFAULTS = {
  width: 900,
  height: 560,
  repulsion: 72800,    // Coulomb 斥力係數
  spring: 0.05,        // Hooke 彈力係數
  damping: 0.84,       // 速度阻尼
  centerX: 0.0018,     // 橫向向心力：刻意很弱，讓雲層攤滿舞台寬度
  centerY: 0.010,      // 縱向向心力：收緊，避免長寬比失衡導致 fit 縮太小
  bandGravity: 0.09,   // 維度重力：把四層壓成上下帶狀
  minDist: 36,         // 斥力的最小距離夾制，避免兩點重疊時噴飛
  alphaDecay: 0.985,
  alphaMin: 0.005,
  // 群組凝聚（只有群組模式會用）：把同一個容器的成員往該群質心拉。
  // 屬於多個容器的點（P13 同屬 F02/F03/F05）會被多個質心同時拉著，
  // 自然停在交集處 —— 外框的重疊區就是這樣長出來的，不需要特別處理。
  // 0.06 由實測選定：≥0.01 外框就不會誤含非成員點，0.06 是「緊湊但沒塌成一團」的位置。
  cohesion: 0.14,
  groups: [],          // [{ id, members: [nodeId] }]
};

// 群組模式的覆寫。三個值都跟總覽不同，原因各自獨立：
//   bandGravity 0  —— 節點全是點，四層只剩一層，維度重力沒有意義，開著只會把整團往下壓
//   向心力回到接近等向 —— 總覽那組極端的非等向（cx 只有 cy 的 1/5.6）是為了把
//     四層攤成上下帶狀；群組模式沒有帶狀結構，照用會把點雲拉成長寬比 3–4 的細長條，
//     容器就會互相穿插
//   cohesion 0.14  —— 實測值。在全收合 / 展開體 / 展開面三種狀態下，
//     收合中的容器外框都不會誤含非成員點（0/4、0/54、0/48）；
//     0.06 與 0.10 都還會有 1–2 個點落進別人的框裡。
export const GROUP_MODE = { bandGravity: 0, centerX: 0.005, centerY: 0.008, cohesion: 0.14 };

// 關係圖模式的覆寫。跟群組模式一樣沒有四層結構，所以維度重力關掉。
//
// 凝聚力 0.10 比群組模式輕：那裡的 0.14 是為了讓外框不互相穿插，這裡沒有外框要顧，
// 只要讓同面的點聚成看得出來的星座就好。量化指標是「同面兩點的平均距離 ÷ 全體平均距離」：
// 完全不聚是 0.71（圖本身的邊就已經有點分群了），0.10 時降到 0.50，
// 再加重只能到 0.47 —— 邊際效益沒了，卻開始塌成硬團。
//
// 向心力仍偏非等向（cy 是 cx 的 3.7 倍），但沒有總覽那組那麼極端。
// 這是為了長寬比：等向會長出 0.85–0.94 的方形雲，fit() 之後左右大片留白，
// 就是「太聚集」的老問題。這組實測長寬比 1.64（舞台是 1.73）、k=0.93、間隙 53px。
export const RELATIONAL_MODE = { bandGravity: 0, centerX: 0.003, centerY: 0.011, cohesion: 0.10 };

// 佈局尺度要跟著舞台走，否則 fit() 的縮放係數會隨舞台大小飄動：
// 舞台變小 → 同樣的展開量被壓得更小 → k 掉到 0.85 以下 → LOD 把點的標籤藏掉。
// 把邊長依線性比例縮放，斥力依三次方縮放（平衡點 (d-rest)·spring = q/d²，
// 距離同比放大 s 倍時 q 需放大 s³ 倍），k 就能在各種舞台尺寸下維持在 0.87 附近。
const REF_W = 900, REF_H = 520;
function stageScale(w, h) {
  return Math.max(0.5, Math.min(1.5, Math.min(w / REF_W, h / REF_H)));
}

export function createSim(rawNodes, rawLinks, opts = {}) {
  const cfg = { ...DEFAULTS, ...opts };
  let alpha = 1;
  let bandOn = cfg.bandGravity > 0;
  const listeners = [];

  const n = rawNodes.length;
  const cx = cfg.width / 2;
  const cy = cfg.height / 2;
  const s = stageScale(cfg.width, cfg.height);
  const repulsion = cfg.repulsion * s * s * s;
  const spread = Math.min(cfg.width, cfg.height) * 0.34;

  // 初始位置：依索引均勻鋪在圓周上（決定性，無 Math.random）
  const nodes = rawNodes.map((d, i) => {
    const a = (i / Math.max(1, n)) * Math.PI * 2;
    return {
      ...d,
      x: cx + Math.cos(a) * spread,
      y: cy + Math.sin(a) * spread,
      vx: 0, vy: 0,
      fx: null, fy: null,                       // 釘住時的座標
      m: MASS[d.type] || 1,
    };
  });
  const byId = new Map(nodes.map((d) => [d.id, d]));

  const links = rawLinks
    .map((l) => ({
      source: byId.get(l.source),
      target: byId.get(l.target),
      rest: (l.rest ?? REST_LENGTH[l.rel] ?? 220) * s,
      rel: l.rel,
    }))
    .filter((l) => l.source && l.target);

  // 群組成員先解析成節點參照，tick 裡就不必每次查 Map
  let groups = [];
  function setGroups(list) {
    groups = (list || [])
      .map((g) => ({ id: g.id, m: g.members.map((id) => byId.get(id)).filter(Boolean) }))
      .filter((g) => g.m.length > 1);
  }
  setGroups(cfg.groups);

  function tick() {
    if (alpha < cfg.alphaMin) return alpha;

    // 斥力
    for (let i = 0; i < n; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < n; j++) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1e-6) { dx = (i - j) * 0.5 || 0.5; dy = 0.5; d2 = dx * dx + dy * dy; }
        const d = Math.sqrt(d2);
        const eff = Math.max(d, cfg.minDist);
        // 大節點推得更開，避免體/面互相壓在一起
        const q = repulsion * (0.6 + (a.r + b.r) / 44);
        const f = (q / (eff * eff)) * alpha;
        const ux = dx / d;
        const uy = dy / d;
        a.vx -= (ux * f) / a.m;
        a.vy -= (uy * f) / a.m;
        b.vx += (ux * f) / b.m;
        b.vy += (uy * f) / b.m;
      }
    }

    // 連線彈力
    for (const l of links) {
      const a = l.source;
      const b = l.target;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 0.001;
      const f = (d - l.rest) * cfg.spring * alpha;
      const ux = dx / d;
      const uy = dy / d;
      a.vx += (ux * f) / a.m;
      a.vy += (uy * f) / a.m;
      b.vx -= (ux * f) / b.m;
      b.vy -= (uy * f) / b.m;
    }

    // 群組凝聚：成員往所屬容器的質心靠攏
    for (const g of groups) {
      let gx = 0;
      let gy = 0;
      for (const d of g.m) { gx += d.x; gy += d.y; }
      gx /= g.m.length;
      gy /= g.m.length;
      for (const d of g.m) {
        d.vx += (gx - d.x) * cfg.cohesion * alpha;
        d.vy += (gy - d.y) * cfg.cohesion * alpha;
      }
    }

    // 向心 + 維度重力（向心力非等向，見 DEFAULTS 的說明）
    for (const d of nodes) {
      d.vx += (cx - d.x) * cfg.centerX * alpha;
      d.vy += (cy - d.y) * cfg.centerY * alpha;
      if (bandOn) {
        const ty = (BAND_Y[d.type] ?? 0.5) * cfg.height;
        d.vy += (ty - d.y) * cfg.bandGravity * alpha;
      }
    }

    // 積分
    for (const d of nodes) {
      if (d.fx !== null) { d.x = d.fx; d.y = d.fy; d.vx = 0; d.vy = 0; continue; }
      d.vx *= cfg.damping;
      d.vy *= cfg.damping;
      d.x += d.vx;
      d.y += d.vy;
    }

    alpha *= cfg.alphaDecay;
    for (const fn of listeners) fn(alpha);
    return alpha;
  }

  return {
    nodes,
    links,
    byId,
    tick,
    alpha: () => alpha,
    running: () => alpha >= cfg.alphaMin,
    // 拖曳時重新加熱 —— 這是「拉扯」手感的關鍵：
    // 鄰居會被彈簧拉著跟過來，整張圖跟著晃動再慢慢安定
    reheat(a = 0.3) { alpha = Math.max(alpha, a); },
    pin(id, x, y) { const d = byId.get(id); if (d) { d.fx = x; d.fy = y; } },
    unpin(id) { const d = byId.get(id); if (d) { d.fx = null; d.fy = null; } },
    setBandGravity(on) { bandOn = !!on; this.reheat(0.35); },
    // 換群組不重建模擬 —— 節點物件原地保留，只換凝聚力綁在哪一層，
    // 所以展開一個體時看到的是點雲平滑地重新編組，而不是整張圖重畫。
    setGroups(list) { setGroups(list); this.reheat(0.45); },
    groupCount: () => groups.length,
    bandGravity: () => bandOn,
    resize(w, h) { cfg.width = w; cfg.height = h; },
    onTick(fn) { listeners.push(fn); },
    // 把所有節點推回初始圓周並重跑
    reset() {
      nodes.forEach((d, i) => {
        const a = (i / Math.max(1, n)) * Math.PI * 2;
        d.x = cfg.width / 2 + Math.cos(a) * spread;
        d.y = cfg.height / 2 + Math.sin(a) * spread;
        d.vx = 0; d.vy = 0; d.fx = null; d.fy = null;
      });
      alpha = 1;
    },
  };
}
