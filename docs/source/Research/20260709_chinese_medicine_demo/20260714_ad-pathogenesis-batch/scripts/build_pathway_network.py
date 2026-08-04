#!/usr/bin/env python3
"""
build_pathway_network.py — Batch 3 步驟2:Pathway↔Target 網路中心性

輸入:
  data/kegg_pathways.json     (16 條 KEGG pathway → AD 靶點 + overall_score)
  data/ranking_scored.json    (每個靶點六維分數,補 target metadata)

方法:
  建 bipartite 網路 = 16 個 pathway 節點 + 「跨 ≥2 條 pathway」的靶點節點。
  單一 pathway 的靶點是 degree-1 葉節點、對 betweenness 無貢獻,故排除以聚焦樞紐。
  在此 induced 子圖上算 degree / betweenness centrality。
    - 高 degree 靶點 = 出現在多條通路的共享核心(免疫軸的 JAK/TYK 家族)
    - 高 betweenness 靶點 = 橋接不同「軸」的關鍵樞紐(如 IL31RA 免疫↔癢覺)

輸出:
  data/network_centrality.json          中心性排名(餵 D4 維度 + 找 hub)
  data/pathway_network_cytoscape.json   Cytoscape.js elements(可匯入桌面 Cytoscape / py4cytoscape)
  data/pathway_network_viz.json         互動 Artifact 用的內嵌資料(含 layout 座標)
"""
import json
import os
from collections import Counter
import networkx as nx

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(HERE, "data")

# --- pathway → 三大軸(對應 Kabashima trinity,來自 step2_pathway_layer.md)---
AXIS = {
    "hsa04630": "immune", "hsa04060": "immune", "hsa04658": "immune",
    "hsa04659": "immune", "hsa04657": "immune", "hsa04640": "immune",
    "hsa04062": "immune", "hsa04664": "immune",          # Fc epsilon RI(過敏,歸免疫)
    "hsa04080": "itch",   "hsa04750": "itch",             # 癢覺/神經軸
    "hsa04621": "microbial", "hsa04620": "microbial", "hsa04613": "microbial",
    "hsa04151": "hub",                                    # PI3K-Akt 訊號樞紐
    "hsa04915": "barrier",                                # Estrogen(屏障/弱)
    "hsa04976": "control",                                # Bile secretion(對照組)
}
AXIS_LABEL = {
    "immune": "免疫/發炎軸", "itch": "癢覺/神經軸", "microbial": "微生物/先天免疫軸",
    "hub": "訊號樞紐", "barrier": "屏障軸(弱)", "control": "對照組",
}
AXIS_COLOR = {
    "immune": "#e5484d", "itch": "#8e4ec6", "microbial": "#12a594",
    "hub": "#f76b15", "barrier": "#3e63dd", "control": "#8b8d98",
}

SHORT = {  # 縮短 pathway 顯示名
    "hsa04630": "JAK-STAT", "hsa04060": "Cytokine-receptor", "hsa04658": "Th1/Th2",
    "hsa04659": "Th17", "hsa04657": "IL-17", "hsa04640": "Hematopoietic lineage",
    "hsa04062": "Chemokine", "hsa04664": "FcεRI (IgE/mast)", "hsa04080": "Neuroactive R",
    "hsa04750": "TRP channels", "hsa04621": "NOD-like", "hsa04620": "Toll-like",
    "hsa04613": "NET formation", "hsa04151": "PI3K-Akt", "hsa04915": "Estrogen",
    "hsa04976": "Bile secretion",
}

DEGREE_MIN = 2      # 靶點須跨 ≥2 條 pathway 才算橋接
SCORE_MIN = 0.10    # 顯示圖:橋接靶點還須 AD 分數 ≥ 此值(濾掉 MAPK/PIK3/NFKB 泛用骨架)
TOP_PER_PW = 3      # 顯示圖:每條 pathway 至少納入 top-N 靶點(保證每軸有代表,結構可讀)


