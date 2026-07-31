// ============================================================
// Wet Lab 提案步驟的兩份可編輯文件模板（研究報告 + Wet Lab 需求書）
// 每條 Pipeline 深拷貝一份；送出簽核前可編輯，送出後鎖定。
// ============================================================

const REPORT_MD = `# 研究報告：進入 Wet Lab 前的階段性總結

> 版本：草稿　·　適應症：異位性皮膚炎（AD）　·　介入：六味藥活性化合物（STAT 軸為主）

## 1. 目的
彙整前面步驟（適應症研究、致病機轉、作用機轉、初步假設）之結論，作為 Wet Lab 濕實驗驗證的依據與資源申請基礎。本輪聚焦於「初步假設」中綜合分數最高、且致病機轉與作用機轉雙向印證的 AD 假說。

## 2. 前階段結論摘要
- **致病機轉（AD pathogenesis）**：AD 靶點/通路 landscape 收斂到 JAK-STAT 軸與 TSLP/IL-33 警報素，肥大細胞與角質細胞為關鍵細胞；白地機會為 IL7R 與 IL-33/ST2，屏障軸 FLG 為可成藥性缺口（需遞送 modality）。
- **作用機轉（六味藥 MoA）**：白朮 Atractylenolide III、白芷 phellopterin、白蘞 Ampelopsis、白芨 coelonin 的機制**獨立收斂到 STAT3/STAT6 與 TSLP/IL-33**；細辛複方有直接 AD 動物模型證據（含毒性但書）；白附子因機制方向不利＋毒性已排除。
- **初步假設**：交叉「致病機轉 × 作用機轉」枚舉圍繞 AD 的可檢驗假說並依綜合分數排序，STAT 軸收斂假說命中最強。

## 3. 建議進入 Wet Lab 之假設
| 優先序 | AD 假說 | 致病機轉節點 | 作用機轉化合物 | 綜合分數 |
|---|---|---|---|---|
| 1 | 抑 TSLP–肥大細胞–STAT6，降 Th2 發炎 | TSLP–肥大細胞 / STAT6 | 白朮 Atractylenolide III | 0.90 |
| 2 | 阻斷角質細胞 IL-4–STAT3–TSLP/IL-33 | 角質細胞警報素 / STAT3 | 白芷 Phellopterin | 0.88 |
| 3 | 抑 STAT3 + 上調 SOCS3 回復負回饋 | JAK-STAT / STAT3 | 白蘞 Ampelopsis（gallic acid） | 0.84 |
| 4 | 抑 NF-κB + 恢復 PTEN/AKT，降促發炎細胞激素 | Cytokine 受體軸 / NF-κB | 白芨 Coelonin | 0.80 |
| 5 | IL-33/ST2 警報素軸 proof-of-mechanism | IL1RL1 / ST2（白地） | 細辛複方（毒性但書） | 0.72 |

## 4. 風險與備註
- **STAT 收斂假說**為本輪主軸：四味化合物打在同一組節點，須設計共同讀值（pSTAT3 / pSTAT6）以驗證收斂是否為真、而非各自為政。
- **細辛**為複方且含 safrole（肝毒性 / 致癌性），in-vivo 須納入毒性監測，並規劃拆解主效單體。
- **IL7R 白地**（綜合分 0.61）暫無對應天然化合物，本輪不進 Wet Lab，另立 target validation。
- **屏障軸 FLG** 為非傳統 modality（遞送平台），與本輪化合物路線分開評估。
- 天然物的**皮膚組織特異性**須以角質細胞 / 3D 皮膚 / AD 動物模型三層確認，避免跨組織外推。
`;

