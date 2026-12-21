# ResearchFlow — 中藥研發研究流程平台（前端 Demo）

純前端 Demo（無後端）。示範一條研究從「建立」到「Wet Lab 提案送審」的完整 Human-in-the-loop 流程，
文件內容取自本 repo 內三個真實研究 session 的產出。

技術：原生 HTML / CSS / JavaScript（ES Modules），無框架、無建置步驟；資料存於瀏覽器 localStorage。

---

## 線上 Demo（GitHub Pages）

**<https://pwc-jack.github.io/chinese_med_platform/>**

- 部署方式：Settings → Pages → *Deploy from a branch* → `main` / `(root)`。**push 到 `main` 就會自動重新部署**，約 1–2 分鐘生效；進度看 repo 的 Actions 頁籤（`pages build and deployment`）。
- 無建置步驟：repo 根目錄就是網站本身，hash 路由（`#/kb` 等）在子路徑 `/chinese_med_platform/` 下可直接運作。
- 根目錄的 **`.nojekyll` 不可刪**：`docs/source/` 底下有不少 `_` 開頭的檔（如 `_included.json`、`_ot_cache.json`），
  少了它 GitHub 會先跑 Jekyll，把這些檔整批略過，文件內的來源連結就會 404。
- ⚠ **網站與 repo 都是公開的**。登入只是前端模擬（密碼就寫在下方），任何拿到網址的人都看得到全部研究內容，
  包含 `docs/source/` 的來源檔。不要把不能公開的資料 commit 進來。
- 瀏覽器資料存在 localStorage，以網域為單位：線上版與本機版各自一份，互不影響。

## 本機啟動

因使用原生 ES Modules，**請用簡易靜態伺服器開啟**（直接雙擊 `index.html` 會被瀏覽器 CORS 擋住）。
在 repo 根目錄（`index.html` 所在處）執行：

```bash
python -m http.server 8080        # macOS / Linux 用 python3；或： npx serve -l 8080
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
| **文件式步驟的內容**（適應症探索 / 致病機轉 / 作用機轉） | 改 `20260*/` 下的來源 `.md` 後重跑 `node tools/build_research_docs.mjs && node tools/collect_docs.mjs`（順序不可反，見下方「文件內的來源檔案連結」）。⚠ 產生器目前上鎖，見下方「語料變體」 |
| **某條研究要用哪套語料**（乾癬 / 痤瘡 / 預設） | `js/seed.js` 該筆的 `corpora`；語料本身在 `js/mock/docTemplates.js` 的 `DOC_CORPORA` |
| **化合物探索的內容** | 直接改 `js/mock/compoundDocs.js`（**手寫**，非 build 產物，見該檔檔頭說明） |
| **提案 / 審核文件** | `js/mock/proposalDocs.js`、`js/config/approvalPolicy.js` |
| **角色權限** | `js/config/permissions.js` |
| **整體視覺風格**（色彩 / 圓角 / 陰影） | `styles/tokens.css` |
| **範例資料**（研究、分支、使用者） | `js/seed.js` |

```
index.html
docs/source/       研究文件引用到的來源檔案（原始檔 + 每檔一個 .html 檢視頁）
styles/            tokens.css（設計變數）, main.css（元件樣式）
                   kbGraph.css（知識庫圖譜）, kbAtlas.css（圖冊模式）, login.css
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
  kb/              kbGraph.js（SVG 力導向引擎 + 掛載/領養）, kbGraphView.js（外殼與側欄）,
                   kbForce.js, kbGroups.js, kbHull.js, kbRelational.js,
                   kbAtlas.js（★圖冊模式的渲染器）, kbAtlasModel.js（圖冊的資料推導）
  views/           dashboard, newPipeline, pipelines, pipelineDetail, admin, audit, knowledgeBase
