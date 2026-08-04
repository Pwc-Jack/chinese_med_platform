# ResearchFlow — 中藥研發研究流程平台（前端 Demo）

純前端 Demo（無後端）。示範一條研究從「建立」到「Wet Lab 提案送審」的完整 Human-in-the-loop 流程，
文件內容取自本 repo 內三個真實研究 session 的產出。

技術：原生 HTML / CSS / JavaScript（ES Modules），無框架、無建置步驟；資料存於瀏覽器 localStorage。

---

## 啟動方式

因使用原生 ES Modules，**請用簡易靜態伺服器開啟**（直接雙擊 `index.html` 會被瀏覽器 CORS 擋住）：

```bash
cd platform_demo_generic
python3 -m http.server 8080        # 或： npx serve -l 8080
```

開啟瀏覽器：<http://localhost:8080>

> 右上角「重置為範例資料」可隨時還原成初始範例資料。

---

## 登入

開啟後會先擋在登入畫面，登入後才進得了平台。**這是前端模擬**：沒有後端、沒有加密，
帳號來源就是系統管理裡的使用者清單，密碼一律是 `demo1234`（登入頁點使用者卡片即可自動帶入）。

| 帳號 | 角色 |
|---|---|
| `sam.liao.dev@gmail.com` | 系統管理員 |
| `chen@research.io` | 研究員 |
| `wang@research.io` | 研究員 |
| `lin@research.io` | 檢視者 |

- 勾「記住我」存 `localStorage`（關掉瀏覽器仍在），不勾則存 `sessionStorage`（關掉分頁就要重登）。
- 頂部列的「切換使用者」是 demo 用的快速換身分（不需密碼），換完 session 也跟著換，重新整理仍是新身分。
- 在系統管理停用某個帳號，該帳號的 session 立即失效，下次重繪就會被踢回登入頁。
- 登入狀態與研究資料分開存：登出不會清掉研究資料，「重置為範例資料」也不會把你登出。

---

## 三種研究情境

建立研究時要先選情境。三者的差別**不只在步驟順序，更在使用者手上已知什麼**——
已知的東西不同，能問的問題就不同，流程也就不同。

| 情境 | 你已知 | 你想得到 | 流程 |
|---|---|---|---|
| **A 化合物 → 適應症** | 配方 / 化合物 | 候選適應症清單（藥物再定位） | 研究標的 › **適應症探索** › 致病機轉 › 作用機轉 › 初步假設 › Wet Lab 提案 |
| **B 適應症 → 化合物** | 要治療的適應症 | 候選化合物 / 配方組合 | 研究標的 › **致病機轉** › **化合物探索** › 作用機轉 › 初步假設 › Wet Lab 提案 |
| **C 化合物＋適應症 → 機轉** | 兩者皆已知 | 致病機轉 × 作用機轉的交叉定位 | 研究標的 › 致病機轉 › 作用機轉 › 初步假設 › Wet Lab 提案 |

順序不同是有原因的：

- **A** 得先反推出適應症，才有對象可以研究致病機轉，所以探索排在第二步。
- **B** 得先跑致病機轉建立靶點空間，才有東西可以反查化合物，所以探索排在第三步。
- **C** 兩端都已定案，**沒有探索步驟**，只有 5 步；交付物就是機轉層的交叉定位本身。

分支（branch）一律沿用母研究的情境，不可變更。

---

## 操作流程（Demo 腳本）

1. **建立研究**：選研究情境 → 填研究名稱與角色 → 建立並開始（自動產生第一條分支）。
2. **研究標的設定**：依情境填 1–2 個欄位（化合物 / 適應症）。這一步就是「你已知什麼」的落地。
3. **探索步驟**（僅 A / B）：給 Agent 研究指示（選填）→ 產生研究計畫 → 確認 → 逐步執行 →
   最後從**分級候選清單**選定（適應症為單選、化合物為**複選**，含配方組合）。
