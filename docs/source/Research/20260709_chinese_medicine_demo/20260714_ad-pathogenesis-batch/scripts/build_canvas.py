#!/usr/bin/env python3
"""
Batch 5b — Obsidian Canvas 知識圖譜
四大軸分組 → 軸內放 top 靶點(顏色=競品狀態)→ 連到代表藥物。
JSONCanvas 格式。色碼: 1紅(紅海) 2橙(新興) 4綠(白地) 6紫(屏障/難成藥)
"""
import json, os

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
SESSION = os.path.join(os.path.dirname(__file__), "..")

scored = {r["symbol"]: r for r in json.load(open(os.path.join(OUT_DIR, "ranking_scored.json")))}

# 四大軸 → 代表靶點(手動策展,基於 Batch 2-4 軸歸類)
AXES = {
    "免疫/發炎軸 Th2 (Immune)": ["IL13", "IL4R", "JAK1", "JAK2", "TYK2", "IL2", "IL6R", "IL7R", "IL22", "TSLP"],
    "癢覺/神經軸 (Pruritus)": ["IL31RA", "HRH1", "TRPV1", "TACR1"],
    "屏障軸 (Barrier)": ["FLG", "OVOL1", "DSC1", "KRT24"],
    "警報素/先天免疫軸 (Alarmin/Innate)": ["IL1RL1", "IL18R1", "IL33", "TLR1", "NLRP10"],
}
# 代表藥物(靶點→AD藥)
DRUGS = {
    "IL13": "Dupilumab/Tralokinumab/Lebrikizumab", "IL4R": "Dupilumab",
    "JAK1": "Upadacitinib/Abrocitinib", "JAK2": "Baricitinib", "TYK2": "(ph3)",
    "IL31RA": "Nemolizumab", "TNFSF4": "Rocatinlimab/Amlitelimab(ph3)",
    "IL1RL1": "Astegolimab(ph3)", "HRH1": "抗組織胺", "FLG": "(無藥-emollient only)",
}

def phase_color(r):
    ph = r.get("ad_phase", 0) if r else 0
    if ph >= 3: return "1"   # 紅海
    if ph > 0:  return "2"   # 新興
    return "4"               # 白地/未開發

nodes, edges = [], []
nodes.append({"id": "title", "type": "text",
    "text": "# 異位性皮膚炎 Pathway Landscape\n四大軸 → 靶點(色:🔴紅海 🟠新興 🟢白地) → 代表藥物\n綜合分見 step6_pathway_ranking.md",
    "x": -200, "y": -400, "width": 700, "height": 120, "color": "6"})

ax_x = 0
for ai, (axis, syms) in enumerate(AXES.items()):
    gx = ax_x
    present = [s for s in syms if s in scored or s in DRUGS]
    gh = max(200, 90 + len(present) * 150)
    nodes.append({"id": f"axis-{ai}", "type": "group",
        "x": gx, "y": 0, "width": 620, "height": gh, "label": axis})
    ty = 60
    for s in present:
        r = scored.get(s)
        ov = r["overall"] if r else "-"
        ph = int(r["ad_phase"]) if r else 0
        d1 = r["dims"]["D1_causal"] if r else "-"
        tnode = f"t-{ai}-{s}"
        nodes.append({"id": tnode, "type": "text",
            "text": f"**{s}** (綜合 {ov})\nD1因果 {d1} | AD ph{ph}",
            "x": gx + 30, "y": ty, "width": 250, "height": 90,
            "color": phase_color(r) if s != "FLG" else "6"})
        if s in DRUGS:
            dnode = f"d-{ai}-{s}"
            nodes.append({"id": dnode, "type": "text", "text": DRUGS[s],
                "x": gx + 330, "y": ty, "width": 250, "height": 70, "color": "5"})
            edges.append({"id": f"e-{ai}-{s}", "fromNode": tnode, "toNode": dnode,
                          "fromSide": "right", "toSide": "left"})
        ty += 150
    ax_x += 700

out = {"nodes": nodes, "edges": edges}
path = os.path.join(SESSION, "step6_knowledge_graph.canvas")
with open(path, "w") as f:
    json.dump(out, f, indent=1, ensure_ascii=False)
print(f"Saved {path}: {len(nodes)} nodes, {len(edges)} edges")
