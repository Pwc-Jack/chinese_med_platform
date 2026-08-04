# **台灣藥物開發工作流程說明書**

**以 Drug Discovery 八步驟為核心之工作架構**

# **一、文件定位與使用情境**

本文件以台灣藥物開發流程為主軸，說明從前端 Drug Discovery 到台灣臨床試驗申請、臨床開發、新藥查驗登記與上市後管理的端到端路徑。文件主體聚焦於 Drug Discovery 八步驟，目的在於建立一套可供客戶研發、法規、CMC、臨床與商業團隊共同對齊的工作架構。

本文件不是完整法規送件 SOP，也不是單一產品的臨床開發計畫；其用途在於協助專案團隊於早期研發階段，明確界定工作範圍、資料需求、交付物與 Go / No-Go 決策點。外泌體 / 胞外體相關內容則作為平台型案例與延伸模組，用以說明此類產品在藥物發現階段應特別關注的 cargo、表面工程、體內分布、效價、CMC 與安全性議題。

# **二、台灣藥物開發路徑總覽**

下圖以表格方式呈現台灣藥物開發的主要路徑。深色區塊為本文件詳細展開的 Drug Discovery 八步驟；後段流程則以路徑式方式簡述，作為藥物發現階段規劃資料、試驗與交付物時的前瞻性參考。

| 1疾病 / TPP | 2-9Drug Discovery 八步驟 | 10候選藥物選定 | 11非臨床 / CMC | 12台灣臨床試驗申請 | 13臨床 Phase I-III | 14新藥查驗登記 / 上市 |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| 確認疾病需求、產品定位、商業與臨床價值。 | 建立靶點、Hit、結構、優化、劑型、PK/PD、療效與安全性資料。 | 整合 efficacy、PK/PD、safety、CMC 與 IP，選出 development candidate。 | 完成 GLP 毒理、安全藥理、GMP 試製與品質資料規劃。 | 向 TFDA 提出藥品臨床試驗計畫申請，並同步進行 IRB / EC 倫理審查。 | 依 GCP 執行 Phase I-III，建立安全性、POC 與確證性療效資料。 | 進行 TFDA 查驗登記、取得藥品許可證，並建立 PV / RMP / RWE 機制。 |

***圖 1｜台灣藥物開發路徑總覽；本文件聚焦 Drug Discovery 階段。***

# 

# **三、Drug Discovery 八步驟總覽**

Drug Discovery 階段的任務，是將疾病與靶點假說逐步轉化為可被驗證、可被優化、並具備進入候選藥物選定條件的研發證據包。實務上，八個步驟並非完全線性；化合物優化、PK/PD、劑型、療效與安全性評估通常會反覆迭代。

| 步驟 | 核心問題 | 主要工作 | 主要輸出 | Go / No-Go |
| ----- | ----- | ----- | ----- | ----- |
| 1\. Target Identification and Validation靶點識別與驗證 | 疾病中哪個靶點值得開發？ | 建立靶點假說、評估可成藥性，並進行初步驗證。 | 靶點清單、機制假說、驗證計畫。 | 靶點是否與疾病相關、可調控，且具合理安全窗？ |
| 2\. Hit Identification命中分子發現 | 是否有分子或平台設計能作用於靶點？ | HTS、FBDD、虛擬篩選、細胞篩選與功能篩選。 | Hit molecules、初步活性資料。 | Hit 是否真實、可重現，且具優化空間？ |
| 3\. Structural Approaches for Drug Discovery結構導向藥物發現 | 候選分子如何與靶點結合？ | X-ray、Cryo-EM、NMR、docking 與建模。 | 結合模式、設計假說、優化方向。 | 結構資訊是否足以支持下一輪設計？ |
| 4\. Optimizing the Compound化合物優化 | 如何讓分子更具成藥性？ | SAR、藥物化學、ADME 初篩與安全性初篩。 | Lead series、優化候選物、SAR map。 | 效力、選擇性與可開發性是否提升？ |
| 5\. Chemistry and Formulation化學與劑型 | 是否能穩定製造、保存與給藥？ | 合成路徑、純度、處方、穩定性與分析方法。 | 製程路線、原型處方、CMC 風險清單。 | 是否具備放大、穩定性與製劑可行性？ |
| 6\. Understanding the PK-PD Relationship理解 PK/PD 關係 | 劑量、暴露量與藥效如何連結？ | PK/PD 建模、劑量探索、暴露-反應分析。 | 劑量假設、PD marker、有效/安全暴露區間。 | 暴露是否能達到有效且安全區間？ |
| 7\. Target Validation and Efficacy作用確認與療效驗證 | 藥物是否透過靶點產生療效？ | Target engagement、細胞/動物 efficacy、benchmark。 | Proof-of-mechanism、proof-of-concept。 | 療效是否可重現，且與機制一致？ |
| 8\. Is My Compound Safe?早期安全性評估 | 安全風險是否可接受？ | Cytotoxicity、hERG、genotox、off-target、risk register。 | 早期安全性摘要、安全窗、風險清單。 | 是否存在不可接受或不可管理的風險？ |

