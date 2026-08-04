#!/usr/bin/env python3
"""Step 2 — 靶點譜。ChEMBL activity -> target,依權威 target_type 分 T1-T4,依 pchembl 分 E1-E4。
設計依據 step2_plan.md(前置實測發現細胞株/CYP 污染)。可重跑,有快取。"""
import requests, json, os, time, sys
from collections import defaultdict

BASE = os.path.dirname(__file__)
OUT  = os.path.join(BASE, "..", "data")
CACHE= os.path.join(OUT, "_target_cache.json")
CH   = "https://www.ebi.ac.uk/chembl/api/data"

ADMET_KEYS = ("cytochrome p450","abcb1","abcg2","abcc","udp-glucuronosyltransferase",
              "sulfotransferase","p-glycoprotein","translocase","carboxylesterase",
              "monoamine oxidase" )  # MAO 邊界:留 T1 但標記
ADMET_STRICT = ("cytochrome p450","abcb1","abcg2","abcc","udp-glucuronosyltransferase",
                "sulfotransferase","p-glycoprotein","atp-dependent translocase","carboxylesterase")

def get(url, params, tries=3, timeout=90):
    for i in range(tries):
        try:
            r = requests.get(url, params=params, timeout=timeout)
            if r.status_code == 200: return r.json()
        except Exception:
            pass
        time.sleep(1.5*(i+1))
    return None

def load_cache():
    if os.path.exists(CACHE):
        return json.load(open(CACHE))
    return {}

def classify(tinfo, pref):
    """依 ChEMBL 權威 target_type 分 T1-T4。"""
    ttype = (tinfo or {}).get("target_type") or ""
    p = (pref or "").lower()
    if ttype in ("CELL-LINE","ORGANISM","TISSUE","NO TARGET","UNCHECKED") or not ttype:
        return "T2" if ttype in ("CELL-LINE","TISSUE") else ("T2" if ttype=="ORGANISM" else "T4")
    if ttype in ("UNKNOWN","NON-MOLECULAR"): return "T4"
    if any(k in p for k in ADMET_STRICT): return "T3"
    if ttype in ("SINGLE PROTEIN","PROTEIN COMPLEX","PROTEIN FAMILY","PROTEIN-PROTEIN INTERACTION",
                 "CHIMERIC PROTEIN","PROTEIN NUCLEIC-ACID COMPLEX","SELECTIVITY GROUP"):
        return "T1"
    return "T4"

def grade(pch):
    if pch is None: return "E4"
    if pch >= 6: return "E1"
    if pch >= 5: return "E2"
    return "E3"

def main():
    comps = json.load(open(os.path.join(OUT,"compounds.json")))["compounds"]
    inc = [c for c in comps if c["status"]=="included" and c.get("chembl_id")]
    noch= [c for c in comps if c["status"]=="included" and not c.get("chembl_id")]
    cache = load_cache()

    pairs = defaultdict(lambda: {"acts":[], "pchembl":[], "types":set(), "actions":set()})
    meta  = {}
    per_compound_total = {}

    for c in inc:
        j = get(f"{CH}/activity", {"molecule_chembl_id":c["chembl_id"],"format":"json","limit":1000})
        acts = (j or {}).get("activities", [])
        per_compound_total[c["name"]] = len(acts)
        for a in acts:
            tid = a.get("target_chembl_id")
            if not tid: continue
            k = (c["name"], tid)
            pairs[k]["acts"].append(a.get("standard_type"))
            if a.get("pchembl_value"):
                try: pairs[k]["pchembl"].append(float(a["pchembl_value"]))
                except: pass
            if a.get("standard_type"): pairs[k]["types"].add(a["standard_type"])
            at = a.get("action_type")
            if isinstance(at, dict): at = at.get("action_type") or at.get("parent_type")
            if at: pairs[k]["actions"].add(str(at))
            meta[tid] = {"pref": a.get("target_pref_name"), "org": a.get("target_organism")}
        print(f"  act {c['herb_zh']:5s} {c['name'][:28]:29s} n={len(acts)}", flush=True)
        time.sleep(0.3)

    # 靶點分類(查權威 target_type)
    tids = sorted(meta.keys())
    print(f"\n  unique targets to classify: {len(tids)}", flush=True)
    for i,tid in enumerate(tids):
        if tid in cache: continue
        j = get(f"{CH}/target/{tid}", {"format":"json"}, timeout=60)
        if j:
            comps_ = j.get("target_components") or []
            up = comps_[0].get("accession") if comps_ else None
            cache[tid] = {"target_type": j.get("target_type"),
                          "pref_name": j.get("pref_name"),
                          "organism": j.get("organism"),
                          "uniprot": up}
        else:
            cache[tid] = {"target_type": None, "pref_name": meta[tid]["pref"],
                          "organism": meta[tid]["org"], "uniprot": None}
        if i % 25 == 0:
            json.dump(cache, open(CACHE,"w"), indent=1)
            print(f"    classified {i}/{len(tids)}", flush=True)
        time.sleep(0.12)
    json.dump(cache, open(CACHE,"w"), indent=1)

    herb_of = {c["name"]: c["herb_zh"] for c in comps}
    rows=[]
    for (cname, tid), v in pairs.items():
        ti = cache.get(tid, {})
        pref = ti.get("pref_name") or meta[tid]["pref"]
        tier = classify(ti, pref)
        best = max(v["pchembl"]) if v["pchembl"] else None
        rows.append({
            "compound": cname, "herb_zh": herb_of.get(cname),
            "target_chembl_id": tid, "target_pref_name": pref,
            "target_type": ti.get("target_type"), "organism": ti.get("organism") or meta[tid]["org"],
            "uniprot": ti.get("uniprot"),
            "tier": tier, "evidence_grade": grade(best),
            "best_pchembl": best, "n_activities": len(v["acts"]),
            "activity_types": sorted(x for x in v["types"] if x),
            "action_type": sorted(v["actions"]) or None,
        })

    out = {"rows": rows,
           "compounds_queried": len(inc),
           "compounds_without_chembl": [c["name"] for c in noch],
           "per_compound_activity_total": per_compound_total}
    json.dump(out, open(os.path.join(OUT,"targets.json"),"w"), indent=2, ensure_ascii=False)

    from collections import Counter
    print("\n=== TIER ===", Counter(r["tier"] for r in rows))
    print("=== GRADE(T1 only) ===", Counter(r["evidence_grade"] for r in rows if r["tier"]=="T1"))
    t1=[r for r in rows if r["tier"]=="T1"]
    print(f"T1 pairs={len(t1)} unique T1 targets={len(set(r['target_chembl_id'] for r in t1))}")
    print(f"T1 with uniprot={sum(1 for r in t1 if r['uniprot'])}")
    print("\nper-herb T1 unique targets:")
    hb=defaultdict(set)
    for r in t1: hb[r["herb_zh"]].add(r["target_chembl_id"])
    for h,s in sorted(hb.items(), key=lambda x:-len(x[1])): print(f"   {h:6s} {len(s)}")
    print("\nSaved -> data/targets.json")

if __name__ == "__main__":
    main()
