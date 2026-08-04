#!/usr/bin/env python3
"""
Batch 5 — 6 維 normalize + 加權 → 兩層 ranking + 雙榜
讀 Batch 1-4 的 data/*.json,輸出:
  - step6_pathway_ranking.md  : 兩層 ranking + 雙榜(驗證度榜 / 白地榜)
  - data/ranking_scored.json  : 每靶點 6 維分數 + 綜合分(可調權重重跑)
可重跑:python3 build_ranking.py
"""
import json, os

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
SESSION = os.path.join(os.path.dirname(__file__), "..")

def load(name):
    return json.load(open(os.path.join(OUT_DIR, name)))

def norm(v, lo, hi):
    if hi == lo: return 0.0
    return max(0.0, min(1.0, (v - lo) / (hi - lo)))

def main():
    ot = load("opentargets_targets.json")["targets"]          # top 150
    ot_by = {t["symbol"]: t for t in ot}
    ev = load("evidence_batch3.json")
    comp = load("competitive_batch4.json")
    t2p = load("target_to_pathway.json")
    kegg = load("kegg_pathways.json")["pathways"]
    barrier = ev["reactome_barrier"]
    string_deg = ev["string_degree"]
    gwas = ev["gwas"]["ad_target_gene_counts"]
    comp_c = comp["competitive"]
    safety = comp["safety_tractability"]

    # 把屏障軸 pathway 也併入 target→pathway 映射
    for stid, pw in barrier.items():
        for t in pw["ad_targets"]:
            t2p.setdefault(t["symbol"], []).append(stid)

    # normalize 用的 max
    max_deg = max(string_deg.values()) if string_deg else 1
    max_gwas = max(gwas.values()) if gwas else 1
    max_safety = max((s["n_safety"] for s in safety.values()), default=1)

    scored = []
    for t in ot:
        sym = t["symbol"]
        dts = t["datatype_scores"]
        c = comp_c.get(sym, {})
        s = safety.get(sym, {})

        # D1 因果關聯: OT genetic_association + GWAS 命中
        d1 = 0.6 * dts.get("genetic_association", 0) + 0.4 * norm(gwas.get(sym, 0), 0, max_gwas)
        # D2 人類證據: OT literature + rna_expression
        d2 = 0.7 * dts.get("literature", 0) + 0.3 * dts.get("rna_expression", 0)
        # D3 可成藥性: tractable(SM 或 AB)= 1,皆無 = 0;有一種 0.6
        sm, ab = s.get("sm_tractable"), s.get("ab_tractable")
        d3 = 1.0 if (sm and ab) else (0.6 if (sm or ab) else 0.1)
        # D4 中心性: STRING degree
        d4 = norm(string_deg.get(sym, 0), 0, max_deg)
        # D5 安全(反向): 安全旗標越多扣越多
        d5 = 1.0 - norm(s.get("n_safety", 0), 0, max_safety)
        # D6 競品差異化(反向): AD 階段越高越擠 → 分越低;無 AD 藥 = 白地滿分
        ad_phase = c.get("max_phase_ad", 0)
        d6 = {0: 1.0, 1: 0.8, 2: 0.6, 3: 0.35, 4: 0.15}.get(int(ad_phase), 1.0)

        dims = {"D1_causal": d1, "D2_human": d2, "D3_drug": d3,
                "D4_central": d4, "D5_safety": d5, "D6_compete": d6}
        # 加權綜合分:證據(D1+D2)是主幹,可成藥/中心性次之,安全/競品為調節。
        # 不用等權 —— 等權會讓 D6(無AD藥=1.0)凌駕證據,把弱證據的冷門靶點推到頂。
        W = {"D1_causal": 0.30, "D2_human": 0.15, "D3_drug": 0.20,
             "D4_central": 0.10, "D5_safety": 0.10, "D6_compete": 0.15}
        overall = sum(dims[k] * W[k] for k in W)
        # 驗證度分(只看證據+可成藥,不管競爭)= fast-follow 價值
        validated = (d1 + d2 + d3 + d4) / 4
        # 白地分 = 證據強 × 競爭少
        whitespace = (0.5 * d1 + 0.3 * d2 + 0.2 * d4) * d6

        scored.append({
            "symbol": sym, "name": t["name"], "ot_score": t["overall_score"],
            "dims": {k: round(v, 3) for k, v in dims.items()},
            "overall": round(overall, 3), "validated": round(validated, 3),
            "whitespace": round(whitespace, 3),
            "ad_phase": ad_phase, "n_ad_drugs": c.get("n_ad_drugs", 0),
            "pathways": sorted(set(t2p.get(sym, []))),
        })

    with open(os.path.join(OUT_DIR, "ranking_scored.json"), "w") as f:
        json.dump(scored, f, indent=2, ensure_ascii=False)

    # === 產出 markdown ===
    def fmt_row(r):
        d = r["dims"]
        return (f"| {r['symbol']} | {r['overall']} | {d['D1_causal']} | {d['D2_human']} | "
                f"{d['D3_drug']} | {d['D4_central']} | {d['D5_safety']} | {d['D6_compete']} | "
                f"ph{int(r['ad_phase'])} |")

    by_overall = sorted(scored, key=lambda x: -x["overall"])
    by_validated = sorted(scored, key=lambda x: -x["validated"])
    by_whitespace = sorted([r for r in scored if r["ad_phase"] == 0], key=lambda x: -x["whitespace"])

    lines = []
    lines.append("# Batch 5 — AD 靶點 Ranking(6 維評分)\n")
    lines.append("> 執行日: 2026-06-30 | 來源: Batch 1-4 整合 | 等權 6 維,可在 ranking_scored.json 調權重重跑\n")
    lines.append("\n維度: D1因果 D2人類證據 D3可成藥 D4中心性 D5安全(反向) D6競品(反向,無AD藥=高分)\n")

    lines.append("\n## 榜 A — 綜合分 Top 25(平衡所有維度)\n")
    lines.append("| 靶點 | 綜合 | D1 | D2 | D3 | D4 | D5 | D6 | AD階段 |")
    lines.append("|---|---|---|---|---|---|---|---|---|")
    for r in by_overall[:25]:
        lines.append(fmt_row(r))

    lines.append("\n## 榜 B — 驗證度榜 Top 15(fast-follow / me-better,證據最硬不管競爭)\n")
    lines.append("| 靶點 | 驗證分 | 名稱 | AD階段 | AD藥數 |")
    lines.append("|---|---|---|---|---|")
    for r in by_validated[:15]:
        lines.append(f"| {r['symbol']} | {r['validated']} | {r['name'][:32]} | ph{int(r['ad_phase'])} | {r['n_ad_drugs']} |")

    lines.append("\n## 榜 C — 白地榜 Top 15(first-mover:有證據但零 AD 藥)\n")
    lines.append("| 靶點 | 白地分 | D1因果 | D4中心性 | 名稱 |")
    lines.append("|---|---|---|---|---|")
    for r in by_whitespace[:15]:
        lines.append(f"| {r['symbol']} | {r['whitespace']} | {r['dims']['D1_causal']} | {r['dims']['D4_central']} | {r['name'][:32]} |")

    # === 兩層:每條 pathway 下的 top 靶點(按綜合分)===
    lines.append("\n## 兩層結構 — Pathway → 靶點(按綜合分排序)\n")
    # pathway 顯示名
    pw_name = {pid: kegg[pid]["name"] for pid in kegg}
    pw_name.update({stid: barrier[stid]["name"] for stid in barrier})
    # pathway 重要性(用其下靶點綜合分 top5 和)
    pw_targets = {}
    for r in scored:
        for pid in r["pathways"]:
            pw_targets.setdefault(pid, []).append(r)
    pw_rank = sorted(pw_targets.items(),
                     key=lambda kv: -sum(sorted((x["overall"] for x in kv[1]), reverse=True)[:5]))
    for pid, rs in pw_rank:
        if pid not in pw_name: continue
        top = sorted(rs, key=lambda x: -x["overall"])[:6]
        names = ", ".join(f"{x['symbol']}({x['overall']})" for x in top)
        lines.append(f"- **{pw_name[pid]}** `{pid}` → {names}")

    with open(os.path.join(SESSION, "step6_pathway_ranking.md"), "w") as f:
        f.write("\n".join(lines))
    print("Saved step6_pathway_ranking.md")
    print(f"\nTop 5 綜合: {[r['symbol'] for r in by_overall[:5]]}")
    print(f"Top 5 白地: {[r['symbol'] for r in by_whitespace[:5]]}")

if __name__ == "__main__":
    main()