const REQUIREMENTS_MD = `# Wet Lab 需求書

> 送簽對象：實驗室主管　·　預計週期：8 週　·　適應症：AD

## 1. 驗證標的（Top 假設）
| # | AD 假說（化合物 × 節點） | 讀值指標 | 模型 |
|---|---|---|---|
| 1 | 白朮 ATL III 抑 TSLP–STAT6 | pSTAT6、TSLP、IL-13 / IL-4、類胰蛋白酶 | TSLP 刺激 HMC-1 肥大細胞 |
| 2 | 白芷 phellopterin 抑 STAT3–TSLP/IL-33 | pSTAT3、TSLP、IL-33、TARC / CCL17 | IL-4 刺激 HaCaT / NHEK 角質細胞 |
| 3 | 白蘞萃取抑 STAT3、上調 SOCS3 | pSTAT3、SOCS3、IL-6 | 角質細胞 + 3D 皮膚模型 |
| 4 | 白芨 coelonin 抑 NF-κB、恢復 PTEN/AKT | NF-κB reporter、IL-1β / IL-6 / TNF-α、PTEN / pAKT | 角質細胞 / THP-1 巨噬細胞 |
| 5 | 細辛複方 AD 模型（毒性監測） | 皮膚炎評分、IgE、IL-4 / IL-17、肥大細胞浸潤 | DNCB 誘導小鼠 AD 模型 |

## 2. 實驗設計
- 每組 n≥3，含陰性 / 陽性對照（dupilumab 或 JAK 抑制劑作陽性對照）；劑量 3 點（低 / 中 / 高）。
- in-vitro：角質細胞 / 肥大細胞的 STAT 磷酸化與 alarmin 讀值；in-vivo：DNCB 小鼠 AD 模型病灶與免疫讀值。
- 讀值：ELISA、qPCR、Western（pSTAT3 / pSTAT6 / SOCS3）、流式細胞術、免疫組化、共軛焦影像。
- 細辛 in-vivo 併行毒性監測（肝功能、safrole 暴露）。

## 3. 樣本與試劑需求
| 項目 | 規格 | 數量 |
|---|---|---|
| 活性化合物 | Atractylenolide III、Phellopterin、Gallic acid / EEAJ、Coelonin、Pachymic acid | 各 ≥50 mg |
| 角質細胞 | HaCaT / 原代 NHEK | 3 批 |
| 肥大細胞 | HMC-1（TSLP 可誘導） | 3 批 |
| 3D 皮膚模型 | EpiDerm | 12 片 |
| 小鼠 AD 模型 | DNCB 誘導 BALB/c | 5 組 × n≥5 |
| ELISA kits | TSLP / IL-33 / IL-13 / IL-4 / TARC / IgE | 各 2 盒 |
| 抗體 | p-STAT3 / p-STAT6 / SOCS3 / NF-κB p65 | 各 1 |

## 4. 人力與時程
| 週次 | 里程碑 |
|---|---|
| W1–W2 | 建立細胞 / 3D / AD 動物模型、化合物品管與劑量摸索 |
| W3–W5 | 主實驗（STAT 軸四化合物 in-vitro + 細辛 in-vivo） |
| W6–W7 | 讀值分析、STAT 收斂驗證 |
| W8 | 結案報告、回饋下一輪假設篩選 |

## 5. 預算摘要
- 化合物、細胞與試劑：約 NT$ 520,000
- 動物模型與委外病理 / 影像：約 NT$ 180,000
`;

export const WETLAB_PROPOSAL_TEMPLATE = {
  report: { id: 'report', title: '研究報告', md: REPORT_MD },
  requirements: { id: 'requirements', title: 'Wet Lab 需求書', md: REQUIREMENTS_MD },
};