***表 1｜Drug Discovery 八步驟摘要。***

# **四、Drug Discovery 八步驟工作包**

## **Step 1\. Target Identification and Validation｜靶點識別與驗證**

本步旨在建立可由後續實驗、非臨床與臨床假說承接的疾病-靶點邏輯。其重點不只是列出候選靶點，而是評估其 causal relevance、human relevance、druggability、assay ability、safety liability 與競品差異化。

在後續開發中，靶點與作用機轉（MoA）資料將支援臨床試驗計畫書、研究者手冊、非臨床試驗選擇，以及未來查驗登記中對藥理作用的論述。

若外泌體平台作為 modality，需先釐清外泌體本身是 therapeutic entity、delivery vehicle，或兩者兼具；若作為載體，則需將 cargo 與明確靶點及病理機制連結。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 疾病中哪個靶點值得開發？ |
| 主要輸入 | 疾病機制、文獻、病人資料、omics、競品機轉。 |
| 主要活動 | 建立靶點假說、評估可成藥性、進行初步驗證。 |
| 主要交付物 | 靶點清單、機制假說、驗證計畫。 |
| Go / No-Go | 靶點是否與疾病相關、可調控，且具合理安全窗？ |

## **Step 2\. Hit Identification｜命中分子發現**

本步建立可進入優化循環的初始分子或平台設計。重點在於 assay robustness、hit confirmation、false positive removal、orthogonal validation 與 early developability readout。Hit 階段雖離正式送件尚早，但 assay 可重現性、原始資料完整性與篩選邏輯會影響後續 evidence package 的可信度。

在外泌體情境下，hit 可定義為 cargo、surface ligand、loading method、parent cell engineering strategy 或 formulation prototype；本步需先定義成功判準。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 是否有分子或平台設計能作用於靶點？ |
| 主要輸入 | Assay、化合物庫、抗體庫、核酸設計或平台設計方案。 |
| 主要活動 | HTS、FBDD、虛擬篩選、細胞篩選與功能篩選。 |
| 主要交付物 | Hit molecules、初步活性資料。 |
| Go / No-Go | Hit 是否真實、可重現，且具優化空間？ |

## **Step 3\. Structural Approaches for Drug Discovery｜結構導向藥物發現**

本步透過結構生物學與模型推論支援 rational design。若靶點具有可解析結構，建議將結構資訊與 SAR、selectivity、off-target risk 整合成可追蹤的設計決策。

結構資料不一定是所有 modality 的必要條件，但若可取得，將有助於提升設計解釋性，並支持後續 IP 與 differentiation narrative。

外泌體表面工程亦可導入結構導向思維，評估 ligand-receptor interaction、target cell selectivity 與組織分布風險。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 候選分子如何與靶點結合？ |
| 主要輸入 | 蛋白結構、序列、hit 結構與結合口袋資訊。 |
| 主要活動 | X-ray、Cryo-EM、NMR、docking 與建模。 |
| 主要交付物 | 結合模式、設計假說、優化方向。 |
| Go / No-Go | 結構資訊是否足以支持下一輪設計？ |

