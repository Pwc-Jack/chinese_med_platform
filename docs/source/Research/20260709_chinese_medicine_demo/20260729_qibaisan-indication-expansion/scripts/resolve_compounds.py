#!/usr/bin/env python3
"""Step 1-D/1-E — 候選化合物 → PubChem CID + ChEMBL ID + bioactivity count.
候選名單來自 Step 1-B/1-C 文獻標題人工萃取(見 step1_compound_pool.md 的證據欄)。
輸出 data/compounds.json。可重跑。"""
import requests, json, os, time

OUT = os.path.join(os.path.dirname(__file__), "..", "data")
PC = "https://pubchem.ncbi.nlm.nih.gov/rest/pug"
CH = "https://www.ebi.ac.uk/chembl/api/data"

# herb -> [(compound, inclusion_route_hint, evidence_pmid, note)]
CANDIDATES = {
 "白朮": [
   ("Atractylenolide III","C3_inherited","35114907","母 session 已建"),
   ("Atractylenolide I","C1","42409589;41599296","SIRT1/NAFLD;抗癌綜述"),
   ("Atractylenolide II","C1","41992343","TNIP2/NF-kB 急性肺損傷"),
   ("Atractylodin","C1","40807315","抗 H.pylori 倍半萜"),
   ("Biatractylolide","C1","41151544","二聚體"),
 ],
 "白芨": [
   ("Coelonin","C3_inherited","31500401","母 session 已建"),
   ("Militarine","C3_inherited","38293334","母 session 已建"),
   ("Batatasin III","C1","","Bletilla 二氫菲類代表"),
   ("Dactylorhin A","C1","","Bletilla 糖苷"),
   ("Gymnoside","C1","","Bletilla 苷類"),
 ],
 "白蘞": [
   ("Gallic acid","C3_inherited","33212373","母 session 已建"),
   ("Sitogluside","C1","34603597","網藥鑑定為美白活性成分"),
   ("Momordin I","C1","12168888","誘導 HL-60 凋亡"),
   ("Resveratrol","C1","34278895","Ampelopsis 酚類"),
   ("Quercetin","C1","35883719","抗氧化/抗醣苷酶"),
 ],
 "白茯苓": [
   ("Pachymic acid","C3_inherited","","母 session 已建"),
   ("Dehydropachymic acid","C1","","羊毛甾烷三萜"),
   ("Poricoic acid A","C1","","三萜,腎相關文獻多"),
   ("Dehydrotumulosic acid","C1","","三萜"),
   ("Ergosterol peroxide","C1","","Poria 甾醇"),
 ],
 "白芷": [
   ("Phellopterin","C3_inherited","36179418","母 session POC 核心"),
   ("Imperatorin","C3_inherited","","母 session 已建"),
   ("Isoimperatorin","C1","","呋喃香豆素"),
   ("Byakangelicin","C1","","白芷特徵香豆素"),
   ("Oxypeucedanin","C1","","呋喃香豆素"),
   ("Xanthotoxin","C1","","= methoxsalen,已知光化療藥"),
   ("Bergapten","C1","","= 5-MOP,光敏"),
 ],
 "白附子": [
   ("Cerebroside B","C1","28394604;21190430","神經保護 Caspase-3/Bax-Bcl-2;BKCa 通道"),
   ("beta-Sitosterol","C1","11783581","2001 成分研究"),
   ("Typhonium giganteum lectin","not_single_entity","28880234;26617695","促發炎凝集素,非小分子"),
   ("Typhonium mannogalactan","not_single_entity","40163911","多醣,抗發炎"),
 ],
 "細辛": [
   ("Asarinin","C1","42069159;37679587;38335913","肝纖維化 TRa-STAT3;肺纖維化 PPARg"),
   ("Methyleugenol","C1","34537281","Asarum 揮發油主成分"),
   ("Safrole","C1","34537281","Asarum 揮發油"),
   ("Higenamine","C1","35161335","Asarum 含,運動禁藥 b2 致效"),
   ("beta-Eudesmol","C1","33169364","Asarum 藥動學共測"),
   ("Aristolochic acid I","C1_SAFETY","38513720;35342337","⚠️ 毒性成分,非療效"),
   ("Asarum essential oil","not_single_entity","37284321","揮發油總成分"),
 ],
}

# 以下化合物來自 Acorus(石菖蒲)污染,非細辛 —— 明文排除,見 step1 報告 R8
EXCLUDED_CONTAMINATION = {
  "alpha-Asarone": "Acorus tatarinowii(石菖蒲)成分;本次 query 用 'asarone' 誤引入,非 Asarum 細辛核心成分",
  "beta-Asarone": "同上 —— 文獻多為 Acorus 神經藥理,不可歸給細辛",
}

def pubchem_cid(name):
    try:
        r = requests.get(f"{PC}/compound/name/{requests.utils.quote(name)}/cids/JSON", timeout=30)
        if r.status_code == 200:
            return r.json().get("IdentifierList", {}).get("CID", [None])[0]
    except Exception:
        pass
    return None

def chembl_lookup(name):
    try:
        r = requests.get(f"{CH}/molecule/search", params={"q": name, "format": "json", "limit": 1}, timeout=45)
        if r.status_code == 200:
            ms = r.json().get("molecules", [])
            if ms: return ms[0].get("molecule_chembl_id")
    except Exception:
        pass
    return None

def chembl_activities(cid):
    try:
        r = requests.get(f"{CH}/activity", params={"molecule_chembl_id": cid, "format": "json", "limit": 1}, timeout=45)
        if r.status_code == 200:
            return r.json().get("page_meta", {}).get("total_count", 0)
    except Exception:
        pass
    return None

def main():
    out = {"compounds": [], "excluded_contamination": EXCLUDED_CONTAMINATION}
    for herb, items in CANDIDATES.items():
        for name, route, pmid, note in items:
            e = {"herb_zh": herb, "name": name, "inclusion_route": route,
                 "evidence_pmid": pmid, "notes": note}
            if route == "not_single_entity":
                e.update({"pubchem_cid": None, "chembl_id": None, "chembl_activity_count": None,
                          "status": "not_single_entity"})
            else:
                cid = pubchem_cid(name); time.sleep(0.25)
                ch = chembl_lookup(name); time.sleep(0.25)
                act = chembl_activities(ch) if ch else None
                if ch: time.sleep(0.25)
                e.update({"pubchem_cid": cid, "chembl_id": ch, "chembl_activity_count": act,
                          "status": "included" if (cid or pmid) else "no_cid"})
            out["compounds"].append(e)
            print(f"  {herb:5s} {name:32s} CID={str(e.get('pubchem_cid')):>9} "
                  f"ChEMBL={str(e.get('chembl_id')):>15} act={e.get('chembl_activity_count')}", flush=True)
    p = os.path.join(OUT, "compounds.json")
    json.dump(out, open(p,"w"), indent=2, ensure_ascii=False)
    inc=[c for c in out["compounds"] if c["status"]=="included"]
    nse=[c for c in out["compounds"] if c["status"]=="not_single_entity"]
    noc=[c for c in out["compounds"] if c["status"]=="no_cid"]
    print(f"\nSaved -> {p}\n  included={len(inc)} not_single_entity={len(nse)} no_cid={len(noc)}")

if __name__ == "__main__":
    main()
