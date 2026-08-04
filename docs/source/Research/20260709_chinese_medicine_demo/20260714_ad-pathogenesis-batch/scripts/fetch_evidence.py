#!/usr/bin/env python3
"""
Batch 3 — 證據增補(填 D1/D2/D4)
  L1b Reactome  : 補屏障軸(KEGG 缺) — cornified envelope / keratinization
  L3a STRING    : top 靶點 PPI 網路 → degree(網路中心性,D4 輔助 + 找 hub)
  L3b GWAS Cat. : AD genome-wide 顯著基因 → 強化 D1 因果關聯
可重跑:python3 fetch_evidence.py
"""
import requests, json, os, time, io, csv
from collections import defaultdict

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
REACTOME = "https://reactome.org/ContentService"
STRING = "https://string-db.org/api"
GWAS_DL = "https://www.ebi.ac.uk/gwas/api/search/downloads"

# Reactome 屏障/上皮軸 pathway(KEGG 涵蓋差的部分)
REACTOME_BARRIER = {
    "R-HSA-6809371": "Formation of the cornified envelope",
    "R-HSA-6805567": "Keratinization",
}

def reactome_genes(stid):
    r = requests.get(f"{REACTOME}/data/participants/{stid}/referenceEntities", timeout=60)
    r.raise_for_status()
    genes = set()
    for x in r.json():
        gn = x.get("geneName")
        if gn:
            genes.add(gn[0] if isinstance(gn, list) else gn)
    return sorted(genes)

def string_degree(symbols):
    """抓 STRING 高信心網路,算每個靶點的 degree(連幾個其他靶點)。"""
    ids = "%0d".join(symbols)
    r = requests.post(f"{STRING}/json/network",
                      data={"identifiers": "\r".join(symbols), "species": 9606,
                            "required_score": 700}, timeout=120)
    r.raise_for_status()
    deg = defaultdict(set)
    for e in r.json():
        a, b = e["preferredName_A"], e["preferredName_B"]
        deg[a].add(b); deg[b].add(a)
    return {k: len(v) for k, v in deg.items()}

def gwas_ad_genes():
    """下載 AD GWAS associations TSV,抽 MAPPED_GENE。
    注意:GWAS download 端點對參數很挑,必須帶齊所有空 filter 才不會 500。"""
    params = {"q": "atopic eczema", "pvalfilter": "", "orfilter": "", "betafilter": "",
              "datefilter": "", "genomicfilter": "", "genotypingfilter": "",
              "traitfilter[]": "", "dateaddedfilter": "", "facet": "association", "efo": "true"}
    r = requests.get(GWAS_DL, params=params, timeout=120)
    r.raise_for_status()
    reader = csv.DictReader(io.StringIO(r.text), delimiter="\t")
    gene_counts = defaultdict(int)
    rows = 0
    for row in reader:
        rows += 1
        mapped = row.get("MAPPED_GENE", "") or ""
        for g in mapped.replace(" - ", ",").replace(";", ",").split(","):
            g = g.strip()
            if g and g != "NR":
                gene_counts[g] += 1
    return rows, dict(gene_counts)

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    ot = json.load(open(os.path.join(OUT_DIR, "opentargets_targets_full.json")))
    ot_by_symbol = {t["symbol"]: t for t in ot["targets"]}
    ot_symbols = set(ot_by_symbol)

    # --- Reactome 屏障軸 ---
    print("=== Reactome 屏障軸 ===")
    barrier = {}
    for stid, name in REACTOME_BARRIER.items():
        genes = reactome_genes(stid)
        ad = sorted(set(genes) & ot_symbols, key=lambda g: -ot_by_symbol[g]["overall_score"])
        barrier[stid] = {"name": name, "total_genes": len(genes),
                         "ad_targets": [{"symbol": g, "overall_score": ot_by_symbol[g]["overall_score"]} for g in ad]}
        print(f"  {name[:40]:40s} genes={len(genes):3d} AD靶點={len(ad)}  top: {', '.join(ad[:6])}")
        time.sleep(0.3)

    # --- STRING 中心性(用 top 120 靶點)---
    print("\n=== STRING 網路中心性 (top 120 靶點, score>=0.7) ===")
    top_syms = [t["symbol"] for t in ot["targets"][:120]]
    deg = string_degree(top_syms)
    top_hubs = sorted(deg.items(), key=lambda x: -x[1])[:15]
    print("  Top hubs (degree):", ", ".join(f"{k}({v})" for k, v in top_hubs))

    # --- GWAS Catalog ---
    print("\n=== GWAS Catalog AD ===")
    n_assoc, gwas_genes = gwas_ad_genes()
    ad_gwas = {g: c for g, c in gwas_genes.items() if g in ot_symbols}
    top_gwas = sorted(ad_gwas.items(), key=lambda x: -x[1])[:15]
    print(f"  associations rows={n_assoc}, mapped genes={len(gwas_genes)}, 落在AD靶點={len(ad_gwas)}")
    print("  Top GWAS genes:", ", ".join(f"{k}({v})" for k, v in top_gwas))

    out = {
        "reactome_barrier": barrier,
        "string_degree": deg,
        "gwas": {"n_associations": n_assoc, "ad_target_gene_counts": ad_gwas},
    }
    path = os.path.join(OUT_DIR, "evidence_batch3.json")
    with open(path, "w") as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
    print(f"\nSaved → {path}")

if __name__ == "__main__":
    main()