4. **致病機轉 / 作用機轉**：同樣的 Human-in-the-loop 文件式流程，內容可就地編輯並寫入審計紀錄。
5. **初步假設**：交叉「致病機轉 × 作用機轉」列出可檢驗假設，勾選要納入提案的項目。
6. **Wet Lab 提案與審核**：產出報告與需求書 → 送審 → 依審核政策由「專案負責人 → 實驗室主管」核准。

流程進度條上，**已開始的步驟可點擊回顧**其產出。
任一環節都可**開分支**重跑：選定環節之前繼承為已完成，之後清空重跑。
修改已確認執行的 Plan 不會就地覆蓋，而是引導你開新分支。

權限：右上可切換身分（管理員 / 研究員 / 檢視者）。檢視者僅能看，不能執行或修改。

---

## 專案結構與「如何頻繁修改」

| 想改什麼 | 只需編輯 |
|---|---|
| **研究情境**（新增情境、改步驟順序 / 長度 / 文案） | `js/config/pipelineStages.js` 的 `SCENARIOS` 與 `DEF` |
| **Agent 思考軌跡**（黑框終端的 CoT 內容） | `js/mock/agentTraces.js` |
| **候選假設清單**（初步假設那張表） | `js/mock/candidates.js` |
| **適應症候選清單**（A/B/C/C−/D 分級，單選） | `js/mock/indicationCandidates.js` |
| **化合物候選清單**（含配方組合，複選） | `js/mock/compoundCandidates.js` |
| **文件式步驟的內容**（適應症探索 / 致病機轉 / 作用機轉） | 改 `20260*/` 下的來源 `.md` 後重跑 `node tools/build_research_docs.mjs && node tools/collect_docs.mjs`（順序不可反，見下方「文件內的來源檔案連結」） |
| **化合物探索的內容** | 直接改 `js/mock/compoundDocs.js`（**手寫**，非 build 產物，見該檔檔頭說明） |
| **提案 / 審核文件** | `js/mock/proposalDocs.js`、`js/config/approvalPolicy.js` |
| **角色權限** | `js/config/permissions.js` |
| **整體視覺風格**（色彩 / 圓角 / 陰影） | `styles/tokens.css` |
| **範例資料**（研究、分支、使用者） | `js/seed.js` |

```
index.html
docs/source/       研究文件引用到的來源檔案（原始檔 + 每檔一個 .html 檢視頁）
styles/            tokens.css（設計變數）, main.css（元件樣式）
js/
  app.js           進入點：事件委派 + 渲染
  store.js         狀態 + localStorage + 遷移守衛 + 訂閱
  router.js        hash 路由
  seed.js          初始範例資料（三種情境各有種子）
  dom.js           工具（圖示 / 格式化 / action 註冊）
  config/          pipelineStages.js（★情境與流程定義）, branch.js, permissions.js, approvalPolicy.js, docSources.js
  lib/             markdown.js, docPath.js, docLinks.js, kbLinks.js, kbQuery.js, diff.js
  mock/            agentTraces, candidates, indicationCandidates, compoundCandidates,
                   indicationDocs / compoundDocs / pathogenesisDocs / chineseMoaDocs, proposalDocs, clinical
  components/      shell, steps, miniProgress, docStage, docEditor, approvalStage,
                   indicationPicker, compoundPicker, pickerParts, agentConsole, branchModal, modal, toast
  views/           dashboard, newPipeline, pipelines, pipelineDetail, admin, audit
tools/             build_research_docs.mjs（.md → js/mock/*Docs.js）
                   build_kb.mjs（知識卡 → js/mock/kbIndex.js, kbDocs.js）
                   collect_docs.mjs（文件引用的來源檔 → docs/source/, js/mock/docFiles.js）
```

### 文件內的來源檔案連結

