// ============================================================
// 文件內「來源檔案連結」的掃描與路徑正規化 —— 純函式，零 import。
//
// 瀏覽器端（js/lib/docLinks.js）與收集工具（tools/collect_docs.mjs）共用
// 這一份實作。兩邊各寫一份的話，遲早會出現「工具收了 A、執行期找 B」的漂移。
// ============================================================

// 必須與 js/lib/markdown.js 的 inline() 連結規則逐字相同 —— 這是隱性契約：
// 比它寬 → 我們改寫了但它不當連結渲染，畫面上冒出一坨路徑；
// 比它窄 → 它渲染成連結但我們沒改寫，留下 404。改那邊就要同步改這裡。
export const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// 不是檔案引用的目標：外部 URL、站內 hash、協定相對網址
const SKIP_RE = /^(?:https?:|mailto:|tel:|data:|#|\/\/)/i;

// 走訪 md 內所有「會被 markdown.js 渲染成 <a> 的相對連結」。
// map(label, target) 回傳字串 → 取代該連結；回傳 null/undefined → 原樣保留。
//
// 跳過圍欄程式碼與行內碼：切段法同 kbLinks.js 的 linkifyLine —— 以反引號切開後，
// 偶數索引在 code 外、奇數在 code 內。
export function mapDocLinks(md, map) {
  const out = [];
  let fence = false;
  for (const line of String(md ?? '').split('\n')) {
    if (/^\s*```/.test(line)) { fence = !fence; out.push(line); continue; }
    if (fence) { out.push(line); continue; }
    const parts = line.split('`');
    for (let i = 0; i < parts.length; i += 2) {
      LINK_RE.lastIndex = 0;
      parts[i] = parts[i].replace(LINK_RE, (raw, label, target) => {
        if (SKIP_RE.test(target)) return raw;
        return map(label, target) ?? raw;
      });
    }
    out.push(parts.join('`'));
  }
  return out.join('\n');
}

// 'a/b' + '../c/d.md#x' → { rel: 'a/c/d.md', hash: '#x' }
// 解析結果逃出根（'..' 多過層數）回傳 null —— 以 PharmAI_KB/ 為根時不該發生。
export function normalizeTarget(base, target) {
  const raw = String(target ?? '');
  const hashAt = raw.indexOf('#');
  const hash = hashAt >= 0 ? raw.slice(hashAt) : '';
  let path = hashAt >= 0 ? raw.slice(0, hashAt) : raw;

  let decoded = path;
  try { decoded = decodeURIComponent(path); } catch (e) { /* 壞的 %XX：原樣處理 */ }

  // 絕對路徑以根為準，其餘接在 base 之後
  const segs = decoded.startsWith('/')
    ? decoded.slice(1).split('/')
    : String(base ?? '').split('/').concat(decoded.split('/'));

  const stack = [];
  for (const seg of segs) {
    if (seg === '' || seg === '.') continue;   // 連續斜線與 './'（尾斜線也在此被吃掉）
    if (seg === '..') {
      if (!stack.length) return null;          // 逃出根
      stack.pop();
      continue;
    }
    stack.push(seg);
  }
  if (!stack.length) return null;
  return { rel: stack.join('/'), hash };
}

// 逐段 encodeURIComponent 產生可用於 href 的路徑。
// 額外補編 ( ) —— encodeURIComponent 不編這兩個字元，但它們會提前終止
// markdown.js 的 [^)\s]+ 比對，導致連結被截斷。
export function encodePath(rel) {
  return String(rel ?? '').split('/')
    .map((s) => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29'))
    .join('/');
}