## **Step 4\. Optimizing the Compound｜化合物優化**

本步透過 design-make-test-analyze cycle，將 hit / lead series 推進至具候選藥物潛力的狀態。專案應同步管理 potency、selectivity、ADME、synthetic tractability、developability、IP space 與 early safety。

建議將每輪優化決策文件化，包含設計假說、測試結果、淘汰理由與 backup series，以利後續技術審查、對外合作或盡職調查。

外泌體的 optimization 應聚焦於 loading efficiency、particle identity、purity、potency、uptake、biodistribution 與 batch consistency，而不僅是傳統化學結構優化。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 如何讓分子更具成藥性？ |
| 主要輸入 | Hit / lead series、活性與選擇性資料。 |
| 主要活動 | SAR、藥物化學、ADME 初篩與安全性初篩。 |
| 主要交付物 | Lead series、優化候選物、SAR map。 |
| Go / No-Go | 效力、選擇性與可開發性是否提升？ |

## **Step 5\. Chemistry and Formulation｜化學與劑型**

本步將候選物從研究分子推向可製備、可保存、可給藥與可放大的產品原型。CMC 風險應於 discovery 後期即納入考量，不宜等到正式臨床前開發才處理。

建議建立 early CQA / CPP 假設、prototype formulation、analytical method roadmap、stability plan 與製程放大風險清單。

外泌體 / 胞外體產品需建立來源細胞、分離純化、粒徑分布、表面標記、殘留物、無菌、內毒素、效價與儲存條件等初步 CMC 框架。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 是否能穩定製造、保存與給藥？ |
| 主要輸入 | 候選結構、物性與給藥途徑假設。 |
| 主要活動 | 合成路徑、純度、處方、穩定性與分析方法。 |
| 主要交付物 | 製程路線、原型處方、CMC 風險清單。 |
| Go / No-Go | 是否具備放大、穩定性與製劑可行性？ |

## **Step 6\. Understanding the PK-PD Relationship｜理解 PK/PD 關係**

本步建立 dose-exposure-response 的量化關係，用以支持候選藥物選定、非臨床劑量設計與未來人體初始劑量假設。通常需關注 exposure margin、target engagement、biomarker translationality、route/frequency feasibility 與 safety exposure separation。

外泌體情境需將 biodistribution、clearance、target tissue accumulation、cellular uptake、cargo release 與 functional response 納入模型，而非僅以血中濃度描述。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 劑量、暴露量與藥效如何連結？ |
| 主要輸入 | PK、PD、biomarker 與動物資料。 |
| 主要活動 | PK/PD 建模、劑量探索、暴露-反應分析。 |
| 主要交付物 | 劑量假設、PD marker、有效/安全暴露區間。 |
| Go / No-Go | 暴露是否能達到有效且安全區間？ |

## **Step 7\. Target Validation and Efficacy｜作用確認與療效驗證**

本步確認候選物在相關模型中產生與靶點機制一致的功能性療效，並建立 proof-of-mechanism / proof-of-concept。

對後續台灣臨床試驗申請而言，本步資料將支持 clinical rationale、目標病人族群、biomarker 與 endpoint 假設。

外泌體案例需證明 target cell uptake 之外的功能性結果，例如 cargo release、pathway modulation、gene silencing、anti-inflammatory effect 或 tissue repair。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 藥物是否透過靶點產生療效？ |
| 主要輸入 | 候選藥物、模型、biomarker 與靶點 assay。 |
| 主要活動 | Target engagement、細胞/動物 efficacy、benchmark。 |
| 主要交付物 | Proof-of-mechanism、proof-of-concept。 |
| Go / No-Go | 療效是否可重現，且與機制一致？ |

## **Step 8\. Is My Compound Safe?｜早期安全性評估**