研究文件（PLAN / 中間步驟 / Paper Outline）內文引用了大量來源檔案，例如
`[step2_target_space.md §3](step2_target_space.md)`。這些連結指向 `docs/source/` 下產生的
**HTML 檢視頁**，點擊在新分頁開啟：`.md` 以排版後的閱讀格式呈現（沿用 app 的 markdown
引擎與樣式，標題／表格／程式碼區塊都有格式），右上角可切換「原始碼」或下載原始檔；
其餘型別維持等寬原文。檢視頁之間的內部連結也接通了，可以一層層點進去看。

```bash
node tools/collect_docs.mjs           # 掃描文件 → 收檔 → 產生檢視頁與 manifest
node tools/collect_docs.mjs --check   # 只驗證：每個連結都指到真的存在的檔案
node tools/collect_docs.mjs --prune   # 一併清掉不再被引用的孤兒檔
```

幾個要知道的點：

- 連結**指向檢視頁而非原始檔**，是因為 `python3 -m http.server` 送 `text/markdown` 不帶
  charset，直接開 `.md` 中文會整片亂碼；`.bib` / `.canvas` 更會被當二進位直接下載。
- 解析基準在 `js/config/docSources.js`（哪個文件模板對應哪個來源 session 資料夾）。
- 收不到的檔案不會留 404 連結，會降級成「⚠ 檔名（未收錄）」純文字。
- 收集工具需要 `PharmAI_KB/`（被 `.gitignore` 排除）；只是要跑 demo 的話不需要執行它，
  `docs/source/` 已經在版控裡。
- **與 `build_research_docs.mjs` 有先後相依**：改了來源 `.md` 要先重烘焙內容、再收檔案，
  反過來跑會漏收新增的引用。

### 資料模型要點

- `state.pipelines` 是**扁平陣列，每個物件＝一條分支**；同研究的分支共用 `researchId`。
- 每條分支有 `scenarioKey`，決定它的 `stages` 陣列長度與順序。
- 因為三種情境的步驟數不同，**渲染時一律迭代 `pipeline.stages`，用 `stageCfgAt(pipeline, i)` 查 config**，
  不要迭代情境定義陣列再用索引去對——那會在 5 步 / 6 步混用時多畫或讀到 `undefined`。
- `stageConfig(key)` / `stageByStore(store)` 是全域查表，與位置無關，可安全使用。

### 新增 / 移除一個流程步驟

編輯 `js/config/pipelineStages.js`：先在 `DEF` 加一份 stage 定義（**key 必須全域唯一**），
再把它的 key 放進某個情境的 `stageKeys`。每個步驟的 `type` 決定渲染方式：

`scope`（依 `fields` 填 1–2 個研究標的欄位）、`discovery`（docstage + 候選清單，由 `pickerKind` 決定 picker）、
`docstage`（計畫 → 確認 → 逐步執行 → Result）、`filter`（讀入 → 篩選 → 縮量）、
`approval`（提案 → 送審 → 核准）、`analysis`（上傳 → 分析產出）。

> ⚠️ 新增 `filter` 型別的步驟時，**必須同步在 `js/mock/candidates.js` 補 `FILTER_VIEW[key]`、
> 在 `js/mock/agentTraces.js` 補 `TRACES[key]`**——這兩處的查表沒有 guard，漏補就是當場白畫面。
> 這也是為什麼三個情境的「初步假設」共用同一個 `hypothesis` key、只用 `overrides` 換文案。

改動 `SCENARIOS` 後不需要清 localStorage：`store.js` 的 `migrate()` 會偵測
「stage 陣列與情境定義不符」並依 key 重建，保留已跑過的狀態。

### 接真實 LLM

目前 Agent 產出為前端模擬（`setTimeout` 串流 + `js/mock/*`）。要接真模型時，改
`js/components/docStage.js` 的 `runStep` / `doc-gen-plan` 與 `js/views/pipelineDetail.js` 的 `runStage`，
把 `streamConsole(...)` 換成對後端 / API 的串流（SSE 或逐 token），並把回傳內容寫入對應的 stage 狀態即可，UI 無需改動。
