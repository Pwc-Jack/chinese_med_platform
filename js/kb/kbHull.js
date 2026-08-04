// ============================================================
// 群組外框的幾何（純運算，不碰 DOM）
//
// 兩種形狀，因為體/面和線本質不同：
//
//   體 / 面 → 凸包（region）。它們是「一片區域」，包住所有成員點。
//   線     → 緞帶（ribbon）。線是有序的點串（E01 的 endpoints 順序就是
//            三週的方法論時間軸），畫成穿過各點的平滑路徑才讀得出「線」。
//            E01 的五個點橫跨全部五個面，畫成凸包會變成蓋住整張圖的大團塊，
//            既難看也把「它是一條貫穿的軸」這個意思弄丟。
//
// 每 tick 都會重算，所以不配置新陣列以外的東西，也不用三角函數以外的重運算。
// 規模是 5–8 群 × ≤15 點，成本可忽略。
// ============================================================

// Andrew monotone chain：O(n log n) 凸包，回傳逆時針點序
function convexHull(pts) {
  if (pts.length < 3) return pts.slice();
  const s = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const p of s) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = s.length - 1; i >= 0; i--) {
    const p = s[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

// 把多邊形沿著各頂點的外法線推出去，讓外框留在節點外面而不是穿過圓心
function offset(poly, cx, cy, pad) {
  return poly.map((p) => {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const d = Math.hypot(dx, dy) || 1;
    return { x: p.x + (dx / d) * pad, y: p.y + (dy / d) * pad };
  });
}

// 圓角化：每段取中點，用頂點當二次貝茲的控制點。
// 這比逐角算圓弧簡單得多，而且不會在銳角處自交。
function roundedPath(poly) {
  if (poly.length < 3) return '';
  const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const n = poly.length;
  let m0 = mid(poly[n - 1], poly[0]);
  let d = `M${m0.x.toFixed(1)},${m0.y.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const c = poly[i];
    const m = mid(poly[i], poly[(i + 1) % n]);
    d += ` Q${c.x.toFixed(1)},${c.y.toFixed(1)} ${m.x.toFixed(1)},${m.y.toFixed(1)}`;
  }
  return `${d} Z`;
}

function circlePath(x, y, r) {
  return `M${(x - r).toFixed(1)},${y.toFixed(1)}`
    + ` a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(r * 2).toFixed(1)},0`
    + ` a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(-r * 2).toFixed(1)},0 Z`;
}

// 兩點的凸包退化成一條線段，要另外撐成膠囊，否則外框是看不見的零面積圖形
function stadiumPath(a, b, r) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy) || 1;
  const nx = (-dy / d) * r;
  const ny = (dx / d) * r;
  return `M${(a.x + nx).toFixed(1)},${(a.y + ny).toFixed(1)}`
    + ` L${(b.x + nx).toFixed(1)},${(b.y + ny).toFixed(1)}`
    + ` A${r.toFixed(1)},${r.toFixed(1)} 0 0,0 ${(b.x - nx).toFixed(1)},${(b.y - ny).toFixed(1)}`
    + ` L${(a.x - nx).toFixed(1)},${(a.y - ny).toFixed(1)}`
    + ` A${r.toFixed(1)},${r.toFixed(1)} 0 0,0 ${(a.x + nx).toFixed(1)},${(a.y + ny).toFixed(1)} Z`;
}

// 體 / 面的區域外框。nodes 是 {x, y, r}，pad 是節點半徑之外再留的間距。
export function regionPath(nodes, pad = 22) {
  const ok = nodes.filter((n) => Number.isFinite(n.x) && Number.isFinite(n.y));
  if (!ok.length) return '';
  const maxR = Math.max(...ok.map((n) => n.r || 12));
  const grow = maxR + pad;
  if (ok.length === 1) return circlePath(ok[0].x, ok[0].y, grow);
  if (ok.length === 2) return stadiumPath(ok[0], ok[1], grow);
  const poly = convexHull(ok.map((n) => ({ x: n.x, y: n.y })));
  if (poly.length < 3) {
    // 三點以上但共線 —— 取最遠的兩點當膠囊
    let a = poly[0] || ok[0];
    let b = poly[poly.length - 1] || ok[ok.length - 1];
    return stadiumPath(a, b, grow);
  }
  const cx = poly.reduce((s, p) => s + p.x, 0) / poly.length;
  const cy = poly.reduce((s, p) => s + p.y, 0) / poly.length;
  return roundedPath(offset(poly, cx, cy, grow));
}

// 線的緞帶：依 nodes 給定的順序穿過各點。用 Catmull-Rom 轉三次貝茲做平滑，
// 這樣線在圖上是一條真的曲線，而不是折線。回傳的是開放路徑，靠 CSS 的
// stroke-width + stroke-linecap 撐成緞帶寬度。
export function ribbonPath(nodes) {
  const p = nodes.filter((n) => Number.isFinite(n.x) && Number.isFinite(n.y));
  if (p.length < 2) return p.length === 1 ? circlePath(p[0].x, p[0].y, 4) : '';
  if (p.length === 2) {
    return `M${p[0].x.toFixed(1)},${p[0].y.toFixed(1)} L${p[1].x.toFixed(1)},${p[1].y.toFixed(1)}`;
  }
  let d = `M${p[0].x.toFixed(1)},${p[0].y.toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

// 外框的外接矩形，供「聚焦時相機 fit 到這一群」用
export function boundsOf(nodes, pad = 30) {
  const ok = nodes.filter((n) => Number.isFinite(n.x) && Number.isFinite(n.y));
  if (!ok.length) return null;
  const r = (n) => (n.r || 12) + pad;
  return {
    minX: Math.min(...ok.map((n) => n.x - r(n))),
    maxX: Math.max(...ok.map((n) => n.x + r(n))),
    minY: Math.min(...ok.map((n) => n.y - r(n))),
    maxY: Math.max(...ok.map((n) => n.y + r(n))),
  };
}
