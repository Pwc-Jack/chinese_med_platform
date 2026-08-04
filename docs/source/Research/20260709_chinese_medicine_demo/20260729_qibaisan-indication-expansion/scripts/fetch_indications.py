#!/usr/bin/env python3
"""Step 3 — 靶點 → 疾病反查(Open Targets)。
設計依據 step3_plan.md:promiscuity 用「score>=0.3 關聯數」(M11 校正),
記錄 datatype 分解(M12)、pan-compound 偏差旗標(M13)、癌症佔比檢查(M14)。
可重跑,有快取。"""
import requests, json, os, time
from collections import defaultdict, Counter

BASE=os.path.dirname(__file__); OUT=os.path.join(BASE,"..","data")
ENSC=os.path.join(OUT,"_ensembl_cache.json"); OTC=os.path.join(OUT,"_ot_cache.json")
OT="https://api.platform.opentargets.org/api/v4/graphql"
PAN_PRIOR={"TNF","IL6","IL1B","NFKB1","RELA","STAT3","PTGS2","NOS2","MAPK1","MAPK3","AKT1","TP53","CASP3"}
PAN_COMPOUNDS={"Quercetin","Resveratrol","Gallic acid"}
PROM_HI_THRESHOLD=0.3      # 算 promiscuity 用的分數線
PROM_COUNT_LIMIT=40        # M11: >40 個高分關聯 = 泛靶點
MIN_SCORE=0.1              # 反查時丟棄 <0.1 的極弱關聯

Q="""query($id:String!,$n:Int!){target(ensemblId:$id){approvedSymbol
 associatedDiseases(page:{index:0,size:$n}){count rows{score datatypeScores{id score}
 disease{id name therapeuticAreas{id name}}}}}}"""

def jload(p): return json.load(open(p)) if os.path.exists(p) else {}

def uniprot_to_ensembl(acc):
    try:
        r=requests.get(f"https://rest.uniprot.org/uniprotkb/{acc}.json",timeout=45)
        if r.status_code!=200: return None,None
        j=r.json()
        gene=None
        gs=j.get("genes") or []
        if gs: gene=(gs[0].get("geneName") or {}).get("value")
        egs=set()
        for x in j.get("uniProtKBCrossReferences",[]):
            if x.get("database")=="Ensembl":
                for p in x.get("properties",[]):
                    if p.get("key")=="GeneId": egs.add(p["value"].split(".")[0])
        return (sorted(egs)[0] if egs else None), gene
    except Exception:
        return None,None

def ot_query(ens,n=250):
    for i in range(3):
        try:
            r=requests.post(OT,json={"query":Q,"variables":{"id":ens,"n":n}},timeout=90)
            if r.status_code==200:
                d=r.json().get("data",{}).get("target")
                if d: return d
                return None
        except Exception: pass
        time.sleep(1.5*(i+1))
    return None