def main():
    kp = json.load(open(os.path.join(DATA, "kegg_pathways.json")))
    pathways = kp["pathways"]

    # 靶點分數 metadata(六維)
    try:
        ranking = {r["symbol"]: r for r in json.load(open(os.path.join(DATA, "ranking_scored.json")))}
    except FileNotFoundError:
        ranking = {}

    # --- 統計每個靶點跨幾條 pathway(在這 16 條裡)---
    tgt_pw = {}          # symbol -> {pid: score}
    for pid, p in pathways.items():
        for t in p["ad_targets"]:
            tgt_pw.setdefault(t["symbol"], {})[pid] = t["overall_score"]

    bridges = {s: d for s, d in tgt_pw.items() if len(d) >= DEGREE_MIN}

    def build(target_set):
        """建 bipartite 圖:16 pathway + 指定靶點集合。"""
        g = nx.Graph()
        for pid, p in pathways.items():
            axes = set()  # 供 cross-axis 判定
            g.add_node(pid, kind="pathway", label=SHORT.get(pid, p["name"]),
                       full_name=p["name"], axis=AXIS.get(pid, "immune"),
                       coverage=p.get("ad_target_coverage"), n_targets=p["ad_target_count"])
        for sym in target_set:
            pdict = tgt_pw[sym]
            # 靶點的「家軸」= 其所屬 pathway 最多的那個軸(多數決;overall_score 逐通路相同,不能拿來分軸)
            axis_ct = Counter(AXIS.get(pid, "immune") for pid in pdict)
            home_axis = axis_ct.most_common(1)[0][0]
            r = ranking.get(sym, {})
            g.add_node(sym, kind="target", label=sym, axis=home_axis,
                       cross_axis=len(axis_ct) > 1, score=round(max(pdict.values()), 3),
                       n_pathways=len(pdict), ot_score=r.get("ot_score"))
            for pid, sc in pdict.items():
                g.add_edge(pid, sym, weight=round(sc, 3))
        d = nx.degree_centrality(g)
        b = nx.betweenness_centrality(g, weight=None, normalized=True)
        for n in g.nodes():
            g.nodes[n]["degree_cent"] = round(d[n], 4)
            g.nodes[n]["betweenness"] = round(b[n], 4)
            g.nodes[n]["degree_raw"] = g.degree(n)
        return g

    # (a) 完整拓撲圖:全部 295 個橋接靶點 → 保留 raw 拓撲排名(含泛用骨架,附警語)
    G_full = build(set(bridges))

    # (b) 顯示圖:證據過濾(分數達標)∪ 每條 pathway 的 top-N → 可讀、AD 相關
    display = {s for s, pd in bridges.items() if max(pd.values()) >= SCORE_MIN}
    for pid, p in pathways.items():
        for t in sorted(p["ad_targets"], key=lambda x: x["overall_score"], reverse=True)[:TOP_PER_PW]:
            if len(tgt_pw[t["symbol"]]) >= DEGREE_MIN:   # 仍要求可橋接(避免孤立葉)
                display.add(t["symbol"])
    G = build(display)

    print(f"[info] 16 條 pathway 共 {len(tgt_pw)} 個 AD 靶點")
    print(f"[info] 跨≥{DEGREE_MIN}通路橋接靶點 = {len(bridges)}(完整拓撲圖)")
    print(f"[info] 顯示圖(分數≥{SCORE_MIN} ∪ 每通路top{TOP_PER_PW})= {len(display)} 個靶點")

    # --- layout(spring,固定 seed 可重現)---
    pos = nx.spring_layout(G, seed=42, k=1.1, iterations=200)
    xs = [p[0] for p in pos.values()]; ys = [p[1] for p in pos.values()]
    minx, maxx = min(xs), max(xs); miny, maxy = min(ys), max(ys)
    W, H = 1600, 1100

    def sx(x): return round((x - minx) / (maxx - minx) * (W - 160) + 80, 1)
    def sy(y): return round((y - miny) / (maxy - miny) * (H - 160) + 80, 1)

    # === 輸出 1:中心性排名 ===
    def rank(graph, kind, key):
        rows = [(n, d) for n, d in graph.nodes(data=True) if d["kind"] == kind]
        rows.sort(key=lambda kv: kv[1][key], reverse=True)
        return [{"id": n, "label": d["label"], "axis": d["axis"],
                 "betweenness": d["betweenness"], "degree_cent": d["degree_cent"],
                 "degree_raw": d["degree_raw"],
                 **({"n_pathways": d.get("n_pathways"), "score": d.get("score"),
                     "cross_axis": d.get("cross_axis")} if kind == "target" else {})}
                for n, d in rows]

    centrality = {
        "method": "bipartite pathway↔target,networkx betweenness_centrality (normalized)。"
                  "top_hub_targets_ad = 證據過濾後的 AD 相關樞紐(建議採用);"
                  "top_hub_targets_topology = 完整拓撲(含 MAPK/PIK3/NFKB 泛用骨架,betweenness 高但 AD 分數低,勿直接當靶點)",
        "graph_display": {"nodes": G.number_of_nodes(), "edges": G.number_of_edges(),
                          "pathway_nodes": 16, "target_nodes": len(display)},
        "graph_full": {"target_nodes": len(bridges)},
        "top_hub_targets_ad": rank(G, "target", "betweenness"),
        "top_hub_pathways": rank(G, "pathway", "betweenness"),
        "top_hub_targets_topology": rank(G_full, "target", "betweenness")[:20],
    }
    json.dump(centrality, open(os.path.join(DATA, "network_centrality.json"), "w"),
              ensure_ascii=False, indent=2)

    # === 輸出 2:Cytoscape.js elements(可匯入桌面 Cytoscape / py4cytoscape）===
    cy_nodes = [{"data": {"id": n, "label": d["label"], "kind": d["kind"],
                          "axis": d["axis"], "axis_label": AXIS_LABEL[d["axis"]],
                          "betweenness": d["betweenness"], "degree_cent": d["degree_cent"],
                          "degree_raw": d["degree_raw"],
                          **({k: d[k] for k in ("full_name", "coverage", "n_targets") if k in d}
                             if d["kind"] == "pathway"
                             else {"cross_axis": d.get("cross_axis"),
                                   **{k: d[k] for k in ("score", "n_pathways", "ot_score") if d.get(k) is not None}})},
                 "position": {"x": sx(pos[n][0]), "y": sy(pos[n][1])}}
                for n, d in G.nodes(data=True)]
    cy_edges = [{"data": {"id": f"e{i}", "source": u, "target": v, "weight": d["weight"]}}
                for i, (u, v, d) in enumerate(G.edges(data=True))]
    json.dump({"elements": {"nodes": cy_nodes, "edges": cy_edges}},
              open(os.path.join(DATA, "pathway_network_cytoscape.json"), "w"),
              ensure_ascii=False, indent=2)

    # === 輸出 3:Artifact 內嵌 viz 資料 ===
    max_btw_t = max((d["betweenness"] for n, d in G.nodes(data=True) if d["kind"] == "target"), default=1) or 1
    max_btw_p = max((d["betweenness"] for n, d in G.nodes(data=True) if d["kind"] == "pathway"), default=1) or 1
    viz_nodes = []
    for n, d in G.nodes(data=True):
        base = 14 if d["kind"] == "target" else 26
        scale = (d["betweenness"] / (max_btw_t if d["kind"] == "target" else max_btw_p))
        # 跨軸橋接靶點用專屬金色(它們是連接不同軸的關鍵,不該被塞進單一軸)
        color = "#d4a017" if (d["kind"] == "target" and d.get("cross_axis")) else AXIS_COLOR[d["axis"]]
        viz_nodes.append({
            "id": n, "label": d["label"], "kind": d["kind"], "axis": d["axis"],
            "axisLabel": AXIS_LABEL[d["axis"]], "color": color,
            "x": sx(pos[n][0]), "y": sy(pos[n][1]),
            "r": round(base + scale * (34 if d["kind"] == "pathway" else 22), 1),
            "btw": d["betweenness"], "deg": d["degree_raw"], "degCent": d["degree_cent"],
            "score": d.get("score"), "nPath": d.get("n_pathways"),
            "ot": d.get("ot_score"), "crossAxis": bool(d.get("cross_axis")),
            "fullName": d.get("full_name"), "coverage": d.get("coverage"),
        })
    viz = {"nodes": viz_nodes,
           "edges": [{"s": u, "t": v, "w": d["weight"]} for u, v, d in G.edges(data=True)],
           "axisLabel": AXIS_LABEL, "axisColor": AXIS_COLOR, "W": W, "H": H}
    json.dump(viz, open(os.path.join(DATA, "pathway_network_viz.json"), "w"),
              ensure_ascii=False, indent=2)

    # --- 終端摘要 ---
    print(f"\n[顯示網路] {G.number_of_nodes()} 節點 / {G.number_of_edges()} 邊")
    print("\n=== Top 12 AD 相關橋接靶點(證據過濾後 betweenness,★=跨軸橋接)===")
    print(f"{'靶點':<10}{'軸':<16}{'betw':>8}{'跨通路':>7}{'分數':>8}  跨軸")
    for r in centrality["top_hub_targets_ad"][:12]:
        star = "★" if r.get("cross_axis") else ""
        print(f"{r['label']:<10}{AXIS_LABEL[r['axis']]:<14}{r['betweenness']:>8.4f}"
              f"{r['n_pathways']:>7}{(r['score'] or 0):>8.3f}   {star}")
    print("\n=== Top 6 樞紐 pathway(betweenness)===")
    for r in centrality["top_hub_pathways"][:6]:
        print(f"{r['label']:<22}{AXIS_LABEL[r['axis']]:<14}{r['betweenness']:>8.4f}  deg={r['degree_raw']}")
    print("\n[對照] 完整拓撲 Top5(泛用骨架,勿當靶點):",
          ", ".join(r["label"] for r in centrality["top_hub_targets_topology"][:5]))
    print(f"\n[輸出] data/network_centrality.json / pathway_network_cytoscape.json / pathway_network_viz.json")


if __name__ == "__main__":
    main()
