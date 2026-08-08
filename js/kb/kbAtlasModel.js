// ============================================================
// 圖冊模式的模型推導（純資料，不碰 DOM）
//
// 圖冊跟另外三個模式的差別不在畫法，在「版面本身就是語意」：
//   面 2D → 欄        x 軸永遠是面。點落在哪一欄，就是它屬於哪個面
//   點 0D → 磚        欄內的一塊磚，堆疊方式由排法決定
//   體 3D → 上方橫條  一個體橫跨它涵蓋的那幾欄，跨度就是它的範圍
//   線 1D → 下方弧    連接它的端點所在的欄，弧的兩端就是它跨了哪兩個面
//
// 所以這個模式回答的是力導向圖答不了的問題：哪個面最厚、哪兩個面被線縫在一起、
// 哪些點雖然掛在這個面底下卻一直在引用別的面。
//
// 資料全部從 KB_INDEX / KB_DOCS 推導，沒有任何硬編內容。關鍵的一步是
// 「所屬的面 vs 跨面引用」—— 兩者在 edges 裡都是 member 邊，靠 fields 區分：
//   fields 含 parent          → 這是它的本籍，決定它排在哪一欄（每個點恰好一個）
//   fields 只有 related_planes → 這是跨面引用，畫成跨欄的虛線（9 個點有，共 11 條）
// 沒有這個區分的話，同屬多個面的點就不知道該站哪一欄了。
// ============================================================
import { CARDS, CARD, EDGES } from '../lib/kbQuery.js';
import { KB_DOCS } from '../mock/kbDocs.js';

// 短碼：P08_Phototoxicity_Formulation_Risk → P08。
// 節點 id 一律用完整卡片 id（才接得上 CARD.get / #/kb/card 路由），
// 短碼只在版面上顯示 —— 磚只有 180px 寬，放得下的就是這四個字元。
export function shortId(id) {
  return String(id).split('_')[0];
}

// 面與體的 markdown 開頭都有一行「**在系統中的角色**:**…**」，
// 那正是欄頭副標要的東西（背書基準線 / 正向鏈起點 / 橫貫層,且擁有否決權）。
// 五個面全部解析得出來；解析不到就留空，不要讓一行副標打斷整個模組載入。
const ROLE_RE = /\*\*在系統中的角色\*\*[:：]\s*\*\*(.+?)\*\*/s;
function roleOf(id) {
  const lead = KB_DOCS[id]?.lead || '';
  const m = lead.match(ROLE_RE);
  return m ? m[1].replace(/\s+/g, '') : '';
}

// 卡片標題取中文主體。兩種 h1 格式的括號意思完全相反，不能共用一條規則：
//   點   「Compound-Level PICO Anchoring(化合物層級 PICO 錨定)」 括號裡才是正名
//   面體線「Body B01: 中醫藥 MoA 反向定位系統(客觀重建)」        括號是限定語，丟掉
// 混用的話兩個體會變成「客觀重建」與「主觀計畫」，主標題整個消失。
// 這跟 kbGroups.js:30 的 groupLabel 是同一個判斷，只是那邊不處理點。
function nameOf(c) {
  let t = c.h1 || c.name || c.id;
  if (c.type === 'point') {
    const paren = t.match(/[(（]([^)）]*[一-鿿][^)）]*)[)）]\s*$/);
    if (paren) return paren[1].trim();
    return t.replace(/[(（][^)）]*[)）]/g, '').trim() || c.id;
  }
  t = t.replace(/^(?:Body|Plane|Line|Debate|Analogy|Lineage)\b[^:：]*[:：]\s*/i, '');
  return t.replace(/[(（][^)）]*[)）]\s*$/, '').trim() || c.id;
}

