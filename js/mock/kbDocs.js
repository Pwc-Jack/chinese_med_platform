// ============================================================
// AUTO-GENERATED — 由 tools/build_kb.mjs 從 PharmAI_KB/Knowledge_TCM/ 烘焙而成。
// 請勿手改；要更新內容請改來源 .md 後重跑：node tools/build_kb.mjs
// ============================================================
export const KB_DOCS = {
  "P01_Compound_Level_PICO_Anchoring": {
    "lead": "> **核心主張**:中醫藥 MoA 檢索的 PICO Intervention **主錨**必須是單體化合物名 ——\n> 填「白芷」只會搜到藥材綜述,填「Phellopterin」才搜得到 STAT3 → TSLP/IL-33 的分子機制論文。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(執行沉澱,經領域專家指正)\n- 年份:2026\n- 出處:`Research/20260709_chinese_medicine_demo/PLAN_taskAB_execution.md`(L229、L239、L344)\n- 驗證 session:`20260708_baizhi-phellopterin-moa`(階段一工程驗證 / B-2 白芷 POC)\n- 連結:[PLAN_taskAB_execution.md](../../Research/20260709_chinese_medicine_demo/PLAN_taskAB_execution.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:為什麼中醫藥 MoA 的文獻檢索特別容易失敗?失敗的根因在**檢索層**(query 設計)還是**文獻層**(論文根本不存在)?\n\n這個問題有實務急迫性:若是文獻層問題,整個 MoA 解析路線就不可行;若是檢索層問題,修 query 即可。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "中醫藥文獻存在**兩個幾乎不相交的語料庫**。藥材名(白芷 / Angelica dahurica / Baizhi)召回的是藥典、綜述、臨床應用文獻;化合物名(Phellopterin / Imperatorin)召回的才是 STAT3 磷酸化、TSLP 轉錄這類分子機制論文。因此「找不到 MoA」在多數情況下**不是文獻不存在,而是 query 錨在錯誤的抽象層級**。\n\n**但這不是「藥材名無用」**。POC 的實際 query 設計是**主從結構**:Q1/Q3/Q4 以化合物名為主錨(直球命中機制),Q2 則刻意保留 `\"Angelica dahurica\" OR \"Angelicae Dahuricae Radix\" OR \"Baizhi\" OR furanocoumarin`,理由記載為「catches whole-extract (ADR) and furanocoumarin-class studies that single-compound queries miss」。**這個補網是必要的** —— GT 中 ADR(全萃取物)相關的 4 條 claim 全部落在藥材名語料庫,單靠化合物名無法觸及。\n\n> **正確表述**:化合物名是**主錨**(決定能否搆到分子機制),藥材名是**補網**(涵蓋全萃取物研究)。\n> 常見錯誤是**只填藥材名**,而非「填了藥材名」。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "白芷單味藥封閉式 POC(`20260708_baizhi-phellopterin-moa`):\n\n- **PICO 設計**:Population = keratinocytes / mast cells / murine AD models(**細胞而非病人** —— 要機轉不要療效);Intervention = Phellopterin + Imperatorin(**化合物**),secondary = ADR 萃取物;Outcome 明確要求「molecular target + **direction (inhibit/activate)** + downstream pathway + cytokines」\n- **五條 query 分工**:Q1 化合物 × 疾病(直球)、Q2 藥材名 / 全萃取 / 化合物類(補網)、Q3 化合物 × 機制關鍵字(STAT3 / TSLP / IL-33)、Q4 化合物 × 動物模型、Q5 furanocoumarin 類 × Th2(找更優解)\n- **CP1 檢查點**:pipeline 在 PICO 核准前停下,人工確認 Intervention 錨定層級"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "- **化合物名軌道命中核心機制鏈**:M1–M5 全部來自 PMID 36179418,完整重建 GT-B3「抑制 STAT3 Tyr705 磷酸化 → 壓制 TSLP/IL-33 轉錄」的因果鏈\n- **藥材名軌道命中另一批 claim**:M6–M8 來自 PMID 22454682(ADR 降 IgE/histamine、降 TARC/CCL17、MDC/CCL22)—— 這些**化合物名查詢搜不到**\n- **兩軌互補的代價**:白芷 POC 是全系統唯一有真漏失的藥材(❌ 2 條,GT-A3/A4),根因是 ADR DNCB 論文未進 shortlist —— **這是 search 覆蓋缺口,不是錨定層級錯誤**\n- **白芷 recall**:嚴格 4/9 = 44%,寬鬆 7/9 = 78%(全系統最低,反映 POC 階段 query 尚未成熟)\n- **結論在後續四味藥 session 重複驗證**:嚴格 6/8 = 75%、寬鬆 8/8 = 100%、**零漏失**"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:領域專家的直接指正 —— `PLAN_taskAB_execution.md` L239 記載「若寫成『白芷』會搜到一堆藥材綜述而非分子機制,是 Task B 最容易翻車的點」\n- 啟發了:[[P15_Strict_vs_Lenient_Recall]](白芷的低 recall 促成覆蓋缺口 vs 方法失敗的區分);CP1 檢查點制度化(Task A 的 CP1 鎖機轉方向,Task B 的 CP1 鎖化合物名 —— **兩個 Task 的 CP1 守的是不同東西**)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[E01_TCM_MoA_Retrieval_Lineage]](演化,**本卡是階段 1**)· [[A01_GT_Reconstruction_to_Benchmark_Audit]](類比)· `依賴: MoA 萃取 → 成分解析`\n- 面:[[F02_Herb_MoA_Resolution]]\n- 體:[[B01_TCM_MoA_System]]\n\n---\n\n> ⚠️ **這條教訓由領域專家指正而非系統自行發現** —— 是 [[B01_TCM_MoA_System]] Q7\n> 「不能取代領域專家」的具體證據。"
      }
    ]
  },
  "P02_Aggregation_Artifact": {
    "lead": "> **核心主張**:以「疾病」為歸因單位時,只要化合物池中**任一**化合物命中該疾病**任一**靶點,\n> 整池都被 union 進清單 —— 使「跨藥材協同」成為**結構性保證**,不帶任何資訊量。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,Step 4 → Step 5 自我否證)\n- 年份:2026\n- 出處:`Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md` §一\n- 修訂編號:**M25**(config 修訂,性質標記為「收緊 —— 且否證 Step 4 的 `n_herb_hits`」)\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:「7 味藥、23 個化合物命中 type 2 diabetes」這類**跨藥材訊號**,是真實的複方協同證據,還是資料聚合方式產生的假象?\n\n這個問題直指複方研究的核心賣點 —— 若跨藥材協同是假象,則「複方優於單方」的計算證據就不成立。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "Step 3 聚合時把「命中該疾病任一靶點的所有化合物」取 union,所以**只要池中任一化合物碰到任一靶點,整池都進清單**。這使得 `n_herb_hits`(跨藥材命中數)這個指標**在結構上必然很高** —— 它衡量的是化合物池的大小,不是協同的真實性。\n\n改以 **(化合物, 靶點, 疾病) 三元組**為歸因單位後,膨脹立刻消失。關鍵在於:假象不是資料錯誤,也不是 bug —— **每一筆聚合都是「正確」的**,錯的是把聚合結果當成協同證據。\n\n> 這條發現的特殊地位:**它否證了系統自己前一步的核心指標**。\n> `step5` 原文如實記載「**M25 否證了自己前一步的核心指標**,如實記錄」。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "把 Step 4 產出的 **328 個疾病層級候選**拆解為 **1,449 個 (化合物, 靶點, 疾病) 三元組**,逐一回溯真實驅動的化合物與效價來源,再與 Step 4 聲稱的 `n_herb_hits` 比對。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 疾病 | Step 4 聚合層級聲稱 | Step 5 三元組真實歸因 |\n|---|---|---|\n| type 2 diabetes | 「7 味藥、23 個化合物命中」 | **DPP4 一個靶點,Gallic acid 一個化合物(E2)** |\n| Parkinson disease | 「6 味藥、19 個化合物」 | ACHE(Xanthotoxin, E1)+ SNCA(Gallic acid, E2)+ MAPT(Safrole, E1)+ DRD4(Higenamine, E2) |\n| asthma | 「5 味藥、16 個化合物」 | **ALOX5(Quercetin, E1)+ PDE4A(Xanthotoxin, E2)** |\n\n**直接後果**:\n- config 中 **S2 / S3(多化合物 / 跨藥材協同)判定準則被廢除** —— 幾乎所有候選都「跨藥材」是結構保證的,該指標無法區分任何東西\n- 1,449 個三元組中**僅 288 個(20%)有 E1/E2 效價**,其餘 80% 是「知道有測、不知多強」\n- 唯一倖存的**真實**跨藥材訊號是 ALOX5 軸(白蘞 Quercetin E1 + 白茯苓 Pachymic acid 抑 LTB4 + 白朮 Atractylenolide E4)—— 三味藥獨立收斂到類花生酸軸且方向一致"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:對「訊號過強」的直覺懷疑 —— Step 4 的跨藥材數字好到不合理\n- 啟發了:[[P05_Triple_Attribution]](歸因單位的正面表述)、[[P03_Ubiquitous_Polyphenol_Bias]](聚合假象的化學成因)、[[P12_Mechanism_Axis_Clustering]](M26,用機制軸取代疾病名列舉)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[D01_Disease_Aggregation_vs_Triple_Attribution]](對立,**converged**)· [[A02_Aggregation_Artifact_to_Simpsons_Paradox]](類比,跨域)· [[E01_TCM_MoA_Retrieval_Lineage]](演化,**本卡是階段 3**)\n- 面:[[F03_Reverse_Indication_Mapping]]\n- 體:[[B01_TCM_MoA_System]](Q6 回饋循環 1「否證回饋」)\n\n---\n\n> 💡 **跨域同構**:這是統計學 **Simpson's paradox / 聚合層級謬誤**在藥理資料上的重現 ——\n> 聚合層級的關聯在拆解到個體層級後消失或反轉。"
      }
    ]
  },
  "P03_Ubiquitous_Polyphenol_Bias": {
    "lead": "> **核心主張**:跨疾病廣度通常來自**植物界普遍成分**,而普遍成分**不帶方劑特異性** ——\n> 涵蓋 28 個疾病的軸反而該降級,涵蓋 5 個疾病的軸才是真線索。**廣度與價值反向。**",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md` §三-1、§三-2\n- 佐證:`step6_indication_landscape.md` L58\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:反向適應症定位跑出來的高分候選,如何區分「**這個方劑的特性**」與「**所有植物都會有的背景訊號**」?\n\n若不能區分,反向定位的產物就只是植物化學的通用清單,對特定方劑毫無指導價值。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "少數化合物 —— **Quercetin、Gallic acid、Resveratrol、beta-Sitosterol** —— 具有兩個疊加特性:(i) 在植物界**普遍存在**,幾乎任何草藥的成分表都有;(ii) 是**泛研究對象**,ChEMBL 中活性紀錄極多。兩者相乘,使它們必然驅動大量「跨藥材、跨疾病」命中。\n\n但這些命中的資訊量接近零:**任何含植物固醇的草藥都會命中凝血軸**,這不是七白散的性質。真正帶方劑特異性的是各藥材的**特徵成分**(白芷 Xanthotoxin、白芨 Coelonin、白茯苓 Pachymic acid)。\n\n> **判準三問**:(1) 驅動化合物是否為該方劑**特徵成分**?\n> (2) 該靶點是否**已有上市藥**?(3) 疾病清單是否為**單一機制的臨床表現展開**?"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "對每條高分機制軸,追溯其**有效價驅動化合物**(而非全部命中化合物),再判定該化合物在植物界的普遍性與該靶點的既有藥理地位。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 機制軸 | 涵蓋疾病數 | 有效價驅動者 | 判定 |\n|---|---|---|---|\n| **凝血 F2/F10** | **28(最多)** | beta-Sitosterol(白附子)E1 6.57 | ⚠️ **降級** —— 植物固醇普遍成分;且**外用難達系統性抗凝濃度** |\n| **CA 碳酸酐酶** | 13 | Resveratrol 6.02、Gallic acid 5.65、Quercetin 5.59 | ⚠️ **降級** —— 三個泛研究多酚驅動;多酚弱抑制 CA 是已知現象 |\n| **ALOX5** | **5(較少)** | Quercetin(白蘞)E1 6.10 | 🎯 **最紮實** —— 方向已查明為抑制(PMID 41932410, 2026) |\n\n**凝血軸的三點誠實揭露**(原文記載):\n1. 驅動者 beta-Sitosterol 是植物界普遍存在的植物固醇,**不是白附子特徵成分**\n2. Step 4 聲稱「5 味藥命中」是[[P02_Aggregation_Artifact|聚合假象]];真實歸因**只有一個化合物有效價**\n3. 對七白散(**外用**配方)臨床意義有限\n\n**ALOX5 軸的例外性**:雖然 Quercetin 本身仍是泛研究化合物,但該軸的價值來自**三味藥獨立收斂到同一軸且方向一致**(白蘞 Quercetin 抑 ALOX5 + 白茯苓 Pachymic acid 抑 LTB4〔ALOX5 的產物〕+ 白朮 Atractylenolide E4)。原文明確界定:「**真正的新意在於『此配方含收斂到同一軸的三味藥』,而非 ALOX5 本身**」—— 因為 ALOX5 抑制劑 zileuton 已上市治氣喘,asthma 仍屬已知藥理範疇。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P02_Aggregation_Artifact]](聚合假象揭露後,才看得見背後的化學成因)\n- 啟發了:[[P06_Known_Pharmacology_Downgrade]](普遍成分 → 已知藥理的降級鏈)、[[P13_Potency_Grading_E1_E4]](效價分級是識別驅動者的前提)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]](對立,**open** —— 本領域核心張力)· [[A02_Aggregation_Artifact_to_Simpsons_Paradox]](類比,majority-class 變體)\n- 面:[[F03_Reverse_Indication_Mapping]] · [[F05_Evidence_Grading]]\n- 體:[[B01_TCM_MoA_System]](Q5「廣度與價值反向」)\n\n---\n\n> 💡 **跨域同構**:≅ 機器學習的 **majority-class baseline** —— 分數高但零資訊量;\n> 也 ≅ 高通量篩選的 **PAINS**(pan-assay interference compounds)概念。\n\n---"
      },
      {
        "key": "extra-1",
        "title": "⚠️ 適用範圍(2026-07-30 D02 收斂決議後)",
        "md": "**本卡的降級主張僅適用 T 軌(標靶適應症開發)。**\n\n依 [[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]]:\n\n| 軌道 | 泛研究成分驅動的候選 |\n|---|---|\n| **T 軌** | 🔴 **降級** —— 不帶方劑特異性,無法支撐標靶主張 |\n| **B 軌**(廣譜產品) | 🟢 **不降級** —— 普遍成分意味著**長期食用史**,是安全性佐證 |\n\n> **同一個事實(Quercetin 到處都有),在兩軌有相反的意義**:\n> T 軌讀為「這不是你的方劑的特性」;B 軌讀為「這個成分人類吃了幾千年」。"
      }
    ]
  },
  "P04_Pathogenic_Axis_Endorsement": {
    "lead": "> **核心主張**:孤立的 MoA 只是**藥理描述**;用致病軸背書後才成為**有標靶邏輯的治療假說**。\n> 這使「疾病機轉必先於藥材 MoA」成為設計層級的硬約束,而非執行順序偏好。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(設計決定由使用者親自指正;Task A / Task B 執行驗證)\n- 年份:2026\n- 出處:`Research/20260709_chinese_medicine_demo/TASK_B_remaining4_moa_and_recall.md` §三\n- 佐證:`TASK_A_summary_word_section1_reconstruction.md`(軸清單來源)\n- 連結:[TASK_B_remaining4_moa_and_recall.md](../../Research/20260709_chinese_medicine_demo/TASK_B_remaining4_moa_and_recall.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:一條 MoA(「白朮下調 pSTAT6 抑 TSLP」)**本身是真的**,但它**重不重要**?\n\n沒有回答這個問題的機制,MoA 清單會無限膨脹且無法排序 —— 每味藥都能找到十幾條抗發炎機制,但哪一條值得投入驗證?"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "判定 MoA 重要性的座標系來自**疾病致病軸清單**。同一條事實的兩種寫法差別不在資訊量,而在**是否被定位到疾病的因果結構上**:\n\n| | 表述 | 層級 |\n|---|---|---|\n| ❌ | 「白朮 ATL III 下調 pSTAT6,抑制 TSLP 誘導的肥大細胞活化」 | **藥理描述** —— 真,但無法回答「所以呢」 |\n| ✅ | 「白朮下調 pSTAT6 → 阻斷 TSLP 反應端 → **打在 AD 核心警報素軸上** → 對 AD 有標靶邏輯」 | **治療假說** |\n\n**背書必須分級,不能只說「打在軸上」**。TNF-α / IL-6 是 AD / 乾癬 / 痤瘡**三病共用**的泛發炎軸;TSLP / IL-25 / IL-33 是 **AD 特異**警報素軸。兩者的背書強度天差地別 —— 若不區分,廣譜抗發炎藥材會看起來和標靶藥材一樣有理據。\n\n> **這也是本系統相對逐項分列式人工整理的結構性優勢**:GT 把致病機轉(§1)與藥材 MoA(§2)\n> **分開寫**,兩份各自完整、各自正確 —— 但看不出這層定位。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "取 Task A 產出的三疾病 cytokine 軸清單,為 Task B 的每條 MoA 判定「打在哪條軸上、該軸是疾病特異還是共用」,產出定位表。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 藥材打的 cytokine | Task A 證明它在哪條致病軸 | → 對哪病最有理據 |\n|---|---|---|\n| **白朮 → TSLP** | **AD 警報素核心**(GT-D5) | 🎯 **AD**(疾病特異) |\n| 白芨 → IL-1β / IL-6 | 乾癬 keratinocyte 下游 + 痤瘡 sebocyte | 乾癬 / 痤瘡 |\n| 白蘞 → TNF-α / IL-6 / MCP-1 | **三病共用泛發炎** | 廣譜(接觸性皮膚炎已證) |\n| 白茯苓 → IL-1/IL-6/TNF-α + LTB4 | **泛發炎** | 廣譜 |\n\n**衍生發現**:背書步驟本身會暴露**軸粒度不足**的問題。若軸只做到「發炎」這種粒度,所有抗發炎藥材都「打在軸上」,背書等於沒有背書 —— 判準是「**一條軸如果無法把某味藥排除在外,它就太粗了**」。\n\n**回饋效果**:當 [[F03_Reverse_Indication_Mapping]] 反向找到的新疾病**尚未建立致病軸**時,該 MoA 無法背書 → 觸發新的 F01 session。**背書層是致病機轉工作量的需求方**,不只是下游消費者。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:使用者親自指正的「A 必先於 B」設計決定 —— 原文記載「⭐ **『A 必先於 B』是使用者親自指正的設計決定**」\n- 啟發了:[[P10_STAT_Convergence_Hypothesis]](背書後才看得見跨藥材同軸結構)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[E01_TCM_MoA_Retrieval_Lineage]](演化,**本卡是階段 2**)· `Dep_Crosswalk_requires_Pathogenesis`(依賴,論證已收在本卡與 E01,未升格)· `對比: 逐項分列 vs 橫向整合`\n- 面:[[F01_Disease_Pathogenesis]] · [[F04_Crosswalk_Hypothesis]]\n- 體:[[B01_TCM_MoA_System]](Q3 硬約束、Q6 回饋循環 2)"
      }
    ]
  },
  "P05_Triple_Attribution": {
    "lead": "> **核心主張**:歸因單位必須是 **(化合物, 靶點, 疾病) 三元組** —— 只有拆到這個粒度,\n> 才能回答「**是誰、打哪裡、多強**」,而這三個問題是所有下游判定的前提。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,M25 修訂)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md`(frontmatter `counts` + §一)\n- 腳本:`scripts/build_crosswalk.py` · 產物:`data/crosswalk.json`\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "[[P02_Aggregation_Artifact]] 指出了疾病層級聚合的失效。本點回答**正面問題**:那該用什麼歸因單位?"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "三元組 `(compound, target, disease)` 是**能同時支撐所有下游判定的最小單位**:\n\n| 下游判定 | 需要三元組的哪個部分 |\n|---|---|\n| 效價分級(E1–E4) | (化合物, 靶點) 的 pchembl |\n| 方向判定(抑制 / 活化) | (化合物, 靶點) 的機轉文獻 |\n| 特徵成分判斷 | 化合物 ↔ 藥材歸屬 |\n| 毒理反轉 | 化合物的安全性旗標 |\n| 機制軸聚類 | 靶點家族 |\n\n疾病層級聚合把這些欄位全部壓平,因此**任何一項判定都做不了**。三元組不是「更細的資料」,是**讓判定成為可能的資料模型**。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "以 `scripts/build_crosswalk.py` 把 Step 4 的 328 個疾病層級候選拆解回三元組,每筆保留化合物身分、靶點 ID、pchembl 值與來源藥材,輸出 `data/crosswalk.json`。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "**規模與收斂**(session frontmatter 實測):\n\n| 指標 | 數值 |\n|---|---|\n| 三元組總數 | **1,449** |\n| 帶 E1/E2 效價者 | **288(20%)** |\n| 疾病數 | 328 |\n| 聚類後機制軸 | **97** |\n| 其中有 E1/E2 效價支持的軸 | **僅 12** |\n\n- **80% 的三元組是「知道有測、不知多強」** —— 這個比例本身是重要輸出,報告時必須揭露,否則 97 條軸看起來像 97 條線索\n- 97 條軸中 **85 條全為 E4**(無效價)\n- 拆解使 [[P02_Aggregation_Artifact]] 的三個實例(type 2 diabetes / Parkinson / asthma)的真實歸因浮現\n\n**方法論副產品 —— 零靶點不等於無潛能**:三元組歸因是**靶點路徑**的產物,但有 10 個化合物在 ChEMBL 完全沒有 T1 靶點紀錄(含母 session 三個核心成分)。若只用三元組會直接漏掉它們。**文獻路徑救回**了 Coelonin(白芨)、Pachymic acid(白茯苓)、Militarine(白芨)。\n\n> 🎯 **最重要的救回**:Pachymic acid 抑 LTB4 與 Quercetin 抑 ALOX5 **在機制上直接接通**\n> (LTB4 是 ALOX5 的產物)—— 這條連結**在靶點路徑上看不到**(Pachymic acid 零 T1 靶點),\n> **只有文獻路徑能建立**。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P02_Aggregation_Artifact]](否證產生對正確歸因單位的需求)\n- 啟發了:[[P12_Mechanism_Axis_Clustering]](M26 —— 有了三元組才能按靶點家族聚類)、[[P14_Phenotypic_Literature_Rescue]](三元組的盲區催生文獻路徑補償)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[D01_Disease_Aggregation_vs_Triple_Attribution]](對立,**converged** —— 本卡是正面主張方)· [[A02_Aggregation_Artifact_to_Simpsons_Paradox]](類比 —— 本卡是解法)\n- 面:[[F03_Reverse_Indication_Mapping]]\n- 體:[[B01_TCM_MoA_System]](Q4 各模組 I/O)"
      }
    ]
  },
  "P06_Known_Pharmacology_Downgrade": {
    "lead": "> **核心主張**:一條軸涵蓋 N 個疾病時,先問「**這個靶點有沒有上市藥**」——\n> 若有,那 N 個疾病多半是**該藥的已知適應症清單**,不是 N 個新發現。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md` §三-1、§三-3、§三-4\n- 佐證:`step6_indication_landscape.md`(CTCL 判定)\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:反向定位產出的候選疾病清單,哪些是**真正的新適應症**,哪些只是**重新發現既有藥理**?\n\n若不做這個判定,系統會把「發現七白散可治青光眼、水腫、高山症、癲癇」當成重大產出 —— 而這實質上是重新發現了一個 1950 年代就上市的老藥的適應症清單。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "機制軸聚類([[P12_Mechanism_Axis_Clustering]])把疾病名壓縮成軸之後,「N 個疾病其實是 1 條機制的 N 種臨床表現」變得可見。此時只要**查該靶點是否已有上市藥**,就能判定新穎性。\n\n> 🔴 **CA 軸實例**:CA1/2/4/12 撐起 **13 個疾病名** —— glaucoma、angle-closure glaucoma、\n> edema、altitude sickness、seizure、Lennox-Gastaut syndrome、migraine、alcohol dependence…\n>\n> **乙醯唑胺(acetazolamide)是已上市 CA 抑制劑,其核准適應症正好就是:青光眼、水腫、高山症、癲癇。**\n> → 本 session「發現」七白散可能治這些病,實質上是**重新發現了碳酸酐酶抑制劑的已知適應症清單**。\n\n**降級不等於否定**:降級後的軸仍可能有價值 —— 但價值在於「為既有用途提供新的機轉解釋」,不在於「發現新適應症」。這兩者對外的宣稱強度完全不同。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "對每條機制軸執行三問:(1) 該靶點有無上市藥?(2) 若有,其核准適應症是否覆蓋本軸的疾病清單?(3) 驅動化合物是否為方劑特徵成分([[P03_Ubiquitous_Polyphenol_Bias]])?"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 軸 | 涵蓋疾病 | 已上市藥 | 判定 |\n|---|---|---|---|\n| **CA 碳酸酐酶** | 13 | **乙醯唑胺** | ⚠️ **降級** —— 已知藥理重新發現;驅動者為三個泛研究多酚 |\n| **ALOX5** | 5 | **zileuton**(治氣喘) | 🎯 保留但限縮 —— 「真正的新意在於**此配方含收斂到同一軸的三味藥**,而非 ALOX5 本身」 |\n| **PDE4A** | 17 | **Apremilast**(乾癬)、**Crisaborole**(AD) | 🟡 重新定位為「**已知適應症的新機轉解釋**」 |\n| **CTCL** | — | methoxsalen(PUVA) | ⚠️ 「白芷含 methoxsalen 是**成分事實,非新適應症預測**」 |\n\n**PDE4A 的雙重意義**(最有教學價值的案例):\n- **正面**:反向鏈為配方的**已知用途**(皮膚發炎)找到了母 session 未涵蓋的**小分子可成藥機轉**,且與外用劑型相符 —— 原文稱之為「反向鏈的獨立貢獻」\n- **限制**:PDE4A/AHR 的關聯分數是 `clinical_driven`(已有藥做過試驗),所以它反映的是「這些靶點**已被驗證**可治乾癬/AD」+「七白散化合物**碰得到**它們」。**兩件事都真,但「碰得到」不等於「有足夠效價與方向」**"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P03_Ubiquitous_Polyphenol_Bias]](泛成分 → 廣泛弱活性 → 碰到已成藥靶點)\n- 啟發了:回饋到 [[F03_Reverse_Indication_Mapping]] 的過濾順序 —— 降級判定應在**候選階段**執行,而非最後([[B01_TCM_MoA_System]] Q6 回饋循環 4)"
      },
      {
        "key": "extra-1",
        "title": "⚠️ 適用範圍(2026-07-30 D02 收斂決議後)",
        "md": "**本卡的降級準則僅適用 T 軌。** 依 [[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]]:\n\n- **T 軌**:靶點已有上市藥 → **降級**(不是新適應症發現)\n- **B 軌**:靶點已有上市藥 → **不降級,反而是正面訊號** —— 該機制的人體安全性已被監管機關背書\n\n> **CA 軸的雙重讀法**:T 軌讀為「重新發現乙醯唑胺的適應症清單,無新穎性」;\n> B 軌讀為「這條機制已有數十年臨床安全紀錄」。\n> **降級與否取決於你在論證什麼,不取決於事實本身。**\n\n---"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]](對立,**resolved** —— 本卡是 T 軌準則)· `因果: 泛成分 → 已知藥理重新發現`\n- 面:[[F03_Reverse_Indication_Mapping]] · [[F05_Evidence_Grading]]\n- 體:[[B01_TCM_MoA_System]](Q5「F05 對 F03 有否決權」)"
      }
    ]
  },
  "P07_Toxicity_Not_Indication": {
    "lead": "> **核心主張**:ChEMBL 的活性紀錄**不帶研究意圖標籤** —— 一筆「化合物 X 結合靶點 Y」可能來自\n> **毒理研究**而非治療研究。不做這個反轉,系統會把致癌物的毒性資料當成適應症證據。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,任務 A 方向判定)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md` §四-1、§四-2、§四-3\n- 修訂編號:**M28**(`TOXICITY_NOT_INDICATION` 永久排除)\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:當一個化合物對某靶點有明確的高效價紀錄,且該靶點關聯到某疾病 —— **這是治療機會還是毒性訊號**?\n\n這是全系統**風險最高**的判定。判錯的方向不對稱:把治療機會當毒性只是漏掉一個候選;**把毒性當治療機會會產出危險的治療宣稱**。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "ChEMBL 記錄「化合物 X 對靶點 Y 有活性,pchembl = Z」,但**不記錄該實驗是為了開發藥物還是為了評估毒性**。對中藥材尤其危險,因為傳統藥材中確實含有已知致癌物與列管禁藥,而這些成分**恰恰因為危險而被大量研究**,在 ChEMBL 中活性紀錄豐富、效價數字漂亮。\n\n**效價越高反而越可疑**:MAPT 軸最佳效價 E1 **7.15** 來自 Safrole —— 這是全 session 數一數二高的 pchembl,而它來自一個 IARC 列管致癌物的毒理研究。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "對每條軸的**有效價驅動化合物**查安全性地位(IARC / WADA / 已知腎毒性),再檢索該化合物 × 該靶點 × 毒理關鍵字的文獻量,判定活性紀錄的**研究意圖來源**。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 化合物 | 藥材 | 軸 / 效價 | 安全性地位 | 判定 |\n|---|---|---|---|---|\n| **Safrole** | 細辛 | MAPT(tau),**E1 7.15**,涵蓋 12 疾病 | **IARC 列管致癌物** | 🔴 `TOXICITY_NOT_INDICATION` + `direction_unknown`,**永久排除** |\n| **Higenamine** | 細辛 | DRD1/DRD4,E2 5.51,涵蓋 15 疾病 | **WADA 列管禁藥**(β2 致效劑,PMID 35161335) | ⚠️ `known_doping_pharmacology`,**降級,不進 B 級** |\n| **Aristolochic acid I** | — | SMN,E2 5.0 | **腎毒性 / 致癌性**(859 篇 `aristolochic acid AND (urothelial carcinoma OR nephropathy)`) | 🔴 **全數反轉**,`TOXICITY_NOT_INDICATION` |\n\n**Safrole 案例的決定性證據**:檢索 `(safrole OR aristolochic acid) AND (tau OR MAPT) AND (neurotox OR toxicity)` → **0 篇**,即**無文獻支持任何方向**。活性紀錄來自毒理/篩選研究,沒有治療語境。\n\n> 🔴 **原文的明確禁令**:「**絕不可宣稱『七白散可治帕金森/tau 蛋白病』。**」\n\n**方向判定的整體分布**(四類):\n\n| 判定 | 涵蓋機制軸 |\n|---|---|\n| `TOXICITY_NOT_INDICATION` | MAPT、SMN(AA-I 部分)及所有 tox 化合物驅動者 —— **永久排除** |\n| `known_doping_pharmacology` | DRD —— 降級 |\n| `direction_unknown`(M27 → 不進 B 級) | PDE、TSHR、CYP19A1、GSK、HSD17B10 |\n| **`direction_resolved`** | **僅 4 條**:ALOX(抑制)、F(抗凝)、ACHE(抑制)、CA(抑制) |\n\n> **97 條軸中,方向查明的只有 4 條。** 這個比例是本系統最該對外揭露的數字之一。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P05_Triple_Attribution]](歸因到化合物層級後,才能查該化合物的安全性旗標 —— 疾病層級聚合完全看不到驅動者是誰)\n- 啟發了:[[P08_Phototoxicity_Formulation_Risk]](從「個別成分毒性」升級到「配方層級風險」)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`因果: 高效價 → 毒理來源可疑`\n- 面:[[F03_Reverse_Indication_Mapping]] · [[F05_Evidence_Grading]]\n- 體:[[B01_TCM_MoA_System]](Q5 否決權)\n\n---\n\n> ⚠️ **這是 F05 否決權中最不可協商的一條**。其餘降級(已知藥理、泛成分)是**價值判斷**;\n> 毒理反轉是**安全判斷** —— 誤判會傷人。"
      }
    ]
  },
  "P08_Phototoxicity_Formulation_Risk": {
    "lead": "> **核心主張**:當支撐某適應症的**唯一有效價成分**同時是**風險來源**時,\n> 「療效」與「風險」同源而不可分離 —— 此時劑型無法緩解風險,反而放大它。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,Step 6 適應症全景)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step6_indication_landscape.md`(四條件檢核 + 反推薦論證,L115–L131、L187、L238)\n- 連結:[step6_indication_landscape.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step6_indication_landscape.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:反向定位為配方的**既有適應症**(乾癬 / 異位性皮膚炎 / 痤瘡)找到了成藥級機轉(PDE4A / AHR)—— 那是否應該據此推薦這些適應症?\n\n這個問題的答案出乎意料,也是全 session 最重要的單一結論。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "四條件檢核(效價 / 方向 / 跨藥材 / 安全)的結果是**三個既有皮膚適應症全部落在 C 或 D 級**:\n\n| 適應症 | ①效價 | ②方向 | ③跨藥材 | ④安全 | 級 |\n|---|---|---|---|---|---|\n| 乾癬 | 通過(1 筆) | **未過** | **未過**(有效價者僅白芷) | **部分**(2/3 帶旗標) | **C** |\n| 異位性皮膚炎 | 通過(1 筆) | **未過** | **未過** | **部分** | **C** |\n| 痤瘡 | **未過(0 筆)** | **未過** | **未過** | **未過(2/2 帶旗標)** | **D** |\n\n> 🔴 **反推薦的實質理由:風險與適應症同源於同一個成分。**\n>\n> 支持這三個適應症的**唯一有效價成分是 Xanthotoxin(= methoxsalen),一個光敏劑**;\n> 唯一無旗標的成分(Resveratrol → AHR)**沒有效價數據**。\n\n**四點論證**(原文):\n1. **光毒性與適應症不可分離** —— methoxsalen 是 PUVA 光敏劑,PUVA 已知副作用即增加皮膚癌風險。D 級的皮膚癌反轉,**與 C 級乾癬/AD 的支柱是同一個成分**\n2. **使用情境放大風險** —— 外用於**發炎、屏障受損、經常曝曬**的皮膚,主要活性成分是光敏劑,是最不利的組合\n3. **劑型無法緩解** —— 不像凝血軸可用「外用達不到系統濃度」降低關注,**光毒性恰恰是外用加曝曬才觸發**\n4. **痤瘡另含致癌物支柱** —— MMP1 的第二筆歸因是 Safrole,且無效價\n\n**這條 Point 的方法論意義**:[[P07_Toxicity_Not_Indication]] 處理的是**個別成分**的毒理反轉;本點升級到**配方層級** —— 風險不再依附於某個候選適應症,而是**配方本身的性質**,與適應症無關。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "對每個候選適應症執行四條件檢核,並**追溯支撐該適應症的有效價成分身分**;再判定該成分是否同時出現在安全性旗標清單中;最後評估劑型對風險的影響方向(緩解 vs 放大)。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "**劑型對風險的影響是雙向的**(原文 L187):\n\n| 軸 | 劑型效應 |\n|---|---|\n| 凝血、代謝、神經類靶點 | 外用 → **降低**臨床相關性(達不到系統濃度)→ 候選降級 |\n| **光毒性** | 外用 + 曝曬 → **放大**風險 → **唯一例外** |\n\n**三項實務含意**(原文直錄):\n1. **不應**以「打 PDE4A / AHR」作為此配方治療皮膚炎的機轉主張\n2. 若要開發皮膚適應症,應優先鑑定 **coelonin(白芨)、pachymic acid(白茯苓)**的分子靶點,而非引用 PDE4/AHR\n3. **光毒性應列為配方層級的安全性考量,與適應症無關**\n\n**後續行動**(原文 L238):定量白芷 Xanthotoxin / Bergapten 含量 + 曝曬情境安全性評估。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P07_Toxicity_Not_Indication]](成分層級毒理反轉的方法,升級到配方層級)\n- 啟發了:劑型應列為 [[F03_Reverse_Indication_Mapping]] 的**前置約束**而非後置檢查([[B01_TCM_MoA_System]] Q6 回饋循環 6)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[E01_TCM_MoA_Retrieval_Lineage]](演化,**本卡是階段 4 的配方層級升級**)· `因果: 唯一效價支柱 = 風險來源 → 療效風險不可分離`\n- 面:[[F03_Reverse_Indication_Mapping]] · [[F05_Evidence_Grading]]\n- 體:[[B01_TCM_MoA_System]](Q5 否決權、Q7 安全邊界)· [[B99_TCM_Research_Roadmap]](**本卡的定性判斷是該 roadmap 的起點**)\n\n---"
      },
      {
        "key": "extra-1",
        "title": "⚠️ 本卡的證據層級:定性,非定量(2026-07-30 補註)",
        "md": "本卡的反推薦建立在「**Xanthotoxin 是光敏劑**」這個**定性**事實上,\n但「是光敏劑」與「這個配方在實際使用下有風險」之間**差了一個劑量問題** ——\n含量多少?滲透多少?典型曝曬情境的實際暴露是多少?\n\n> [[B99_TCM_Research_Roadmap]] 就是為了補這個缺口而設。\n> **三種結果都會回頭改寫本卡**:含量遠低於限值 → 本卡降級;接近 → 維持並補定量依據;\n> 超過 → 本卡升級為定量證據支持的排除。\n\n---\n\n> ⭐ **這是系統「有權否決」最強的一次示範** —— 它否決的不是某個新候選,\n> 而是**配方的既有用途**,並給出替代研究方向。\n> 一個只會產出正面結論的 pipeline 永遠做不到這件事。"
      }
    ]
  },
  "P09_AD_Alarmin_Axis": {
    "lead": "> **核心主張**:AD 核心致病軸 = **屏障破壞 → 警報素(TSLP / IL-25 / IL-33)→ Th2(IL-4 / IL-13 / IL-31)**;\n> 警報素與第 2 型 cytokine 都是 **AD 特異**,這使打在此軸上的 MoA 具有疾病專一的治療理據。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(Task A 三疾病致病機轉重建,session `20260708_ad-immunopathology`)\n- 年份:2026\n- 出處:`Research/20260709_chinese_medicine_demo/TASK_A_summary_word_section1_reconstruction.md` §一\n- 一手文獻 PMID:35291649、40344324、42209106、38607026\n- 連結:[TASK_A_summary_word_section1_reconstruction.md](../../Research/20260709_chinese_medicine_demo/TASK_A_summary_word_section1_reconstruction.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "建立 AD 的可引用致病軸清單 —— 回答「**哪個細胞、受什麼誘發、產生什麼 cytokine**」,作為判定藥材 MoA 是否打在核心軸上的座標系。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "AD 的因果鏈起於**表皮屏障功能失常**(含 KLK5-PAR2 蛋白酶軸),keratinocyte 隨即釋放**警報素** TSLP / IL-25 / IL-33;警報素活化 DC / Langerhans 與 ILC2,驅動 **Th2 極化**,產生 IL-4 / IL-13 / IL-5 / IL-31;Th2 chemokine 再回頭誘導 keratinocyte 產生 CCL17 / CCL27,形成放大迴路。\n\n**此軸的疾病特異性是其價值來源**:TSLP/IL-25/IL-33 與 IL-4/IL-13/IL-31 在乾癬與痤瘡均**不出現**(見 [[P11_Th2_Immune_Fingerprint]]),因此「打在此軸」是可辯護的 AD 專一主張,不同於打在 TNF-α/IL-6 這類三病共用軸。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "獨立 session 走 `/research` Step 0→6:Open Targets 選靶 → PubMed 檢索 → **摘要**萃取機制句 → 建 `細胞型別 × 誘導者 × cytokine × 疾病` 表,每列附 PMID。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 細胞型別 | 誘導者 | 產生的 cytokine | PMID |\n|---|---|---|---|\n| keratinocyte | 環境 / 屏障破壞(KLK5-PAR2) | **TSLP, IL-25, IL-33** | 35291649, 40344324 |\n| DC / Langerhans | 環境因子 / TSLP | 活化 → 誘導 Th2;IL-12 | 35291649, 42209106 |\n| ILC2 / Th2 / Tfh2 | keratinocyte alarmins | 驅動第 2 型反應 | 35291649, 42209106 |\n| Th2 淋巴細胞 | (活化後) | **IL-4, IL-13, IL-5, IL-31** | 42209106, 40344324 |\n| T cell | OX40L (DC/APC) | OX40 共刺激 | 38607026 |\n| keratinocyte | Th2 chemokine | CCL17 / CCL27 | 40344324 |\n\n**AD recall**(vs 人工 GT):嚴格 4/7 = 57%、寬鬆 7/7 = **100%**、**零整軸漏失**。\n\n**三條範式級增益**(GT 未寫,pipeline 找到):\n- **Beyond-Th2**:Th1/17/22 依情境貢獻 + JAK-STAT 匯聚(PMID 42209106)\n- **TRM 記憶 T 細胞驅動復發**(PMID 42209106, 41828588)\n- **KLK5-PAR2-TSLP 上游蛋白酶軸**(PMID 40344324)\n\n> ⚠️ **軸的時效性**:GT 是較早的人工整理,pipeline 抓到更新的領域共識。\n> **致病軸必須標註「這是哪一年的共識」並定期重跑** —— 三條增益全部來自這個機制。\n\n**方法論副產品**:Open Targets 作為漏斗入口的效力**隨疾病類型變化** —— AD 的頂端是 IL-13/IL-4R,但 **TSLP 排序落後**,反映的是**成藥性**而非機轉重要性。對痤瘡(荷爾蒙驅動)效力更低。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:GT(`Mechanism of chronic inflammatory skin diseases.docx` §1)提供比對基準\n- 啟發了:[[P04_Pathogenic_Axis_Endorsement]](此軸是背書的主要座標)、[[P10_STAT_Convergence_Hypothesis]](TSLP 的生產端/反應端分工只有在此軸上才看得見)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`層級: AD 警報素軸 ⊂ 疾病致病軸` · `對比: AD vs 乾癬 vs 痤瘡`\n- 面:[[F01_Disease_Pathogenesis]] · [[F04_Crosswalk_Hypothesis]]\n- 體:[[B01_TCM_MoA_System]]"
      }
    ]
  },
  "P10_STAT_Convergence_Hypothesis": {
    "lead": "> **核心主張**:白芷 Phellopterin 抑 **STAT3** 壓制 TSLP **轉錄(生產端)**、\n> 白朮 Atractylenolide III 下調 **pSTAT6** 阻斷 TSLP **訊號傳遞(反應端)** ——\n> 兩味藥打的是**同一條 AD 核心警報素軸的上下游**。\n\n> ⚠️ **這是假說,不是結論。** 兩條 MoA 各自有文獻支持,但**兩者合用是否產生加成 / 協同尚未驗證**,需 wet lab。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(Task B 橫向整合,標記為發現 **B1+**)\n- 年份:2026\n- 出處:`Research/20260709_chinese_medicine_demo/TASK_B_remaining4_moa_and_recall.md` §四\n- 一手證據:PMID **36179418**(白芷 Phellopterin → STAT3)、**35114907** / 35280674(白朮 ATL III → pSTAT6/MDM2)\n- 連結:[TASK_B_remaining4_moa_and_recall.md](../../Research/20260709_chinese_medicine_demo/TASK_B_remaining4_moa_and_recall.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:複方中的多味藥是否在**分子層級**存在可辨識的分工結構?若有,如何表述才不逾越證據?\n\n這個問題直指複方研究的方法論困境 —— 西藥「單一化合物 → 單一靶點」框架無法處理多成分體系,而傳統「君臣佐使」論述缺乏分子級證據。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "```\n        白芷 Phellopterin ──抑制──▶ STAT3 ──▶ TSLP 生產端\n                                              │\n                                              ▼\n                                          AD 警報素軸\n                                              ▲\n                                              │\n        白朮 ATL III ──下調──▶ pSTAT6 ──▶ TSLP 反應端\n```\n\nTSLP 在 AD 中扮演雙重角色:它由 keratinocyte **產生**(STAT3 依賴的轉錄),並作用於下游細胞**引發**第 2 型反應(STAT6 依賴的訊號傳遞)。兩味藥各自阻斷其中一端。\n\n**這條結構只有橫向整合才看得見**。GT 把藥材逐項分列(白芷一段、白朮一段),兩段都正確,但 **STAT 家族的收斂永遠不會浮現**。原文稱之為「Word §2 逐藥材分列時看不出、但 pipeline 橫向整合後浮現的**共通標靶假說**」。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "取五味藥的 MoA 條目,以**靶點家族**(而非藥材)為軸重新排列,尋找多味藥收斂到同一家族或同一訊號節點的模式;再用 [[P09_AD_Alarmin_Axis]] 判定該節點在疾病因果鏈中的位置。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "- **白芷**:Phellopterin 抑制 STAT3 Tyr705 磷酸化 → 壓制 TSLP / IL-33 **轉錄**(PMID 36179418);此條在 POC 中為 ✅ 完整命中(GT-B3)\n- **白朮**:Atractylenolide III 下調 pSTAT6 / MDM2 → 抑制 TSLP 誘導的肥大細胞活化(PMID 35114907);⚠️ 此條 GT 比對為**部分命中** —— 「pSTAT6/MDM2 細節需原始文獻全文」\n- **兩者共同點**:都打 **STAT 家族**,且都作用於 **TSLP 這一個節點**的不同側\n\n> ⚠️ **證據強度不對稱**:白芷側為 ✅ 完整命中,白朮側為 ⚠️ 部分命中(摘要層未能確認 pSTAT6 細節)。\n> **假說的下游端證據弱於上游端** —— 補全文是驗證此假說的第一步,而非直接進 wet lab。\n\n**平行案例(同一模式的第二個實例)**:白蘞 Quercetin 抑 **ALOX5** + 白茯苓 Pachymic acid 抑 **LTB4**(LTB4 正是 ALOX5 的產物)+ 白朮 Atractylenolide → ALOX5(E4)—— **三味藥獨立收斂到類花生酸軸且方向一致**。這條在後續 session 被評為「**本 session 唯一同時滿足:E1 效價 + 方向查明 + 真實跨藥材(非聚合假象)+ 母 session 獨立佐證的軸**」。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P04_Pathogenic_Axis_Endorsement]](先有軸背書,才知道 STAT3 與 STAT6 打的是同一條軸)、[[P09_AD_Alarmin_Axis]]\n- 啟發了:橫向整合作為**顯式步驟**的設計 —— 不能假設讀者自己會連起來"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`A_Production_vs_Response_Side_Blockade`(類比 ≅ ACE inhibitor vs ARB 的上下游雙重阻斷)—— **尚未升格**:目前僅 2 個實例(TSLP 雙重打擊、ALOX5/LTB4 收斂),見 [`20-Lines/_README.md`](../20-Lines/_README.md)\n- 面:[[F04_Crosswalk_Hypothesis]]\n- 體:[[B01_TCM_MoA_System]](Q7 純應用)\n\n---\n\n> ⭐ **這是全系統最有價值的單一產出**,也是「橫向整合才看得見的結構」的代表案例 ——\n> 但務必以**假說**表述。詳見 [[F04_Crosswalk_Hypothesis]] Q5 錯誤 4「把『同軸』誤認為『協同』」。"
      }
    ]
  },
  "P11_Th2_Immune_Fingerprint": {
    "lead": "> **核心主張**:AD / 乾癬 / 痤瘡各有清晰區隔的 cytokine 指紋 ——\n> 但**這個區隔只有橫向比對才浮現**,單病 session 因缺乏對照組而看不見疾病特異性。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(Task A 跨 session 合併,階段二 A-4)\n- 年份:2026\n- 出處:`Research/20260709_chinese_medicine_demo/TASK_A_summary_word_section1_reconstruction.md` §三\n- 來源 session:`20260708_ad-immunopathology` / `20260708_psoriasis-immunopathology` / `20260708_acne-immunopathology`(**三個獨立 session**)\n- 連結:[TASK_A_summary_word_section1_reconstruction.md](../../Research/20260709_chinese_medicine_demo/TASK_A_summary_word_section1_reconstruction.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:如何判定一條 cytokine 軸是**疾病特異**的還是**多病共用**的?\n\n這決定了 [[P04_Pathogenic_Axis_Endorsement]] 的背書強度 —— 打在特異軸是標靶主張,打在共用軸只是廣譜抗發炎。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "單一疾病的致病軸清單無法回答「這條軸是否為該病特異」—— 因為**沒有對照**。只有把多個疾病的軸清單並排,共用軸與特異軸的區隔才會浮現。\n\n關鍵在於**三個 session 是獨立執行的**:各自走完整 `/research` 流程,沒有預設「要找出區隔」。因此區隔是**合併後自然浮現的結構發現**,而非確認偏誤的產物 —— 原文記載「pipeline 從獨立三 session 合併後,這個區隔**自然浮現**」。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "三個獨立 session 各自產出 `細胞 × 誘導者 × cytokine × 疾病` 表,最後才合併,以 cytokine 為列、疾病為欄重新排列。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| cytokine | AD | 乾癬 | 痤瘡 | 特徵 |\n|---|---|---|---|---|\n| TNF-α | ✓ | ✓ | ✓ | **三病共用(泛發炎)** |\n| IL-6 | (✓) | ✓ | ✓ | 乾癬 / 痤瘡共用 |\n| **TSLP / IL-25 / IL-33** | ✓ | — | — | **AD 特異(警報素)** |\n| **IL-4 / IL-13 / IL-31** | ✓ | — | — | **AD 特異(第 2 型)** |\n| **IL-23 / IL-17A/F** | — | ✓ | (痤瘡近 PSU) | **乾癬特異(IL-23/17 軸)** |\n| **IFN-γ / IL-12** | — | — | ✓ | **痤瘡特異(Th1)** |\n\n**三病合計 recall**:嚴格 14/21 = 67%、寬鬆 21/21 = **100%**、**零漏失**。\n\n**各病核心軸**:\n- **AD** = 屏障破壞 → 警報素 → Th2(見 [[P09_AD_Alarmin_Axis]])\n- **乾癬** = cDC3 → IL-23 → Th17/Tc17 → IL-17A/F → keratinocyte 增生;➕ IL-36/GPP 亞型(GT 整條缺失)\n- **痤瘡** = C. acnes → TLR-2 → IL-12 → Th1/IFN-γ;keratinocyte & sebocyte → IL-8/IL-6/IL-1α/TNF-α;➕ NLRP3 inflammasome → IL-1β\n\n**直接應用**:此表使 [[P04_Pathogenic_Axis_Endorsement]] 能分級 —— 白芷/白朮打 TSLP(AD 特異,強背書)vs 白蘞打 TNF-α/IL-6(三病共用,廣譜)。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:GT §1 大表的「資訊密度」設計 —— 原文稱此表「複現了 Word §1 大表的核心價值」\n- 啟發了:[[P04_Pathogenic_Axis_Endorsement]](背書必須分級);橫向比對作為**方法論要求**寫入 [[F01_Disease_Pathogenesis]] Q5 錯誤 1"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`對比: AD vs 乾癬 vs 痤瘡`(對比關係的典型實例)\n- 面:[[F01_Disease_Pathogenesis]] · [[F04_Crosswalk_Hypothesis]]\n- 體:[[B01_TCM_MoA_System]](Q5「F01 的軸粒度決定 F04 的定位解析度」)"
      }
    ]
  },
  "P12_Mechanism_Axis_Clustering": {
    "lead": "> **核心主張**:候選應按**靶點家族聚類成機制軸**,而非按疾病名列舉 ——\n> 這不只是壓縮,而是讓「**13 個疾病其實是 1 條機制的 13 種臨床表現**」變得可見。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,M26 修訂)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md` §二\n- 修訂編號:**M26**(按機制軸聚類,性質:收緊 —— 「13 個疾病名 → 1 條 CA 軸」)\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:328 個候選疾病名的清單,要用什麼結構呈現才能支撐判定?\n\n疾病名清單有兩個致命問題:(i) 長度給人「發現很多」的錯覺;(ii) 掩蓋了「多個疾病共享同一個靶點」的事實,使新穎性無法評估。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "以**靶點家族**為聚類鍵(CA1/2/4/12 → 「CA 軸」;F2, F10 → 「凝血軸」;PDE4A, PDE5A → 「PDE 軸」),把疾病名收攏到軸底下。軸成為判定的單位,疾病名降級為軸的**臨床表現清單**。\n\n這個轉換使三件事變得可能:\n1. **新穎性判定**([[P06_Known_Pharmacology_Downgrade]])—— 查「這條軸的靶點有無上市藥」比查 13 次疾病快且準\n2. **驅動者識別**([[P03_Ubiquitous_Polyphenol_Bias]])—— 軸層級才看得出「這 13 個疾病全由三個泛研究多酚驅動」\n3. **誠實的規模揭露** —— 97 條軸中只有 12 條有效價支持,這個比例在疾病名清單上完全看不出來"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "以三元組([[P05_Triple_Attribution]])為輸入,按靶點家族分組,每軸記錄:涵蓋疾病數、最佳效價、有效價化合物(及所屬藥材)、判讀結論。依「有效價證據的化合物數」排序。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "**規模轉換**:328 個疾病名 → **97 條機制軸**;其中**僅 12 條**有 E1/E2 效價支持,**其餘 85 條全為 E4**。\n\n**前列機制軸**(節錄):\n\n| 機制軸 | 靶點 | 涵蓋疾病數 | 最佳效價 | 有效價化合物(藥材) | 判讀 |\n|---|---|---|---|---|---|\n| **F 凝血** | F2, F10 | **28** | E1 / 6.57 | beta-Sitosterol(白附子) | 🎯 最跨疾病,但見 [[P03_Ubiquitous_Polyphenol_Bias]] |\n| **PDE** | PDE4A, PDE5A | 17 | E2 / 5.94 | Xanthotoxin(白芷) | 🎯 與已知適應症相符 |\n| **DRD** | DRD1/DRD4 | 15 | E2 / 5.51 | Higenamine(細辛) | ⚠️ 禁藥藥理,見 [[P07_Toxicity_Not_Indication]] |\n| **CA** | CA1/2/4/12 | 13 | E1 / 6.02 | Resveratrol、Gallic acid、Quercetin | ⚠️ 已知藥理重新發現 |\n| **MAPT** | MAPT(tau) | 12 | E1 / **7.15** | **Safrole(細辛)** | 🔴 **毒理反轉,永久排除** |\n| **SMN** | SMN1/2 | 9 | E2 / 5.05 | Resveratrol、**AA-I** | 🔴 含毒性化合物 |\n| **TSHR** | TSHR | 7 | E2 / 5.40 | Bergapten(白芷) | 🟡 方向未知 |\n| **GSK** | GSK3A/3B | 6 | E2 / 5.68 | Quercetin(白蘞) | 🟡 |\n| **ACHE** | ACHE | 5 | E1 / 6.12 | Xanthotoxin(白芷) | 🟡 已知藥理 |\n| **ALOX** | ALOX5 | **5** | E1 / 6.10 | **Quercetin(白蘞)** | 🎯 **最紮實新線索** |\n| CYP19A1 | CYP19A1 | 2 | E1 / **7.92** | Quercetin(白蘞) | 🟡 單藥材單化合物 |\n| HSD17B10 | HSD17B10 | 3 | E1 / 7.30 | Gallic acid、Quercetin | ⚠️ 對應罕見遺傳病,非可及適應症 |\n\n> **軸層級呈現讓「廣度與價值反向」一眼可見**:排序第一的凝血軸(28 疾病)被降級,\n> 排在後面的 ALOX 軸(5 疾病)才是最紮實線索。疾病名清單絕對看不出這件事。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P02_Aggregation_Artifact]] / [[P05_Triple_Attribution]](拆解到三元組後,才有可聚類的原子)\n- 啟發了:[[P06_Known_Pharmacology_Downgrade]](軸是新穎性判定的單位)"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`因果: 三元組歸因 → 機制軸聚類 → 新穎性可判定`\n- 面:[[F03_Reverse_Indication_Mapping]]\n- 體:[[B01_TCM_MoA_System]](Q4 I/O)"
      }
    ]
  },
  "P13_Potency_Grading_E1_E4": {
    "lead": "> **核心主張**:化合物-靶點活性須依 ChEMBL `pchembl` 分四級,且必須揭露 **E4(無效價)的比例** ——\n> 實測 **71% 的靶點無 pchembl 值**,「有紀錄」與「有效價」是兩件事。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,Step 2 靶點空間)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step2_target_space.md` L35–38、L179\n- 修訂編號:**M6**(新增證據等級 E1–E4,理由:「天然物弱活性普遍」)\n- 連結:[step2_target_space.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step2_target_space.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:ChEMBL 回傳的「化合物 X 對靶點 Y 有活性」這筆紀錄,**有多強**?\n\n若不分級,一筆 IC50 = 50 nM 的強活性與一筆只有定性紀錄的弱活性會被等同對待,使所有下游排序失去意義。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "以 pchembl(= −log10 的活性值,pchembl 6 ≈ IC50 1 μM)分四級:\n\n| 級 | 定義 | 實測靶點數 | 佔比 |\n|---|---|---|---|\n| **E1 強** | pchembl ≥ 6(IC50 ≤ 1 μM) | 32 | **5%** |\n| **E2 中** | 5 ≤ pchembl < 6 | 75 | 11% |\n| **E3 弱** | pchembl < 5 | 87 | 13% |\n| **E4 無效價** | 無 pchembl | **485** | **71%** |\n\n**E4 佔 71% 是本點最重要的數字**。它意味著:ChEMBL 中絕大多數「化合物-靶點關聯」是**定性紀錄**(做過實驗、有結合)而非**定量效價**。若把 E4 當作證據,系統會產出大量無強度支撐的宣稱。\n\n**天然物弱活性是常態**:M6 的修訂理由直接寫明「天然物弱活性普遍」。這與合成藥物的分布不同 —— 對天然物而言,**E1 是例外,不是基準**。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "ChEMBL `/activity` 端點(limit 1000)→ 抽出 **807 個不重複靶點** → 逐一查 `/target/{id}` 取**權威 `target_type`** → 分 T1–T5 靶點類型 → 依 pchembl 分 E1–E4。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "- 807 個靶點中僅 **32 個(5%)**達 E1 強證據\n- 下游影響:1,449 個三元組中僅 **288 個(20%)**有 E1/E2 效價;97 條機制軸中僅 **12 條**有效價支持\n- **最高效價往往可疑**:CYP19A1 軸 E1 **7.92**(Quercetin)但僅涵蓋 2 個疾病、單藥材單化合物;MAPT 軸 E1 **7.15** 來自致癌物 Safrole([[P07_Toxicity_Not_Indication]])。**高 pchembl 不是品質保證**\n- **效價分級是判定「唯一支柱」的前提**:[[P08_Phototoxicity_Formulation_Risk]] 之所以能斷定「支持皮膚適應症的唯一有效價成分是 Xanthotoxin」,靠的正是這套分級 —— 唯一無安全旗標的替代成分 Resveratrol **沒有效價數據**(E4)\n\n**四條件檢核中的位置**:效價是第 ① 條件,但**通過效價不等於通過** —— 乾癬與 AD 都「①效價通過(1 筆)」,仍因 ②方向未過、③跨藥材未過、④安全部分而落到 **C 級**。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:天然物藥理的既有共識(弱活性、多靶點)\n- 啟發了:[[P14_Phenotypic_Literature_Rescue]](E4 / 零靶點化合物不可逕自判定無潛能)、[[P08_Phototoxicity_Formulation_Risk]]"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`層級: E1/E2/E3/E4 ⊂ 效價分級` · `對立: ChEMBL 活性 vs 機轉文獻背書`\n- 面:[[F02_Herb_MoA_Resolution]] · [[F03_Reverse_Indication_Mapping]] · [[F05_Evidence_Grading]]\n- 體:[[B01_TCM_MoA_System]]\n\n---\n\n> ⚠️ **效價 ≠ 方向**。pchembl 只說「多強」,不說「抑制還是活化」——\n> 方向須由機轉文獻另行判定,見 [[P07_Toxicity_Not_Indication]] 的 `direction_unknown`。"
      }
    ]
  },
  "P14_Phenotypic_Literature_Rescue": {
    "lead": "> **核心主張**:ChEMBL **零靶點紀錄 ≠ 無藥理潛能**。靶點路徑與文獻路徑是**互補**而非替代 ——\n> 有些機制連結**只有文獻路徑能建立**。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散適應症擴展 session,任務 D)\n- 年份:2026\n- 出處:`.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md` §六\n- 前置判斷:`step2_target_space.md` §九 交接第 3 項「不可因零靶點判定無潛能」\n- 連結:[step5_moa_disease_crosswalk.md](../../Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:化合物在 ChEMBL 完全沒有靶點活性紀錄(零 T1 靶點),是否代表它沒有藥理價值?\n\n這個問題有實務急迫性:**母 session 的三個核心成分全部零 T1 靶點**。若照靶點路徑的邏輯,系統會把自己先前最重要的發現全部丟棄。"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "ChEMBL 的覆蓋反映的是**被以標靶思路研究過的程度**,而非藥理活性的有無。傳統藥材成分多以**表現型實驗**(細胞模型抑制 cytokine、動物模型改善症狀)被研究,這類證據**不會進入 ChEMBL 的活性表**。\n\n因此靶點路徑存在系統性盲區,必須以**文獻路徑**補償:對零靶點化合物直接檢索表現型藥理文獻,判定是否有紮實證據可救回。\n\n> **這不是退而求其次**。§六 記載的最重要收穫,是一條**靶點路徑上根本看不到**的機制連結。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "取靶點路徑中 **10 個零 T1 靶點化合物**(含母 session 三個核心成分),逐一檢索表現型藥理文獻,依證據紮實度判定救回 / 部分救回 / 未救回。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "| 化合物 | 藥材 | 文獻證據 | 判定 |\n|---|---|---|---|\n| **Coelonin** | 白芨 | PMID 41110688(2025)緩解 LPS 誘導發炎;42495333 抗神經發炎;母 session 31500401 抑 IL-1β/IL-6/TNF-α | ✅ **救回** —— 表現型抗發炎證據紮實 |\n| **Pachymic acid** | 白茯苓 | PMID 42384709 改善高脂飲食晝夜節律障礙;43 篇;母 session 抑 LTB4 | ✅ **救回,且與 ALOX5 軸接通** |\n| **Militarine** | 白芨 | 母 session PMID 38293334 抗發炎綜述 | ✅ 救回(表現型) |\n| Poricoic acid A / Dehydro- 系列 | 白茯苓 | 三萜類,文獻多為腎纖維化 | 🟡 部分救回 |\n| Cerebroside B | 白附子 | 神經保護 / BKCa 通道(PMID 28394604, 21190430) | 🟡 表現型,但**白附子唯一方向** |\n| Atractylodin / Dactylorhin A / Gymnoside | 白朮 / 白芨 | 稀少 | ❌ 未救回 |\n\n> 🎯 **任務 D 最重要的收穫**:**Pachymic acid(白茯苓)抑 LTB4** 與\n> **Quercetin(白蘞)抑 ALOX5** 在機制上**直接接通** —— **LTB4 是 ALOX5 的產物**。\n>\n> 這條連結**在靶點路徑上看不到**(Pachymic acid 零 T1 靶點),**只有文獻路徑能建立**。\n> 它使 ALOX5 軸從「單一化合物訊號」升級為「**三味藥獨立收斂到類花生酸軸且方向一致**」——\n> 也就是全 session 唯一同時滿足 E1 效價 + 方向查明 + 真實跨藥材 + 母 session 佐證的軸。\n\n**方法論結論**:靶點路徑與文獻路徑必須**並行**。前者提供效價與可排序性,後者提供覆蓋與機制連結。單用任一條都會系統性漏掉一類證據。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P13_Potency_Grading_E1_E4]](E4 佔 71% 揭露了 ChEMBL 覆蓋的稀疏);`step2_target_space.md` §九 的預判\n- 啟發了:ALOX5 軸的最終評價(見 [[P03_Ubiquitous_Polyphenol_Bias]] 與 [[P12_Mechanism_Axis_Clustering]])"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:`對立: 靶點路徑 vs 文獻路徑`(互補而非取代)\n- 面:[[F02_Herb_MoA_Resolution]] · [[F03_Reverse_Indication_Mapping]]\n- 體:[[B01_TCM_MoA_System]](Q6 覆蓋缺口回饋)"
      }
    ]
  },
  "P15_Strict_vs_Lenient_Recall": {
    "lead": "> **核心主張**:雙盲 GT 重建必須**同時報兩個數字並說明差距來源** ——\n> 只報嚴格會低估系統,只報寬鬆會高估系統,而**差距本身**才是最有資訊量的部分。",
    "sections": [
      {
        "key": "source",
        "title": "來源",
        "md": "- 作者:Cary(七白散 × AD 完整 Demo 總成績)\n- 年份:2026\n- 出處:`Output/永立榮簡報/matiral/七白散 × AD 完整 Demo…md` §4\n- 底層 session:`TASK_A_summary_word_section1_reconstruction.md` / `TASK_B_remaining4_moa_and_recall.md` / `20260708_baizhi-phellopterin-moa/step6_recall_comparison.md`\n- GT:`Mechanism of chronic inflammatory skin diseases.docx`(兩份人工整理 Word 文件)"
      },
      {
        "key": "purpose",
        "title": "目的",
        "md": "回答:如何證明 pipeline 的產出**不是事後對答案**,且如何**誠實**呈現它的能力邊界?"
      },
      {
        "key": "claim",
        "title": "核心主張(展開)",
        "md": "**實驗設計**:拿人工整理的 Word 文件當 ground truth,問一個封閉問題 ——「pipeline 能不能在**不看 GT** 的情況下獨立重建同等資訊?」\n\n> **這個設計的價值在於答案可以是否定的** —— 正因為它可能失敗,成功才有意義。\n\n**兩個 recall 的定義與意義**:\n\n| 指標 | 定義 | 回答的問題 |\n|---|---|---|\n| **嚴格** | 僅計 ✅ 完整命中 | 「有多少 claim 被**完整重建且可確認**?」 |\n| **寬鬆** | ✅ + ⚠️ 部分命中 | 「有多少 claim **沒有被錯過**?」 |\n\n差距(⚠️ 的數量)= **「找到了但確認不了」的部分**。把 ⚠️ 歸到成功會高估;歸到失敗會低估。**正確做法是把它單獨列出並解釋成因**。"
      },
      {
        "key": "method",
        "title": "方法",
        "md": "逐條拆解 GT claim → pipeline 獨立執行(不看 GT)→ 逐條比對標 ✅ / ⚠️ / ❌ → 分別計算兩種 recall → 對每條 ❌ 判定漏失類型。"
      },
      {
        "key": "findings",
        "title": "發現",
        "md": "**總成績**:\n\n| 區塊 | GT claim | ✅ | ⚠️ | ❌ | 嚴格 | 寬鬆 |\n|---|---|---|---|---|---|---|\n| B1 AD | 7 | 4 | 3 | 0 | 57% | 100% |\n| B1 乾癬 | 6 | 4 | 2 | 0 | 67% | 100% |\n| B1 痤瘡 | 8 | 6 | 2 | 0 | 75% | 100% |\n| B2 白芷(POC) | 9 | 4 | 3 | **2** | 44% | 78% |\n| B2 其餘四味藥 | 8 | 6 | 2 | 0 | 75% | 100% |\n| **總計** | **38** | **24** | **12** | **2** | **63%** | **95%** |\n\n> ⚠️ **數字更正**:來源報告總表寫「68%」,但 **24/38 = 63.2%** —— 該處為計算誤植。\n> **對外一律使用 63%。**\n> 對一個以誠實揭露為賣點的方法論,**任何對不起來的數字都會摧毀整份報告的可信度** ——\n> 比起 63% 與 68% 的差距,「數字算錯」本身的代價高得多。\n\n**三項誠實星號**:\n1. **深度是摘要層,不是全文精讀** —— 執行期遭遇 NCBI 429 限流 + PMC reCAPTCHA + 工具間歇故障,機制句主要萃取自 PubMed 完整摘要。→ **63% 是「摘要層下限」,不是真實上限**;12 條 ⚠️ 是「**沒讀全文所以確認不了**」,不是「全文裡沒有」;補全文後預期升至 **80%+**\n2. **search 未達完整規格** —— 只用 PubMed(非四資料庫)、每主題約 12–36 篇(無 snowball)、screen 為摘要目測(非三軸計分)\n3. **商業 / 臨床 / 募資部分未重建** —— 屬私有資產,本就不在可重建範圍。**是文件本質,不是方法缺陷**\n\n**唯一的真漏失**:只有 2 條,**全在白芷,且來自同一篇未抓到的論文**(ADR DNCB 論文)。補一條 query `\"Angelica dahurica\" DNCB atopic dermatitis` 即可修。\n> **判準**:問「補什麼可以修好?」補一條 query → **覆蓋缺口**(工程問題);改方法才能修 → **方法失敗**(設計問題)。\n\n**最硬的單一證據 —— 事後對答案排除**:pipeline 從 PICO 出發、不靠人工餵論文,**獨立命中 GT 引用的同一批原始論文** —— coelonin `31500401`、gallic acid `33212373`、Ampelopsis `35907172` **逐字命中同一篇**。"
      },
      {
        "key": "inspiration",
        "title": "啟發",
        "md": "- 被啟發:[[P01_Compound_Level_PICO_Anchoring]](白芷 POC 的 query 缺口造成唯一 2 條真漏失)\n- 啟發了:「覆蓋缺口 vs 方法失敗」的判準;誠實星號作為對外報告的固定欄位"
      },
      {
        "key": "related",
        "title": "相關",
        "md": "- 線:[[A01_GT_Reconstruction_to_Benchmark_Audit]](類比,跨域 —— **並揭露本域缺第三方稽核**)· `對立: 嚴格 vs 寬鬆 recall`\n- 面:[[F05_Evidence_Grading]]\n- 體:[[B01_TCM_MoA_System]](Q7 方法論輸出)\n\n---\n\n> 💡 **跨域同構**:≅ LLM 領域的 **benchmark contamination 審計** ——\n> 同一個結構問題:**如何證明系統不是在事後對答案**。\n> 對照 `Knowledge_w:AI/20-Lines/A02_BenchmarkReform_CrossDomain`(目前僅存於 git HEAD)。"
      }
    ]
  },
  "A01_GT_Reconstruction_to_Benchmark_Audit": {
    "lead": "> **同構結構**:**「宣稱系統有能力 → 質疑該能力來自資料污染 → 設計可失敗的獨立性測試 → 以『命中原始來源』排除事後對答案」** 這條四段推理,在三個領域結構同構\n> **跨域類型**:**跨大域**(中醫藥文獻合成 ↔ AI/NLP 評測 ↔ 結構生物學基準)\n> **意義**:本 KB 的評估方法論**不是自創的**,它與 AI 領域 2023–2025 的 benchmark reform 是同一個結構 —— 這使 [[F05_Evidence_Grading]] 可以直接借用該領域已成熟的論證工具\n\n---",
    "sections": [
      {
        "key": "sec-1",
        "title": "Source 域:LLM / SBDD 的 Benchmark 污染審計(2023–2025)",
        "md": "**結構**:\n- **宣稱**:模型在 benchmark X 上達到 SOTA\n- **質疑**:訓練資料可能已包含 benchmark 內容(contamination),或 test set 與 train set 有結構同源(leakage)\n- **審計**:第三方重新設計評測 —— PoseBusters 強制物理合理性、PLINDER 控制結構洩漏、LiveBench 滾動更新題目\n- **結果**:headline 指標崩塌,領域共識位移到「多軸評測才可信」\n\n**關鍵論證**:一個模型若真有能力,應能在**未受污染**的條件下重現表現。**測試必須可能失敗**。\n\n---"
      },
      {
        "key": "sec-2",
        "title": "Target 域:中醫藥 GT 雙盲重建(本 KB,2026)",
        "md": "**結構**:\n- **宣稱**:pipeline 能重建人工整理的科學內容\n- **質疑**:pipeline 可能是**事後對答案** —— 看過 GT 才去找對應論文\n- **審計**:在**不看 GT** 的條件下獨立執行,再逐條比對\n- **結果**:嚴格 63% / 寬鬆 95% / 零整軸漏失,並額外找到 4 條 GT 沒有的範式級增益\n\n**關鍵論證**(同構):**這個實驗可以失敗** —— 正因為它可能失敗,成功才有意義。\n\n---"
      },
      {
        "key": "sec-3",
        "title": "逐項對應",
        "md": "| 結構要素 | LLM / SBDD 域 | 中醫藥 GT 重建域 |\n|---|---|---|\n| **污染的形式** | 訓練資料含 benchmark;test/train 結構同源 | 執行時看過 GT,反向去找對應文獻 |\n| **排除污染的證據** | held-out / 時間切分 / 第三方重製 | **獨立命中 GT 引用的同一批原始論文**(coelonin `31500401`、gallic acid `33212373`、Ampelopsis `35907172` **逐字命中**) |\n| **嚴格 vs 寬鬆之爭** | RMSD-only headline vs PB-valid 多軸 | 嚴格 recall(僅 ✅)vs 寬鬆 recall(✅+⚠️) |\n| **指標崩塌的幅度** | DL docking 在 PB-valid 下被傳統 Vina 反超 | 63% vs 95% —— 差距全在「沒讀全文所以確認不了」 |\n| **誠實揭露的形式** | 必報 leakage-controlled split | 三項誠實星號(摘要層下限 / search 未達規格 / 私有資產不可重建) |\n| **「找到更好的」** | 審計後發現舊方法其實更強 | 4 條範式級增益(Beyond-Th2、TRM、IL-36/GPP、NLRP3) |\n\n---"
      },
      {
        "key": "sec-4",
        "title": "這個類比帶來什麼(可移植的方法論)",
        "md": "**1. 「可失敗性」是實驗設計的第一要求。**\n兩域都靠這一點取得說服力。若測試在任何情況下都會通過,它不構成證據。\n\n**2. 「獨立命中原始來源」是排除污染的黃金標準。**\nLLM 域用 held-out;本域用「pipeline 從 PICO 出發,不靠人工餵論文,卻命中 GT 引用的同一篇」。**兩者的邏輯完全相同** —— 都是證明資訊路徑沒有走捷徑。\n\n**3. 多軸指標優於單一數字。**\nSBDD 從 RMSD 單軸走向 RMSD + PB-valid + leakage-controlled;本域從單一 recall 走向嚴格/寬鬆雙數字 + 漏失類型分類(覆蓋缺口 vs 方法失敗)。\n\n**4. 尚未移植的部分 ⭐ —— 第三方稽核。**\nLLM / SBDD 域的 benchmark reform **由第三方執行**(PoseBusters、PLINDER 都不是被評測方做的)。本 KB 的 GT 重建**是自我審計** —— GT 由使用者自己選定、比對由自己執行。\n> 🔴 **這是本域相對 source 域最大的方法論缺口。**\n> 自我審計即使誠實,仍缺乏 source 域已建立的**制度性可信度**。\n> 可行的補強:預先登記(pre-registration)比對準則,或請第三方持有 GT 並執行比對。\n\n---"
      },
      {
        "key": "sec-5",
        "title": "反向啟發(本域可以回饋給 source 域的)",
        "md": "**漏失類型分類**在 AI benchmark 領域相對少見。本域區分「**覆蓋缺口**(補一條 query 即可修,工程問題)」與「**方法失敗**(改方法才能修,設計問題)」—— 這個區分讓 63% 的分數變得可解釋,而非只是一個低分。\n\nAI 域的 benchmark 報告通常只給分數與排名,較少對每個失敗案例判定「這是實作缺陷還是方法缺陷」。\n\n---"
      },
      {
        "key": "sec-6",
        "title": "跨樹狀態",
        "md": "本卡的 source 域端點位於 `Knowledge_w:AI/` 樹:\n- `20-Lines/A02_BenchmarkReform_CrossDomain` —— 「leaderboard culture → 第三方稽核 → 共識重整」三段位移\n- `20-Lines/D02_RMSD_vs_PhysicalValidity` —— 嚴格 vs 寬鬆指標之爭的 source 域版本\n- `10-Points/P06_PoseBusters` / `P07_PLINDER` —— 稽核工具\n\n> ⚠️ **該樹目前僅存於 git HEAD**(工作目錄已刪除,見 [`_META.md`](../_META.md) §2)。\n> 上列引用**無法在 Obsidian 中解析**。若要啟用本卡的跨樹連結,需 `git restore \"Knowledge_w:AI/\"`。\n> 本卡的論證**不依賴**該樹存在 —— source 域的結構已在本卡內完整重述。\n\n---"
      },
      {
        "key": "sec-7",
        "title": "相關",
        "md": "- **端點**:[[P15_Strict_vs_Lenient_Recall]](本域主要載體)· [[P01_Compound_Level_PICO_Anchoring]](提供「獨立命中」的機制解釋 —— 因為 query 從 PICO 生成而非從 GT 反推)\n- **面**:[[F05_Evidence_Grading]]\n- **體**:[[B01_TCM_MoA_System]](Q7 跨域應用)"
      }
    ]
  },
  "A02_Aggregation_Artifact_to_Simpsons_Paradox": {
    "lead": "> **同構結構**:**「在聚合層級觀察到的關聯,拆解到個體層級後消失、削弱或反轉」** ——\n> 這不是資料錯誤,而是**聚合操作本身**的性質\n> **跨域類型**:**跨大域**(藥理歸因 ↔ 統計學 / 流行病學 ↔ 機器學習評測)\n> **意義**:[[P02_Aggregation_Artifact]] **不是本領域特有的坑**,而是一個有百年歷史的統計結構的新實例 —— 這使我們可以直接借用統計學已知的診斷與解法\n\n---",
    "sections": [
      {
        "key": "sec-1",
        "title": "三個域的同構實例",
        "md": "### Source 域 A:統計學 —— Simpson's Paradox(1951)\n\n分組資料中每一組都呈現趨勢 X,合併後卻呈現相反趨勢。經典案例:UC Berkeley 錄取率的性別差異在**全校層級**顯示歧視,拆到**各系層級**後每系都無歧視或反向 —— 因為女性申請者集中在錄取率低的系。\n\n**結構**:聚合時的**組成差異**(composition)被壓平,產生虛假關聯。\n\n### Source 域 B:流行病學 —— 生態謬誤(Ecological Fallacy)\n\n以群體層級的統計推論個體層級的因果。例:某國人均巧克力消費與諾貝爾獎人數正相關 → 不能推論「吃巧克力使人得諾貝爾獎」。\n\n**結構**:聚合單位(國家)≠ 因果作用單位(個人)。\n\n### Target 域:中醫藥反向適應症定位([[P02_Aggregation_Artifact]])\n\n以疾病為聚合單位,對化合物池取 union。「type 2 diabetes:7 味藥、23 個化合物命中」→ 拆解後真實歸因只有 **DPP4 一個靶點 × Gallic acid 一個化合物**。\n\n**結構**:聚合單位(疾病)≠ 作用單位(化合物-靶點對)。\n\n---"
      },
      {
        "key": "sec-2",
        "title": "逐項對應",
        "md": "| 結構要素 | Simpson's Paradox | 生態謬誤 | 聚合假象(本域) |\n|---|---|---|---|\n| **聚合單位** | 全校 | 國家 | 疾病 |\n| **真實作用單位** | 系所 | 個人 | (化合物, 靶點) |\n| **被壓平的資訊** | 各系申請人組成 | 個體異質性 | 誰貢獻了這個命中 |\n| **虛假結論的形式** | 「全校歧視女性」 | 「巧克力使人聰明」 | 「7 味藥協同治糖尿病」 |\n| **拆解後** | 各系無歧視 | 關聯消失 | 1 化合物 1 靶點 |\n| **解法** | 分層分析 | 個體層級資料 | [[P05_Triple_Attribution]] |\n\n---"
      },
      {
        "key": "sec-3",
        "title": "第四個實例:機器學習的 majority-class baseline",
        "md": "[[P03_Ubiquitous_Polyphenol_Bias]] 是同一結構的**變體**:一個指標在所有情況下都取高值,因此不帶區分力。\n\n- **ML 版本**:在類別極不平衡的資料上,永遠預測多數類即可達 95% accuracy —— **分數高但零資訊量**\n- **本域版本**:Quercetin / Gallic acid / beta-Sitosterol 在植物界普遍存在,任何草藥都會「命中」凝血軸、CA 軸 —— **命中率高但零特異性**\n\n> **共同診斷法**:問「**這個指標在最壞情況下會取什麼值?**」\n> 若最壞情況也取高值,該指標無法區分任何東西。\n> `n_herb_hits` 正是如此 —— 見 [[D01_Disease_Aggregation_vs_Triple_Attribution]] 的「致命反駁」。\n\n---"
      },
      {
        "key": "sec-4",
        "title": "這個類比帶來什麼",
        "md": "**1. 這個坑是可預期的,不是意外。**\n任何做 union 型聚合的 pipeline 都會遇上。**設計階段就該問「聚合單位是否等於作用單位」**,而非等到執行後才否證。\n\n**2. 解法有現成範式:下推歸因粒度到最小可判定單位。**\n統計學用分層分析,流行病學要求個體層級資料,本域用三元組。**共同原則是:歸因單位必須等於作用單位。**\n\n**3. 呈現單位可以與歸因單位分離。**\n統計學的分層分析仍會報總體結論(只是加上分層說明);本域以三元組歸因、以機制軸呈現([[P12_Mechanism_Axis_Clustering]])。**這化解了「太細碎無法閱讀」的反駁。**\n\n**4. 診斷工具:最壞情況檢驗。**\n借自 ML 的 baseline 概念 —— 任何新增的評分指標,上線前先問它在「隨機方劑」上會取什麼值。\n\n---"
      },
      {
        "key": "sec-5",
        "title": "這個類比的邊界(不宜過度延伸)",
        "md": "Simpson's paradox 的經典形式涉及**趨勢反轉**(A 組 > B 組,合併後 A < B)。本域的聚合假象**只有膨脹,沒有反轉** —— 拆解後訊號變弱,但方向不變。\n\n> **因此本卡的準確定位是「生態謬誤 / 聚合層級謬誤」而非嚴格意義的 Simpson's paradox。**\n> 保留 Simpson 之名是因為它是這族現象最廣為人知的標籤,便於溝通;\n> 但論證時應使用「聚合單位 ≠ 作用單位」這個更精確的表述。\n\n---"
      },
      {
        "key": "sec-6",
        "title": "相關",
        "md": "- **端點**:[[P02_Aggregation_Artifact]](主要載體)· [[P03_Ubiquitous_Polyphenol_Bias]](majority-class 變體)· [[P05_Triple_Attribution]](解法)\n- **爭論**:[[D01_Disease_Aggregation_vs_Triple_Attribution]] —— 本卡提供該爭論的跨域理論背景\n- **面**:[[F03_Reverse_Indication_Mapping]]\n- **體**:[[B01_TCM_MoA_System]]"
      }
    ]
  },
  "D01_Disease_Aggregation_vs_Triple_Attribution": {
    "lead": "> **狀態**:**converged**(M25 / M26 執行後實質收斂)—— 聚合派**沒有倖存的論據**,\n> 其唯一優勢(可讀性)已被機制軸聚類以更好的方式滿足。\n> **衝突的維度**:**歸因單位** —— 你用什麼粒度宣稱「這個方劑打中了這個疾病」?\n\n---",
    "sections": [
      {
        "key": "sec-1",
        "title": "雙方立場",
        "md": "### 「疾病層級聚合」立場(Step 3–4 的原始設計)\n\n**主張**:以疾病為單位聚合候選 —— 對每個疾病,收集「命中該疾病任一靶點」的所有化合物,計算 `n_herb_hits`(涵蓋幾味藥)、`n_compounds`(涵蓋幾個化合物)作為訊號強度。\n\n**論據**:\n1. **可讀性**:輸出直接是「這個方劑可能治 X 病」,決策者看得懂\n2. **符合複方直覺**:中醫複方的賣點就是多成分協同,以疾病為單位聚合正好呈現「多味藥共同作用於同一疾病」\n3. **與 config 判準相容**:S2(多化合物)、S3(跨藥材協同)兩條升等準則直接建立在這些計數上\n\n### 「三元組歸因」立場(M25 後的設計)\n\n**主張**:歸因單位必須是 `(化合物, 靶點, 疾病)` 三元組;疾病層級的數字只能由三元組**推導**,不能直接採信。\n\n**論據**:\n1. **聚合是 union 操作,不是證據累積** —— 只要池中任一化合物碰到任一靶點,整池都進清單\n2. **所有下游判定都需要三元組的欄位** —— 效價分級要 (化合物,靶點) 的 pchembl、方向判定要機轉文獻、特徵成分判斷要化合物↔藥材歸屬、毒理反轉要化合物安全旗標。**疾病層級把這些全部壓平**\n3. **可否證性**:三元組可逐筆回溯來源;疾病層級的聚合數字無法追問「是誰貢獻的」\n\n---"
      },
      {
        "key": "sec-2",
        "title": "決定性證據(M25 執行結果)",
        "md": "把 328 個疾病層級候選拆解為 **1,449 個三元組**後:\n\n| 疾病 | 聚合層級聲稱 | 三元組真實歸因 |\n|---|---|---|\n| type 2 diabetes | 「7 味藥、23 個化合物命中」 | **DPP4 一個靶點,Gallic acid 一個化合物(E2)** |\n| asthma | 「5 味藥、16 個化合物」 | **ALOX5(Quercetin, E1)+ PDE4A(Xanthotoxin, E2)** |\n| Parkinson disease | 「6 味藥、19 個化合物」 | ACHE + SNCA + MAPT + DRD4(各 1 化合物) |\n\n> 🔴 **致命反駁**:「跨藥材」在聚合設計下是**結構保證**的 ——\n> 幾乎所有候選都會「跨藥材」,因此 `n_herb_hits` **無法區分任何東西**。\n> 一個在所有情況下都取高值的指標,資訊量為零。\n\n**直接後果**:config 的 **S2 / S3 判定準則被廢除**。\n\n---"
      },
      {
        "key": "sec-3",
        "title": "聚合派的最佳反駁,以及它為何失敗",
        "md": "**反駁**:「三元組太細碎 —— 1,449 筆資料無法閱讀,決策者要的是疾病清單。」\n\n**為何失敗**:這個反駁把**歸因單位**與**呈現單位**混為一談。M26([[P12_Mechanism_Axis_Clustering]])證明兩者可以分離 —— 以三元組歸因、以**機制軸**呈現,得到 **97 條軸**取代 328 個疾病名。而且軸的呈現**優於**疾病清單,因為它讓「13 個疾病其實是 1 條機制的 13 種臨床表現」變得可見(見 [[P06_Known_Pharmacology_Downgrade]] 的 CA 軸案例)。\n\n> **聚合派的唯一優勢(可讀性)被對手以更好的方式滿足** —— 這是判定 converged 的依據。\n\n---"
      },
      {
        "key": "sec-4",
        "title": "收斂後的共識",
        "md": "1. **歸因用三元組,呈現用機制軸** —— 兩者分離\n2. **疾病層級數字僅供推導,不得直接引用**\n3. **任何「跨藥材協同」宣稱都必須列出逐筆三元組**(化合物 / 靶點 / 效價 / 方向)\n4. **倖存的真實跨藥材訊號極少** —— 七白散全 session 只有 ALOX5 軸通過(三味藥獨立收斂到類花生酸軸且方向一致),而它還需要[[P14_Phenotypic_Literature_Rescue|文獻路徑]]才能建立完整連結\n\n---"
      },
      {
        "key": "sec-5",
        "title": "這場爭論的特殊地位",
        "md": "> **這是系統否證自己前一步核心指標的紀錄。**\n> `step5_moa_disease_crosswalk.md` 原文如實寫下「**M25 否證了自己前一步的核心指標**,如實記錄」。\n\n一個不能否證自己的 pipeline 只是在生產看起來合理的東西。本卡的價值不只在於結論(用三元組),更在於**它證明這套系統具備自我否證的能力** —— 見 [[B01_TCM_MoA_System]] Q6 回饋循環 1。\n\n---"
      },
      {
        "key": "sec-6",
        "title": "相關",
        "md": "- **端點**:[[P02_Aggregation_Artifact]](否證方)· [[P05_Triple_Attribution]](正面主張)· [[P12_Mechanism_Axis_Clustering]](化解可讀性反駁)\n- **類比**:[[A02_Aggregation_Artifact_to_Simpsons_Paradox]] —— 同一結構在統計學的經典形式\n- **面**:[[F03_Reverse_Indication_Mapping]] · [[F05_Evidence_Grading]]\n- **體**:[[B01_TCM_MoA_System]]"
      }
    ]
  },
  "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity": {
    "lead": "> **狀態**:**resolved**(2026-07-30 決議 —— **雙路徑分流**)\n> 爭論的解決方式不是判定哪一方對,而是**發現雙方各自對應不同的開發路徑**,\n> 過去的分歧來自把兩條路徑混用同一套排序準則。見 [§收斂決議](#收斂決議2026-07-30)。\n> **衝突的維度**:**候選排序準則** —— 一條機制軸涵蓋的疾病數,是價值訊號還是雜訊訊號?\n\n---",
    "sections": [
      {
        "key": "sec-1",
        "title": "雙方立場",
        "md": "### 「廣度即價值」立場(直覺的、也是初篩的預設)\n\n**主張**:一條機制軸涵蓋越多疾病,代表該靶點越是樞紐,方劑的應用潛力越大。排序應以涵蓋疾病數為主。\n\n**論據**:\n1. **樞紐靶點確實存在** —— 打中上游節點自然影響多個下游疾病\n2. **中醫藥的「異病同治」正是這個結構** —— 同一方劑治多種病,是傳統理論的核心命題而非缺陷\n3. **商業價值**:適應症越多,開發路徑選擇越多\n\n### 「廣度可疑」立場(M25–M28 後的操作原則)\n\n**主張**:廣度**反向**指示價值。應優先審查最寬的軸,而非優先採信它。\n\n**論據**:\n1. **廣度來自泛研究成分** —— Quercetin / Gallic acid / Resveratrol / beta-Sitosterol 在植物界普遍存在且被大量研究,必然驅動大量跨疾病命中([[P03_Ubiquitous_Polyphenol_Bias]])\n2. **廣度來自已成藥靶點** —— 一條軸涵蓋 13 個疾病,常因為該靶點的抑制劑早已上市且有 13 個核准適應症([[P06_Known_Pharmacology_Downgrade]])\n3. **廣度來自聚合假象** —— 見 [[D01_Disease_Aggregation_vs_Triple_Attribution]]\n\n---"
      },
      {
        "key": "sec-2",
        "title": "決定性對照(七白散實測)",
        "md": "| 機制軸 | 涵蓋疾病數 | 驅動者 | 最終判定 |\n|---|---|---|---|\n| **凝血 F2/F10** | **28(最多)** | beta-Sitosterol —— **植物固醇普遍成分** | ⚠️ 降級(且外用不可及) |\n| **DRD** | 15 | Higenamine —— **WADA 禁藥** | ⚠️ 降級 |\n| **CA** | 13 | 三個泛研究多酚 | ⚠️ 降級(= 乙醯唑胺已知適應症) |\n| **MAPT** | 12 | Safrole —— **IARC 致癌物** | 🔴 永久排除 |\n| **ALOX5** | **5(較少)** | Quercetin **E1 6.10**,方向已查明 | 🎯 **最紮實新線索** |\n\n> **前四名最寬的軸全部被降級或排除;最紮實的線索排在第 10 名。**\n> 這個對照是「廣度可疑」立場最強的實證。\n\n---"
      },
      {
        "key": "sec-3",
        "title": "曾經的三個僵局",
        "md": "在決議之前,「廣度可疑」被判定為**經驗規律而非普適判準**,卡在三個問題上:\n\n**1. 泛成分不等於無效。** Quercetin 是泛研究化合物,但 ALOX5 軸仍被評為最紮實 —— 因為它同時有 E1 效價 + 方向查明 + 真實跨藥材佐證。「驅動者是泛成分」是降級理由,不是排除理由。判準的邊界在哪裡?\n\n**2. 「異病同治」的正當性。** 白蘞打 TNF-α/IL-6/MCP-1 屬三病共用泛發炎軸,在 [[P04_Pathogenic_Axis_Endorsement]] 中背書強度低。但廣譜抗發炎確實是外用方劑的合理定位 —— 對症狀緩解型產品而言,「不特異」未必是缺點。\n\n**3. 判定隨劑型脈絡而變。** 凝血軸降級的理由之一是「外用達不到系統濃度」—— 這是劑型相關的判斷,對口服方劑可能完全不同。\n\n> **三個僵局的共同結構**:它們都不是「廣度有沒有價值」的分歧,\n> 而是「**價值相對於什麼目標**」沒有被指定。\n\n---"
      },
      {
        "key": "sec-4",
        "title": "收斂決議(2026-07-30)",
        "md": "**決議:雙路徑分流。** 爭論的解決方式不是判定哪一方對,而是承認**雙方各自對應一條真實存在的開發路徑**,過去的分歧來自把兩條路徑混用同一套排序準則。\n\n### 兩條路徑的判準\n\n| | **T 軌:標靶適應症開發** | **B 軌:廣譜產品定位** |\n|---|---|---|\n| **目標** | 可辯護的標靶治療主張(IND 導向) | 外用緩解 / 保養型產品 |\n| **排序主軸** | **疾病特異軸** > 泛發炎軸 | **安全性 + 劑型可及性** > 機制特異性 |\n| **廣度的意義** | 🔴 **可疑訊號** —— 觸發降級審查 | 🟢 **中性偏正** —— 泛發炎覆蓋是產品賣點 |\n| **效價要求** | E1/E2 必要;E4 不得支撐主張 | E2/E3 可接受(外用局部濃度高於系統) |\n| **方向要求** | **必須** `direction_resolved` | 建議查明,但表現型證據可替代 |\n| **背書要求** | 必須打在**疾病特異軸**([[P04_Pathogenic_Axis_Endorsement]]) | 打在泛發炎軸即可 |\n| **已知藥理** | 降級(見 [[P06_Known_Pharmacology_Downgrade]]) | **不降級** —— 已成藥反而是安全性佐證 |\n| **泛研究成分** | 降級(見 [[P03_Ubiquitous_Polyphenol_Bias]]) | **不降級** —— 普遍成分 = 長期食用史 |\n\n### 兩軌共用、不可協商的部分\n\n**安全性判定橫貫兩軌,不因路徑而放寬**:\n- 🔴 [[P07_Toxicity_Not_Indication]] —— 毒理來源的活性紀錄,**兩軌皆永久排除**\n- 🔴 [[P08_Phototoxicity_Formulation_Risk]] —— 配方層級風險,**B 軌尤其嚴格**(外用緩解型產品的使用頻率更高、療程更長)\n- [[P02_Aggregation_Artifact]] / [[P05_Triple_Attribution]] —— 歸因紀律兩軌通用(見 [[D01_Disease_Aggregation_vs_Triple_Attribution]])\n\n> ⚠️ **反直覺但關鍵**:B 軌**不是**「標準較低的軌」。\n> 它在安全性上**要求更高** —— 廣譜產品的暴露時間遠長於標靶療程,\n> 而七白散的光毒性問題正是在 B 軌情境(日常外用 + 曝曬)下最嚴重。\n\n### 三個僵局如何被化解\n\n| 僵局 | 化解 |\n|---|---|\n| 泛成分不等於無效 | **T 軌降級、B 軌不降級** —— 判準隨軌道而定,不再需要普適邊界 |\n| 「異病同治」正當性 | **B 軌承認它** —— 泛發炎覆蓋在 B 軌是賣點而非缺陷 |\n| 判定隨劑型而變 | **劑型是分軌的輸入之一** —— 外用緩解型預設 B 軌,系統性標靶預設 T 軌 |\n\n### 分軌準則(候選進入排序前先判定)\n\n```\n候選 → ① 安全性反轉(兩軌共用,不通過即排除)\n     → ② 分軌判定:\n          給藥途徑為外用/局部 且 訴求為症狀緩解  → B 軌\n          訴求為特定疾病的標靶治療主張            → T 軌\n          兩者皆有                                → 分別評,不混列\n     → ③ 用該軌準則排序\n```\n\n### 七白散依此決議的重新定位\n\n| 候選 | 原判定(混用準則) | 雙軌決議後 |\n|---|---|---|\n| 乾癬 / AD / 痤瘡 | C / C / D 級 | 🔴 **兩軌皆不推薦** —— 光毒性在 B 軌情境更嚴重([[P08_Phototoxicity_Formulation_Risk]]) |\n| 凝血軸(28 疾病) | 降級 | **T 軌排除**(外用不可及);B 軌不適用(非緩解訴求) |\n| CA 軸(13 疾病) | 降級(已知藥理) | **T 軌降級**;B 軌**不降級**但無外用緩解相關性 |\n| ALOX5 軸(5 疾病) | 最紮實 | **T 軌最高優先** —— 疾病特異 + E1 + 方向查明 + 真實跨藥材 |\n| 白蘞 TNF-α/IL-6/MCP-1 | 背書強度低 | 🟢 **B 軌主力** —— 泛發炎覆蓋 + 接觸性皮膚炎模型已證(PMID 35907172) |\n\n> ⭐ **決議的最大影響**:白蘞的廣譜抗發炎從「背書強度低」變成 **B 軌主力候選**;\n> 而三個既有皮膚適應症在**兩軌都不推薦** —— 因為安全性橫貫兩軌。\n\n---"
      },
      {
        "key": "sec-5",
        "title": "相關",
        "md": "- **端點**:[[P03_Ubiquitous_Polyphenol_Bias]](廣度成因)· [[P06_Known_Pharmacology_Downgrade]](廣度的另一成因)· [[P12_Mechanism_Axis_Clustering]](使廣度可見)· [[P13_Potency_Grading_E1_E4]](替代排序依據)\n- **相鄰爭論**:[[D01_Disease_Aggregation_vs_Triple_Attribution]] —— 已收斂,且其結論(用三元組)是本爭論得以清晰化的前提\n- **面**:[[F03_Reverse_Indication_Mapping]] · [[F04_Crosswalk_Hypothesis]] · [[F05_Evidence_Grading]]\n- **體**:[[B01_TCM_MoA_System]](Q5「廣度與價值反向」)\n\n---"
      },
      {
        "key": "sec-6",
        "title": "決議的殘留風險(誠實揭露)",
        "md": "**1. 分軌判定本身可能被濫用。** 一個在 T 軌被降級的候選,可以宣稱自己是 B 軌來規避嚴格判準。\n> **防範**:分軌必須在**排序之前**依給藥途徑與訴求判定並記錄,不得在看到排序結果後回頭改軌。\n\n**2. B 軌的證據標準尚未被外部驗證。** 「E2/E3 可接受」「表現型證據可替代方向判定」這兩條放寬,是基於「外用局部濃度高於系統」的推理,**尚無本 KB 內的實測支持**。\n\n**3. 雙軌不解決「兩者皆有」的情形。** 決議規定「分別評,不混列」,但當同一方劑同時走兩軌時,如何整合成單一對外論述仍未定義。\n\n> 這三點應在 [[E01_TCM_MoA_Retrieval_Lineage]] 的下一階段追蹤 ——\n> 依該譜系的模式,下次修訂多半仍會是**收緊**。\n\n---\n\n> ⭐ **這曾是本領域的核心張力**,2026-07-30 以雙路徑分流收斂。\n> 決議已傳導至 [[F03_Reverse_Indication_Mapping]] 的排序邏輯與 [[B99_TCM_Research_Roadmap]] 的路徑選擇。"
      }
    ]
  },
  "E01_TCM_MoA_Retrieval_Lineage": {
    "lead": "> **跨度**:2026-07-08(白芷 POC)— 2026-07-29(七白散 Step 5/6)—— **三週**\n> **演化主軸**:**每一次方法論收緊都由前一次的具體失敗驅動,且四次 config 修訂(M25–M28)全部是收緊、沒有一次放寬**\n> **特殊性**:這條譜系的驅動力不是外部文獻進展,而是**系統對自己輸出的否證**\n\n---",
    "sections": [
      {
        "key": "sec-1",
        "title": "譜系時間線",
        "md": "| 階段 | 時間 | 觸發的失敗 | 產生的方法論 | 對應 Point |\n|---|---|---|---|---|\n| **0. 樸素檢索** | POC 前 | 藥材名 query 只召回藥典綜述,無機制句可萃取 | — | — |\n| **1. 化合物錨定** | 2026-07-08 | 白芷 POC:嚴格 recall 僅 **44%**,2 條真漏失 | **PICO 主錨改化合物名**;CP1 檢查點制度化 | [[P01_Compound_Level_PICO_Anchoring]] |\n| **2. 致病軸背書** | 2026-07-08 | MoA 清單豐富但無法回答「所以對哪個病有意義」 | **A 必先於 B** —— 疾病機轉先於藥材 MoA | [[P04_Pathogenic_Axis_Endorsement]] |\n| **3. 三元組歸因** | 2026-07-29 | Step 4 的「7 味藥跨藥材命中」訊號過強、不合理 | **M25** 歸因改三元組;**M26** 機制軸聚類 | [[P02_Aggregation_Artifact]] · [[P05_Triple_Attribution]] |\n| **4. 安全性反轉** | 2026-07-29 | 最高效價 E1 7.15 來自 IARC 致癌物 Safrole | **M27** `direction_unknown` 不進 B 級;**M28** `TOXICITY_NOT_INDICATION` 永久排除 | [[P07_Toxicity_Not_Indication]] · [[P08_Phototoxicity_Formulation_Risk]] |\n\n---"
      },
      {
        "key": "sec-2",
        "title": "逐階段:前一步的限制 → 此步的改良",
        "md": "### 階段 1:化合物層級 PICO 錨定\n\n**前一步的限制**:藥材名(白芷 / Angelica dahurica / Baizhi)與化合物名(Phellopterin)在 PubMed 召回**兩個幾乎不相交的語料庫** —— 前者是藥典綜述,後者才是分子機制論文。\n\n**改良**:PICO 的 Intervention **主錨**改為單體化合物名,藥材名降為**補網** query。CP1 檢查點在核准 PICO 前強制確認錨定層級。\n\n**代價與殘留問題**:白芷 POC 仍是全系統唯一有真漏失的藥材(2 條,來自未抓到的 ADR DNCB 論文)。但這被判定為**覆蓋缺口而非方法失敗** —— 補一條 query 即可修。\n\n> **本階段確立了一個貫穿後續的判準**:區分「補什麼可以修好」——\n> 補 query = 工程問題;改方法 = 設計問題。\n\n### 階段 2:致病軸背書(A 必先於 B)\n\n**前一步的限制**:化合物錨定解決了「找得到 MoA」,但沒解決「**這條 MoA 重不重要**」。每味藥都能找到十幾條抗發炎機制,無法排序。\n\n**改良**:先建立疾病致病軸清單(Task A),再用它為每條 MoA 判定「打在哪條軸上、該軸是疾病特異還是三病共用」。**MoA 從藥理描述升級為治療假說。**\n\n**這一步由使用者親自指正** —— 是「系統不能取代領域專家」的具體證據。\n\n**衍生產物**:橫向整合成為顯式步驟,才浮現 [[P10_STAT_Convergence_Hypothesis]](白芷擋 TSLP 生產端 / 白朮擋反應端)。\n\n### 階段 3:三元組歸因與機制軸聚類\n\n**前一步的限制**:背書解決了「單條 MoA 的重要性」,但反向定位產生數百個候選時,**跨藥材協同的計數指標失效** —— 疾病層級聚合使「跨藥材」成為結構保證。\n\n**改良**:M25 歸因單位改 `(化合物, 靶點, 疾病)` 三元組;M26 按機制軸聚類。328 疾病 → 1,449 三元組 → 97 條軸。\n\n**代價**:config 的 S2/S3 判定準則**被廢除**。原文如實記載「**M25 否證了自己前一步的核心指標**」。\n\n### 階段 4:方向判定與安全性反轉\n\n**前一步的限制**:三元組讓「是誰打哪裡」清楚了,但仍不知道「**打了之後是抑制還是活化**」,更不知道「**這筆活性紀錄是治療研究還是毒理研究**」。\n\n**改良**:\n- **M27** `direction_unknown`(有效價但缺機轉文獻)不得進 B 級\n- **M28** `TOXICITY_NOT_INDICATION` 永久排除(Safrole / Aristolochic acid / Higenamine)\n- 升級到配方層級:[[P08_Phototoxicity_Formulation_Risk]] —— 風險不再依附於候選,而是**配方本身的性質**\n\n**最終收斂**:97 條軸 → 12 條有效價 → **方向查明僅 4 條**。\n\n---"
      },
      {
        "key": "sec-3",
        "title": "貫穿全譜系的三個模式",
        "md": "**1. 四次修訂全部是收緊,沒有一次放寬。**\nM25/M26/M27/M28 性質欄位全標「收緊」。唯一的「新增工作」是 M24(次級候選補證)—— 而它也是因為 R1 的數量門檻刷掉了有 E1 效價的真訊號(asthma/ALOX5)。\n\n**2. 每一步的觸發都是具體失敗,不是理論推演。**\n沒有一條方法論來自「應該這樣做比較嚴謹」;全部來自「這樣做產生了錯的結果」。\n\n**3. 收緊的方向從「找得到」逐步移向「不要說錯」。**\n```\n階段 1-2:提升召回與相關性   → 目標是「找得到、找得準」\n階段 3:  否證虛假訊號       → 目標是「不要高估」\n階段 4:  安全性反轉         → 目標是「不要說出危險的話」\n```\n> **這條軌跡本身是系統成熟度的指標** —— 早期優化產出量,後期優化不犯錯。\n\n---"
      },
      {
        "key": "sec-4",
        "title": "下一階段的可預期方向",
        "md": "依此譜系的驅動模式(具體失敗 → 收緊),下一次修訂最可能來自:\n\n1. **定量暴露層**([[B01_TCM_MoA_System]] Q7 缺口 3)—— 目前能判定「Xanthotoxin 是光敏劑」,但無法回答「配方裡有多少」。從「成分具風險」到「配方具風險」缺一個定量橋樑\n2. **全文層驗證** —— 12 條 ⚠️ 是摘要層限制;補全文後嚴格 recall 預期升至 80%+,但也可能**推翻**部分已標 ✅ 的條目\n3. **第三方稽核** —— 見 [[A01_GT_Reconstruction_to_Benchmark_Audit]],目前的 GT 重建是自我審計\n\n---"
      },
      {
        "key": "sec-5",
        "title": "相關",
        "md": "- **端點**:[[P01_Compound_Level_PICO_Anchoring]] → [[P04_Pathogenic_Axis_Endorsement]] → [[P02_Aggregation_Artifact]] → [[P07_Toxicity_Not_Indication]]\n- **爭論**:[[D01_Disease_Aggregation_vs_Triple_Attribution]](階段 3 的爭論形式)\n- **面**:[[F02_Herb_MoA_Resolution]] · [[F03_Reverse_Indication_Mapping]] · [[F04_Crosswalk_Hypothesis]] · [[F05_Evidence_Grading]]\n- **體**:[[B01_TCM_MoA_System]](Q6 回饋循環)"
      }
    ]
  },
  "F01_Disease_Pathogenesis": {
    "lead": "> **在系統中的角色**:**背書基準線**。本面是 [[F04_Crosswalk_Hypothesis]] 的硬前置 ——\n> **F01 必先於 F04**,否則 MoA 無從判定治療意義。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "Q1. 解決什麼問題?",
        "md": "建立「這個疾病由**哪些細胞**、受**什麼誘發**、產生**哪些 cytokine**」的可引用軸清單,作為後續判定「某條 MoA 有沒有治療意義」的基準線。\n\n這個面存在的理由,在於一個看似細微但決定性的差異:\n\n> 孤立看,「白朮降 TSLP」只是一條**藥理描述**。\n> 有了 AD 警報素軸的背書,它才升級為「白朮打在 AD 核心致病軸上」的**治療假說**。\n\n換言之,**F01 不生產藥物知識,它生產「判定藥物知識是否重要」的座標系**。這也是為什麼它必須先於 F02/F03 的消費端 —— 座標系不存在時,任何 MoA 都無法定位。\n\n**產物形態**:`細胞型別 × 誘發因子 × 產生的 cytokine × 疾病` 表,每條 claim 附 PMID。\n\n**實測範圍**(三個獨立 session):異位性皮膚炎(AD)、乾癬、痤瘡。\n\n**核心成果**:AD 核心致病軸 = **屏障破壞 → 警報素(TSLP / IL-25 / IL-33)→ Th2(IL-4 / IL-13 / IL-31)**。\n\n---"
      },
      {
        "key": "q2",
        "title": "Q2. 核心概念有哪些?",
        "md": "**已建卡**(第二波完成):\n\n- [[P09_AD_Alarmin_Axis]] — AD 警報素軸(屏障破壞 → TSLP/IL-25/IL-33 → Th2)\n- [[P11_Th2_Immune_Fingerprint]] — 三疾病免疫指紋(含乾癬 IL-23/17 軸、痤瘡 Th1+TLR 軸)\n\n**尚未建卡**(下波候選,目前活在 P09/P11 的「發現」欄內):\n\n- `Beyond_Th2_Paradigm` — Beyond-Th2 範式(Th1/17/22 依情境貢獻 + JAK-STAT 匯聚)\n- `TRM_Memory_T_Cell_Relapse` — TRM 記憶 T 細胞驅動復發(AD 與乾癬皆適用)\n- `KLK5_PAR2_TSLP_Protease_Axis` — KLK5-PAR2-TSLP 上游蛋白酶軸\n- `IL36_GPP_Subtype` — IL-36 / 膿疱型乾癬(GT 整條缺失的亞型)\n- `NLRP3_IL1b_Acne_Axis` — NLRP3 inflammasome → IL-1β 成熟\n- `Open_Targets_Druggability_Bias` — Open Targets 頂端反映成藥性而非機轉重要性\n\n---"
      },
      {
        "key": "q3",
        "title": "Q3. 概念之間的關係",
        "md": "- **層級**:[[P09_AD_Alarmin_Axis]] 是 [[P11_Th2_Immune_Fingerprint]] 的組成部分\n  (frontmatter `parts` 已標);`IL-23-IL-17 乾癬軸` / `NLRP3-IL-1β 痤瘡軸` 同層,尚未建卡\n- **對比** ⭐:AD(第 2 型 / 警報素)vs 乾癬(IL-23/17)vs 痤瘡(Th1 + TLR)——\n  見 [[P11_Th2_Immune_Fingerprint]] 的區隔表。**這是本面唯一靠橫向比對才成立的關係**\n- **因果**:`屏障破壞` → `警報素釋放` → `Th2 極化` → `CCL17/CCL27 放大迴路`(P09 內部因果鏈)\n- **演化**:`經典 Th2 範式` → `Beyond-Th2 範式`(領域共識更新,GT 未涵蓋)\n- **依賴(跨面)**:[[P04_Pathogenic_Axis_Endorsement]] 依賴 [[P09_AD_Alarmin_Axis]] 與\n  [[P11_Th2_Immune_Fingerprint]] —— 沒有軸清單就無法背書\n\n---"
      },
      {
        "key": "q4",
        "title": "Q4. 常用方法",
        "md": "三個獨立 session(AD / 乾癬 / 痤瘡),各自走 `/research` Step 0→6:\n\n```\nOpen Targets 選靶 → PubMed 檢索 → 摘要萃取機制句\n   → 建「細胞型別 × 誘發因子 × cytokine × 疾病」表(每條 claim 附 PMID)\n```\n\n**關鍵設計**:三疾病**各自獨立** session,最後才合併比對。三病免疫指紋的區隔是合併後**自然浮現**的,不是預設好的 —— 這使該區隔成為可信的結構發現,而非確認偏誤的產物。\n\n**Step 0 選靶入口的效力隨疾病類型變化**(貫穿三病的方法論發現):\n\n| 疾病 | 藥物類型 | Open Targets 頂端 | 對重建機轉的幫助 |\n|---|---|---|---|\n| 乾癬 | 免疫生物製劑 | IL-23/IL-17 免疫軸 ✅ | 高 —— 直接吐出紅海免疫軸 |\n| AD | 混合(生物製劑 + JAK) | IL-13/IL-4R,但 **TSLP 排序落後** | 中 —— 反映成藥性,非機轉重要性 |\n| 痤瘡 | 荷爾蒙 / A 酸 | AR/RAR/MMP 荷爾蒙軸 ❌ | 低 —— 免疫軸不在榜,須文獻承擔 |\n\n> **推論**:Open Targets 是「靶點/藥物中心」資料庫,頂端反映**成藥性**而非**機轉重要性**。\n> **Step 0 選紅海組前,先判斷該病是否為免疫驅動;若否,紅海改由疾病免疫學共識 + 文獻定義。**\n\n---"
      },
      {
        "key": "q5",
        "title": "Q5. 常見錯誤 ⭐",
        "md": "> 本面最有價值的一節 —— 全部來自實際踩過的坑。\n\n### ⚠️ 錯誤 1:只做單一疾病\n\n**三疾病免疫指紋的區隔只有橫向比對才浮現。** 單病 session 看不到「TSLP/IL-25/IL-33 是 AD 特異」這件事 —— 因為你沒有對照組。\n\n實測的區隔結構:\n\n| cytokine | AD | 乾癬 | 痤瘡 | 特徵 |\n|---|---|---|---|---|\n| TSLP / IL-25 / IL-33 | ✓ | — | — | **AD 特異(警報素)** |\n| IL-4 / IL-13 / IL-31 | ✓ | — | — | **AD 特異(第 2 型)** |\n| IL-23 / IL-17 | — | ✓ | — | 乾癬特異 |\n| TNF-α / IL-6 | ✓ | ✓ | ✓ | **三病共用泛發炎** |\n\n> **後果**:沒有這張表,[[F04_Crosswalk_Hypothesis]] 無法區分「打在疾病特異軸」與\n> 「打在泛發炎軸」—— 而這正是治療假說強度的分水嶺。\n\n### ⚠️ 錯誤 2:軸粒度太粗\n\n若軸只做到「發炎」這種粒度,**所有抗發炎藥材都會「打在軸上」,背書等於沒有背書**。必須細到 `屏障破壞 → 警報素 → Th2` 這個層級。\n\n**判準**:一條軸如果無法把某味藥**排除**在外,它就太粗了。\n\n### ⚠️ 錯誤 3:停在舊共識\n\n實測發現 pipeline 抓到了 GT(較早的人工整理)沒有的**範式級更新**:\n\n| 疾病 | 更優解 | 類型 | PMID |\n|---|---|---|---|\n| AD | **Beyond-Th2**:Th1/17/22 依情境貢獻 + JAK-STAT 匯聚 | 範式更新 | 42209106 |\n| AD | **TRM 記憶 T 細胞驅動復發** | 範式更新 | 42209106, 41828588 |\n| AD | KLK5-PAR2-TSLP 上游蛋白酶軸 | 更完整 | 40344324 |\n| 乾癬 | **IL-36 / 膿疱型乾癬(GPP)** —— 整條 GT 缺失的亞型 | 更完整 | 42196416, 39104539 |\n| 痤瘡 | NLRP3 inflammasome → IL-1β 成熟 | 更完整 | 29507345 |\n\n> **教訓**:教科書式整合容易凍結在寫作當下的共識。**致病軸必須標註「這是哪一年的共識」**,\n> 且定期重跑 —— 4 條範式級增益全部來自這個機制。\n\n### ⚠️ 錯誤 4:把「摘要層確認不了」誤報為「機制軸漏失」\n\n實測 recall(vs 人工 GT):\n\n| 疾病 | GT claim 數 | ✅ 完整 | ⚠️ 部分 | ❌ 漏 | 嚴格 | 寬鬆 |\n|---|---|---|---|---|---|---|\n| AD | 7 | 4 | 3 | 0 | 57% | **100%** |\n| 乾癬 | 6 | 4 | 2 | 0 | 67% | **100%** |\n| 痤瘡 | 8 | 6 | 2 | 0 | 75% | **100%** |\n\n> **三疾病零整軸漏失。** 7 條 ⚠️ 全是「綜述全文圖表才有的細粒度細節」(IDEC 特稱、TSLP 多譜系),\n> **不是機制軸被漏掉,是沒讀全文所以確認不了。**\n> 詳見 [[F05_Evidence_Grading]] 的嚴格 / 寬鬆 recall 區分。"
      }
    ]
  },
  "F02_Herb_MoA_Resolution": {
    "lead": "> **在系統中的角色**:**正向鏈起點**。輸出同時餵給 [[F03_Reverse_Indication_Mapping]](反向擴展)\n> 與 [[F04_Crosswalk_Hypothesis]](正向背書)。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "Q1. 解決什麼問題?",
        "md": "把「某味藥有效」這種**表型層級**的傳統知識,轉成「**某化合物**打**某靶點**,經由**某機制**,附 **PMID** 與 **ChEMBL 效價**」這種**分子層級**的可驗證條目。\n\n本面存在的理由是一個語料庫層級的事實:\n\n> **中醫藥文獻存在兩個幾乎不相交的語料庫。**\n> 藥材名(白朮、Atractylodes macrocephala)召回的是**藥典、綜述、臨床應用**文獻;\n> 化合物名(Atractylenolide III)召回的才是 **pSTAT6 / TSLP 這類分子機制**論文。\n\n因此「找不到 MoA」在絕大多數情況下**不是文獻不存在,而是 query 錨在錯誤的抽象層級**。這使得「藥材 → 化合物」的成分解析成為不可省略的前置步驟(CP1 檢查點存在的唯一理由)。\n\n**產物形態**:`(化合物, 靶點, 機制, PMID)` + 效價分級。\n\n**實測範圍**:白芷單味 POC + 五味藥(白芷 / 白朮 / 白芨 / 白蘞 / 白茯苓)。\n\n---"
      },
      {
        "key": "q2",
        "title": "Q2. 核心概念有哪些?",
        "md": "**已建卡**(第二波完成):\n\n- [[P01_Compound_Level_PICO_Anchoring]] ⭐⭐ — 化合物層級 PICO 錨定(**本面的核心約束**)\n- [[P13_Potency_Grading_E1_E4]] — 效價分級(E4 佔 71%,天然物弱活性是常態)\n- [[P14_Phenotypic_Literature_Rescue]] — 表現型文獻救回(零靶點 ≠ 無潛能)\n\n**尚未建卡**(下波候選):\n\n- `Herb_Compound_Target_Abstraction` — 藥材-化合物-靶點三層抽象\n- `CP1_Compound_Resolution_Checkpoint` — CP1 成分解析檢查點(**Task A 與 Task B 的 CP1 守不同東西**)\n- 化合物實例層:`Phellopterin_STAT3`(36179418)、`Atractylenolide_III_pSTAT6`(35114907)、\n  `Coelonin`(31500401)、`Militarine`(38293334)、`Gallic_Acid`(33212373)、\n  `Pachymic_Acid_LTB4`(⚠️ 二手來源,待補一手)\n\n---"
      },
      {
        "key": "q3",
        "title": "Q3. 概念之間的關係",
        "md": "- **依賴**:`MoA 萃取` 依賴 [[P01_Compound_Level_PICO_Anchoring]];後者依賴 `成分解析`(CP1)\n- **演化**:`藥材名檢索` → `白芷 POC 否證` → [[P01_Compound_Level_PICO_Anchoring]] → `CP1 制度化`\n- **因果**:`藥材名 PICO` → `藥典綜述召回` → `MoA 萃取失敗`;\n  [[P01_Compound_Level_PICO_Anchoring]] 的 query 缺口 → [[P15_Strict_vs_Lenient_Recall]] 的唯一 2 條真漏失\n- **對立**:`靶點路徑` vs `文獻路徑` —— 見 [[P14_Phenotypic_Literature_Rescue]],**互補而非取代**\n- **層級**:各化合物實例是 `藥材-化合物-靶點三層抽象` 的中層\n- **跨面輸出**:本面產物同時餵給 [[F03_Reverse_Indication_Mapping]](反向擴展)\n  與 [[F04_Crosswalk_Hypothesis]](正向背書)\n\n---"
      },
      {
        "key": "q4",
        "title": "Q4. 常用方法",
        "md": "```\n方劑 → 成分解析(CP1 檢查點)→ 逐化合物 PICO\n   → PubMed 檢索 → 機制句萃取(附 PMID)\n   → ChEMBL 查效價 → 效價分級 E1-E4\n```\n\n**CP1 檢查點的位置與作用**:在進入檢索之前強制確認「PICO 的 Intervention 欄位填的是化合物名,不是藥材名」。這是整條 pipeline 中**唯一因單次 POC 否證而制度化的檢查點**。\n\n---"
      },
      {
        "key": "q5",
        "title": "Q5. 常見錯誤 ⭐",
        "md": "> 本面最有價值的一節。錯誤 1 是整個系統中代價最高的一課。\n\n### ⚠️⚠️ 錯誤 1:PICO 填藥材名(最致命)\n\n> **填「白朮」→ 只搜到藥典綜述;填「Atractylenolide III」→ 才搜得到 TSLP / pSTAT6 機制論文。**\n\n這是白芷 POC 階段就驗證的教訓,也是 **CP1 檢查點存在的唯一理由**。\n\n**為什麼這個錯誤特別危險**:它不會報錯,只會**安靜地產出低品質結果**。你會得到一堆文獻、一堆看似相關的摘要,但沒有一句可萃取的分子機制句。執行者容易誤判為「這味藥沒有機制研究」,而實際上是**問錯了問題**。\n\n**這個錯誤的代價已被量化**:白芷是全系統唯一有真漏失的藥材(2 條),根因正是 search 覆蓋缺口 —— 而 POC 階段的錯誤 query 設計是缺口的來源。\n\n> 💡 **這條教訓由領域專家親自指正** —— 也是「系統不能取代領域專家」的具體證據。\n\n### ⚠️ 錯誤 2:把綜述引用的二手結論當一手證據\n\n白茯苓 Pachymic acid 抑 leukotriene B4 這條,GT 引的是 review,至今標記為 **`待補`** —— 尚未追到一手實驗論文。\n\n**判準**:每條 MoA 都應該能回答「這個數字/機制**最初**是哪篇論文報的」。答不出來就標 `待補`,不要讓它默默混進治療假說。\n\n### ⚠️ 錯誤 3:期待單一化合物 → 單一靶點的乾淨對應\n\n中醫藥的常態是**多靶點、弱效價**。實測:1,449 個三元組中**只有 288 個(20%)有 E1/E2 效價**,其餘 80% 是「知道有測、不知多強」。\n\n> **後果**:用西藥「單一化合物 → 單一靶點」的框架處理複方,會系統性地低估或誤判。\n> 這也是 [[F04_Crosswalk_Hypothesis]] 必須處理**跨藥材橫向結構**的原因。\n\n### ⚠️ 錯誤 4:有效價就以為有方向\n\nChEMBL 的活性紀錄只說「這個化合物對這個靶點有活性」,**不說是抑制還是活化**。方向必須另外由機轉文獻確認 —— 詳見 [[F03_Reverse_Indication_Mapping]] 的 `direction_unknown` 判定。\n\n### ⚠️ 錯誤 5:忽略化合物的普遍性\n\nGallic acid、Quercetin 這類**植物界普遍成分**會出現在幾乎每味藥的成分表中。在 F02 階段它們看起來是正常的 MoA 條目,但到 [[F03_Reverse_Indication_Mapping]] 就會製造假性跨藥材訊號。\n\n> **建議**:F02 階段就為每個化合物標註「是否為該藥材特徵成分」,別把這個判斷全部推給下游。"
      }
    ]
  },
  "F03_Reverse_Indication_Mapping": {
    "lead": "> **在系統中的角色**:**反向鏈**。輸入來自 [[F02_Herb_MoA_Resolution]],輸出交給\n> [[F04_Crosswalk_Hypothesis]] 背書、受 [[F05_Evidence_Grading]] 否決。\n> ⚠️ **本面是全系統誤判風險最高的一環** —— Q5 的每一條都已實際發生過。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "Q1. 解決什麼問題?",
        "md": "從方劑已知的**化合物-靶點集合**出發,反推「這個方劑**還可能治什麼**」,並且 —— 這才是關鍵 —— **判定產出的訊號是真實發現還是資料結構產生的假象**。\n\n本面的難處不在於「產生候選」。產生候選很容易:把化合物池的靶點拿去比對疾病-靶點資料庫,幾百個候選立刻出現。難處在於**幾乎所有候選看起來都很好**:\n\n> 七白散 session 實測:328 個疾病層級候選,聲稱多達「7 味藥、23 個化合物命中」的跨藥材協同訊號。\n> 改為三元組歸因後,真實歸因只剩 **DPP4 一個靶點 × Gallic acid 一個化合物**。\n\n因此本面的核心工作是**證偽而非生成**:把 328 個候選拆成 1,449 個三元組,聚類成 97 條機制軸,再逐軸判定方向與可信度 —— 最後只有 **12 條**有 E1/E2 效價支持。\n\n**產物形態**:`(化合物, 靶點, 疾病)` 三元組 → 機制軸聚類 + 方向判定 + 可信度標註。\n\n---"
      },
      {
        "key": "q2",
        "title": "Q2. 核心概念有哪些?",
        "md": "**已建卡**(第二波完成):\n\n- [[P02_Aggregation_Artifact]] ⭐⭐ — 聚合假象(**本面最貴的一課**)\n- [[P03_Ubiquitous_Polyphenol_Bias]] ⭐⭐ — 泛研究多酚偏差\n- [[P05_Triple_Attribution]] — 三元組歸因(正確的歸因單位)\n- [[P06_Known_Pharmacology_Downgrade]] — 已知藥理降級準則\n- [[P07_Toxicity_Not_Indication]] 🔴 — 毒理反轉判定(**安全關鍵**)\n- [[P08_Phototoxicity_Formulation_Risk]] 🔴 — 光毒性作為配方層級風險\n- [[P12_Mechanism_Axis_Clustering]] — 機制軸聚類(97 條軸取代 328 個疾病名)\n- [[P13_Potency_Grading_E1_E4]] — 效價分級\n- [[P14_Phenotypic_Literature_Rescue]] — 表現型文獻救回\n\n**尚未建卡**:`Direction_Unknown`(M27 判定)· `Formulation_Accessibility_Filter`(劑型可及性,\n目前活在 P08 內)· `ChEMBL_Activity_vs_Mechanistic_Literature_Gap`\n\n---"
      },
      {
        "key": "q3",
        "title": "Q3. 概念之間的關係",
        "md": "- **因果**:`疾病層級聚合` → [[P02_Aggregation_Artifact]] → `跨藥材協同指標(S2/S3)失效`\n- **因果**:[[P03_Ubiquitous_Polyphenol_Bias]] → `假性跨藥材命中` → [[P06_Known_Pharmacology_Downgrade]]\n- **因果**:`高 pchembl` → **可疑而非可信**(MAPT 7.15 來自致癌物)→ [[P07_Toxicity_Not_Indication]]\n- **對立** ⭐:`疾病層級聚合` vs [[P05_Triple_Attribution]](**已收斂**,M25 確認前者失效)\n- **對立** ⭐:`跨疾病廣度` vs `機制特異性`(**廣度與價值反向** —— 本領域核心張力,\n  見 [[P03_Ubiquitous_Polyphenol_Bias]] 的 28 vs 5 對照)\n- **對立**:`靶點路徑` vs `文獻路徑`(見 [[P14_Phenotypic_Literature_Rescue]],互補)\n- **層級**:`E1`/`E2`/`E3`/`E4` ⊂ [[P13_Potency_Grading_E1_E4]]\n- **依賴**:`方向判定` 依賴 `機轉文獻背書`([[P13_Potency_Grading_E1_E4]] 只給強度不給方向);\n  [[P06_Known_Pharmacology_Downgrade]] 依賴 [[P12_Mechanism_Axis_Clustering]];\n  [[P08_Phototoxicity_Formulation_Risk]] 依賴 [[P13_Potency_Grading_E1_E4]](須先判定「唯一支柱」)\n- **類比**(跨域):[[P02_Aggregation_Artifact]] ≅ Simpson's paradox;\n  [[P03_Ubiquitous_Polyphenol_Bias]] ≅ PAINS / majority-class baseline\n\n---"
      },
      {
        "key": "q4",
        "title": "Q4. 常用方法",
        "md": "```\n化合物池 → 靶點空間(ChEMBL /activity → 807 靶點 → T1-T5 分類 → E1-E4 分級)\n   → 候選疾病(疾病層級,初篩)\n   → ⚠️ 三元組歸因(拆解 union,還原真實驅動者)\n   → 機制軸聚類(按靶點家族,取代疾病名列舉)\n   → 逐軸方向判定(查機轉文獻,非只看 ChEMBL)\n      ├─ direction_resolved / direction_unknown(M27:不進 B 級)\n      └─ 🔴 TOXICITY_NOT_INDICATION(M28:永久排除)\n   → 降級過濾(已上市藥?特徵成分?劑型可及?)\n   → 零靶點化合物的文獻路徑救回(補償靶點路徑盲區)\n```\n\n**規模參考**(七白散實測):807 靶點 → 328 疾病候選 → **1,449 三元組** → **97 條機制軸**\n→ 僅 **12 條**有效價支持 → **方向查明僅 4 條**(ALOX 抑制、F 抗凝、ACHE 抑制、CA 抑制)。\n\n> **97 → 12 → 4 的收斂本身是重要輸出**。報告時應完整呈現,否則 97 條軸看起來像 97 條線索。\n\n### ⭐ 排序前必須先分軌(2026-07-30 新增)\n\n依 [[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]] 的收斂決議,**候選在排序之前先判定軌道**:\n\n```\n候選 → ① 安全性反轉(兩軌共用,不通過即排除)\n     → ② 分軌:外用/局部 + 症狀緩解訴求 → B 軌\n              特定疾病的標靶治療主張     → T 軌\n              兩者皆有                   → 分別評,不混列\n     → ③ 用該軌準則排序\n```\n\n| | **T 軌:標靶適應症** | **B 軌:廣譜產品** |\n|---|---|---|\n| 廣度的意義 | 🔴 可疑,觸發降級審查 | 🟢 中性偏正,是產品賣點 |\n| 效價要求 | E1/E2 必要 | E2/E3 可接受 |\n| 方向要求 | 必須 `direction_resolved` | 表現型證據可替代 |\n| 背書要求 | 疾病**特異**軸 | 泛發炎軸即可 |\n| 已知藥理 / 泛研究成分 | **降級** | **不降級**(反而是安全性佐證) |\n\n> ⚠️ **B 軌不是「標準較低的軌」** —— 它在**安全性上要求更高**,因為廣譜產品的暴露時間\n> 遠長於標靶療程。七白散的光毒性問題正是在 B 軌情境(日常外用 + 曝曬)下最嚴重。\n>\n> ⚠️ **防濫用**:分軌必須在排序**之前**依給藥途徑與訴求判定並記錄,\n> 不得在看到排序結果後回頭改軌。\n\n**規模參考**(七白散實測):328 疾病候選 → **1,449 三元組** → **97 條機制軸** → 僅 **12 條**有效價支持。\n\n**機制軸聚類的意義**:97 條軸取代 328 個疾病名。這不只是壓縮 —— 它讓「13 個疾病其實是 1 條機制的 13 種臨床表現」這件事**變得可見**。\n\n---"
      },
      {
        "key": "q5",
        "title": "Q5. 常見錯誤 ⭐⭐",
        "md": "> **全系統誤判風險最高的一節。以下每一條都已實際發生並被修正。**\n\n### ⚠️⚠️ 錯誤 1:用疾病層級聚合算跨藥材協同(結構性假象)\n\n**機制**:Step 3/4 聚合時把「命中該疾病任一靶點的所有化合物」取 union,所以只要池中任一化合物碰到任一靶點,**整池都進清單**。\n\n**後果**:「跨藥材」成為**結構保證**,不帶任何資訊量。\n\n| 疾病 | 聚合層級聲稱 | 三元組真實歸因 |\n|---|---|---|\n| type 2 diabetes | 「7 味藥、23 個化合物命中」 | **DPP4 一個靶點,Gallic acid 一個化合物(E2)** |\n| asthma | 「5 味藥、16 個化合物」 | **ALOX5(Quercetin, E1)+ PDE4A(Xanthotoxin, E2)** |\n| Parkinson disease | 「6 味藥、19 個化合物」 | ACHE + SNCA + MAPT + DRD4(各 1 化合物) |\n\n> **直接後果**:config 中 S2/S3(多化合物 / 跨藥材協同)判定準則**被廢除** ——\n> 幾乎所有候選都「跨藥材」,該指標無法區分任何東西。\n\n### ⚠️⚠️ 錯誤 2:被跨疾病廣度吸引(**T 軌**廣度與價值反向)\n\n> **在 T 軌,最廣的軸往往最該降級。**\n> ⚠️ **本條僅適用 T 軌** —— 依 [[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]] 收斂決議,\n> **B 軌不適用**:廣譜覆蓋在緩解型產品定位下是賣點而非缺陷。\n> 套錯軌道會丟掉 B 軌的真訊號(如白蘞的泛發炎覆蓋)。\n\n| 機制軸 | 涵蓋疾病數 | 判定 |\n|---|---|---|\n| 凝血 F2/F10 | **28(最多)** | ⚠️ **降級** —— 驅動者 beta-Sitosterol 是植物固醇,非特徵成分;且外用劑型不可能達系統性抗凝濃度 |\n| CA 碳酸酐酶 | 13 | ⚠️ **降級** —— 已知藥理重新發現(見錯誤 3) |\n| ALOX5 | **5(較少)** | 🎯 **最紮實** —— Quercetin E1 6.10,方向已由 2026 文獻查明為抑制 |\n\n**原因**:跨疾病廣度通常來自**泛研究成分**(Quercetin / Gallic acid / Resveratrol / beta-Sitosterol),而泛研究成分**不帶方劑特異性** —— 任何含植物固醇的草藥都會命中凝血軸。\n\n### ⚠️⚠️ 錯誤 3:沒查該靶點是否已有上市藥\n\n**CA(碳酸酐酶)軸**撐起 13 個疾病名:glaucoma、angle-closure glaucoma、edema、altitude sickness、seizure、Lennox-Gastaut syndrome、migraine、alcohol dependence…\n\n> 🔴 **這 13 個不是 13 個發現,是 1 條機制的 13 種臨床表現。**\n> **乙醯唑胺(acetazolamide)是已上市 CA 抑制劑,其核准適應症正好就是:青光眼、水腫、高山症、癲癇。**\n> → 本 session「發現」七白散可能治這些病,實質上是**重新發現了碳酸酐酶抑制劑的已知適應症清單**。\n\n**修正**:降級準則應在**候選階段**就執行,而非等到最後 —— 這是 [[B01_TCM_MoA_System]] Q6 的「降級回饋」。\n\n### ⚠️ 錯誤 4:有 ChEMBL 效價就當作有方向\n\n**PDE 軸**:Xanthotoxin(白芷)對 PDE4A 有 E2 效價 5.94,涵蓋 17 個疾病。看起來很好 —— 而且與已知適應症相符(Apremilast / Crisaborole 都是 PDE4 抑制劑已上市藥)。\n\n**但**:furanocoumarin × PDE 的直接文獻**極少(僅 8 篇,且多不相關)** —— 28629211 是鈣恆定、8293553 是 DNA adduct。\n\n> **判定**:ChEMBL 有活性紀錄但**缺乏機轉文獻背書** → 標 `direction_unknown` → **不得進 B 級**。\n> **有數字不等於有方向。**\n\n### ⚠️ 錯誤 5:忽略劑型可及性\n\n七白散是**外用**方劑。凝血軸即使方向已查明為抗凝側(beta-Sitosterol,證據 PMID 41510722),**外用不可能達到系統性抗凝濃度** —— 該候選臨床意義有限。\n\n> **修正**:給藥途徑應列為 F03 的**前置約束**,而非後置檢查。\n\n### ⚠️ 錯誤 6:把「有測過」當成「有效」\n\n1,449 個三元組中**只有 288 個(20%)有 E1/E2 效價**。其餘 80% 是「**知道有測、不知多強**」。97 條機制軸中只有 12 條有效價支持,其餘 85 條全為 E4。\n\n> **報告時必須揭露這個比例**,否則 97 條軸看起來像 97 條線索。\n\n### 🔴🔴 錯誤 7:把毒理研究的活性紀錄當成適應症證據(**最危險**)\n\nChEMBL **不記錄研究意圖** —— 一筆「化合物 X 對靶點 Y 有活性」可能來自**毒理研究**。中藥材尤其危險,因為其中的已知致癌物與列管禁藥**恰恰因為危險而被大量研究**,效價數字漂亮。\n\n> 🔴 **MAPT 軸最佳效價 E1 7.15 來自 Safrole(細辛)—— IARC 列管致癌物。**\n> 檢索 `(safrole OR aristolochic acid) AND (tau OR MAPT) AND (neurotox OR toxicity)` → **0 篇**\n> → 判定 `TOXICITY_NOT_INDICATION`,**永久排除**。\n> **絕不可宣稱「七白散可治帕金森 / tau 蛋白病」。**\n\n**判錯的方向不對稱**:把治療機會當毒性只是漏掉候選;**把毒性當治療機會會產出危險的宣稱**。\n詳見 [[P07_Toxicity_Not_Indication]](含 Higenamine 禁藥、Aristolochic acid 腎毒性案例)。\n\n> ⚠️ **反直覺**:**效價越高越該查來源**。E1 7.15 / 7.92 這類漂亮數字最可能來自毒理或泛研究化合物。\n\n### 🔴 錯誤 8:忽略「療效與風險同源」的情形\n\n[[P08_Phototoxicity_Formulation_Risk]] 的案例:反向鏈為七白散的**既有皮膚適應症**找到成藥級機轉(PDE4A / AHR)—— 看似正面結果,但**支撐該適應症的唯一有效價成分 Xanthotoxin(= methoxsalen)本身就是光敏劑**。\n\n> **三個既有皮膚適應症全部落在 C / D 級,session 做出反推薦。**\n> 關鍵在於:**劑型無法緩解** —— 不像凝血軸可用「外用達不到系統濃度」降低關注,\n> **光毒性恰恰是外用加曝曬才觸發**。\n\n**修正**:判定候選時不能只問「有沒有效」,要問「**支撐它的成分是不是同時是風險來源**」。"
      }
    ]
  },
  "F04_Crosswalk_Hypothesis": {
    "lead": "> **在系統中的角色**:**匯流點**。背書鏈([[F01_Disease_Pathogenesis]])與正向鏈\n> ([[F02_Herb_MoA_Resolution]] / [[F03_Reverse_Indication_Mapping]])在此交會。\n> ⚠️ **硬約束:F01 必先於本面** —— 順序顛倒會讓整個面失去意義。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "Q1. 解決什麼問題?",
        "md": "讓每一條 MoA 從**藥理描述**升級為**有標靶邏輯的治療假說**,方法是用 [[F01_Disease_Pathogenesis]] 的致病軸清單為它背書;並在此基礎上尋找**跨藥材的同軸上下游結構**。\n\n本面存在的理由,可以用同一條事實的兩種寫法說明:\n\n> ❌ 「白朮下調 pSTAT6,抑制 TSLP 誘導的肥大細胞活化」 —— 這是**藥理描述**。它是真的,但無法回答「所以呢?」\n>\n> ✅ 「白朮下調 pSTAT6 → 阻斷 TSLP 反應端 → **打在 AD 核心警報素軸上** → 對 AD 有標靶邏輯的**治療假說**」\n\n差別不在於資訊量,而在於**是否被定位到疾病的因果結構上**。\n\n**這也是本系統相對於逐項分列式人工整理的結構性優勢**:GT(人工整理)把致病機轉與藥材 MoA **分開寫**,兩份文件各自完整 —— 但**看不出這層定位**,更看不見下面的橫向結構。\n\n**產物形態**:帶背書的治療假說 + 跨藥材上下游結構圖。\n\n---"
      },
      {
        "key": "q2",
        "title": "Q2. 核心概念有哪些?",
        "md": "**已建卡**(第二波完成):\n\n- [[P04_Pathogenic_Axis_Endorsement]] ⭐⭐ — 致病軸背書(**本面的核心機制**)\n- [[P10_STAT_Convergence_Hypothesis]] ⭐ — STAT 家族收斂假說 / TSLP 雙重打擊\n\n**依賴的上游卡**(屬 [[F01_Disease_Pathogenesis]]):\n\n- [[P09_AD_Alarmin_Axis]] — 背書用的主要座標\n- [[P11_Th2_Immune_Fingerprint]] — 判定「疾病特異 vs 共用」的依據\n\n**尚未建卡**:`Production_vs_Response_Side`(生產端-反應端分工,目前活在 P10 內)·\n`Horizontal_Integration_Structure` · `Pharmacological_Description_vs_Therapeutic_Hypothesis`\n(此二者是 P04 的核心論證,是否值得獨立成卡待定)\n\n---"
      },
      {
        "key": "q3",
        "title": "Q3. 概念之間的關係",
        "md": "- **依賴** ⭐:[[P04_Pathogenic_Axis_Endorsement]] 依賴 [[P09_AD_Alarmin_Axis]] +\n  [[P11_Th2_Immune_Fingerprint]](**A 必先於 B**,設計層級硬約束)\n- **依賴**:[[P10_STAT_Convergence_Hypothesis]] 依賴 [[P04_Pathogenic_Axis_Endorsement]]\n  —— 先有背書,才知道 STAT3 與 STAT6 打的是同一條軸\n- **類比**(跨域):`生產端-反應端分工` ≅ 訊號路徑上下游雙重阻斷(≅ ACE inhibitor vs ARB)\n- **層級**:`TSLP 雙重打擊` 是 [[P10_STAT_Convergence_Hypothesis]] 的具體實例;\n  ALOX5/LTB4 收斂是同一模式的**第二個實例**\n- **對比**:`逐項分列` vs `橫向整合` —— 前者看不見跨藥材結構\n- **跨面回饋**:本面發現未建軸的疾病 → 觸發新的 [[F01_Disease_Pathogenesis]] session\n\n---"
      },
      {
        "key": "q4",
        "title": "Q4. 常用方法",
        "md": "```\n取 F01 軸清單 → 為 F02/F03 的每條 MoA 判定「打在哪條軸上 / 是否在核心軸」\n   → 標註疾病特異軸 vs 泛發炎共用軸\n   → 跨藥材比對:是否有多味藥打同一條軸的不同位置(上游 / 下游、生產端 / 反應端)\n   → 產出治療假說 + 結構圖\n```\n\n**實測產出**(七白散 × AD):\n\n| 藥材打的 cytokine | F01 證明它在哪條致病軸 | → 對哪病最有理據 |\n|---|---|---|\n| **白芷 → STAT3 → TSLP/IL-33** | **AD 警報素核心** | 🎯 **AD 最有理據** |\n| **白朮 → pSTAT6 → TSLP** | **AD 警報素核心** | 🎯 **AD 有理據** |\n| 白芨 → IL-1β / IL-6 | 乾癬 keratinocyte 下游 + 痤瘡 sebocyte | 乾癬 / 痤瘡 |\n| 白蘞 → TNF-α / IL-6 / MCP-1 | 三病共用泛發炎 | 廣譜 |\n| 白茯苓 → IL-1/IL-6/TNF-α + LTB4 | 泛發炎 | 廣譜 |\n\n**本面最強的單一產出 —— STAT 家族收斂假說**:\n\n```\n        白芷 Phellopterin ──抑制──▶ STAT3 ──▶ TSLP 生產端\n                                              │\n                                              ▼\n                                          AD 警報素軸\n                                              ▲\n                                              │\n        白朮 ATL III ──下調──▶ pSTAT6 ──▶ TSLP 反應端\n```\n\n> **「TSLP 雙重打擊」假說**:白芷阻斷 TSLP 的**生產端**、白朮阻斷 TSLP 的**反應端** ——\n> 兩味藥打的是**同一條 AD 核心軸的上下游**。\n> 證據:PMID 36179418(白芷 STAT3)+ 35114907(白朮 pSTAT6)\n>\n> **這條假說只有橫向整合才看得見** —— 也正是複方研究無法用「單一化合物 → 單一靶點」框架處理的原因。\n\n---"
      },
      {
        "key": "q5",
        "title": "Q5. 常見錯誤 ⭐",
        "md": "### ⚠️⚠️ 錯誤 1:順序顛倒(先 B 後 A)\n\n**先做 MoA 再補致病機轉**,會產生一種特定的失敗:MoA 清單看起來很豐富,每條都有 PMID,但**沒有一條能回答「所以對哪個病有意義」**。\n\n> **這是設計層級的決定,不是執行順序偏好。**\n> MoA 有了致病機轉背書,才從「藥理描述」變成「有標靶邏輯的治療假說」。\n\n**為什麼容易犯**:F02 的產出速度比 F01 快(化合物 → PubMed 很直接),先做 F02 有立即的成就感。但沒有背書的 MoA 清單無法升格,最終要回頭重做定位。\n\n### ⚠️ 錯誤 2:逐項分列(看不見橫向結構)\n\n這是**人工整理的典型失敗模式**:致病機轉一份文件、藥材 MoA 一份文件,各自完整、各自正確 —— 但 STAT 收斂這種**跨藥材同軸結構**永遠不會浮現。\n\n> **GT 把兩者分開寫,就看不出這層定位。**\n> 本系統最有價值的單一產出(TSLP 雙重打擊)正是逐項分列時完全看不見的。\n\n**修正**:交叉定位必須是**顯式的一步**,不能假設「讀者自己會連起來」。\n\n### ⚠️ 錯誤 3:背書時不區分疾病特異軸與泛發炎軸\n\n「白蘞降 TNF-α / IL-6」確實打在軸上 —— 但 TNF-α / IL-6 是 **AD / 乾癬 / 痤瘡三病共用**的泛發炎軸。這條 MoA 的背書強度**遠低於**白芷打在 AD 特異警報素軸上。\n\n> **判準**:背書後必須標註「這條軸是疾病特異的還是共用的」。\n> 只說「打在軸上」而不分特異性,會讓廣譜抗發炎藥材看起來和標靶藥材一樣有理據。\n\n### ⚠️ 錯誤 4:把「同軸」誤認為「協同」\n\n兩味藥打同一條軸的上下游,是**結構上值得注意的巧合**,不等於**已證實的協同效應**。TSLP 雙重打擊目前是**假說**:\n\n- ✅ 有文獻支持:兩條 MoA 各自有 PMID\n- ❌ 沒有證明:兩者合用是否真的產生加成 / 協同 —— **需 wet lab**\n\n> **這是 [[F05_Evidence_Grading]] 的職責邊界** —— F04 產出假說,F05 標註它是假說而非結論。\n> 詳見 [[B01_TCM_MoA_System]] Q7 的「明確沒有解決的問題」。\n\n### ⚠️ 錯誤 5:軸不存在時硬做背書\n\n若 F03 反向找到的新疾病**尚未建立致病軸**,該 MoA **無法背書** —— 正確做法是觸發新的 F01 session(見 [[B01_TCM_MoA_System]] Q6 的「背書回饋」),而非用泛泛的「發炎相關」搪塞。"
      }
    ]
  },
  "F05_Evidence_Grading": {
    "lead": "> **在系統中的角色**:**橫貫層,且擁有否決權**。這是本系統與「跑完 pipeline 就交付」\n> 最大的結構差異 —— **評估模組有權推翻生成模組的輸出**([[F03_Reverse_Indication_Mapping]]\n> 的 CA 軸與凝血軸都是被本面降級的)。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "Q1. 解決什麼問題?",
        "md": "讓輸出的**每一個宣稱都帶著它的信心邊界**,使結論對外可辯護 —— 既不高估(把摘要層結果報成全文精讀)也不低估(把搜尋缺口報成方法失敗)。\n\n本面處理三類問題:\n\n1. **信心標註**:每條 claim 標 ✅ 完整 / ⚠️ 部分 / ❌ 漏,並區分「漏失的類型」\n2. **降級判定**:對 [[F03_Reverse_Indication_Mapping]] 的候選行使否決權(已知藥理、非特徵成分、劑型不可及)\n3. **誠實揭露**:明列「證明了什麼 / 沒證明什麼」,包含對自己不利的事實\n\n**方法論核心 —— Ground Truth 雙盲重建**:\n\n> 拿兩份人工整理的 Word 文件當 **ground truth(GT)**,問一個封閉問題:\n> **「pipeline 能不能在不看 GT 的情況下,獨立重建出同等資訊?」**\n>\n> 這個設計的價值在於**答案可以是否定的** —— 正因為它可能失敗,成功才有意義。\n\n---"
      },
      {
        "key": "q2",
        "title": "Q2. 核心概念有哪些?",
        "md": "**已建卡**(第二波完成):\n\n- [[P15_Strict_vs_Lenient_Recall]] — 嚴格 / 寬鬆 recall(含 GT 雙盲重建、誠實星號、63% 更正)\n- [[P06_Known_Pharmacology_Downgrade]] — 已知藥理降級準則(與 F03 共用)\n- [[P07_Toxicity_Not_Indication]] 🔴 — 毒理反轉(**否決權中最不可協商的一條**)\n- [[P08_Phototoxicity_Formulation_Risk]] 🔴 — 配方層級風險 / 反推薦\n- [[P13_Potency_Grading_E1_E4]] — 效價分級(判定「唯一支柱」的前提)\n\n**尚未建卡**(目前活在 P15 內,是否值得獨立成卡待定):\n`Ground_Truth_Blind_Reconstruction` · `Abstract_Layer_Floor` · `Coverage_Gap_vs_Method_Failure` ·\n`Post_Hoc_Answer_Matching_Exclusion` · `Honest_Asterisk`\n\n---"
      },
      {
        "key": "q3",
        "title": "Q3. 概念之間的關係",
        "md": "- **對立**:`嚴格 recall` vs `寬鬆 recall`(63% vs 95%,差距全在「沒讀全文所以確認不了」)\n  —— 見 [[P15_Strict_vs_Lenient_Recall]]\n- **對立**:`覆蓋缺口` vs `方法失敗`(混淆會系統性高估或低估系統)\n- **層級**:降級判定的三種強度 —— `已知藥理降級`(價值判斷)⊂ `direction_unknown`(證據不足)\n  ⊂ 🔴 `TOXICITY_NOT_INDICATION`(**安全判斷,永久排除**)\n- **因果**:`F05 降級判定` → `F03 過濾順序改變`(評估教訓回流成生成前置條件)\n- **因果**:[[P07_Toxicity_Not_Indication]](成分層級)→ [[P08_Phototoxicity_Formulation_Risk]]\n  (**升級到配方層級** —— 風險不再依附於候選,而是配方本身的性質)\n- **依賴**:[[P08_Phototoxicity_Formulation_Risk]] 依賴 [[P13_Potency_Grading_E1_E4]]\n- **類比**(跨域)⭐:`GT 雙盲重建` ≅ LLM 領域的 **benchmark contamination 審計**\n  (對照 `Knowledge_w:AI/20-Lines/A02_BenchmarkReform_CrossDomain` —— 同一個結構:\n  **如何證明系統不是在事後對答案**)\n\n---"
      },
      {
        "key": "q4",
        "title": "Q4. 常用方法",
        "md": "```\n雙盲 GT 重建(執行時不看 GT)\n   → 逐條 claim 比對,標 ✅ / ⚠️ / ❌\n   → 分別計算嚴格 recall(僅 ✅)與寬鬆 recall(✅ + ⚠️)\n   → 對每條 ❌ 判定漏失類型(覆蓋缺口 vs 方法失敗)\n   → 對 F03 候選執行降級判定(已上市藥 / 特徵成分 / 劑型)\n   → 🔴 安全性反轉(毒理來源?配方層級風險?)\n   → 產出誠實星號清單\n```\n\n**四條件檢核**(候選分級用):① 效價 ② 方向 ③ 跨藥材 ④ 安全 → A/B/C/D 級。\n**四條件不是加權平均,任一條未過就無法升等** —— 乾癬與 AD 都「效價通過」仍落 C 級。\n\n**實測總成績**(七白散 × AD demo):\n\n| 區塊 | GT claim | ✅ | ⚠️ | ❌ | 嚴格 | 寬鬆 |\n|---|---|---|---|---|---|---|\n| B1 AD | 7 | 4 | 3 | 0 | 57% | 100% |\n| B1 乾癬 | 6 | 4 | 2 | 0 | 67% | 100% |\n| B1 痤瘡 | 8 | 6 | 2 | 0 | 75% | 100% |\n| B2 白芷(POC) | 9 | 4 | 3 | 2 | 44% | 78% |\n| B2 其餘四味藥 | 8 | 6 | 2 | 0 | 75% | 100% |\n| **總計** | **38** | **24** | **12** | **2** | **63%** | **95%** |\n\n**最硬的單一證據 —— 事後對答案排除**:\n\n> Pipeline 從 PICO 出發、不靠人工餵論文,**獨立命中了 GT 引用的同一批原始論文** ——\n> coelonin `31500401`、gallic acid `33212373`、Ampelopsis `35907172` **逐字命中同一篇**。\n> **這排除了「事後對答案」的可能性。**\n\n---"
      },
      {
        "key": "q5",
        "title": "Q5. 常見錯誤 ⭐",
        "md": "### ⚠️⚠️ 錯誤 1:算術誤植(而且會被外部發現)\n\n> 來源報告在總表寫「68%」,但 **24/38 = 63.2%**。該處為計算誤植。\n> **對外一律使用 63%。**\n\n**為什麼這條值得單獨列為錯誤**:一個以「誠實揭露」為賣點的方法論,**任何一個對不起來的數字都會摧毀整份報告的可信度**。比起 63% 與 68% 的差距,「數字算錯」本身的代價高得多。\n\n> **修正**:所有 recall 數字必須可從原始計數重新推導,並在報告中同時列出分子與分母。\n\n### ⚠️⚠️ 錯誤 2:把「沒讀全文所以確認不了」報成「文獻裡沒有」\n\n12 條 ⚠️ **不是**「機制軸被漏掉」,是「**沒讀全文所以確認不了**」。\n\n> 執行期間遭遇環境障礙(NCBI 429 限流 + PMC reCAPTCHA + 工具間歇故障),全文多次抓取失敗,\n> 機制句主要萃取自 PubMed 完整摘要。\n> → **63% 嚴格 recall 是「摘要層下限」,不是 pipeline 真實上限。**\n> → 補全文後預期升至 **80%+**。\n\n**兩個方向的誤報都要避免**:報成「文獻裡沒有」會低估系統;把 ⚠️ 算進成功會高估系統。**正確做法是同時給出兩個數字並說明差距的來源**。\n\n### ⚠️ 錯誤 3:不區分覆蓋缺口與方法失敗\n\n> **只有 2 條真漏失,全在白芷,且來自同一篇未抓到的論文**(ADR DNCB 論文)。\n> → 補一條 query `\"Angelica dahurica\" DNCB atopic dermatitis` 即可修。\n> → **這是 search 覆蓋缺口,不是方法失敗。**\n\n**判準**:問「補什麼可以修好?」\n- 補一條 query → **覆蓋缺口**(工程問題)\n- 改方法才能修 → **方法失敗**(設計問題)\n\n混淆兩者會導致錯誤的改進方向 —— 為了工程問題去重新設計方法,或反之。\n\n### ⚠️ 錯誤 4:不揭露執行規格與設計規格的落差\n\n實測執行**未達完整規格**,必須揭露:\n- 只用 PubMed(**非四資料庫**)\n- 每主題約 12–36 篇(**無 snowball**)\n- screen 為摘要目測(**非三軸計分**)\n\n> **不揭露的後果**:讀者會以為 63% 是完整規格下的成績,從而低估系統上限;\n> 而當落差被外部發現時,整份報告的誠實性受質疑。\n\n### ⚠️ 錯誤 5:把不可重建的部分當成方法缺陷\n\n商業 / 臨床 / 募資部分未重建 —— **那屬私有資產,本就不在 pipeline 可重建範圍**。\n\n> **這是文件本質,不是方法缺陷。** 揭露時要明確歸類,否則會被誤讀為「pipeline 只做到 60%」。\n\n### ⚠️ 錯誤 6:只報成功,不報「沒證明什麼」\n\n| ✅ 證明了 | ❌ 沒證明 |\n|---|---|\n| pipeline 能**獨立重建**人工整理的核心科學內容(寬鬆 95%、零整軸漏失) | 不能證明產出的假說**是對的**(需 wet lab) |\n| 能**獨立命中** GT 引用的原始論文(排除事後對答案) | 不能證明覆蓋率 100%(嚴格 63%,且是摘要層) |\n| 能找到 GT 沒有的**更優解**(4 條範式級 + 1 條跨藥材假說) | **不能取代領域專家**(CP1 的教訓就是證據) |\n| 能做出**橫向整合才看得見**的結構(STAT 雙重打擊) | 不能重建私有商業資產 |\n\n> **這張表本身就是本面最重要的產物形態** —— 對外報告時應原樣附上。\n\n### 🔴 錯誤 7:把安全性降級當成一般價值判斷\n\n降級有**三種強度,不可混為一談**:\n\n| 強度 | 性質 | 可否翻案 | 實例 |\n|---|---|---|---|\n| `已知藥理降級` | **價值判斷**(不新穎) | 可 —— 補新證據可重新評估 | CA 軸 = 乙醯唑胺已知適應症 |\n| `direction_unknown` | **證據不足** | 可 —— 補機轉文獻即可 | PDE 軸(僅 8 篇且多不相關) |\n| 🔴 `TOXICITY_NOT_INDICATION` | **安全判斷** | **否 —— 永久排除** | Safrole(IARC 致癌物)→ MAPT 軸 |\n\n> **前兩者誤判只是漏掉候選;第三者誤判會產出危險的治療宣稱。**\n> 見 [[P07_Toxicity_Not_Indication]]:「絕不可宣稱『七白散可治帕金森 / tau 蛋白病』。」\n\n### 🔴 錯誤 8:只對「新候選」把關,不對「既有用途」把關\n\n最容易被忽略的一種失職:系統把降級火力全部對準**新產出的候選**,卻預設方劑的**既有用途**不需要審查。\n\n> [[P08_Phototoxicity_Formulation_Risk]] 的案例正好相反 —— 本 session 最重要的否決,\n> 否決的是**七白散的既有皮膚用途**(乾癬 / AD / 痤瘡全落 C、D 級),\n> 理由是支撐它們的唯一有效價成分 Xanthotoxin 本身就是光敏劑。\n\n**一個只會產出正面結論的評估層等於沒有評估層。**"
      }
    ]
  },
  "B01_TCM_MoA_System": {
    "lead": "> **角色**:descriptive —— 重建「方劑 → 分子機轉 → 適應症」這條鏈路作為一個可運作系統的標準視角\n>\n> **30 秒摘要**:本系統 = (i) **疾病致病機轉**([[F01_Disease_Pathogenesis]])先建立可引用的致病軸清單作為**背書基準線** → (ii) **藥材 MoA 解析**([[F02_Herb_MoA_Resolution]])把「某味藥有效」轉成「某化合物打某靶點,附 PMID + 效價」→ (iii) **反向適應症定位**([[F03_Reverse_Indication_Mapping]])從化合物-靶點集合反推「還可能治什麼」→ (iv) **交叉定位**([[F04_Crosswalk_Hypothesis]])用 F01 的軸為 F02/F03 的每條 MoA 背書,讓它從**藥理描述**升級為**有標靶邏輯的治療假說** → (v) **證據分級**([[F05_Evidence_Grading]])橫貫全系統,為每個宣稱標上信心邊界並**有權否決**上游產物。\n>\n> **狀態**(2026-07-30,**三波全部完成**):Q1–Q7 全部填實,Q4 已接上 15 張 Point。\n> 第二波驗證原始 session 時發現**第一波遺漏的安全維度**([[P07_Toxicity_Not_Indication]]、\n> [[P08_Phototoxicity_Formulation_Risk]]),已補進 Q5 / Q6 / Q7。\n> **第三波完成**:5 條 Line 已建(見 [`20-Lines/_README.md`](../20-Lines/_README.md))。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "Q1. 核心目標",
        "md": "**一句話**:把傳統方劑從「經驗性複方」轉成**帶分子機轉背書、可標靶、可辯護的治療假說集合**。\n\n展開來說,系統同時服務兩個方向:\n\n- **正向(既有適應症的機轉背書)**:七白散外用於皮膚,傳統上有效 —— 但**為什麼**有效?系統要能給出「哪個化合物、打哪個靶點、位於該疾病的哪條致病軸」的分子級解釋。\n- **反向(新適應症定位)**:既然知道方劑的化合物-靶點集合,反推「這些靶點還牽涉哪些疾病」,產出新適應症候選。\n\n**兩個方向共用同一組證據紀律**,這是系統的統一性來源:任何一條宣稱都必須能回答「化合物是誰、靶點是誰、效價多少、方向是抑制還是活化、有沒有機轉文獻背書、打在哪條致病軸上」。\n\n**歷史脈絡**:傳統中藥藥理研究長期停在「粗萃取物 + 表型觀察」(某方劑降低小鼠耳腫脹),與現代標靶藥理的「單一化合物 → 單一靶點」框架之間存在方法論斷層。本系統的定位是**在這個斷層上搭橋**,但明確承認橋是不完整的 —— 見 Q7 的缺口論證。\n\n---"
      },
      {
        "key": "q2",
        "title": "Q2. 主要模組(面)",
        "md": "| 模組 | 角色 | 一句話 |\n|---|---|---|\n| [[F01_Disease_Pathogenesis]] | **基準線** | 建立「疾病由哪些細胞、受什麼誘發、產生哪些 cytokine」的可引用軸清單 |\n| [[F02_Herb_MoA_Resolution]] | **正向鏈** | 把藥材解析到化合物,再把化合物打到靶點(附 PMID + 效價) |\n| [[F03_Reverse_Indication_Mapping]] | **反向鏈** | 從化合物-靶點集合反推候選疾病,並判定訊號真偽 |\n| [[F04_Crosswalk_Hypothesis]] | **匯流點** | 用 F01 的軸為 MoA 背書,產出治療假說與跨藥材結構 |\n| [[F05_Evidence_Grading]] | **橫貫層** | 為每個宣稱標信心邊界;**有權否決上游產物** |\n\n**為什麼是 5 個而不是 4 個或 6 個**:F01/F02 是兩條獨立的資料生產線(疾病端 vs 藥材端),F03/F04 是兩種不同的消費方式(反向擴展 vs 正向背書),F05 是唯一橫貫的品管層。少一個都會讓某個模組承擔兩種不相容的職責 —— 例如把 F05 併進 F03,就會失去「評估模組有權否決生成模組」這個關鍵制衡(見 Q5)。\n\n---"
      },
      {
        "key": "q3",
        "title": "Q3. 模組順序(前置 vs 後置)",
        "md": "```\n        ┌──────────── F05 證據分級(橫貫,有否決權)────────────┐\n        │                                                      │\n        │   F01 致病機轉 ────────────────┐                     │\n        │   (疾病 → 軸清單)              │  背書鏈              │\n        │                                ▼                     │\n        │   F02 藥材 MoA ─────────▶  F04 交叉定位 ──▶ 治療假說 │\n        │   (藥材 → 化合物 → 靶點)       ▲                     │\n        │        │                       │                     │\n        │        │  正向鏈               │                     │\n        │        └──▶ F03 反向定位 ──────┘                     │\n        │             (靶點 → 新疾病)                          │\n        │                  │                                   │\n        └──────────────────┼───────────────────────────────────┘\n                           │\n                           └──▶ 回饋:新疾病 → 觸發新的 F01 session\n```\n\n**硬約束:F01 必先於 F04。** 這是設計層級的決定,不是執行順序偏好:\n\n> 孤立看,「白朮降 TSLP」只是一條**藥理描述**。\n> 有了 F01 的 AD 警報素軸背書,它才升級為「白朮打在 AD 核心警報素軸上 → 對 AD 有標靶邏輯的**治療假說**」。\n\n順序顛倒(先做 F02/F03 再補 F01)會產生一種特定的失敗:MoA 清單看起來很豐富,但每一條都無法回答「所以對哪個病有意義」。這正是逐項分列式的人工整理會遇到的天花板 —— 兩者分開寫,就看不出這層定位。\n\n**F02 → F03 是正向鏈,F01 → F04 是背書鏈**,兩鏈在 F04 匯流。F03 的產物也回流 F04(反向找到的新疾病,同樣需要致病軸背書才算數)。\n\n---"
      },
      {
        "key": "q4",
        "title": "Q4. 各模組 I/O",
        "md": "| 模組 | 輸入 | 輸出 | 關鍵約束(Point) |\n|---|---|---|---|\n| **F01** | 疾病名 | `細胞型別 × 誘發因子 × cytokine × 疾病` 表,每條附 PMID | [[P09_AD_Alarmin_Axis]] · [[P11_Th2_Immune_Fingerprint]] —— **須橫向比對才見特異性** |\n| **F02** | 藥材名(+ 方劑組成) | `(化合物, 靶點, 機制, PMID)` + 效價 | [[P01_Compound_Level_PICO_Anchoring]] —— **PICO 主錨必須是化合物名** |\n| **F03** | 化合物池 | 三元組 → 機制軸 + 方向判定 | [[P05_Triple_Attribution]] · [[P12_Mechanism_Axis_Clustering]] · [[P13_Potency_Grading_E1_E4]] |\n| **F04** | F01 軸清單 + F02/F03 產物 | 帶背書的治療假說 + 跨藥材結構 | [[P04_Pathogenic_Axis_Endorsement]] —— **F01 必先於此** |\n| **F05** | 任一模組產物 | recall 分級 + 降級判定 + 誠實星號 | [[P15_Strict_vs_Lenient_Recall]] · [[P07_Toxicity_Not_Indication]] 🔴 |\n\n**規模參考**(七白散 session 實測,F03 全鏈路):\n\n```\n807 靶點(E1 僅 5%,E4 佔 71%)\n   → 328 疾病候選 → 1,449 三元組(僅 20% 有 E1/E2 效價)\n   → 97 條機制軸 → 僅 12 條有效價支持 → 方向查明僅 4 條\n```\n\n> **97 → 12 → 4 的收斂本身是系統的重要輸出** —— 絕大多數候選是「知道有測、不知多強、不知方向」。\n\n**規模參考**(七白散 session 實測):F03 的輸入化合物池 → 328 個疾病層級候選 → 拆解為 **1,449 個三元組** → 聚類為 **97 條機制軸**,其中僅 **12 條**有 E1/E2 效價支持。這個收斂比(97 → 12)本身就是系統的重要輸出 —— **絕大多數候選是「知道有測、不知多強」**。\n\n---"
      },
      {
        "key": "q5",
        "title": "Q5. 模組間影響",
        "md": "**F01 的軸粒度決定 F04 的定位解析度。**\n若 F01 的軸只做到「發炎」這種粒度,那麼所有抗發炎藥材都「打在軸上」,背書等於沒有背書。必須細到 `屏障破壞 → 警報素(TSLP/IL-25/IL-33)→ Th2(IL-4/IL-13/IL-31)` 這個層級,F04 才能區分「打在 AD 特異軸」與「打在三病共用泛發炎軸」。\n\n**F03 的歸因單位決定跨藥材訊號的真假。**\n這是系統中最貴的一課(已實際踩過):以「疾病」為歸因單位時,只要化合物池中任一化合物命中該疾病任一靶點,整池都被 union 進清單 —— 使「跨藥材協同」成為**結構性保證而非發現**。改用三元組歸因後,原本聲稱「7 味藥、23 個化合物命中」的 type 2 diabetes,真實歸因只剩 **DPP4 一個靶點 × Gallic acid 一個化合物**。\n\n**F05 對 F03 有否決權 —— 評估模組有權推翻生成模組。**\n這是本系統與「跑完 pipeline 就交付」最大的結構差異。實例:\n- CA(碳酸酐酶)軸撐起 13 個疾病名 → F05 判定「乙醯唑胺是已上市 CA 抑制劑,其核准適應症正好就是青光眼/水腫/高山症/癲癇」→ **13 個不是 13 個發現,是 1 條機制的 13 種臨床表現,且早已成藥** → 降級為「已知藥理重新發現」。\n- 凝血軸 F2/F10 涵蓋 28 個疾病(**最跨疾病**)→ F05 判定驅動者 beta-Sitosterol 是植物界普遍存在的植物固醇,非方劑特徵成分 → 降級。\n\n**給藥途徑橫向約束 F03 的所有候選。**\n七白散是**外用**方劑。凝血軸即使方向已查明為抗凝側,外用也不可能達到系統性抗凝濃度 —— 這條約束不屬於任何單一模組,它橫切 F03 的全部輸出。\n\n**廣度與價值反向** —— 這是本系統最反直覺的張力:\n> 涵蓋 28 個疾病的凝血軸被降級;涵蓋 5 個疾病的 ALOX5 軸(Quercetin, E1 pchembl 6.10,方向已由 2026 文獻查明為抑制)反而是最紮實的線索。\n> **跨疾病廣度通常來自泛研究成分,而泛研究成分不帶方劑特異性。**\n\n**ChEMBL 活性紀錄 ≠ 機轉文獻背書。**\nPDE 軸有明確效價(Xanthotoxin, E2 5.94)但 furanocoumarin × PDE 的直接文獻極少且多不相關 → 標 `direction_unknown` → 不得升等。**有數字不等於有方向。**\n\n**🔴 ChEMBL 活性紀錄也不帶研究意圖 —— 效價越高越該查來源。**\nChEMBL 不記錄一筆活性是來自**治療研究**還是**毒理研究**。MAPT 軸最佳效價 E1 **7.15** 來自 Safrole(細辛)—— IARC 列管致癌物,活性紀錄來自毒理篩選。判定 `TOXICITY_NOT_INDICATION`,**永久排除**(見 [[P07_Toxicity_Not_Indication]])。\n\n> **判錯的方向不對稱**:把治療機會當毒性只是漏掉候選;**把毒性當治療機會會產出危險的宣稱**。\n> 這使 F05 的否決權在安全維度上**不可協商** —— 其餘降級是價值判斷,毒理反轉是安全判斷。\n\n**🔴 療效與風險可能同源,此時劑型無法緩解反而放大。**\n一般而言外用會**降低**系統性靶點的臨床相關性(凝血軸因此降級)。但 [[P08_Phototoxicity_Formulation_Risk]] 是**唯一例外**:支撐七白散皮膚適應症的唯一有效價成分 Xanthotoxin(= methoxsalen)本身是光敏劑,而**光毒性恰恰是外用加曝曬才觸發**。三個既有皮膚適應症因此全落 C/D 級,系統做出**反推薦**。\n\n---"
      },
      {
        "key": "q6",
        "title": "Q6. 回饋循環",
        "md": "這是體最具 3D 特性的部分 —— 靜態的面看不見這些。\n\n**1. 否證回饋(已實際發生一次,是系統成熟度的證據)**\n```\nF03 執行 → 產出「7 味藥跨藥材命中」→ 懷疑訊號過強\n   → 改歸因單位為三元組(M25)→ 重跑\n   → 否證原結論 → 同時廢除 config 中 S2/S3(多化合物/跨藥材協同)判定準則\n```\n> 這個循環的價值在於它**推翻了系統自己先前的輸出**。一個不能否證自己的 pipeline 只是在生產看起來合理的東西。\n\n**2. 背書回饋**\nF04 發現某條 MoA 打在尚未建軸的疾病上 → 觸發新的 F01 session → 補齊致病軸 → 該 MoA 才可能升格為治療假說。**F04 是 F01 工作量的需求方**,不是單純的下游消費者。\n\n**3. 覆蓋缺口回饋(區分「缺口」與「失敗」)**\nF05 判定:唯一的 2 條真漏失全在白芷,且來自**同一篇未抓到的論文** → 補一條 query `\"Angelica dahurica\" DNCB atopic dermatitis` 即可修 → **這是 search 覆蓋缺口,不是方法失敗**。\n> 這個區分是誠實揭露的核心。把覆蓋缺口報成方法失敗會低估系統;反之會高估。\n\n**4. 降級回饋**\nF05 的已知藥理降級(CA 軸)→ 反推 F03 應在**候選階段**就查該靶點是否已有上市藥,而非等到最後才降級 → 改變 F03 的過濾順序。**評估的教訓回流成生成的前置條件。**\n\n**5. 深度回饋**\nF05 標記 63% 嚴格 recall 為「**摘要層下限**」(執行期遭遇 NCBI 429 限流 + PMC reCAPTCHA,機制句主要萃取自摘要)→ 12 條 ⚠️ 是「沒讀全文所以確認不了」而非「全文裡沒有」→ 補全文後預期升至 80%+ → 重新評估所有 ⚠️ 條目。\n\n**6. 劑型回饋(雙向)**\nF03 產出系統性適應症(抗凝)→ 外用劑型使其臨床意義有限 → 否決 → 反推給藥途徑應列為 F03 的**前置約束**而非後置檢查。\n> ⚠️ **但劑型的作用是雙向的**:對系統性靶點,外用**降低**風險與療效;對光毒性,外用 + 曝曬**放大**風險。\n> 不能一律用「外用達不到系統濃度」來安撫 —— 見 [[P08_Phototoxicity_Formulation_Risk]]。\n\n**7. 安全性回饋(最高優先,可推翻既有用途)**\n```\nF03 產出候選 → F05 追溯「支撐該候選的有效價成分是誰」\n   → 查該成分安全性地位(IARC / WADA / 光敏 / 腎毒性)\n   → 若成分同時是風險來源 → 判定「療效與風險同源」\n   → 🔴 可否決的不只是新候選,還包括配方的既有用途\n   → 回推:成分定量 + 使用情境安全性評估(而非繼續找適應症)\n```\n> 這條循環在七白散 session 實際觸發,產出的建議是「**優先鑑定 coelonin、pachymic acid 的分子靶點,\n> 而非引用 PDE4/AHR**」—— **評估層改變了下一輪研究方向**。\n\n---"
      },
      {
        "key": "q7",
        "title": "Q7. 解決真實問題",
        "md": "### 純應用\n\n- **既有適應症的機轉背書**:七白散 × AD —— 白芷 Phellopterin 抑 STAT3 阻斷 TSLP **生產端**、白朮 Atractylenolide III 下調 pSTAT6 阻斷 TSLP **反應端**,兩味藥打同一條 AD 核心警報素軸的上下游([[P10_STAT_Convergence_Hypothesis|TSLP 雙重打擊]]假說,PMID 36179418 + 35114907)。\n- **新適應症定位**:ALOX5 軸(Quercetin E1 6.10,方向已查明為抑制)→ asthma / RA / ulcerative colitis;價值在於**三味藥收斂到同一軸**,而非 ALOX5 本身(zileuton 已上市)。\n- **複方協同結構發現**:跨藥材的同軸上下游分工 —— **橫向整合才看得見的結構**,逐項分列的人工整理看不到。\n- 🔴 **安全性把關與反推薦**:系統對七白散的**既有皮膚用途**做出反推薦(乾癬/AD 落 C 級、痤瘡落 D 級),理由是唯一有效價支柱 Xanthotoxin 是光敏劑,且**外用加曝曬正是最不利組合**;並給出替代方向(優先鑑定 coelonin / pachymic acid 的靶點)。\n  > **這是系統最強的一次示範** —— 否決的不是自己新產出的候選,而是**配方的既有用途**。\n  > 一個只會產出正面結論的 pipeline 永遠做不到這件事。\n\n### 方法論輸出(本身即核心資產)\n\n「pipeline vs 人工整理」的可辯護比較:以兩份人工 Word 文件為 ground truth,在**不看 GT** 的條件下獨立重建,得到**嚴格 recall 63%(24/38)、寬鬆 95%(36/38)、零整軸漏失**;並額外找到 4 條 GT 沒有的範式級增益(Beyond-Th2、TRM 復發、IL-36/GPP 亞型、NLRP3-IL-1β)。\n\n> **最硬的單一證據**:pipeline 從 PICO 出發、不靠人工餵論文,**獨立命中了 GT 引用的同一批原始論文**\n> (coelonin `31500401`、gallic acid `33212373`、Ampelopsis `35907172` 逐字命中)——\n> **這排除了事後對答案的可能性。**\n\n### 跨域應用(體的最強形態)⭐\n\n`Knowledge_w:AI/40-Body/B01_AI_Drug_Discovery_System` 的 AI-DD 體可以**當工具套進本系統**:\n\n| AI-DD 模組 | 對本系統的意義 | 當前狀態 |\n|---|---|---|\n| `F05_Closed_Loop_DMTL` | design → make → test → learn 閉環 | 🔴 **本系統完全沒有** —— 跑完就結束,無 wet lab 回流 |\n| `F03_Virtual_Cell_Digital_Twin` | 多成分多靶點的細胞層模擬 | 🔴 **缺失** —— 而複方正是虛擬細胞最該處理的場景 |\n| `A02_BenchmarkReform_CrossDomain` | benchmark contamination 審計 | 🟢 **已同構** —— 本系統的 GT 雙盲重建是同一個結構 |\n| `F02_Structure_Based_Drug_Design` | pocket 層級篩選 | 🟡 部分可用(靶點已知時) |\n\n**缺口論證**:本系統有 F01–F04(生成 + 定位)與 F05(評估),但**缺三層**:\n1. **DMTL 閉環** —— 目前所有假說都停在「文獻可支持」,沒有濕實驗訊號回流。假說永遠是假說。\n2. **虛擬細胞層** —— 複方的多成分多靶點在分子層無法解析(97 條軸互相怎麼作用?),需要細胞層模擬才能處理。\n3. 🔴 **定量暴露層** —— F05 能判定「Xanthotoxin 是光敏劑」,但**無法回答「這個配方裡有多少」**。\n   從「成分具風險」到「配方具風險」之間缺一個定量橋樑(含量 × 吸收 × 曝曬情境)。\n   這是 session 交接的第一順位行動,也是本系統目前**最接近可執行**的缺口。\n   > ✅ **已立為研究計畫**:見 [[B99_TCM_Research_Roadmap]](prescriptive Body,2026-07-30)——\n   > 三階段路徑(HPLC 含量定量 → 滲透估算 → 情境風險評估),含預先登記的成功/失敗判準。\n\n> **這是把 AI-DD 的體當工具去填中醫藥缺口的入口** —— 也是本系統下一階段最有價值的方向。\n> ⚠️ **注意**:此論證引用的 `Knowledge_w:AI/` 樹目前僅存於 git HEAD(工作目錄已刪除)。\n> 若該樹不復原,本節需改寫為自足論證。\n\n### 明確沒有解決的問題(誠實邊界)\n\n| ❌ 系統不能證明 | 原因 |\n|---|---|\n| 產出的假說**是對的** | 需 wet lab;文獻支持 ≠ 實驗驗證 |\n| 覆蓋率 100% | 嚴格 63%,且是摘要層下限 |\n| 取代領域專家 | 化合物層級 PICO 錨定這課就是專家指正的產物 |\n| 重建私有商業/臨床資產 | 本就不在可重建範圍 —— 是文件本質,不是方法缺陷 |\n| 中醫理論本身的有效性 | 系統只處理**可還原到分子機轉**的部分 |\n\n---"
      },
      {
        "key": "extra-1",
        "title": "執行狀態與下一步",
        "md": "**第一波已完成**(2026-07-30):本檔 Q1–Q7 + 5 個 Plane 骨架(Q1 + Q5)。\n\n**第二波已完成**(2026-07-30):15 張 Point(6 欄位)+ 5 個 Plane 的 Q2/Q3/Q4 回填。\n\n| 群組 | Points |\n|---|---|\n| **方法論資產**(核心) | [[P01_Compound_Level_PICO_Anchoring]] · [[P02_Aggregation_Artifact]] · [[P03_Ubiquitous_Polyphenol_Bias]] · [[P04_Pathogenic_Axis_Endorsement]] · [[P05_Triple_Attribution]] · [[P06_Known_Pharmacology_Downgrade]] |\n| 🔴 **安全維度**(第二波新增) | [[P07_Toxicity_Not_Indication]] · [[P08_Phototoxicity_Formulation_Risk]] |\n| **領域知識** | [[P09_AD_Alarmin_Axis]] · [[P10_STAT_Convergence_Hypothesis]] · [[P11_Th2_Immune_Fingerprint]] |\n| **技術與證據** | [[P12_Mechanism_Axis_Clustering]] · [[P13_Potency_Grading_E1_E4]] · [[P14_Phenotypic_Literature_Rescue]] · [[P15_Strict_vs_Lenient_Recall]] |\n\n> ⚠️ **第二波的計畫外發現**:第一波規劃的 15 個 Point 中**沒有安全維度**。\n> 回原始 session 逐項驗證時才發現 `TOXICITY_NOT_INDICATION`(M28)與光毒性反推薦 ——\n> 而後者是七白散 session **最重要的單一結論**。\n> 兩張卡取代了原規劃中的 `Formulation_Accessibility_Filter` 與 `Abstract_Layer_Floor`\n> (兩者已併入 [[P08_Phototoxicity_Formulation_Risk]] 與 [[P15_Strict_vs_Lenient_Recall]])。\n> **教訓:規劃清單來自摘要文件,實際資產在原始 session 裡。**\n\n**第三波**:2 張 Debate 卡(`D01_Disease_Aggregation_vs_Triple_Attribution`、\n`D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity`)+ 2 張類比元卡\n(`A01_GT_Reconstruction_to_Benchmark_Audit`、`A02_Aggregation_Artifact_to_Simpsons_Paradox`)\n+ 1 張演化卡(`E01_TCM_MoA_Retrieval_Lineage`)+ 跨樹接軌。"
      }
    ]
  },
  "B99_TCM_Research_Roadmap": {
    "lead": "> **角色**:**prescriptive** —— 這是**個人研究計畫**,不是領域的客觀重建。\n> 客觀對照見 [[B01_TCM_MoA_System]]([[B01_TCM_MoA_System|descriptive]])。\n>\n> **一句話**:押注在 **定量暴露層** —— 補上「成分具風險」與「配方具風險」之間缺的定量橋樑。\n>\n> **狀態**(2026-07-30):**尚未啟動**。本檔是論證為何選這個缺口,以及啟動時的具體路徑。\n\n---",
    "sections": [
      {
        "key": "q1",
        "title": "1. 為什麼是這個缺口",
        "md": "[[B01_TCM_MoA_System]] Q7 列出三個缺口。逐一評估:\n\n| 缺口 | 價值 | 可啟動性 | 判定 |\n|---|---|---|---|\n| **DMTL 閉環** | 最高 —— 讓假說能被驗證 | 🔴 需 wet lab 資源與合作方 | 押注太重,不可控 |\n| **虛擬細胞層** | 高 —— 處理複方多成分互作 | 🔴 需要領域尚不成熟的模型 | 太遠 |\n| **定量暴露層** | 中高 —— **解鎖既有結論的可行動性** | 🟢 **HPLC 定量 + 文獻參數,不需新建能力** | ✅ **選這個** |\n\n**決定性理由不是「最容易」,是「唯一能改變既有結論的可執行動作」**:\n\n> [[P08_Phototoxicity_Formulation_Risk]] 目前的反推薦建立在**定性判斷**上 ——\n> 「Xanthotoxin 是光敏劑,所以有風險」。\n> 但 **「是光敏劑」與「這個配方在實際使用下有風險」之間差了一個數量級的問題**:\n> 含量多少?外用滲透多少?典型曝曬情境下的實際暴露是多少?\n\n這個缺口不補,兩件事都做不了:\n\n- **對外**:無法回答監管或合作方必然會問的「所以到底安不安全」\n- **對內**:[[D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity]] 的 **B 軌**(日常外用緩解型產品)**根本無法評估** —— B 軌的核心風險就是長期暴露,而我們沒有暴露數字\n\n---"
      },
      {
        "key": "q2",
        "title": "2. 這個缺口在系統中的位置",
        "md": "```\n        F02 藥材 MoA ──── 成分鑑定 ────┐\n        (定性:有什麼成分)             │\n                                       ▼\n                              🔴 定量暴露層(本 roadmap)\n                                  含量 × 滲透 × 情境\n                                       │\n                    ┌──────────────────┼──────────────────┐\n                    ▼                                     ▼\n        F03 分軌判定(B 軌可行否?)        F05 否決強度(定性 → 定量)\n```\n\n**它不是新增第六個面,而是補在 F02 與 F05 之間的一個測量層** —— 現行系統從「成分鑑定」直接跳到「安全性旗標」,中間沒有劑量。\n\n---"
      },
      {
        "key": "q3",
        "title": "3. 三階段路徑",
        "md": "### 階段 1:含量定量(1–2 個月,不需新能力)\n\n**目標**:白芷中 Xanthotoxin(methoxsalen)與 Bergapten 的實測含量。\n\n- **方法**:HPLC 定量,對照品標準曲線;至少 3 個批次(產地/採收期差異對 furanocoumarin 含量影響大)\n- **產出**:mg/g 藥材 → 換算配方單位劑量含量\n- **決策點**:與化妝品法規的 furanocoumarin 限值比對(歐盟對日曬產品有明確上限)\n\n> ⚠️ **這一步可能直接終結後續**:若含量遠超限值,B 軌立即出局,不需再做階段 2/3。\n> **反之若遠低於限值,[[P08_Phototoxicity_Formulation_Risk]] 的反推薦需要降級改寫** ——\n> 這是本 roadmap 唯一能**推翻既有 KB 結論**的路徑。\n\n### 階段 2:滲透與暴露估算(2–3 個月)\n\n**目標**:從「配方含量」到「皮膚實際暴露」。\n\n- **方法**:Franz cell 體外滲透試驗(或先用文獻參數做保守估算);furanocoumarin 的皮膚滲透資料在 PUVA 文獻中相對充足\n- **關鍵變數**:基質(七白散為外用散劑,賦形劑影響滲透)、屏障狀態(**AD 患者屏障受損,滲透率高於正常皮膚** —— 這正是 [[P08_Phototoxicity_Formulation_Risk]] 指出的「最不利組合」)\n- **產出**:單位面積累積暴露量\n\n### 階段 3:情境風險評估(1 個月)\n\n**目標**:結合 UV 暴露情境給出可辯護的使用建議。\n\n- **方法**:MED(最小紅斑劑量)降低倍數估算;比對 PUVA 治療的已知劑量-反應關係\n- **產出**:使用建議(避光時段、療程上限、禁忌情境)或**明確的不建議使用結論**\n\n---"
      },
      {
        "key": "q4",
        "title": "4. 成功與失敗的判準(預先聲明)",
        "md": "**預先登記判準,避免事後合理化** —— 這條紀律直接借自 [[A01_GT_Reconstruction_to_Benchmark_Audit]] 對「自我審計」的批評。\n\n| 結果 | 對 KB 的影響 | 對產品的影響 |\n|---|---|---|\n| 含量 **遠低於**法規限值 | [[P08_Phototoxicity_Formulation_Risk]] **降級改寫**;B 軌解鎖 | 可續行,但需標示避光 |\n| 含量**接近**限值 | P08 維持,補上定量依據 | 需配方調整(降白芷比例或去除) |\n| 含量**超過**限值 | P08 **升級**為定量證據支持的排除 | 🔴 **兩軌皆停** |\n\n> **三種結果都是有價值的產出。** 這符合 [[P15_Strict_vs_Lenient_Recall]] 的實驗設計原則:\n> **可以失敗的測試才構成證據。**\n\n---"
      },
      {
        "key": "q5",
        "title": "5. 與 B01 的關係",
        "md": "| | [[B01_TCM_MoA_System]] | 本檔 B99 |\n|---|---|---|\n| 角色 | descriptive —— 領域客觀重建 | **prescriptive** —— 個人押注 |\n| 涵蓋 | F01–F05 全系統 | 只碰 F02 / F03 / F05 的接縫 |\n| 時間性 | 相對穩定 | **隨執行修訂**,失敗即改寫 |\n\n**B99 不修改 B01** —— 若階段 1 的結果推翻了 [[P08_Phototoxicity_Formulation_Risk]],**修改的是 P08 與 B01,不是 B99**。B99 記錄的是「當時為何這樣押注」,即使押錯也保留。\n\n---"
      },
      {
        "key": "q6",
        "title": "6. 明確不做的事(範圍邊界)",
        "md": "- ❌ **不做 wet lab 藥效驗證** —— DMTL 閉環是下一個缺口,不是這個\n- ❌ **不做新的反向適應症定位** —— [[F03_Reverse_Indication_Mapping]] 已跑完,再跑一次不會產生新資訊\n- ❌ **不做全文層 recall 補強** —— 那是獨立工作(見 [[B01_TCM_MoA_System]] 第四波候選 1),與本 roadmap 並行但不相依\n- ❌ **不擴充 Point 數量** —— 知識系統已足夠支撐本 roadmap;新卡只在實測產生新知識時才寫\n\n---"
      },
      {
        "key": "q7",
        "title": "7. 啟動前的未決事項",
        "md": "1. **HPLC 資源** —— 自建 vs 委外?委外成本與週期?\n2. **批次來源** —— 現有配方的藥材供應商能否提供批次追溯?\n3. **法規基準選定** —— 對標歐盟化妝品 furanocoumarin 限值,或台灣/中國的對應規範?\n4. **階段 2 是否必要** —— 若階段 1 結果落在「遠低於」或「超過」,階段 2/3 可能不需執行\n\n> **建議**:先做階段 1 的**單批次探索性定量**確認數量級,再決定是否投入完整三階段。\n\n---\n\n> ⭐ **本 roadmap 的核心賭注**:\n> 知識系統已經指出了風險的**方向**([[P07_Toxicity_Not_Indication]] → [[P08_Phototoxicity_Formulation_Risk]]),\n> 但沒有**尺度**。補上尺度,既有的每一條結論才從「值得注意」變成「可以行動」。"
      }
    ]
  }
};
