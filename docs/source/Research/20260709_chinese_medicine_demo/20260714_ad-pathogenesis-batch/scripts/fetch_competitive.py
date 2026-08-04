#!/usr/bin/env python3
"""
Batch 4 — 競品 + 安全(填 D3/D5/D6)
  D6 競品: ChEMBL — 每靶點最高臨床階段(max_phase) + 是否有 AD 特異適應症藥物
  D5 安全: Open Targets — safety liabilities 數 + tractability(D3 強化)
專利擁擠度另以 WebFetch 半自動處理(見 step4 報告),本腳本不依賴專利 API token。
可重跑:python3 fetch_competitive.py
"""
import requests, json, os, time
from collections import defaultdict

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
CHEMBL = "https://www.ebi.ac.uk/chembl/api/data"
OT_URL = "https://api.platform.opentargets.org/api/v4/graphql"

# AD 適應症的藥物 ChEMBL ID 集合(一次抓全,之後比對)
def ad_indication_molecules():
    mols = set()
    for term in ["dermatitis", "eczema"]:
        offset = 0
        while True:
            r = requests.get(f"{CHEMBL}/drug_indication",
                params={"format": "json", "efo_term__icontains": term, "limit": 1000, "offset": offset}, timeout=90)
            r.raise_for_status()
            d = r.json()
            for x in d["drug_indications"]:
                mols.add(x["molecule_chembl_id"])
            if not d["page_meta"]["next"]:
                break
            offset += 1000
            time.sleep(0.2)
    return mols

def chembl_target_id(symbol):
    r = requests.get(f"{CHEMBL}/target/search",
        params={"q": symbol, "format": "json", "limit": 10}, timeout=60)
    r.raise_for_status()
    for t in r.json().get("targets", []):
        if t.get("organism") == "Homo sapiens" and t.get("target_type") == "SINGLE PROTEIN":
            return t["target_chembl_id"]
    # fallback: 第一個 human
    for t in r.json().get("targets", []):
        if t.get("organism") == "Homo sapiens":
            return t["target_chembl_id"]
    return None

def target_competitive(tid, ad_mols):
    """回傳 (max_phase 全部, max_phase 限AD適應症, 藥物數, AD藥物數)"""
    r = requests.get(f"{CHEMBL}/mechanism",
        params={"target_chembl_id": tid, "format": "json", "limit": 200}, timeout=90)
    r.raise_for_status()
    ms = r.json().get("mechanisms", [])
    if not ms:
        return 0, 0, 0, 0
    max_all = max((m.get("max_phase") or 0) for m in ms)
    ad_phases = [(m.get("max_phase") or 0) for m in ms if m["molecule_chembl_id"] in ad_mols]
    n_drugs = len({m["molecule_chembl_id"] for m in ms})
    n_ad = len({m["molecule_chembl_id"] for m in ms if m["molecule_chembl_id"] in ad_mols})
    return max_all, (max(ad_phases) if ad_phases else 0), n_drugs, n_ad

def ot_safety(ensembl_ids):
    """批次抓 OT safety liabilities 數 + tractability。"""
    q = """query($ids:[String!]!){
      targets(ensemblIds:$ids){
        id approvedSymbol
        safetyLiabilities{ event }
        tractability{ modality label value }
      }
    }"""
    out = {}
    for i in range(0, len(ensembl_ids), 100):
        chunk = ensembl_ids[i:i+100]
        r = requests.post(OT_URL, json={"query": q, "variables": {"ids": chunk}}, timeout=90)
        r.raise_for_status()
        for t in r.json()["data"]["targets"]:
            sm = [tr["label"] for tr in (t.get("tractability") or [])
                  if tr["modality"] == "SM" and tr["value"]]
            ab = [tr["label"] for tr in (t.get("tractability") or [])
                  if tr["modality"] == "AB" and tr["value"]]
            out[t["approvedSymbol"]] = {
                "n_safety": len(t.get("safetyLiabilities") or []),
                "sm_tractable": len(sm) > 0,
                "ab_tractable": len(ab) > 0,
            }
        time.sleep(0.2)
    return out

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    ot = json.load(open(os.path.join(OUT_DIR, "opentargets_targets.json")))  # top 150
    targets = ot["targets"]

    print("=== 抓 AD 適應症藥物清單 ===")
    ad_mols = ad_indication_molecules()
    print(f"  AD/eczema 適應症藥物: {len(ad_mols)} 個")

    print("\n=== ChEMBL 競品(top 80 靶點)===")
    comp = {}
    for i, t in enumerate(targets[:80]):
        sym = t["symbol"]
        tid = chembl_target_id(sym)
        if not tid:
            comp[sym] = {"chembl_id": None, "max_phase": 0, "max_phase_ad": 0, "n_drugs": 0, "n_ad_drugs": 0}
        else:
            mp, mp_ad, nd, nad = target_competitive(tid, ad_mols)
            comp[sym] = {"chembl_id": tid, "max_phase": mp, "max_phase_ad": mp_ad,
                         "n_drugs": nd, "n_ad_drugs": nad}
        if (i+1) % 20 == 0:
            print(f"  ...{i+1}/80")
        time.sleep(0.15)

    # 顯示有 AD 藥的靶點
    ad_targets = {k: v for k, v in comp.items() if v["n_ad_drugs"] > 0}
    print(f"\n  有 AD 適應症藥物的靶點: {len(ad_targets)}")
    for k, v in sorted(ad_targets.items(), key=lambda x: -x[1]["max_phase_ad"])[:15]:
        print(f"    {k:10s} AD最高階段=ph{v['max_phase_ad']:.0f}  AD藥數={v['n_ad_drugs']}  總藥數={v['n_drugs']}")

    print("\n=== Open Targets 安全 + tractability(D5/D3)===")
    safety = ot_safety([t["ensembl_id"] for t in targets])
    risky = sorted(safety.items(), key=lambda x: -x[1]["n_safety"])[:10]
    print("  安全旗標最多:", ", ".join(f"{k}({v['n_safety']})" for k, v in risky))

    out = {"ad_indication_drug_count": len(ad_mols),
           "competitive": comp, "safety_tractability": safety}
    path = os.path.join(OUT_DIR, "competitive_batch4.json")
    with open(path, "w") as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
    print(f"\nSaved → {path}")

if __name__ == "__main__":
    main()