本步在正式 GLP 毒理前建立 early safety package，以排除不可接受風險，並定義後續非臨床試驗需追蹤的安全性議題。

建議安全性摘要至少涵蓋 cytotoxicity、hERG、genotox alert、CYP/DDI risk、off-target panel、target-related toxicity 與 exposure margin。

外泌體 / 胞外體需額外關注 immunogenicity、complement activation、coagulation risk、source cell risk、residual DNA/RNA/protein、microbial/endotoxin contamination、unexpected biodistribution 與 cargo overactivity。

| 項目 | 說明 |
| ----- | ----- |
| 核心問題 | 安全風險是否可接受？ |
| 主要輸入 | 候選藥物、結構警訊與初步毒理資料。 |
| 主要活動 | Cytotoxicity、hERG、genotox、off-target、risk register。 |
| 主要交付物 | 早期安全性摘要、安全窗、風險清單。 |
| Go / No-Go | 是否存在不可接受或不可管理的風險？ |

# **五、Discovery 完成後之後續台灣開發路徑**

下列階段不屬於本文件的主要展開範圍，但會反向影響藥物發現階段的資料規格、試驗設計與文件可追溯性。因此，專案團隊在八步驟執行期間，即應預先考量後續台灣臨床試驗申請、查驗登記與上市後管理的資料需求。

| 階段 | 建議用語 | 核心目的 | Discovery 階段需預先建立的資料 |
| ----- | ----- | ----- | ----- |
| 候選藥物選定 | Development Candidate / PCC | 整合 efficacy、PK/PD、safety、CMC 與 IP，選出可進入正式非臨床開發的候選物。 | 完整八步驟 evidence package、候選物與 backup rationale。 |
| 非臨床與 CMC | GLP 毒理、安全藥理、GMP 試製、CMC | 證明進入人體前具合理安全性與可製造性。 | 安全性風險、製程可行性、品質屬性、劑量與暴露假設。 |
| 台灣臨床試驗申請 | 藥品臨床試驗計畫申請 | 向 TFDA 申請執行人體臨床試驗。 | 研究者手冊（IB）、clinical protocol rationale、CMC、非臨床資料與風險管理。 |
| 倫理審查 | IRB / EC | 進行受試者保護與醫院端試驗倫理審查。 | 試驗風險說明、受試者同意書邏輯與受試者保護措施。 |
| 臨床開發 | Phase I-III / GCP | 在人體中建立安全性、POC 與確證性療效資料。 | Biomarker、endpoint、dose rationale 與 patient selection 假設。 |
| 查驗登記 | 藥品查驗登記 / 上市許可申請 | 向 TFDA 申請上市許可。 | CTD / eCTD 模組化資料、品質/非臨床/臨床整合論述。 |
| 上市後 | PV、RMP、RWE、HTA / 給付 | 進行持續安全監測、風險管理與市場准入規劃。 | 安全性議題、差異化價值與真實世界資料規劃。 |

***表 2｜Discovery 完成後之台灣開發路徑與前端資料銜接。***

# **六、參考來源與台灣法規依據**

• 衛生福利部食品藥物管理署（TFDA）：藥品臨床試驗相關表單及清單統計，包括藥品臨床試驗申請須知、技術性文件指引、受試者同意書、GCP 與查核紀錄表等。

• TFDA：通用技術文件（CTD）格式。我國公告實施通用技術文件格式，以促進查驗登記審查與國際協和。

• TFDA：電子通用技術文件（eCTD）格式。藥品查驗登記電子通用技術文件指引與驗證指引，自民國 115 年 7 月 1 日起生效。

• TFDA：公告「人類胞外體製劑臨床試驗申請指引」（2026-04-29）。

• 財團法人醫藥品查驗中心（CDE）：提供藥品審查、法規科學諮詢，以及從研發至上市之相關諮詢服務。

• 本專案既有資料：外泌體工程、外泌體精準醫療與藥物開發相關簡報資料。