// ============================================================
// 點線面體的「容器」結構推導（純資料，不碰 DOM）
//
// 總覽模式把四種卡片都畫成節點；群組模式改成只有「點」是節點，
// 線 / 面 / 體 變成把點圈起來的容器。這個檔案就是那層容器的資料來源。
//
// 四層套疊在原始資料裡都有明確宣告，不是猜的：
//   體 ⊃ 面   modules                       B01→5 面、B99→3 面
//   面 ⊃ 線   related 邊裡的 line–plane 對   F05→4、F03→4、F04→2、F02→1、F01→1
//   面 ⊃ 點   memberPoints                  F01→3、F02→3、F03→9、F04→4、F05→6
//   線 ⊃ 點   endpoints                     每條線 2–5 個點
//
// 兩件跟「乾淨的四層樹」不同、且必須照實表達的事：
//
// 1. 面同時直接擁有點，不是只透過線。所以面的成員點一律用 memberPoints，
//    不能從它的線推導 —— 線只覆蓋 11/15 個點（P09/P10/P11/P14 不在任何線裡），
//    靠線推導會讓四個點從面裡憑空消失。
// 2. 容器會重疊：P13 同屬 F02/F03/F05，D02/E01 被多個面宣告，
//    F02/F03/F05 同時在 B01 和 B99 底下。所以這是 DAG 不是樹，
//    parentIds 是陣列，走訪時要防重複。
// ============================================================
import { CARDS, CARD, EDGES } from '../lib/kbQuery.js';

const LEVEL = { body: 0, plane: 1, line: 2 };

// 容器的標題另外處理，不共用 shortLabel。shortLabel 專為圖上的節點設計，
// 遇到「Body B01: 中醫藥 MoA 反向定位系統(客觀重建)」會取括號內的「客觀重建」，
// 主標題整個被丟掉 —— 在樹狀清單裡那是看不懂的。這裡改成剝掉型別前綴、
// 保留主標題，編號則獨立成一欄由 UI 自己排。
function groupLabel(c) {
  let t = c.h1 || c.name || c.id;
  t = t.replace(/^(?:Body|Plane|Line|Debate|Analogy|Lineage)\b[^:：]*[:：]\s*/i, '');
  t = t.replace(/[(（][^)）]*[)）]\s*$/, '').trim();
  return t || c.id;
}

function groupNum(c) {
  return (c.id.match(/^([A-Za-z]+\d+)/) || [, c.id])[1];
}

// ---------- 面 ⊃ 線：從 related 邊裡撿出 line–plane 的配對 ----------
const linesOfPlane = new Map();   // planeId -> Set(lineId)
for (const e of EDGES) {
  if (e.rel !== 'related') continue;
  const a = CARD.get(e.from);
  const b = CARD.get(e.to);
  if (!a || !b) continue;
  let plane = null;
  let line = null;
  if (a.type === 'plane' && b.type === 'line') { plane = a; line = b; }
  else if (a.type === 'line' && b.type === 'plane') { plane = b; line = a; }
  if (!plane) continue;
  if (!linesOfPlane.has(plane.id)) linesOfPlane.set(plane.id, new Set());
  linesOfPlane.get(plane.id).add(line.id);
}

// ---------- 各層的直屬子項 ----------
function childIdsOf(c) {
  if (c.type === 'body') return [...(c.modules || [])];
  if (c.type === 'plane') return [...(linesOfPlane.get(c.id) || [])];
  return [];   // 線的子項是點，點不是容器，走 points 不走 childIds
}

// ---------- 各層的成員點 ----------
// 體要往下聯集它的面（面才知道自己的點）；面用宣告的 memberPoints；線用 endpoints。
function directPointsOf(c) {
  if (c.type === 'plane') return [...(c.memberPoints || [])];
  if (c.type === 'line') return [...(c.endpoints || [])];
  return [];
}

export const GROUPS = new Map();

for (const c of CARDS) {
  if (c.type === 'point') continue;
  GROUPS.set(c.id, {
    id: c.id,
    type: c.type,
    level: LEVEL[c.type],
    num: groupNum(c),
    label: groupLabel(c),
    title: c.h1 || c.name || c.id,
    card: c,
    childIds: childIdsOf(c),
    parentIds: [],
    points: [],
  });
}

// 反向連父項（DAG，一個面可以有兩個體當父項）
for (const g of GROUPS.values()) {
  for (const cid of g.childIds) {
    const child = GROUPS.get(cid);
    if (child) child.parentIds.push(g.id);
  }
}

// 成員點：面與線直接讀欄位，體往下聯集它的面
for (const g of GROUPS.values()) {
  if (g.type === 'body') {
    const acc = new Set();
    for (const cid of g.childIds) {
      for (const p of directPointsOf(GROUPS.get(cid)?.card || {})) acc.add(p);
    }
    g.points = [...acc];
  } else {
    g.points = directPointsOf(g.card);
  }
}

export const ROOT_GROUPS = [...GROUPS.values()]
  .filter((g) => g.type === 'body')
  .sort((a, b) => a.id.localeCompare(b.id));

export function pointsOf(id) {
  return GROUPS.get(id)?.points || [];
}

// 某群組該不該畫外框：它是根，或它的父項之一已展開。
function isVisible(g, expanded) {
  if (g.level === 0) return true;
  return g.parentIds.some((p) => expanded.has(p));
}

// 依展開狀態算出所有該畫外框的群組，由外而內排序
// （外層先畫，內層才疊得上去；SVG 沒有 z-index，順序就是層次）。
export function visibleGroups(expanded) {
  return [...GROUPS.values()]
    .filter((g) => isVisible(g, expanded))
    .sort((a, b) => a.level - b.level || a.id.localeCompare(b.id));
}

// 餵給力學的凝聚群組：只取「最深的可見群組」，也就是可見但自己沒展開的那些。
// 展開一個體，凝聚力就從體層級換成它的五個面，點雲會平滑地重新編組 ——
// 那一幕就是這個模式最值得看的地方，所以刻意不重建模擬、只換群組。
export function cohesionGroups(expanded) {
  return visibleGroups(expanded)
    .filter((g) => !expanded.has(g.id) && g.points.length > 1)
    .map((g) => ({ id: g.id, members: g.points }));
}

// 群組能不能展開：線底下是點，沒有更深的容器層了。
export function isExpandable(id) {
  return (GROUPS.get(id)?.childIds.length || 0) > 0;
}
