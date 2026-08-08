// ============================================================
// 研究文件內「來源檔案連結」的處理
//
// 與 kbLinks.js 同一套做法：做「前處理」而非後處理 —— 在進 renderMarkdown 之前
// 把 [文字](step1_plan.md) 改寫成 [文字](docs/source/…/step1_plan.md.html)，
// 既有的 renderMarkdown 連結規則就會全部接手。
//
// js/lib/markdown.js 完全不動 —— 它的 inline() 用字面控制位元組當 inline code
// 的佔位符，任何編輯都有撞壞渲染的風險。
//
// 收不到的檔案不留 404 連結，直接降級成非連結的 ⚠ 標記：斷鏈是功能而非錯誤，
// 跟 kbLinks 的「（未建卡）」同一個慣例。
// ============================================================
import { renderMarkdown } from './markdown.js';
import { mapDocLinks, normalizeTarget, encodePath } from './docPath.js';
import { DOC_SOURCE_BASE, DOCS_SERVE_ROOT } from '../config/docSources.js';
import { DOC_FILES } from '../mock/docFiles.js';

const FILES = DOC_FILES.files || {};
const DIRS = DOC_FILES.dirs || {};
const ALIASES = DOC_FILES.aliases || {};

// 連結指向產生的 .html 檢視頁而非原始檔：靜態伺服器對 .md 多半不帶 charset，
// 直接開原始檔中文會變亂碼，.bib/.canvas 更會被當成二進位直接下載。
// 檢視頁自帶 <meta charset> 並附「下載原始檔」。
export function resolveDocHref(base, target) {
  if (!base) return null;
  const n = normalizeTarget(base, target);
  if (!n) return null;                                   // 逃出根
  const rel = ALIASES[n.rel] || n.rel;
  if (FILES[rel]) return `${DOCS_SERVE_ROOT}/${encodePath(rel)}.html${n.hash}`;
  if (DIRS[rel]) return `${DOCS_SERVE_ROOT}/${encodePath(rel)}/index.html`;
  return null;                                            // 未收錄
}

export function linkifyDocFiles(md, base) {
  if (!base) return String(md ?? '');                     // 手寫模板：零引用，直接放行
  return mapDocLinks(md, (label, target) => {
    const href = resolveDocHref(base, target);
    return href ? `[${label}](${href})` : `⚠ ${label}（未收錄）`;
  });
}

// renderMarkdown 對每個連結無條件加 target="_blank" —— 對來源檔案正是要的效果
// （新分頁開啟），所以不需要 kbLinks 那個 stripSelfTargets 後處理。
//
// base 以文件自己帶的為準，DOC_SOURCE_BASE 只是後備：同一個環節的文件不一定同源
// （作用機轉就橫跨白芷 POC 與七白散正式兩個 session），拿環節層級的 base 去解會解錯。
export function renderDocMd(md, anchor, store, base = null) {
  return renderMarkdown(linkifyDocFiles(md, base || DOC_SOURCE_BASE[store] || null), anchor);
}
