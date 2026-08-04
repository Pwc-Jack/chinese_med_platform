#!/usr/bin/env python3
"""Step 5 — 三元組歸因 + 機制軸聚類(M25/M26)。
廢除疾病層級 compounds 聚合;每條 (compound,target,disease) 帶效價與歸因。"""
import json, os, re
from collections import defaultdict, Counter

OUT=os.path.join(os.path.dirname(__file__),"..","data")
TOX={"Aristolochic acid I","Safrole","Methyleugenol"}
DOPING={"Higenamine"}
PHOTO={"Xanthotoxin","Bergapten"}
ZERO_T1={"Atractylodin","Cerebroside B","Coelonin","Dactylorhin A","Dehydropachymic acid",
         "Dehydrotumulosic acid","Gymnoside","Militarine","Pachymic acid","Poricoic acid A"}

def fam(s):
    m=re.match(r'^([A-Z]+?)(\d+[A-Z]*)?$', s or ''); return m.group(1) if m else (s or "?")

def main():
    tg=json.load(open(os.path.join(OUT,"targets.json")))
    sl=json.load(open(os.path.join(OUT,"shortlist.json")))["survivors"]

    # uniprot -> [(compound,herb,pchembl,grade)]
    cbyt=defaultdict(list)
    for r in tg["rows"]:
        if r["tier"]!="T1": continue
        cbyt[r["uniprot"]].append({"compound":r["compound"],"herb":r["herb_zh"],
            "pchembl":r["best_pchembl"],"grade":r["evidence_grade"],
            "target_name":r["target_pref_name"]})

    triples=[]; axes=defaultdict(lambda:{"diseases":set(),"targets":{},"compounds":{},"herbs":set(),
                                          "best_grade":"E4","best_pchembl":None})
    for x in sl:
        for up,t in x["targets"].items():
            if t["is_pan"] or t["score"]<0.5: continue
            for c in cbyt.get(up,[]):
                g=c["grade"]
                tri={"disease":x["disease"],"disease_id":x["disease_id"],
                     "target":t["symbol"],"uniprot":up,"assoc_score":t["score"],
                     "compound":c["compound"],"herb":c["herb"],
                     "pchembl":c["pchembl"],"grade":g,
                     "evidence_flavor":x["evidence_flavor"],
                     "flags":[]}
                if c["compound"] in TOX: tri["flags"].append("tox_compound")
                if c["compound"] in DOPING: tri["flags"].append("doping_pharmacology")
                if c["compound"] in PHOTO: tri["flags"].append("phototoxic_compound")
                triples.append(tri)
                k=fam(t["symbol"])
                a=axes[k]
                a["diseases"].add(x["disease"]); a["targets"][t["symbol"]]=up
                a["herbs"].add(c["herb"])
                cur=a["compounds"].setdefault(c["compound"],{"herb":c["herb"],"grade":g,"pchembl":c["pchembl"]})
                if c["pchembl"] and (cur["pchembl"] is None or c["pchembl"]>cur["pchembl"]):
                    cur.update({"grade":g,"pchembl":c["pchembl"]})
                if c["pchembl"] and (a["best_pchembl"] is None or c["pchembl"]>a["best_pchembl"]):
                    a["best_pchembl"]=c["pchembl"]; a["best_grade"]=g

    out_axes=[]
    for k,a in axes.items():
        strong=[c for c,v in a["compounds"].items() if v["grade"] in ("E1","E2")]
        out_axes.append({"axis":k,"n_diseases":len(a["diseases"]),
            "diseases":sorted(a["diseases"]),"targets":sorted(a["targets"]),
            "herbs":sorted(a["herbs"]),
            "compounds":{c:v for c,v in sorted(a["compounds"].items(),
                          key=lambda z:-(z[1]["pchembl"] or 0))},
            "strong_compounds":strong,"best_grade":a["best_grade"],
            "best_pchembl":a["best_pchembl"],
            "all_tox": bool(a["compounds"]) and set(a["compounds"])<=(TOX|DOPING)})
    out_axes.sort(key=lambda z:(-len(z["strong_compounds"]), -(z["best_pchembl"] or 0), -z["n_diseases"]))

    res={"triples":triples,"axes":out_axes,
         "stats":{"n_triples":len(triples),"n_axes":len(out_axes),
                  "n_diseases":len({t['disease'] for t in triples}),
                  "triples_with_potency":sum(1 for t in triples if t["grade"] in ("E1","E2")),
                  "zero_t1_compounds":sorted(ZERO_T1)}}
    json.dump(res,open(os.path.join(OUT,"crosswalk.json"),"w"),indent=2,ensure_ascii=False)

    print(f"triples={len(triples)} axes={len(out_axes)} diseases={res['stats']['n_diseases']}")
    print(f"triples with E1/E2 potency = {res['stats']['triples_with_potency']}")
    print("\n=== 機制軸(依有效價證據的化合物數排序)top 18 ===")
    for a in out_axes[:18]:
        sc=", ".join(f"{c}({a['compounds'][c]['herb']},{a['compounds'][c]['grade']},p={a['compounds'][c]['pchembl']})"
                     for c in a["strong_compounds"][:3])
        print(f"  [{a['axis']:8s}] tgt={len(a['targets'])} dis={a['n_diseases']:>3} herbs={len(a['herbs'])} "
              f"best={a['best_grade']}/{a['best_pchembl']} tox_only={a['all_tox']}")
        print(f"       strong: {sc if sc else '—'}")
        print(f"       diseases: {', '.join(a['diseases'][:5])}{'...' if a['n_diseases']>5 else ''}")
    print("\nSaved -> data/crosswalk.json")

if __name__=="__main__": main()