tools/             build_research_docs.mjs（.md → js/mock/*Docs.js）
                   build_kb.mjs（知識卡 → js/mock/kbIndex.js, kbDocs.js）
                   collect_docs.mjs（文件引用的來源檔 → docs/source/, js/mock/docFiles.js）
```

### 知識庫圖譜的模式

`#/kb/graph`（全螢幕）與 `#/kb`（嵌入）右上角可切換。同一份 27 張卡片、四種讀法：

| 模式 | 它主張什麼 | 頁籤 |
|---|---|---|
| **總覽** | 四層卡片全部都是節點，看它們彼此怎麼連 | 隱藏 |
| **群組** | 只有點是節點，線 / 面 / 體 變成把點圈起來的容器 | ✓ |
| **關係** | 不畫容器也不加節點：線還原成邊、面變成節點填色、體變成視角 | 隱藏 |
| **圖冊** | **不是力導向圖 —— 版面本身就是語意** | ✓ |

側欄目前只列群組與圖冊，由 `kbGraph.js` 的 `RAIL_MODES` 控制 —— 把名字加回陣列，
頁籤與對應的側欄區塊就一起回來。總覽與關係兩個 renderer 完整保留：卡片頁那張
沒有側欄的 ego 圖用的就是總覽。

前三種共用同一套 SVG 力導向引擎（`kbGraph.js`），差別只在節點集合與物理參數。
**圖冊是另一個 renderer**（`kbAtlas.js`）：沒有力學、沒有相機、不能縮放。
x 軸永遠是面，所以點站在哪一欄就是它屬於哪個面，不必畫任何一條線；
上方 sticky 的體帶是跨欄橫桿，下方 sticky 的線帶是欄間的弧。
它自己還有三種排法（欄 / 矩陣 / 座標），只改「點在欄內怎麼站」，上下兩條帶完全不用重畫。

力導向圖給的是隨機的自由，圖冊給的是**可重現**的自由 —— 同一份資料每次畫出來都一樣。
矩陣排法的對角線是純粹的分割（只活在一個面裡的卡），對角外就是耦合；
座標排法的 y 綁一個真實欄位（外連度 / 參與線數 / 狀態 / claim 類型），可以問
「哪個面的點外連度普遍偏低？」「wip 集中在哪裡？」

兩個 renderer 靠 `build()` 裡的一行分流，並共用 `scan()` 的領養機制與同一個詳情面板；
instance 只要提供 `{ stage, loop, adopt(), dispose(), action(), setMatch() }` 就能掛上去。
圖冊的資料由 `kbAtlasModel.js` 從 `KB_INDEX` / `KB_DOCS` 推導，**沒有任何硬編內容** ——
點的「本籍面」與「跨面引用」都是 member 邊，靠 frontmatter 宣告在 `parent` 還是
`related_planes` 區分；面的角色與否決權從卡片開頭那句「在系統中的角色」解析。

> 卡片頁（`#/kb/card/*`）的小圖沒有圖冊模式：那裡只有 260px 高又沒有側欄，
> 光是上下兩條帶加欄頭就要 238px。

圖冊的移植來源留在 `docs/reference/Knowledge_TCM_Atlas.html`（可直接雙擊開啟）。
它是一份獨立的淺色版原型，只當視覺對照用，**不要**再去改它 —— 真正在跑的是 `js/kb/kbAtlas.js`。

### 語料變體（corpus）

同一個環節可以有多套語料。致病機轉除了預設的異位性皮膚炎，另有**乾癬**與**痤瘡**兩套真實產出
（`js/mock/psoriasisDocs.js` / `acneDocs.js`，登記在 `docTemplates.js` 的 `DOC_CORPORA`）。
seed 時用 `corpora: { pathogenesis: 'psoriasis' }` 指定，之後就跟著那條研究走。

要知道的三件事：

- **語料的唯一真相是文件自己的 `corpus` 欄位**，不是 pipeline 上的欄位。步驟產出檔清單
  （`STEP_FILES`）、Agent 執行旁白（`TRACES`）都以它查表，`store.js` 的 migrate 也靠它
  決定「整份換掉」時要換成哪一套——否則乾癬的 4 步文件會被換成異位性皮膚炎的 13 步。
- **沒有手寫旁白的語料會自動走 `fallbackTrace`**。注意 `traceFor()` 查不到 key 時回的是
  MoA 的旁白而不是空陣列，所以查表前一定要先問 `hasTrace()`。
- **`tools/build_research_docs.mjs` 目前上鎖**（檔頭有 `throw`）：它的 `SESSIONS` 還沒有
  乾癬 / 痤瘡，也還不認得 `corpus` / `groups` / `base` 三個欄位，重跑會把兩份語料模板與
  `stepFiles.js` 的對應區塊一起抹掉。要恢復自動烘焙，照該檔檔頭的三點補齊後刪掉那個 `throw`。
  `tools/collect_docs.mjs` 不受影響，可以照常重跑。

新增研究時若填了非異位性皮膚炎的適應症，畫面會逐步驟掛一張「本步驟的示範語料以異位性皮膚炎為例」
的提醒；有自己語料的步驟不會掛。這個判斷在 `js/views/pipelineDetail.js` 的 `corpusNote()`。

---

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
