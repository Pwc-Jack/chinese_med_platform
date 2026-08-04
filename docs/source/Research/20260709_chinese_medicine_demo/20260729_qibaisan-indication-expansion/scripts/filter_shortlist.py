#!/usr/bin/env python3
"""Step 4 — 過濾關卡。規則於 step4_plan.md 事前定案,執行時不得調整。
X1 傘狀(descendants>100) / X2 無特異高分靶點(<0.5) / X3 化合物端偏差 / X4 體細胞突變主導
存活後分 P1/P2/P3,複合排序。可重跑,有快取。"""
import requests, json, os, time
from collections import Counter, defaultdict

BASE=os.path.dirname(__file__); OUT=os.path.join(BASE,"..","data")
DC=os.path.join(OUT,"_disease_cache.json")
OT="https://api.platform.opentargets.org/api/v4/graphql"

# ---- 事前定案的閾值(step4_plan.md §三)----
UMBRELLA_DESC_MAX = 100
SPECIFIC_SCORE_MIN = 0.5
PAN_COMPOUNDS = {"Quercetin","Resveratrol","Gallic acid"}
PHOTOTOXIC = {"Xanthotoxin","Bergapten"}
SAFETY_FLAGGED = {"Aristolochic acid I","Safrole","Methyleugenol","Higenamine"}
# Step2 零人類T1靶點的化合物(表現型證據需 Step5 救回)
ZERO_T1 = {"Atractylodin","Cerebroside B","Coelonin","Dactylorhin A","Dehydropachymic acid",
           "Dehydrotumulosic acid","Gymnoside","Militarine","Pachymic acid","Poricoic acid A"}

Q = """query($id:String!){disease(efoId:$id){name descendants
 associatedTargets(page:{index:0,size:0}){count}}}"""

def jload(p): return json.load(open(p)) if os.path.exists(p) else {}

def fetch_disease(did):
    for i in range(3):
        try:
            r=requests.post(OT,json={"query":Q,"variables":{"id":did}},timeout=90)
            if r.status_code==200:
                d=r.json().get("data",{}).get("disease")
                if d:
                    return {"name":d.get("name"),
                            "n_descendants":len(d.get("descendants") or []),
                            "n_assoc_targets":(d.get("associatedTargets") or {}).get("count")}
                return {"_missing":True}
        except Exception: pass
        time.sleep(1.2*(i+1))
    return {"_fail":True}

def main():
    ind=json.load(open(os.path.join(OUT,"indications.json")))
    cands=ind["candidates"]
    cache=jload(DC)
    todo=[c["disease_id"] for c in cands if c["disease_id"] not in cache]
    print(f"candidates={len(cands)}  to fetch={len(todo)}",flush=True)
    for i,did in enumerate(todo):
        cache[did]=fetch_disease(did)
        if i%50==0:
            json.dump(cache,open(DC,"w"),indent=1); print(f"  {i}/{len(todo)}",flush=True)
        time.sleep(0.1)
    json.dump(cache,open(DC,"w"),indent=1)

    rejected=defaultdict(list); survivors=[]
    for c in cands:
        m=cache.get(c["disease_id"],{})
        nd=m.get("n_descendants"); nat=m.get("n_assoc_targets")
        c["n_descendants"]=nd; c["n_assoc_targets"]=nat
        spec_hi=[t for t in c["targets"].values() if (not t["is_pan"]) and t["score"]>=SPECIFIC_SCORE_MIN]
        c["n_spec_strict"]=len(spec_hi)

        # X1 傘狀
        if nd is not None and nd > UMBRELLA_DESC_MAX:
            rejected["X1_umbrella"].append(c); continue
        # X2 無特異高分靶點
        if not spec_hi:
            rejected["X2_no_specific_target"].append(c); continue
        # X3 化合物端偏差
        if c["driven_by_pan_compound"]:
            rejected["X3_pan_compound_bias"].append(c); continue
        # X4 體細胞突變主導
        if c["best_datatype"]=="somatic_mutation":
            rejected["X4_somatic_mutation"].append(c); continue

        # 富集率(M21)
        c["enrichment"] = round(c["n_spec_strict"]/nat,6) if nat else None
        # 分級
        if c["n_herb_hits"]>=2 and c["n_spec_strict"]>=2: c["grade"]="P1"
        elif c["n_spec_strict"]>=1: c["grade"]="P2"
        else: c["grade"]="P3"
        # 旗標
        f=[]
        comps=set(c["compounds"])
        areas=" ".join(c["therapeutic_areas"]).lower()
        if comps & PHOTOTOXIC and ("cancer" in areas or "neoplasm" in areas):
            f.append("phototoxic_reversal")
        if comps & SAFETY_FLAGGED: f.append("safety_dominated")
        if c["evidence_flavor"]=="clinical_driven": f.append("clinical_driven")
        if c["evidence_flavor"]=="genetic_driven": f.append("genetic_driven")
        if comps and comps <= ZERO_T1: f.append("phenotypic_only_herb")
        c["flags"]=f
        survivors.append(c)

    gorder={"P1":0,"P2":1,"P3":2}
    survivors.sort(key=lambda c:(gorder[c["grade"]], -(c["enrichment"] or 0),
                                 -c["n_spec_strict"], -c["n_herb_hits"], -c["max_score"]))

    out={"survivors":survivors,
         "rejected_counts":{k:len(v) for k,v in rejected.items()},
         "rejected":{k:[{"disease":x["disease"],"disease_id":x["disease_id"],
                         "n_descendants":x.get("n_descendants"),
                         "n_spec_strict":x.get("n_spec_strict"),
                         "best_datatype":x.get("best_datatype"),
                         "compounds":x["compounds"]} for x in v]
                     for k,v in rejected.items()},
         "params":{"umbrella_desc_max":UMBRELLA_DESC_MAX,"specific_score_min":SPECIFIC_SCORE_MIN,
                   "pan_compounds":sorted(PAN_COMPOUNDS),"phototoxic":sorted(PHOTOTOXIC),
                   "safety_flagged":sorted(SAFETY_FLAGGED)}}
    json.dump(out,open(os.path.join(OUT,"shortlist.json"),"w"),indent=2,ensure_ascii=False)

    print(f"\n=== FUNNEL: {len(cands)} -> survivors {len(survivors)}")
    for k,v in sorted(rejected.items()): print(f"   rejected {k:26s} {len(v)}")
    print("\ngrades:",Counter(c["grade"] for c in survivors))
    print("flags:",Counter(f for c in survivors for f in c["flags"]))
    print("\n--- internal validity check (config frozen) ---")
    sn={c["disease"].lower() for c in survivors}
    for kw in ["psoriasis","atopic eczema","acne"]:
        hit=[c for c in survivors if c["disease"].lower()==kw]
        if hit:
            h=hit[0]; print(f"   PASS {kw:14s} grade={h['grade']} spec={h['n_spec_strict']} herbs={h['n_herb_hits']} enrich={h['enrichment']}")
        else:
            r=[k for k,v in rejected.items() if any(x["disease"].lower()==kw for x in v)]
            print(f"   FAIL {kw:14s} rejected_by={r}")
    print("\n--- top 25 survivors (composite order) ---")
    for c in survivors[:25]:
        print(f"  {c['grade']} en={(c['enrichment'] or 0)*100:5.2f}% spec={c['n_spec_strict']:>2} herbs={c['n_herb_hits']} "
              f"desc={c['n_descendants']:>3} {c['disease'][:40]:41s} {','.join(c['flags'])[:34]}")
    print("\nSaved -> data/shortlist.json")

if __name__=="__main__": main()