// ---- 依「初步假設」所選假說動態產生 Wet Lab 提案（研究報告 + 需求書）----
// selected：candidate 陣列（各含 hyp/patho/moa/compound/score/conf/wet），呼叫端已附 score 並依分數遞減排序
export function buildWetlabProposal(selected) {
  const list = selected || [];
  const n = list.length;
  const has = (kw) => list.some((c) => (c.moa || '').includes(kw) || (c.hyp || '').includes(kw));
  const gaps = list.filter((c) => !c.compound);
  const compounds = [...new Set(list.map((c) => c.compound).filter(Boolean))];

  // 風險備註（條件式）
  const risks = ['- **STAT 收斂假說**為主軸：多味化合物打在同一組節點，須設計共同讀值（pSTAT3 / pSTAT6）以驗證收斂是否為真。'];
  if (has('細辛')) risks.push('- **細辛**為複方且含 safrole（肝毒性 / 致癌性），in-vivo 須併行毒性監測，並規劃拆解主效單體。');
  if (has('白附子')) risks.push('- **白附子**機制方向不利（促發炎凝集素）＋心臟毒性＋品種身分問題，僅供釐清方向、**不建議推進**。');
  if (gaps.length) risks.push(`- **無對應化合物的靶點項**（${gaps.map((c) => c.patho).join('、')}）本輪以 target validation（單細胞定位 / MR）進行，非化合物實驗。`);
  risks.push('- 天然物的**皮膚組織特異性**須以角質細胞 / 3D 皮膚 / AD 動物模型三層確認，避免跨組織外推。');

  const reportRows = list.map((c, i) =>
    `| ${i + 1} | ${c.hyp} | ${c.patho} | ${c.moa} | ${c.score.toFixed(2)} |`).join('\n');

  const report = `# 研究報告：進入 Wet Lab 前的階段性總結

> 版本：草稿　·　適應症：異位性皮膚炎（AD）　·　介入：由初步假設選取的 ${n} 項假說

## 1. 目的
彙整前面步驟（適應症、致病機轉、作用機轉、初步假設）之結論；本報告依「初步假設」中**使用者選取的 ${n} 項假說**擬定 Wet Lab 驗證範圍與資源申請。

## 2. 選取進入 Wet Lab 之假設
| 優先序 | AD 假說 | 致病機轉節點 | 作用機轉化合物 | 綜合分數 |
|---|---|---|---|---|
${reportRows}

## 3. 選取理由與風險備註
${risks.join('\n')}
`;

  const reqRows = list.map((c, i) =>
    `| ${i + 1} | ${c.moa}｜${c.patho} | ${c.wet.readout} | ${c.wet.model} |`).join('\n');
  const reagentRow = compounds.length
    ? `| 活性化合物 | ${compounds.join('、')} | 各 ≥50 mg |`
    : '| 活性化合物 | （本輪為靶點驗證，無化合物） | — |';
  const needInVivo = list.some((c) => /小鼠|in-vivo|DNCB|動物/.test(c.wet.model));

  const requirements = `# Wet Lab 需求書

> 送簽對象：實驗室主管　·　適應症：AD　·　驗證標的：${n} 項

## 1. 驗證標的（依所選假說）
| # | AD 假說（化合物 × 節點） | 讀值指標 | 模型 |
|---|---|---|---|
${reqRows}

## 2. 實驗設計
- 每組 n≥3，含陰性 / 陽性對照（dupilumab 或 JAK 抑制劑作陽性對照）；劑量 3 點（低 / 中 / 高）。
- in-vitro：角質細胞 / 肥大細胞的 STAT 磷酸化與 alarmin 讀值${needInVivo ? '；in-vivo：DNCB 小鼠 AD 模型病灶與免疫讀值' : ''}。
- 讀值：ELISA、qPCR、Western（pSTAT3 / pSTAT6 / SOCS3）、流式細胞術、免疫組化、共軛焦影像。${needInVivo ? '\n- 含毒性但書之 in-vivo 項目併行毒性監測（肝功能、safrole 暴露）。' : ''}

## 3. 樣本與試劑需求
| 項目 | 規格 | 數量 |
|---|---|---|
${reagentRow}
| 角質細胞 | HaCaT / 原代 NHEK | 3 批 |
| 肥大細胞 | HMC-1（TSLP 可誘導） | 3 批 |
| 3D 皮膚模型 | EpiDerm | 12 片 |${needInVivo ? '\n| 小鼠 AD 模型 | DNCB 誘導 BALB/c | 5 組 × n≥5 |' : ''}
| ELISA kits | TSLP / IL-33 / IL-13 / IL-4 / TARC / IgE | 各 2 盒 |
| 抗體 | p-STAT3 / p-STAT6 / SOCS3 / NF-κB p65 | 各 1 |

## 4. 人力與時程
| 週次 | 里程碑 |
|---|---|
| W1–W2 | 建立細胞 / 3D${needInVivo ? ' / AD 動物' : ''}模型、化合物品管與劑量摸索 |
| W3–W5 | 主實驗（所選 ${n} 項假說${needInVivo ? '，in-vitro + in-vivo' : ''}） |
| W6–W7 | 讀值分析、STAT 收斂驗證 |
| W8 | 結案報告、回饋下一輪假設篩選 |

## 5. 預算摘要
- 化合物、細胞與試劑：約 NT$ ${needInVivo ? '520,000' : '420,000'}
- ${needInVivo ? '動物模型與委外病理 / 影像：約 NT$ 180,000' : '委外定序 / 影像：約 NT$ 120,000'}
`;

  return { report, requirements };
}

