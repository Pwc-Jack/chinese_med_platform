// ============================================================
// 關係圖模式的模型推導（純資料，不碰 DOM）
//
// 這個模式的主張：不畫容器、也不加節點，讓每個維度回到它在圖論裡本來的位置。
//
//   點 0D → 節點        本來就是
//   線 1D → 邊          一條有兩個端點的線就是一條邊，五個端點就是一條鏈。
//                       線本來就是「被實體化成節點的關係」，這裡把它還原回關係
//   面 2D → 節點填色    面是一組同主題的點，那是節點的屬性，不是畫布上的形狀
//   體 3D → 視角        一個體就是一整套系統，選哪個體＝你在看哪個系統
//
// 結果是畫布上只有節點和邊，零個額外形狀、零個額外節點，但四層都在。
// ============================================================
import { CARDS, CARD } from '../lib/kbQuery.js';
import { GROUPS } from './kbGroups.js';

export const POINTS = CARDS.filter((c) => c.type === 'point');
export const PLANES = [...GROUPS.values()].filter((g) => g.type === 'plane')
  .sort((a, b) => a.id.localeCompare(b.id));
export const LINES = [...GROUPS.values()].filter((g) => g.type === 'line')
  .sort((a, b) => a.id.localeCompare(b.id));
export const BODIES = [...GROUPS.values()].filter((g) => g.type === 'body')
  .sort((a, b) => a.id.localeCompare(b.id));

// 色票索引依 id 排序固定，不隨資料順序漂移 —— 換一次色 demo 就要重講一次。
export const PLANE_COLOR = new Map(PLANES.map((p, i) => [p.id, i]));

// 點 → 它所屬的面（依色票順序，扇形分割才不會每次重畫換位置）。
// 實測最多 3 個，15 個點全部至少屬於一個面，沒有無色節點。
export const PLANES_OF = new Map(
  POINTS.map((p) => [p.id, PLANES.filter((f) => f.points.includes(p.id)).map((f) => f.id)]),
);

// 點 → 它所屬的體，供視角切換用
export const BODIES_OF = new Map(
  POINTS.map((p) => [p.id, BODIES.filter((b) => b.points.includes(p.id)).map((b) => b.id)]),
);

// 面 → 它宣告的線（面⊃線 這條層級在這個模式裡是靠互動補償的：
// 點面圖例時要能同時打亮它的成員點與它的線邊）
export const LINES_OF_PLANE = new Map(PLANES.map((p) => [p.id, [...p.childIds]]));

// ---------- 線展開成邊 ----------
// 端點順序有沒有語意，決定串鏈還是畫完全圖：
//   演化 evolution —— 順序即時間軸（E01 是 P01→P04→P02→P07→P08 三週的方法論演化），
//                     串成鏈，帶方向與序號
//   對立 debate / 類比 analogy —— 端點互為對象，沒有先後。串成鏈會捏造出
//                     不存在的順序（D02 的四個端點是「雙方各一組」，不是一條隊伍），
//                     所以畫完全圖
export function lineEdges() {
  const out = [];
  for (const l of LINES) {
    const ep = l.points;
    const rel = l.card.relation_type;
    if (rel === 'evolution') {
      for (let i = 0; i < ep.length - 1; i++) {
        out.push({
          from: ep[i], to: ep[i + 1], rel: 'lineedge', kind: 'evolution',
          lineId: l.id, seq: i + 1, dir: '->', sym: true, fields: ['endpoints'],
        });
      }
    } else {
      for (let i = 0; i < ep.length; i++) {
        for (let j = i + 1; j < ep.length; j++) {
          out.push({
            from: ep[i], to: ep[j], rel: 'lineedge', kind: rel,
            lineId: l.id, seq: 0, dir: '--', sym: true, fields: ['endpoints'],
          });
        }
      }
    }
  }
  return out;
}

// 一個點被哪些線碰到（供線圖例點選時反查，以及節點的 title）
export const LINES_OF = new Map(
  POINTS.map((p) => [p.id, LINES.filter((l) => l.points.includes(p.id)).map((l) => l.id)]),
);

// ---------- 給圖譜用的完整模型 ----------
// physics 只餵知識邊與線邊，兩者都是真的點對點關係，拉扯起來語意站得住。
export function relationalModel(pointEdges) {
  const le = lineEdges();
  return {
    lineEdgeList: le,
    all: [...pointEdges, ...le],
    // 依面聚攏：群組固定是 5 個面、不可展開。同屬多個面的點被多個質心拉，
    // 自然停在交界處 —— 面就像星座一樣浮現，但整張圖仍是自由浮動的力導向圖。
    groups: PLANES.map((p) => ({ id: p.id, members: p.points })),
  };
}

export function planeLabel(id) {
  return GROUPS.get(id)?.label || id;
}

export function bodyLabel(id) {
  return GROUPS.get(id)?.label || id;
}

export function lineOf(id) {
  return GROUPS.get(id);
}

export { CARD };
