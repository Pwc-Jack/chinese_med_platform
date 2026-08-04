#!/usr/bin/env python3
"""
Batch 1 — Open Targets 骨架拉取
異位性皮膚炎 (atopic eczema) = MONDO_0004980 (現行 Open Targets ID;EFO_0000274 已 obsolete)
抓全部關聯靶點的 overallScore + datatypeScores,存成 JSON 供後續 ranking 使用。

可重跑:直接 python3 fetch_opentargets.py
"""
import requests, json, time, sys, os

URL = "https://api.platform.opentargets.org/api/v4/graphql"
DISEASE_ID = "MONDO_0004980"   # atopic eczema / atopic dermatitis
PAGE_SIZE = 500
TOP_N = 150                     # 存進 ranking 的數量;全表另存
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")

QUERY = """
query($efoId: String!, $index: Int!, $size: Int!){
  disease(efoId:$efoId){
    id name
    associatedTargets(page:{index:$index,size:$size}){
      count
      rows{
        target{
          id approvedSymbol approvedName biotype
          tractability{ label modality value }
        }
        score
        datatypeScores{ id score }
      }
    }
  }
}
"""

def fetch_all():
    rows, index, total = [], 0, None
    while True:
        r = requests.post(URL, json={"query": QUERY,
              "variables": {"efoId": DISEASE_ID, "index": index, "size": PAGE_SIZE}}, timeout=90)
        r.raise_for_status()
        d = r.json()["data"]["disease"]
        if total is None:
            total = d["associatedTargets"]["count"]
            print(f"Disease: {d['id']} {d['name']} | total associated targets = {total}")
        batch = d["associatedTargets"]["rows"]
        rows.extend(batch)
        print(f"  page {index}: +{len(batch)} (cum {len(rows)}/{total})")
        if len(rows) >= total or not batch:
            break
        index += 1
        time.sleep(0.3)
    return total, rows

def flatten(row):
    t = row["target"]
    dts = {x["id"]: round(x["score"], 4) for x in row["datatypeScores"]}
    # tractability: 取 small molecule / antibody 的最高 bucket 證據
    tract = {}
    for tr in (t.get("tractability") or []):
        if tr.get("value"):
            tract.setdefault(tr["modality"], []).append(tr["label"])
    return {
        "ensembl_id": t["id"],
        "symbol": t["approvedSymbol"],
        "name": t["approvedName"],
        "biotype": t.get("biotype"),
        "overall_score": round(row["score"], 4),
        "datatype_scores": dts,
        "tractability": tract,
    }

if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    total, rows = fetch_all()
    flat = [flatten(r) for r in rows]
    flat.sort(key=lambda x: x["overall_score"], reverse=True)

    # 全表
    full_path = os.path.join(OUT_DIR, "opentargets_targets_full.json")
    with open(full_path, "w") as f:
        json.dump({"disease_id": DISEASE_ID, "disease_name": "atopic eczema",
                   "total": total, "targets": flat}, f, indent=2, ensure_ascii=False)
    # top-N
    top_path = os.path.join(OUT_DIR, "opentargets_targets.json")
    with open(top_path, "w") as f:
        json.dump({"disease_id": DISEASE_ID, "disease_name": "atopic eczema",
                   "total": total, "top_n": TOP_N, "targets": flat[:TOP_N]},
                  f, indent=2, ensure_ascii=False)
    print(f"\nSaved {len(flat)} targets → {full_path}")
    print(f"Saved top {TOP_N} → {top_path}")