// ---------- 點 → 本籍面 / 跨面引用 ----------
const parentPlane = new Map();       // pointId -> planeId
const xrefPlanes = new Map();        // pointId -> [planeId]
for (const e of EDGES) {
  if (e.rel !== 'member') continue;
  const plane = CARD.get(e.from);
  const point = CARD.get(e.to);
  if (plane?.type !== 'plane' || point?.type !== 'point') continue;
  if (e.fields.includes('parent')) parentPlane.set(point.id, plane.id);
  else {
    if (!xrefPlanes.has(point.id)) xrefPlanes.set(point.id, []);
    xrefPlanes.get(point.id).push(plane.id);
  }
}

// ---------- 四層 ----------
const planeCards = CARDS.filter((c) => c.type === 'plane').sort((a, b) => a.id.localeCompare(b.id));
const pointCards = CARDS.filter((c) => c.type === 'point').sort((a, b) => a.id.localeCompare(b.id));
const lineCards = CARDS.filter((c) => c.type === 'line').sort((a, b) => a.id.localeCompare(b.id));
const bodyCards = CARDS.filter((c) => c.type === 'body').sort((a, b) => a.id.localeCompare(b.id));

const planes = planeCards.map((c) => {
  const role = roleOf(c.id);
  return {
    id: c.id, sid: shortId(c.id), name: nameOf(c), en: c.name, desc: c.description,
    role,
    // 否決權是這個面對上游行使的權力，版面上要能一眼看出來（整欄染色）。
    // 它沒有獨立欄位，但角色那句話裡寫得很明白。
    veto: /否決/.test(role),
    card: c,
  };
});

const points = pointCards.map((c) => ({
  id: c.id, sid: shortId(c.id), name: nameOf(c), en: c.name, desc: c.description,
  plane: parentPlane.get(c.id) || null,
  xrefs: (xrefPlanes.get(c.id) || []).slice().sort(),
  status: c.status || 'stable',
  claim: c.claim_type || 'methodological',
  // 安全性是版面上唯一的紅色標記。它不是獨立欄位，但被標成安全議題的卡
  // 一定帶 safety 標籤（實測命中 P07 毒理反轉、P08 光毒性兩張）。
  safety: (c.tags || []).includes('safety'),
  card: c,
}));

// 線的類型代碼沿用原本的三類；端點順序只有演化有語意（那是時間軸），
// 對立與類比的端點互為對象，順序不代表任何東西。
const LINE_TYPE = { debate: 'D', analogy: 'A', evolution: 'E' };
const LINE_TYPE_LABEL = { D: '對立', A: '類比', E: '演化' };

const lines = lineCards.map((c) => ({
  id: c.id, sid: shortId(c.id), name: nameOf(c), desc: c.description,
  type: LINE_TYPE[c.relation_type] || 'E',
  kind: c.relation_type || '',
  ep: [...(c.endpoints || [])],
  status: c.debate_status || '',
  card: c,
}));

const bodies = bodyCards.map((c) => ({
  id: c.id, sid: shortId(c.id), name: nameOf(c), en: c.name, desc: c.description,
  role: c.body_role || 'descriptive',
  planes: [...(c.modules || [])],
  loops: (c.feedbackLoops || []).length,
  card: c,
}));

// ---------- 點對點的關係 ----------
// 三種 rel 對應版面上三種筆觸。KB 宣告了 23 條（14 因果 + 8 依賴 + 1 層級），
// 全部都是真的點對點關係，不做任何取捨。
const REL_KIND = { causal: 'causes', depends: 'depends_on', hierarchy: 'parts' };
const rels = EDGES
  .filter((e) => REL_KIND[e.rel] && CARD.get(e.from)?.type === 'point' && CARD.get(e.to)?.type === 'point')
  .map((e) => ({ from: e.from, to: e.to, kind: REL_KIND[e.rel] }));

export const ATLAS = { bodies, planes, points, lines, rels };

// ============================================================
// 衍生索引：建一次，之後版面每次重排都直接查
// ============================================================
export const P = new Map(points.map((p) => [p.id, p]));
export const F = new Map(planes.map((f) => [f.id, f]));
export const B = new Map(bodies.map((b) => [b.id, b]));
export const L = new Map(lines.map((l) => [l.id, l]));