// ---- 學術型 IRB 申請書（RWD）----
const IRB_MD = `# 學術型 IRB 申請書

> 依 Wet Lab 篩選結果與 RWD / Digital Twins 分析，申請取得真實世界資料以驗證後續臨床假設

## 1. 申請目的
以 Wet Lab 驗證後的候選假設為基礎，申請學術型 IRB 以取得對應族群之真實世界資料（RWD），用於臨床試驗提案的族群定位與終點評估。

## 2. 資料範圍與來源
| 資料類別 | 來源 | 用途 |
|---|---|---|
| 病患族群 / 診斷 | 醫院 EHR（去識別化） | 定義有效受試族群 |
| 用藥與處置史 | 藥局 / 醫囑 | 現有療法缺口、對照 |
| 檢驗 / 生物標記 | 檢驗系統 | 路徑假設對應指標 |
| 結果 / 追蹤 | 病歷追蹤 | outcome 與終點定義 |

## 3. 目標受試族群
- 依 Digital Twins 模擬之有效族群描述（年齡、分期、生物標記層別）。
- 納入 / 排除條件草擬。

## 4. 隱私、倫理與去識別化
- 所有 RWD 皆去識別化處理，符合 IRB 與個資規範。
- 僅供本研究假設驗證，不作其他用途。

## 5. 預期產出與時程
| 週次 | 里程碑 |
|---|---|
| W1–W2 | 資料申請與擷取 |
| W3–W4 | 族群定位與 Digital Twins 校準 |
| W5–W6 | 臨床試驗提案定稿 |
`;

export const RWD_TEMPLATE = {
  irb: { id: 'irb', title: '學術型 IRB 申請書', md: IRB_MD },
};

// ---- 臨床驗證計畫書（提案，於結果產生前送審）----
const CLINICAL_MD = `# 臨床驗證計畫書

> 依 RWD / Digital Twins 分析之臨床試驗提案擬定驗證計畫，送審核准後執行

## 1. 研究目的與假設
以前一步取得之可驗證路徑假設為基礎，驗證外泌體產品於目標受試族群的藥效、暴露量與安全性。

## 2. 研究設計
| 項目 | 內容 |
|---|---|
| 試驗分期 | 探索性 Phase I/IIa |
| 設計 | 隨機、雙盲、對照 |
| 給藥途徑 / 劑量 | 靜脈注射，設低 / 中 / 高三劑量組 |
| 對照 | 安慰劑對照 |

## 3. 主要 / 次要療效終點
| 類別 | 終點 | 量測時點 |
|---|---|---|
| 主要療效終點 | 目標指標於 24 週之改善率 | 第 24 週 |
| 次要終點 | 生物標記變化、生活品質量表 | 第 12 / 24 週 |
| PKPD | Tmax、t½、AUC、暴露–效應關係 | 給藥後密集採樣 |

## 4. 受試族群（納入 / 排除）
| 納入條件 | 排除條件 |
|---|---|
| 符合目標路徑假設之適應症診斷 | 重大器官功能異常 |
| 年齡 20–70 歲 | 近期使用免疫抑制劑 |
| 簽署受試者同意書 | 已知對試驗藥成分過敏 |

## 5. 統計方法與樣本數
- 主要終點以雙尾檢定（α=0.05、power=0.8）估計樣本數，預估各組 20 人、合計 60 人。
- 主要分析採 ITT，安全性分析採 as-treated。

## 6. 時程與里程碑
| 里程碑 | 預計時程 |
|---|---|
| IRB / 主管機關核准 | T0 |
| 首位受試者收案 (FPI) | T0 + 2 月 |
| 收案完成 (LPI) | T0 + 8 月 |
| 主要終點資料鎖庫 | T0 + 14 月 |

## 7. 倫理與風險管理
- 依 GCP 與 IRB 規範執行；設立獨立資料安全監測委員會 (DSMB)。
- 明確之不良事件通報與試驗中止準則；受試者資料去識別化保存。
`;

export const CLINICAL_TEMPLATE = {
  plan: { id: 'plan', title: '臨床驗證計畫書', md: CLINICAL_MD },
};
