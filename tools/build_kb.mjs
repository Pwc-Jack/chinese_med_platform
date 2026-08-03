// ============================================================
// 由 PharmAI_KB/Knowledge_TCM/ 的點線面體知識卡烘焙出知識庫資料：
//   js/mock/kbIndex.js  ← 卡片 metadata + 關係邊 + 反向連結 + facet + 健康度
//   js/mock/kbDocs.js   ← 每張卡切好的段落 markdown
// 內容改了就重跑：node tools/build_kb.mjs
//
// 專案零依賴，故 frontmatter 為手刻解析（不引入 YAML 套件）。
// ============================================================
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TREE_DIR = join(ROOT, 'PharmAI_KB', 'Knowledge_TCM');
const TREE = { slug: 'tcm', label: '中醫藥 MoA', dir: 'Knowledge_TCM' };

// ---------- 檔案走訪 ----------
function walk(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

// ---------- frontmatter 解析 ----------
// 值可能是：inline list `[a, "b c"]`、block list（下方 `  - x`）、純量、空。
// 且值後面常帶 ` # 註解`，而註解符號可能出現在引號內，故需 quote-aware。
function stripTrailingComment(v) {
  const s = v.trim();
  if (!s) return s;
  const q = s[0];
  if (q === '"' || q === "'") {
    const end = s.indexOf(q, 1);
    if (end > 0) return s.slice(0, end + 1);
    return s;
  }
  return s.replace(/\s+#.*$/, '').trim();
}

function unquote(v) {
  const s = String(v).trim();
  if (s.length >= 2 && (s[0] === '"' || s[0] === "'") && s[s.length - 1] === s[0]) {
    return s.slice(1, -1);
  }
  return s;
}

// 逐字元掃描 inline list，追蹤引號狀態 —— 不可用 split(',')，引號內若有逗號會靜默汙染 facet
function parseInlineList(v) {
  const s = v.trim().replace(/^\[/, '');
  const items = [];
  let cur = '', q = null, depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === q) q = null; cur += c; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '[') { depth++; cur += c; continue; }
    if (c === ']') { if (depth === 0) break; depth--; cur += c; continue; }
    if (c === ',' && depth === 0) { items.push(cur); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) items.push(cur);
  return items.map((x) => unquote(stripTrailingComment(x))).filter(Boolean);
}

function parseFrontmatter(fmText) {
  const out = {};
  const lines = fmText.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (/^\s*#/.test(line)) continue;              // `# === 三層 Tag ===` 分隔註解
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
    if (!m) continue;                               // block list 續行由下方吃掉
    const key = m[1];
    const raw = m[2];
    if (raw.trim() === '') {
      // 向前看：block list？
      const items = [];
      let j = i + 1;
      for (; j < lines.length; j++) {
        const bm = lines[j].match(/^\s+-\s+(.*)$/);
        if (!bm) {
          if (lines[j].trim() === '' || /^\s*#/.test(lines[j])) continue;
          break;
        }
        items.push(unquote(stripTrailingComment(bm[1])));
      }
      i = j - 1;
      out[key] = items.length ? items : '';
    } else if (raw.trim().startsWith('[')) {
      out[key] = parseInlineList(raw);
    } else {
      out[key] = unquote(stripTrailingComment(raw));
    }
  }
  return out;
}

// 欄位取值成陣列（parent 是純量或空、related_body 三種形態都可能）
const A = (v) => (Array.isArray(v) ? v : v ? [v] : []);

// ---------- 段落切分 ----------
const POINT_KEYS = [
  ['來源', 'source'],
  ['目的', 'purpose'],
  ['核心主張', 'claim'],
  ['方法', 'method'],
  ['發現', 'findings'],
  ['啟發', 'inspiration'],
  ['相關', 'related'],
];
export const POINT_ORDER = POINT_KEYS.map(([, k]) => k);

function sectionKeyFor(type, title, seq) {
  if (type === 'point') {
    for (const [zh, key] of POINT_KEYS) if (title.startsWith(zh)) return key;
    return null;
  }
  if (type === 'plane' || type === 'body') {
    const m = title.match(/^(?:Q)?([1-7])[.\s、]/);   // TCM 用 `Q1.`，B99 用 `1.`
    if (m) return `q${m[1]}`;
    return null;
  }
  return `sec-${seq}`;                                 // line：不硬套結構，保留原標題順序
}

function sliceCard(body, type) {
  const lines = body.split('\n');
  let h1 = '';
  const leadLines = [];
  const sections = [];
  let cur = null;
  let fence = false;
  let seq = 0;
  let extra = 0;
  for (const line of lines) {
    if (/^\s*```/.test(line)) fence = !fence;
    if (!fence && !h1) {
      const hm = line.match(/^#\s+(.*)$/);
      if (hm) { h1 = hm[1].trim(); continue; }
    }
    const hm2 = !fence && line.match(/^##\s+(.*)$/);
    if (hm2) {
      const title = hm2[1].trim();
      seq += 1;
      let key = sectionKeyFor(type, title, seq);
      if (!key) key = `extra-${++extra}`;
      cur = { key, title, md: [] };
      sections.push(cur);
      continue;
    }
    if (cur) cur.md.push(line);
    else if (h1) leadLines.push(line);
  }
  return {
    h1,
    lead: leadLines.join('\n').trim(),
    sections: sections.map((s) => ({ key: s.key, title: s.title, md: s.md.join('\n').trim() })),
  };
}

// ---------- wikilink ----------
const WIKI_RE = /\[\[([^\]|#\n]+?)(?:#([^\]|\n]+?))?(?:\|([^\]\n]+?))?\]\]/g;

// 掃描時略過圍欄區塊與 inline code（README 把 [[wikilink]] 當字面例子寫）
function scanWikilinks(md) {
  const found = [];
  let fence = false;
  for (const line of String(md ?? '').split('\n')) {
    if (/^\s*```/.test(line)) { fence = !fence; continue; }
    if (fence) continue;
    const bare = line.replace(/`[^`]*`/g, (s) => ' '.repeat(s.length));
    let m;
    WIKI_RE.lastIndex = 0;
    while ((m = WIKI_RE.exec(bare))) found.push(m[1].trim());
  }
  return found;
}

// ---------- 主流程 ----------
const files = walk(TREE_DIR);
const cards = [];
const docs = {};
const treeDocs = {};
let skipped = 0;

for (const full of files) {
  const rel = relative(ROOT, full).split(sep).join('/');
  const raw = readFileSync(full, 'utf8');

  // 建置期斷言：控制字元會撞壞 js/lib/markdown.js 的 inline() 佔位符
  const bad = raw.match(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/);
  if (bad) throw new Error(`${rel} 含控制字元 U+${bad[0].charCodeAt(0).toString(16).padStart(4, '0')}，會撞壞 markdown 渲染`);

  const fmm = raw.match(/^﻿?---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const base = full.split(sep).pop().replace(/\.md$/, '');

  const isReadme = base === 'README' || base === '_README';
  const inLines = full.includes(`${sep}20-Lines${sep}`);

  if (!fmm) {
    // 無 frontmatter：README 之類的導讀文件
    if (isReadme && inLines) treeDocs.linesReadmeMd = raw.trim();
    else if (isReadme) treeDocs.readmeMd = raw.trim();
    continue;
  }

  const fm = parseFrontmatter(fmm[1]);
  const type = fm.type || '';

  if (!fm.id) {
    if (type === 'meta') treeDocs.metaMd = fmm[2].trim();
    else if (isReadme && inLines) treeDocs.linesReadmeMd = fmm[2].trim();
    else if (isReadme) treeDocs.readmeMd = fmm[2].trim();
    continue;
  }
  if (!['point', 'line', 'plane', 'body'].includes(type)) {
    skipped++;
    console.log(`  · 略過 ${rel}（type: ${type || '未指定'}，不在點線面體四層內）`);
    continue;
  }

  const sliced = sliceCard(fmm[2], type);
  const id = fm.id;

  // frontmatter 的字串值裡也有 wikilink（feedback_loops 的引號字串內）
  const fmText = Object.values(fm).flatMap((v) => A(v)).join('\n');

  cards.push({
    id,
    type,
    path: rel,
    h1: sliced.h1 || fm.name || id,
    name: fm.name || '',
    description: fm.description || '',
    status: fm.status || '',
    created: fm.created || '',
    updated: fm.updated || '',
    tags: A(fm.tags),
    asjc: A(fm.asjc),
    asjc_label: A(fm.asjc_label),
    cpc: A(fm.cpc),
    cpc_label: A(fm.cpc_label),
    domain: A(fm.domain),
    field: A(fm.field),
    // point
    source: fm.source || '',
    year: fm.year || '',
    claim_type: fm.claim_type || '',
    // line
    relation_type: fm.relation_type || '',
    endpoints: A(fm.endpoints),
    debate_status: fm.debate_status || '',
    resolution: fm.resolution || '',
    // body
    body_role: fm.body_role || '',
    modules: A(fm.modules),
    feedbackLoops: A(fm.feedback_loops),
    // 原始關係欄位（下一步正規化成邊後即丟棄）
    _parent: A(fm.parent),
    _parts: A(fm.parts),
    _depends_on: A(fm.depends_on),
    _caused_by: A(fm.caused_by),
    _causes: A(fm.causes),
    _related_lines: A(fm.related_lines),
    _related_planes: A(fm.related_planes),
    _related_body: A(fm.related_body),
    _adjacent_planes: A(fm.adjacent_planes),
    _member_points: A(fm.member_points),
    _wikiTargets: [...scanWikilinks(sliced.lead), ...sliced.sections.flatMap((s) => scanWikilinks(s.md))],
    _wikiBySection: sliced.sections.map((s) => ({ key: s.key, targets: scanWikilinks(s.md) })),
    _wikiFm: scanWikilinks(fmText),
    sectionKeys: sliced.sections.map((s) => ({ key: s.key, title: s.title })),
  });

  docs[id] = { lead: sliced.lead, sections: sliced.sections };
}

const byId = new Map(cards.map((c) => [c.id, c]));

// ---------- wikilink 解析表 ----------
// 解析順序：完整 id → 同樹內前綴比對（[[A01]] → A01_…）→ null
const resolve = {};
const ambiguous = [];
function resolveTarget(t) {
  if (byId.has(t)) return t;
  const hits = cards.filter((c) => c.id.startsWith(`${t}_`));
  if (hits.length === 1) return hits[0].id;
  if (hits.length > 1) { ambiguous.push({ target: t, candidates: hits.map((h) => h.id) }); return null; }
  return null;
}
for (const c of cards) {
  for (const t of [...c._wikiTargets, ...c._wikiFm]) {
    if (!(t in resolve)) resolve[t] = resolveTarget(t);
  }
}

// ---------- 邊正規化 ----------
const edgeMap = new Map();
function addEdge(rel, from, to, dir, field, declared) {
  if (!from || !to || from === to) return;
  if (!byId.has(from) || !byId.has(to)) return;
  const key = dir === '--'
    ? `${rel}|${[from, to].sort().join('|')}`
    : `${rel}|${from}|${to}`;
  let e = edgeMap.get(key);
  if (!e) {
    e = { rel, from, to, dir, fields: [], sym: false, _sides: new Set() };
    edgeMap.set(key, e);
  }
  if (!e.fields.includes(field)) e.fields.push(field);
  e._sides.add(declared);
}

for (const c of cards) {
  // 因果：causes（因→果）與 caused_by（果→因）折疊成同一條 因→果
  for (const t of c._causes) addEdge('causal', c.id, t, '->', 'causes', 'fwd');
  for (const t of c._caused_by) addEdge('causal', t, c.id, '->', 'caused_by', 'rev');
  // 依賴：無反向欄位，永不判定不對稱
  for (const t of c._depends_on) addEdge('depends', c.id, t, '->', 'depends_on', 'fwd');
  // 層級 / 成員：parent 指向面 → member（面→點）；指向點 → hierarchy（親→子）
  for (const t of c._parent) {
    const tgt = byId.get(t);
    if (tgt && tgt.type === 'plane') addEdge('member', t, c.id, '->', 'parent', 'rev');
    else addEdge('hierarchy', t, c.id, '->', 'parent', 'rev');
  }
  for (const t of c._parts) addEdge('hierarchy', c.id, t, '->', 'parts', 'fwd');
  // 線的端點
  if (c.type === 'line') for (const t of c.endpoints) addEdge('endpoint', c.id, t, '->', 'endpoints', 'fwd');
  // 體的模組
  if (c.type === 'body') for (const t of c.modules) addEdge('module', c.id, t, '->', 'modules', 'fwd');
  // 面的成員（TCM 的面沒有 member_points，靠點的 parent / related_planes 反推）
  if (c.type === 'plane') for (const t of c._member_points) addEdge('member', c.id, t, '->', 'member_points', 'fwd');
  if (c.type === 'point') for (const t of c._related_planes) addEdge('member', t, c.id, '->', 'related_planes', 'rev');
  // 相鄰面（無向）
  for (const t of c._adjacent_planes) addEdge('adjacent', c.id, t, '--', 'adjacent_planes', 'fwd');
}

// related_* 大量重述結構邊，去重後才不會把圖糊掉
const structural = new Set();
for (const e of edgeMap.values()) {
  if (e.rel === 'related') continue;
  structural.add([e.from, e.to].sort().join('|'));
}
for (const c of cards) {
  const rel = [
    ...c._related_lines.map((t) => ['related_lines', t]),
    ...c._related_planes.map((t) => ['related_planes', t]),
    ...c._related_body.map((t) => ['related_body', t]),
  ];
  for (const [field, t] of rel) {
    if (structural.has([c.id, t].sort().join('|'))) continue;
    addEdge('related', c.id, t, '--', field, 'fwd');
  }
}

const edges = [...edgeMap.values()].map((e) => ({
  rel: e.rel,
  from: e.from,
  to: e.to,
  dir: e.dir,
  fields: e.fields,
  // 只有具備反向欄位的關係型別才談對稱性
  sym: (e.rel === 'causal' || e.rel === 'hierarchy' || e.rel === 'related')
    ? e._sides.size > 1
    : true,
}));

// ---------- 內文提及（wikilink）----------
const mentionMap = new Map();
for (const c of cards) {
  for (const sec of c._wikiBySection) {
    for (const t of sec.targets) {
      const to = resolve[t];
      if (!to || to === c.id) continue;
      const key = `${c.id}|${to}`;
      let m = mentionMap.get(key);
      if (!m) { m = { from: c.id, to, count: 0, sections: [] }; mentionMap.set(key, m); }
      m.count += 1;
      if (!m.sections.includes(sec.key)) m.sections.push(sec.key);
    }
  }
}
const mentions = [...mentionMap.values()];

// 反向連結不烘焙 —— 它完全由 edges + mentions 決定，執行期推導（js/lib/kbQuery.js
// 的 backlinksOf）既省 50 KB，也保證它不可能與邊的資料漂移。

// ---------- 度數 ----------
const outDeg = new Map(); const inDeg = new Map();
for (const c of cards) { outDeg.set(c.id, 0); inDeg.set(c.id, 0); }
for (const e of edges) {
  outDeg.set(e.from, outDeg.get(e.from) + 1);
  inDeg.set(e.to, inDeg.get(e.to) + 1);
  if (e.dir === '--') { outDeg.set(e.to, outDeg.get(e.to) + 1); inDeg.set(e.from, inDeg.get(e.from) + 1); }
}

// ---------- 面的成員 / 相鄰（推導）----------
for (const c of cards) {
  if (c.type === 'plane') {
    c.memberPoints = edges.filter((e) => e.rel === 'member' && e.from === c.id).map((e) => e.to);
    // TCM 的面沒有 adjacent_planes 欄位 —— 面與面的相鄰關係實際宣告在 related_planes 裡，
    // 故兩個來源都收（adjacent 明宣告優先，related 的面—面邊補上）。
    c.adjacentPlanes = [...new Set(edges
      .filter((e) => (e.rel === 'adjacent' || e.rel === 'related')
        && (e.from === c.id || e.to === c.id))
      .map((e) => (e.from === c.id ? e.to : e.from))
      .filter((t) => (byId.get(t) || {}).type === 'plane'))];
  }
  c.outDeg = outDeg.get(c.id);
  c.inDeg = inDeg.get(c.id);
}

// ---------- facet ----------
function facet(field) {
  const m = new Map();
  for (const c of cards) for (const v of A(c[field])) m.set(v, (m.get(v) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
}
function facetScalar(field) {
  const m = new Map();
  for (const c of cards) { const v = c[field]; if (v) m.set(v, (m.get(v) || 0) + 1); }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
}
const facets = {
  tags: facet('tags'),
  asjc_label: facet('asjc_label'),
  cpc_label: facet('cpc_label'),
  domain: facet('domain'),
  field: facet('field'),
  claim_type: facetScalar('claim_type'),
  status: facetScalar('status'),
  relation_type: facetScalar('relation_type'),
};

// ---------- 健康度 ----------
const issues = [];
for (const c of cards) {
  for (const t of new Set([...c._wikiTargets, ...c._wikiFm])) {
    if (!resolve[t]) issues.push({ kind: 'broken-wikilink', severity: 'warn', card: c.id, target: t, note: '目標卡尚未建立' });
  }
}
for (const a of ambiguous) {
  issues.push({ kind: 'ambiguous-wikilink', severity: 'warn', card: '', target: a.target, note: `多個候選：${a.candidates.join(', ')}` });
}
for (const e of edges) {
  if ((e.rel === 'causal' || e.rel === 'hierarchy') && !e.sym) {
    issues.push({ kind: 'asymmetric-causal', severity: 'warn', card: e.from, target: e.to, note: `${e.fields.join('/')} 單向宣告，對側未回填` });
  }
}
for (const c of cards) {
  if (c.outDeg === 0) issues.push({ kind: 'no-outbound', severity: 'info', card: c.id, target: '', note: '一張沒有外連的卡' });
  if (c.inDeg === 0) issues.push({ kind: 'no-inbound', severity: 'info', card: c.id, target: '', note: '未被任何卡引用' });
}
for (const c of cards) {
  if (c.type === 'point') {
    const have = new Set(c.sectionKeys.map((s) => s.key));
    for (const k of POINT_ORDER.slice(0, 6)) {
      if (!have.has(k)) issues.push({ kind: 'missing-section', severity: 'info', card: c.id, target: k, note: 'Point 的六個固定欄位缺一' });
    }
  }
}

const byKind = {};
for (const it of issues) byKind[it.kind] = (byKind[it.kind] || 0) + 1;

const countsByType = {};
for (const c of cards) countsByType[c.type] = (countsByType[c.type] || 0) + 1;

const health = {
  cards: cards.length,
  byType: countsByType,
  typedEdges: edges.length,
  mentions: mentions.length,
  brokenLinks: byKind['broken-wikilink'] || 0,
  asymmetric: byKind['asymmetric-causal'] || 0,
  noOutbound: byKind['no-outbound'] || 0,
  byKind,
  issues,
};

// ---------- 產出 ----------
// 內部欄位（底線開頭）不進烘焙產物
const publicCards = cards.map((c) => {
  const o = {};
  for (const [k, v] of Object.entries(c)) if (!k.startsWith('_')) o[k] = v;
  return o;
});

const KB_INDEX = {
  generatedAt: new Date().toISOString().slice(0, 10),
  tree: {
    ...TREE,
    readmeMd: treeDocs.readmeMd || '',
    metaMd: treeDocs.metaMd || '',
    linesReadmeMd: treeDocs.linesReadmeMd || '',
    counts: countsByType,
  },
  cards: publicCards,
  edges,
  mentions,
  resolve,
  facets,
  health,
};

function emit(rel, name, obj) {
  const banner = `// ============================================================
// AUTO-GENERATED — 由 tools/build_kb.mjs 從 PharmAI_KB/Knowledge_TCM/ 烘焙而成。
// 請勿手改；要更新內容請改來源 .md 後重跑：node tools/build_kb.mjs
// ============================================================
`;
  const body = `export const ${name} = ${JSON.stringify(obj, null, 2)};\n`;
  writeFileSync(join(ROOT, rel), banner + body);
  JSON.parse(JSON.stringify(obj)); // 往返驗證
  const kb = (Buffer.byteLength(banner + body) / 1024).toFixed(1);
  console.log(`✓ ${rel}  (${kb} KB)`);
}

console.log(`知識庫烘焙 — ${TREE.label}（${TREE.dir}）`);
console.log(`  卡片 ${cards.length} 張：` + Object.entries(countsByType).map(([k, v]) => `${k} ${v}`).join(' / ') + (skipped ? `（略過 ${skipped}）` : ''));
console.log(`  型別化關係邊 ${edges.length} 條 · 內文提及 ${mentions.length} 條 · wikilink 目標 ${Object.keys(resolve).length} 個`);
console.log('');
console.log('健康度：');
console.log(`  斷鏈 wikilink   ${health.brokenLinks}`);
console.log(`  單向因果宣告    ${health.asymmetric}`);
console.log(`  無外連卡片      ${health.noOutbound}`);
for (const [k, v] of Object.entries(byKind)) {
  if (['broken-wikilink', 'asymmetric-causal', 'no-outbound'].includes(k)) continue;
  console.log(`  ${k.padEnd(15)} ${v}`);
}
if (issues.length) {
  console.log('  ── 明細 ──');
  for (const it of issues.slice(0, 20)) {
    console.log(`  [${it.severity}] ${it.kind}: ${it.card}${it.target ? ` → ${it.target}` : ''} — ${it.note}`);
  }
  if (issues.length > 20) console.log(`  …另有 ${issues.length - 20} 條`);
}
console.log('');

emit('js/mock/kbIndex.js', 'KB_INDEX', KB_INDEX);
emit('js/mock/kbDocs.js', 'KB_DOCS', docs);
console.log('done.');