// 面 → 欄序。依 id 排序固定，不隨資料順序漂移。
export const colOf = new Map(planes.map((f, i) => [f.id, i]));

export const planePoints = new Map(planes.map((f) => [f.id, []]));
for (const p of points) if (planePoints.has(p.plane)) planePoints.get(p.plane).push(p.id);

export const planeRefs = new Map(planes.map((f) => [f.id, []]));
for (const p of points) for (const f of p.xrefs) if (planeRefs.has(f)) planeRefs.get(f).push(p.id);

export const bodiesOf = new Map(planes.map((f) => [f.id, []]));
for (const b of bodies) for (const f of b.planes) if (bodiesOf.has(f)) bodiesOf.get(f).push(b.id);

export const linesOf = new Map(points.map((p) => [p.id, []]));
for (const l of lines) for (const p of l.ep) if (linesOf.has(p)) linesOf.get(p).push(l.id);

// 鄰接：以 rels 的索引存，畫線時要回頭查 kind
export const out = new Map(points.map((p) => [p.id, []]));
export const inc = new Map(points.map((p) => [p.id, []]));
rels.forEach((r, i) => { out.get(r.from)?.push(i); inc.get(r.to)?.push(i); });

// 度數 = 關係鄰居 ∪ 同線的其他端點。座標排法可以拿它當 y 軸，
// 所以「同一條線上的點算不算相鄰」必須有明確立場 —— 算，線就是關係。
export const degree = new Map();
for (const p of points) {
  const s = new Set();
  for (const i of out.get(p.id)) s.add(rels[i].to);
  for (const i of inc.get(p.id)) s.add(rels[i].from);
  for (const id of linesOf.get(p.id)) for (const x of L.get(id).ep) if (x !== p.id) s.add(x);
  degree.set(p.id, s.size);
}

// ---------- 線層：面對面的弧 ----------
// 一條線碰到的點分散在哪幾欄，就在那幾欄之間串出弧。
// 全部落在同一欄的線畫成自環 —— 那代表這條線完全在一個面的內部。
export const arcs = new Map();
export const selfL = new Map();
for (const l of lines) {
  const cols = [...new Set(l.ep.map((p) => P.get(p)?.plane).filter(Boolean))]
    .sort((a, b) => colOf.get(a) - colOf.get(b));
  if (cols.length === 1) {
    if (!selfL.has(cols[0])) selfL.set(cols[0], []);
    selfL.get(cols[0]).push(l.id);
    continue;
  }
  for (let i = 0; i < cols.length - 1; i++) {
    const k = `${cols[i]}|${cols[i + 1]}`;
    if (!arcs.has(k)) arcs.set(k, []);
    arcs.get(k).push(l.id);
  }
}

// ---------- 體層列打包 ----------
// 體是橫跨數欄的橫條，兩個體的跨度若重疊就不能放同一列。
// 貪婪找第一個放得下的列即可 —— 只有兩個體，而且這是版面問題不是最佳化問題。
const rows = [];
export const bodyRow = new Map();
[...bodies]
  .sort((a, b) => Math.min(...a.planes.map((f) => colOf.get(f) ?? 0))
                - Math.min(...b.planes.map((f) => colOf.get(f) ?? 0)))
  .forEach((b) => {
    const idx = b.planes.map((f) => colOf.get(f)).filter((i) => i !== undefined);
    if (!idx.length) return;
    const lo = Math.min(...idx);
    const hi = Math.max(...idx);
    let r = 0;
    while (rows[r] && rows[r].some(([a, z]) => !(hi < a - 0.2 || lo > z + 0.2))) r++;
    (rows[r] = rows[r] || []).push([lo, hi]);
    bodyRow.set(b.id, r);
  });
export const bodyRows = rows.length || 1;

export { LINE_TYPE_LABEL };