def main():
    tg=json.load(open(os.path.join(OUT,"targets.json")))
    t1=[r for r in tg["rows"] if r["tier"]=="T1"]
    # target -> compounds/herbs
    tinfo=defaultdict(lambda:{"compounds":set(),"herbs":set(),"pref":None,"best_pchembl":None,"grades":set()})
    for r in t1:
        if not r.get("uniprot"): continue
        e=tinfo[r["uniprot"]]
        e["compounds"].add(r["compound"]); e["herbs"].add(r["herb_zh"]); e["pref"]=r["target_pref_name"]
        e["grades"].add(r["evidence_grade"])
        if r.get("best_pchembl"):
            e["best_pchembl"]=max(e["best_pchembl"] or 0, r["best_pchembl"])
    print(f"unique uniprots: {len(tinfo)}")

    enc=jload(ENSC)
    for i,acc in enumerate(sorted(tinfo)):
        if acc in enc: continue
        ens,gene=uniprot_to_ensembl(acc); enc[acc]={"ensembl":ens,"gene":gene}
        if i%40==0: json.dump(enc,open(ENSC,"w"),indent=1); print(f"  map {i}/{len(tinfo)}",flush=True)
        time.sleep(0.1)
    json.dump(enc,open(ENSC,"w"),indent=1)
    mapped={a:v for a,v in enc.items() if v.get("ensembl")}
    print(f"mapped {len(mapped)}/{len(tinfo)}; failed={len(tinfo)-len(mapped)}")

    otc=jload(OTC)
    ens_list=sorted({v["ensembl"] for a,v in mapped.items() if a in tinfo})
    print(f"unique ensembl to query: {len(ens_list)}")
    for i,ens in enumerate(ens_list):
        if ens in otc: continue
        d=ot_query(ens)
        otc[ens]=d if d else {"_fail":True}
        if i%25==0: json.dump(otc,open(OTC,"w"),indent=1); print(f"  ot {i}/{len(ens_list)}",flush=True)
        time.sleep(0.25)
    json.dump(otc,open(OTC,"w"),indent=1)

    # per-target promiscuity + disease aggregation
    tprom={}; dis=defaultdict(lambda:{"name":None,"areas":set(),"targets":{},"compounds":set(),
            "herbs":set(),"max_score":0.0,"dts":Counter(),"best_dt":None})
    for acc,v in mapped.items():
        ens=v["ensembl"]; gene=v.get("gene"); d=otc.get(ens)
        if not d or d.get("_fail"): continue
        rows=d["associatedDiseases"]["rows"]; total=d["associatedDiseases"]["count"]
        hi=sum(1 for x in rows if x["score"]>=PROM_HI_THRESHOLD)
        sym=d.get("approvedSymbol") or gene
        is_pan = (hi>PROM_COUNT_LIMIT) or (sym in PAN_PRIOR)
        tprom[acc]={"ensembl":ens,"symbol":sym,"pref":tinfo[acc]["pref"],"total_assoc":total,
                    "hi_assoc":hi,"is_pan":is_pan,
                    "pan_reason":("track_B_prior" if sym in PAN_PRIOR else ("track_A_count" if hi>PROM_COUNT_LIMIT else None)),
                    "compounds":sorted(tinfo[acc]["compounds"]),"herbs":sorted(tinfo[acc]["herbs"]),
                    "best_pchembl":tinfo[acc]["best_pchembl"]}
        for x in rows:
            if x["score"]<MIN_SCORE: continue
            did=x["disease"]["id"]; e=dis[did]
            e["name"]=x["disease"]["name"]
            for ta in x["disease"].get("therapeuticAreas") or []: e["areas"].add(ta["name"])
            e["targets"][acc]={"symbol":sym,"score":x["score"],"is_pan":is_pan}
            e["compounds"].update(tinfo[acc]["compounds"]); e["herbs"].update(tinfo[acc]["herbs"])
            if x["score"]>e["max_score"]:
                e["max_score"]=x["score"]
                dt=sorted(x["datatypeScores"],key=lambda z:-z["score"])
                e["best_dt"]=dt[0]["id"] if dt else None
            for t in x["datatypeScores"]: e["dts"][t["id"]]+=1

    cands=[]
    for did,e in dis.items():
        spec=[a for a,t in e["targets"].items() if not t["is_pan"]]
        spec_hi=[a for a in spec if e["targets"][a]["score"]>=0.3]
        flavor = {"clinical":"clinical_driven","genetic_association":"genetic_driven",
                  "literature":"literature_driven"}.get(e["best_dt"], e["best_dt"] or "unknown")
        cands.append({"disease_id":did,"disease":e["name"],"therapeutic_areas":sorted(e["areas"]),
            "n_target_hits":len(e["targets"]),"n_specific_target_hits":len(spec),
            "n_specific_hi_target_hits":len(spec_hi),
            "n_compound_hits":len(e["compounds"]),"n_herb_hits":len(e["herbs"]),
            "compounds":sorted(e["compounds"]),"herbs":sorted(e["herbs"]),
            "max_score":round(e["max_score"],4),"best_datatype":e["best_dt"],"evidence_flavor":flavor,
            "driven_by_pan_compound": bool(e["compounds"]) and e["compounds"].issubset(PAN_COMPOUNDS),
            "targets":{a:{"symbol":t["symbol"],"score":round(t["score"],4),"is_pan":t["is_pan"]}
                       for a,t in sorted(e["targets"].items(),key=lambda z:-z[1]["score"])}})
    cands.sort(key=lambda c:(-c["n_specific_hi_target_hits"],-c["n_herb_hits"],-c["max_score"]))

    out={"candidates":cands,"target_promiscuity":tprom,
         "params":{"prom_hi_threshold":PROM_HI_THRESHOLD,"prom_count_limit":PROM_COUNT_LIMIT,
                   "min_score":MIN_SCORE,"pan_prior":sorted(PAN_PRIOR),"pan_compounds":sorted(PAN_COMPOUNDS)},
         "mapping":{"uniprots":len(tinfo),"mapped":len(mapped),
                    "failed":[a for a in tinfo if a not in mapped]}}
    json.dump(out,open(os.path.join(OUT,"indications.json"),"w"),indent=2,ensure_ascii=False)

    print(f"\n=== candidates: {len(cands)}")
    print("pan targets:",sum(1 for v in tprom.values() if v['is_pan']),"/",len(tprom))
    onc=[c for c in cands if any('cancer' in a.lower() or 'neoplasm' in a.lower() for a in c['therapeutic_areas'])]
    print(f"cancer-area candidates: {len(onc)} ({100*len(onc)//max(len(cands),1)}%)  <-- R9 check")
    print("evidence_flavor:",Counter(c['evidence_flavor'] for c in cands))
    print("\n--- internal validity preview (config control indications) ---")
    for kw in ["atopic","psoriasis","acne"]:
        m=[c for c in cands if kw in c['disease'].lower()]
        print(f"  {kw:10s} {len(m)} hits",
              [(x['disease'], x['n_specific_hi_target_hits'], x['n_herb_hits']) for x in m[:4]])
    print("\n--- top 20 by specific-hi-target hits ---")
    for c in cands[:20]:
        print(f"  spec_hi={c['n_specific_hi_target_hits']:>2} herbs={c['n_herb_hits']} sc={c['max_score']:.2f} "
              f"{c['evidence_flavor'][:16]:17s} {c['disease'][:46]}")
    print("\nSaved -> data/indications.json")

if __name__=="__main__": main()
