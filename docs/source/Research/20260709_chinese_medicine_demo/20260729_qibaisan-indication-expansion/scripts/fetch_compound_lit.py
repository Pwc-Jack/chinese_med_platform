#!/usr/bin/env python3
"""Step 1-B/1-C — PubMed 成分/藥理查詢(七味藥)。
輸出 data/lit_raw.json:每味藥的候選化合物證據文獻。
可重跑。"""
import requests, json, os, time, sys

OUT = os.path.join(os.path.dirname(__file__), "..", "data")
E = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"

QUERIES = {
  "白朮": ["\"Atractylodes macrocephala\" AND (atractylenolide OR constituent OR \"active compound\")",
          "\"Atractylodes macrocephala\" AND (anti-inflammatory OR pharmacology) AND (compound OR atractylenolide)"],
  "白芨": ["\"Bletilla striata\" AND (phenanthrene OR bibenzyl OR militarine OR constituent)",
          "\"Bletilla striata\" AND (anti-inflammatory OR pharmacology OR bioactivity)"],
  "白蘞": ["\"Ampelopsis japonica\" AND (constituent OR compound OR phenolic OR flavonoid)",
          "\"Ampelopsis japonica\" AND (anti-inflammatory OR pharmacology OR bioactivity)"],
  "白茯苓": ["(\"Poria cocos\" OR \"Wolfiporia extensa\" OR \"Wolfiporia cocos\") AND (triterpene OR pachymic OR constituent)",
           "(\"Poria cocos\" OR \"Wolfiporia extensa\") AND (anti-inflammatory OR pharmacology OR bioactivity)"],
  "白芷": ["\"Angelica dahurica\" AND (coumarin OR furanocoumarin OR constituent OR imperatorin)",
          "\"Angelica dahurica\" AND (anti-inflammatory OR pharmacology OR bioactivity)"],
  "白附子": ["\"Typhonium giganteum\" AND (constituent OR compound OR phytochemical OR isolation)",
           "\"Typhonium giganteum\" AND (anti-inflammatory OR pharmacology OR bioactivity OR cytokine)",
           "\"Typhonii Rhizoma\""],
  "細辛": ["(\"Asarum heterotropoides\" OR \"Asarum sieboldii\" OR \"Asari Radix\") AND (constituent OR compound OR \"essential oil\" OR lignan)",
          "(\"Asarum heterotropoides\" OR \"Asarum sieboldii\" OR asarone) AND (anti-inflammatory OR pharmacology OR mechanism)",
          "Asarum AND (\"aristolochic acid\" OR nephrotoxicity OR hepatotoxicity OR safety OR toxicity)"],
}

def esearch(q, n=40):
    r = requests.get(f"{E}/esearch.fcgi", params={"db":"pubmed","term":q,"retmax":n,"retmode":"json"}, timeout=60)
    r.raise_for_status()
    return r.json()["esearchresult"]

def esummary(ids):
    if not ids: return {}
    r = requests.get(f"{E}/esummary.fcgi", params={"db":"pubmed","id":",".join(ids),"retmode":"json"}, timeout=60)
    r.raise_for_status()
    return r.json().get("result", {})

def main():
    out = {}
    for herb, qs in QUERIES.items():
        out[herb] = {"queries": [], "pmids": {}}
        for q in qs:
            time.sleep(0.4)
            try:
                j = esearch(q)
                ids = j.get("idlist", [])
                out[herb]["queries"].append({"query": q, "count": int(j.get("count", 0)), "retrieved": len(ids)})
                time.sleep(0.4)
                res = esummary(ids)
                for pid in ids:
                    it = res.get(pid, {})
                    if it:
                        out[herb]["pmids"][pid] = {
                            "title": it.get("title",""),
                            "year": (it.get("pubdate","") or "")[:4],
                            "journal": it.get("source",""),
                        }
                print(f"  {herb:5s} count={j.get('count'):>5} got={len(ids):>3} | {q[:60]}", flush=True)
            except Exception as ex:
                out[herb]["queries"].append({"query": q, "error": str(ex)[:120]})
                print(f"  {herb:5s} ERROR {str(ex)[:80]}", flush=True)
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, "lit_raw.json")
    json.dump(out, open(p,"w"), indent=2, ensure_ascii=False)
    print(f"\nSaved -> {p}")
    for h in out: print(f"  {h:5s} unique PMIDs = {len(out[h]['pmids'])}")

if __name__ == "__main__":
    main()
