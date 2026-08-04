#!/usr/bin/env python3
"""
L6 補丁 — 靶點方向性 (MoA direction: activate vs inhibit)
堵住 ranking 最大漏洞:排出重要靶點卻不知該 agonize 還是 antagonize。

方向性來源 (依可靠度):
  1. ChEMBL action_type — 已有藥的靶點,直接讀 INHIBITOR/AGONIST/... (最可靠)
  2. 無藥白地靶點 — 無藥物可參照,標 "unknown (待實驗/MR 確認)";
     這是誠實反映:白地靶點沒有方向硬證據,正是它"白地"的一部分。
     附生物學提示 (受體/配體/激酶類別) 供人工判讀,但不偽造確定性。
可重跑:python3 fetch_moa_direction.py
"""
import requests, json, os, time
from collections import Counter

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
CHEMBL = "https://www.ebi.ac.uk/chembl/api/data"

def chembl_action_types(tid):
    """回傳該靶點所有藥物的 action_type 分布。"""
    r = requests.get(f"{CHEMBL}/mechanism",
        params={"target_chembl_id": tid, "format": "json", "limit": 200}, timeout=90)
    r.raise_for_status()
    ms = r.json().get("mechanisms", [])
    at = Counter(m.get("action_type") for m in ms if m.get("action_type"))
    return dict(at)

def infer_direction(action_types):
    """從 action_type 分布推 activate / inhibit / mixed。"""
    if not action_types:
        return None
    activating = {"AGONIST", "PARTIAL AGONIST", "POSITIVE ALLOSTERIC MODULATOR",
                  "ACTIVATOR", "POSITIVE MODULATOR", "OPENER"}
    inhibiting = {"INHIBITOR", "ANTAGONIST", "NEGATIVE ALLOSTERIC MODULATOR",
                  "BLOCKER", "NEGATIVE MODULATOR", "DEGRADER", "INVERSE AGONIST"}
    act = sum(v for k, v in action_types.items() if k in activating)
    inh = sum(v for k, v in action_types.items() if k in inhibiting)
    if inh and not act:
        return "inhibit"
    if act and not inh:
        return "activate"
    if act and inh:
        return "mixed"
    return "other"

def biology_hint(name):
    """給無藥靶點的生物學提示(不偽造方向,只提示類別)。"""
    n = name.lower()
    if "receptor" in n:
        return "受體:AD 多為過度發炎 → 通常需 antagonize/block(待確認)"
    if "kinase" in n:
        return "激酶:通常 inhibit(待確認)"
    if "interleukin" in n and "receptor" not in n:
        return "細胞激素配體:通常中和/neutralize(待確認)"
    if "filaggrin" in n or "keratin" in n:
        return "屏障結構蛋白:方向是『恢復/補充』非抑制,非傳統 agonist/antagonist"
    return "無藥可參照 → 方向待實驗/孟德爾隨機化確認"

def main():
    comp = json.load(open(os.path.join(OUT_DIR, "competitive_batch4.json")))["competitive"]
    ot = {t["symbol"]: t for t in json.load(open(os.path.join(OUT_DIR, "opentargets_targets.json")))["targets"]}

    result = {}
    from_drug, from_hint = 0, 0
    for sym, c in comp.items():
        tid = c.get("chembl_id")
        name = ot.get(sym, {}).get("name", "")
        entry = {"symbol": sym, "name": name}
        ats = chembl_action_types(tid) if tid else {}
        direction = infer_direction(ats)
        if direction:
            entry["direction"] = direction
            entry["source"] = "ChEMBL action_type"
            entry["action_types"] = ats
            from_drug += 1
        else:
            entry["direction"] = "unknown"
            entry["source"] = "no drug — 待實驗/MR"
            entry["biology_hint"] = biology_hint(name)
            from_hint += 1
        result[sym] = entry
        time.sleep(0.12)

    path = os.path.join(OUT_DIR, "moa_direction.json")
    with open(path, "w") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)

    # 摘要
    print(f"方向性補完:{len(result)} 靶點 | 來自藥物 {from_drug} | 無藥待確認 {from_hint}")
    print("\n=== 白地靶點的方向性(最關鍵:這些沒藥,方向是真缺口)===")
    whitespace = ["IL7R", "IL6R", "IL2RA", "IL18R1", "FLG", "OVOL1", "CYP24A1"]
    for s in whitespace:
        if s in result:
            e = result[s]
            print(f"  {s:8s} {e['direction']:10s} | {e.get('biology_hint', e['source'])}")
    print("\n=== 已驗證靶點方向(對照,應與已知藥一致)===")
    for s in ["JAK1", "IL13", "IL4R", "IL31RA", "TYK2", "HRH1", "AHR"]:
        if s in result:
            e = result[s]
            print(f"  {s:8s} {e['direction']:10s} | {e.get('action_types', {})}")
    print(f"\nSaved → {path}")

if __name__ == "__main__":
    main()
