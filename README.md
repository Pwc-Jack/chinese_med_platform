# ExoPlatform — 外泌體 MOA / 適應症研究平台（前端 Demo）

純前端 Demo（無後端）。示範外泌體藥物研發的完整研究流程：
**外泌體資料庫 → 建立 Pipeline → Agent 找 MOA → Agent 找適應症 → 逐層篩選假設（Top 100 → 30 → 10）→ RWD/Digital Twins 臨床提案（Top 5）→ 臨床結果驗證（PKPD / 安全性）**，全程 Human-in-the-loop。

技術：原生 HTML / CSS / JavaScript（ES Modules），無框架、無建置步驟；資料存於瀏覽器 localStorage。

---

## 啟動方式

因使用原生 ES Modules，**請用簡易靜態伺服器開啟**（直接雙擊 `index.html` 會被瀏覽器 CORS 擋住）：

```bash
cd platform_demo
python3 -m http.server 8080        # 或： npx serve -l 8080
```

開啟瀏覽器：<http://localhost:8080>

> 右上角「重置資料」可隨時還原成初始範例資料。

---

## 操作流程（Demo 腳本）

1. **外泌體資料庫**：檢視 / 新增類別與批次（版本、內容物、時間）。
2. **建立 Pipeline**：選一個外泌體類別 → 進入研究流程。
3. **MOA Top K**：按「產生研究計畫」→ 確認 → 逐步核對每個 Step → 產出 Result（文件 / 圖 / 表 / 說明書）。
4. **適應症研究**：同樣的 Human-in-the-loop 流程。
5. **初步假設 Top 100**：交叉「適應症 × MOA」列出假設。
6. **電腦模擬**（可停用）：點「停用此步驟」即直接放行到下一步；啟用則篩到 Top 30。
7. **Wet Lab**：上傳結果 → AI 分析篩到 Top 10。
8. **RWD / Digital Twins**：產出臨床試驗提案 Top 5（路徑假設、對應藥物、有效受試族群）。
9. **臨床結果**：上傳 → 產出 PKPD、生物分佈、藥效、安全性 / 免疫原性報告。

流程進度條上，**已開始的步驟可點擊回顧**其產出。

權限：右上可切換身分（管理員 / 研究員 / 檢視者）。檢視者僅能看，不能執行或修改。

---

## 專案結構與「如何頻繁修改」

| 想改什麼 | 只需編輯 |
|---|---|
| **流程步驟**（新增 / 刪除 / 排序 / 把某步設為可停用） | `js/config/pipelineStages.js` |
| **Agent 產出內容**（Plan、每步結果、Result 文件 / 圖 / 表） | `js/mock/agentOutputs.js` |
| **候選假設清單**（Top 100→30→10 資料） | `js/mock/candidates.js` |
| **適應症候選清單**（A/B/C/C−/D 分級，供擇一） | `js/mock/indicationCandidates.js` |
| **文件式步驟的內容**（適應症 / 致病機轉 / 作用機轉） | 改 `20260*/`​ 下的來源 `.md` 後重跑 `node tools/build_research_docs.mjs` |
| **臨床提案 / PKPD / 安全性報告** | `js/mock/clinical.js` |
| **角色權限** | `js/config/permissions.js` |
| **整體視覺風格**（色彩 / 圓角 / 陰影） | `styles/tokens.css` |
| **範例資料**（外泌體、Pipeline、使用者） | `js/seed.js` |

```
index.html
styles/            tokens.css（設計變數）, main.css（元件樣式）
js/
  app.js           進入點：事件委派 + 渲染
  store.js         狀態 + localStorage + 訂閱
  router.js        hash 路由
  seed.js          初始範例資料
  dom.js           工具（圖示 / 格式化 / action 註冊）
  config/          pipelineStages.js（★流程定義）, permissions.js
  mock/            agentOutputs.js, candidates.js, clinical.js
  components/      shell, steps, hitlStage, uploader, modal, toast
  views/           dashboard, exosomeDb, exosomeCategory, newPipeline, pipelines, pipelineDetail, admin
```

### 接真實 LLM

目前 Agent 產出為前端模擬（`setTimeout` + `js/mock/*`）。要接真模型時，改 `js/views/pipelineDetail.js` 內 `runStep` / `gen-plan` 等動作裡的 `sim(...)` 呼叫，替換為對後端 / API 的 `fetch`，並把回傳內容寫入對應的 stage 狀態即可，UI 無需改動。

### 新增 / 移除一個流程步驟

編輯 `js/config/pipelineStages.js` 的 `STAGES` 陣列即可。每個步驟的 `type` 決定渲染方式：
`hitl`（計畫→逐步核對→Result）、`filter`（讀入→篩選→縮量）、`proposal`（臨床提案）、`report`（上傳→報告）。
把某步加上 `optional: true`，UI 就會出現「停用此步驟」按鈕，可隨時拔掉並自動接續前後步驟。
