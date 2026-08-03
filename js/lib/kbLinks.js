// ============================================================
// 知識庫的 wikilink 處理
//
// 做「前處理」而非後處理：在 markdown 階段把 [[Target|alias]] 改寫成
// [alias](#/kb/card/Target)，既有的 renderMarkdown 連結規則就會全部接手。
// 後處理 HTML 需要重新解析，且可能改到 <code>/<pre> 內的文字。
//
// js/lib/markdown.js 完全不動 —— 它的 inline() 用字面控制位元組當 inline code
// 的佔位符，任何編輯都有撞壞渲染的風險。
// ============================================================
import { renderMarkdown } from './markdown.js';
import { KB_INDEX } from '../mock/kbIndex.js';

const RESOLVE = KB_INDEX.resolve || {};
const WIKI_RE = /\[\[([^\]|#\n]+?)(?:#([^\]|\n]+?))?(?:\|([^\]\n]+?))?\]\]/g;

export function cardHref(id) {
  return `#/kb/card/${encodeURIComponent(id)}`;
}

export function resolveWiki(target) {
  const t = String(target || '').trim();
  if (t in RESOLVE) return RESOLVE[t];
  return null;
}

// 把一行裡的 wikilink 改寫成 markdown 連結；不碰 inline code 內的內容
function linkifyLine(line) {
  // 以反引號切段，偶數索引在 code 外、奇數在 code 內
  const parts = line.split('`');
  for (let i = 0; i < parts.length; i += 2) {
    WIKI_RE.lastIndex = 0;
    parts[i] = parts[i].replace(WIKI_RE, (raw, target, _anchor, alias) => {
      const id = resolveWiki(target);
      const label = (alias || target).trim();
      if (!id) {
        // 斷鏈變成功能而非錯誤：指向健康度說明，並標明目標卡尚未建立
        return `[⚠ ${label}（未建卡）](#/kb)`;
      }
      return `[${label}](${cardHref(id)})`;
    });
  }
  return parts.join('`');
}

export function linkifyWikilinks(md) {
  const out = [];
  let fence = false;
  for (const line of String(md ?? '').split('\n')) {
    if (/^\s*```/.test(line)) { fence = !fence; out.push(line); continue; }
    out.push(fence ? line : linkifyLine(line));
  }
  return out.join('\n');
}

// markdown.js 的 inline() 對每個連結無條件加 target="_blank"，會讓站內連結開新分頁。
// 唯一的窄後處理：只碰 #/ 開頭的 href，外部連結保留 _blank。
function stripSelfTargets(html) {
  return html.replace(
    /<a href="(#\/[^"]*)" target="_blank" rel="noreferrer">/g,
    '<a href="$1" class="kb-link">'
  );
}

export function renderCardMd(md, idPrefix) {
  return stripSelfTargets(renderMarkdown(linkifyWikilinks(md), idPrefix));
}
