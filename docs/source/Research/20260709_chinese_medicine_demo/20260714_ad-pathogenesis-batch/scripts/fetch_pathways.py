#!/usr/bin/env python3
"""
Batch 2 — Pathway 層 + 兩層歸類
策略(基於 Batch 2 探測結果):
  - KEGG 沒有 "atopic dermatitis" pathway;AD 是 disease 條目 H01358。
    H01358 官方關聯 pathway: hsa04621(NOD-like), hsa04620(TLR), hsa04151(PI3K-Akt)。
  - 但 AD 是多通路疾病,免疫學共識的核心通路遠不止這 3 條 → 補上 AD 公認核心通路。
  - WikiPathways web API 已失效(回 404)→ 本批用 KEGG(主力,穩定)抓 pathway→gene。
  - Reactome text search 雜訊大 → 用精準 stId 對應(可後續補)。
做法:對每條核心 pathway 抓 KEGG human gene 清單 → 與 Open Targets 3207 靶點 join。
可重跑:python3 fetch_pathways.py
"""
import requests, json, os, time, re

KEGG = "https://rest.kegg.jp"
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")

# AD 核心 pathway 集合:H01358 官方 3 條 + AD 免疫學共識核心通路
# (來源:KEGG H01358 PATHWAY 欄 + Kabashima 2013 barrier-allergy-pruritus trinity + AD 免疫共識)
AD_PATHWAYS = {
    # === H01358 官方關聯 ===
    "hsa04621": "NOD-like receptor signaling pathway",
    "hsa04620": "Toll-like receptor signaling pathway",
    "hsa04151": "PI3K-Akt signaling pathway",
    # === 免疫/發炎軸 (Th2-driven) ===
    "hsa04630": "JAK-STAT signaling pathway",
    "hsa04060": "Cytokine-cytokine receptor interaction",
    "hsa04658": "Th1 and Th2 cell differentiation",
    "hsa04659": "Th17 cell differentiation",
    "hsa04657": "IL-17 signaling pathway",
    "hsa04640": "Hematopoietic cell lineage",
    "hsa04664": "Fc epsilon RI signaling pathway",   # IgE / mast cell
    "hsa04062": "Chemokine signaling pathway",
    # === 屏障 / 角質 / 上皮軸 ===
    "hsa04915": "Estrogen signaling pathway",        # keratin 調控涉及
    "hsa04976": "Bile secretion",                    # (低相關,保留供對照剔除)
    # === 癢覺 / 神經軸 ===
    "hsa04080": "Neuroactive ligand-receptor interaction",  # HRH1 等
    "hsa04750": "Inflammatory mediator regulation of TRP channels",  # 癢覺 TRP
    # === 微生物 / 屏障防禦 ===
    "hsa04613": "Neutrophil extracellular trap formation",
}

def kegg_pathway_genes(pid):
    """抓 KEGG pathway 的 human gene symbols。"""
    r = requests.get(f"{KEGG}/get/{pid}", timeout=60)
    r.raise_for_status()
    text = r.text
    genes, in_gene = [], False
    for line in text.splitlines():
        if line.startswith("GENE"):
            in_gene = True
            line = line[len("GENE"):]
        elif in_gene and line[:1] not in (" ", "\t"):
            in_gene = False
        if in_gene:
            # 格式: "   2312  FLG; filaggrin [KO:K10384]"
            m = re.search(r"\d+\s+([A-Za-z0-9\-]+);", line)
            if m:
                genes.append(m.group(1))
    return sorted(set(genes))

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    # 載入 Batch 1 的 Open Targets 靶點(全表)做 join
    ot = json.load(open(os.path.join(OUT_DIR, "opentargets_targets_full.json")))
    ot_by_symbol = {t["symbol"]: t for t in ot["targets"]}
    ot_symbols = set(ot_by_symbol)

    pathways = {}
    for pid, name in AD_PATHWAYS.items():
        genes = kegg_pathway_genes(pid)
        # 與 AD 靶點 join:這條 pathway 裡有多少基因是 AD 關聯靶點?
        ad_genes = sorted(set(genes) & ot_symbols)
        ad_scored = sorted(
            [{"symbol": g, "overall_score": ot_by_symbol[g]["overall_score"]} for g in ad_genes],
            key=lambda x: -x["overall_score"])
        pathways[pid] = {
            "id": pid, "name": name,
            "total_genes": len(genes),
            "ad_target_count": len(ad_genes),
            "ad_target_coverage": round(len(ad_genes)/max(len(genes),1), 3),
            "ad_targets": ad_scored,
        }
        print(f"{pid} {name[:42]:42s} genes={len(genes):4d}  AD靶點={len(ad_genes):3d}")
        time.sleep(0.34)  # KEGG rate limit

    out = os.path.join(OUT_DIR, "kegg_pathways.json")
    with open(out, "w") as f:
        json.dump({"source": "KEGG", "disease": "H01358 atopic dermatitis",
                   "pathways": pathways}, f, indent=2, ensure_ascii=False)
    print(f"\nSaved → {out}")

    # 反向:每個 top AD 靶點落在哪些 pathway(兩層結構的第二視角)
    target_to_pw = {}
    for pid, pw in pathways.items():
        for t in pw["ad_targets"]:
            target_to_pw.setdefault(t["symbol"], []).append(pid)
    out2 = os.path.join(OUT_DIR, "target_to_pathway.json")
    with open(out2, "w") as f:
        json.dump(target_to_pw, f, indent=2, ensure_ascii=False)
    print(f"Saved target→pathway map → {out2}")

if __name__ == "__main__":
    main()
