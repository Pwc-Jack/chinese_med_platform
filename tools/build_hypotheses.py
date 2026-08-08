# ============================================================
# 由「七白散_假說總表_0804.xlsx」烘焙 js/mock/hypothesisRows.js（可重跑）
#   正向MoA假說     → forward（各味藥成分 → 治 AD 機轉）
#   反向適應症假說   → reverse（化合物反推適應症，A/B/C/D 分級）
#
# 只搬運總表既有的 12 欄，不新增任何數值 —— 綜合分數由 js/mock/candidates.js
# 依欄位文字規則換算，所以每條假說的分數都能回溯到它在總表裡的哪一欄。
#
# 刻意用標準庫的 zipfile + ElementTree 解 xlsx，不裝 openpyxl：
# 這個專案是零依賴的，為了讀一張表引入套件不划算。xlsx 本來就是 zip + XML。
# 註：這份表用 inline string（<is><t>）而非 sharedStrings，兩種都要能讀。
#
# 用法：python3 tools/build_hypotheses.py
# ============================================================
import json
import re
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / '七白散_假說總表_0804.xlsx'
OUT = ROOT / 'js/mock/hypothesisRows.js'
NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
T = '{%s}t' % NS['m']

# 12 欄固定順序（與外泌體那兩份總表同一套 schema）
FIELDS = ['ref', 'tier', 'cargo', 'description', 'tissue', 'target',
          'direction', 'mechanism', 'axis', 'evidence', 'pmid', 'title']


def norm(x):
    return re.sub(r'\s+', ' ', str(x or '')).strip()


def col_index(ref):
    letters = ''.join(ch for ch in ref if ch.isalpha())
    n = 0
    for ch in letters:
        n = n * 26 + ord(ch) - 64
    return n - 1


def read_sheet(z, idx, shared):
    root = ET.fromstring(z.read(f'xl/worksheets/sheet{idx}.xml'))
    rows = []
    for row in root.iter('{%s}row' % NS['m']):
        cells = {}
        for c in row.findall('m:c', NS):
            v = c.find('m:v', NS)
            if v is None:
                inline = c.find('m:is', NS)
                val = ''.join(t.text or '' for t in inline.iter(T)) if inline is not None else ''
            elif c.get('t') == 's':
                val = shared[int(v.text)]
            else:
                val = v.text or ''
            cells[col_index(c.get('r'))] = val
        rows.append([cells.get(i, '') for i in range(max(cells) + 1)] if cells else [])
    return rows


def extract(z, idx, shared):
    out = []
    for cells in read_sheet(z, idx, shared):
        ref = norm(cells[0]) if cells else ''
        # 正向用 H1…、反向用 R1…；略過標題列與空列
        if not re.match(r'^[HR]\d+$', ref):
            continue
        out.append({k: norm(cells[i]) if i < len(cells) else '' for i, k in enumerate(FIELDS)})
    return out


def main():
    if not SRC.exists():
        raise SystemExit(f'✗ 找不到 {SRC.name}')
    with zipfile.ZipFile(SRC) as z:
        shared = []
        if 'xl/sharedStrings.xml' in z.namelist():
            r = ET.fromstring(z.read('xl/sharedStrings.xml'))
            shared = [''.join(t.text or '' for t in si.iter(T)) for si in r.findall('m:si', NS)]
        forward = extract(z, 1, shared)
        reverse = extract(z, 2, shared)

    for name, rows in [('正向MoA', forward), ('反向適應症', reverse)]:
        if not rows:
            raise SystemExit(f'✗ {name} 工作表沒讀到任何 H*/R* 資料列')
        missing = [r['ref'] for r in rows if not r['description'] or not r['tier']]
        if missing:
            raise SystemExit(f'✗ {name} 有缺欄位的列：{missing}')

    banner = (
        '// ============================================================\n'
        '// AUTO-GENERATED — 由 tools/build_hypotheses.py 從「七白散_假說總表_0804.xlsx」烘焙：\n'
        f'//   forward ← 正向MoA假說（{len(forward)} 條，各味藥成分 → 治 AD 機轉）\n'
        f'//   reverse ← 反向適應症假說（{len(reverse)} 條，化合物反推適應症，A/B/C/D 分級）\n'
        '// 僅搬運總表既有欄位；綜合分數由 js/mock/candidates.js 依欄位規則計算。\n'
        '// 請勿手改；要更新請改 xlsx 後重跑：python3 tools/build_hypotheses.py\n'
        '// ============================================================\n\n'
    )
    data = {'forward': forward, 'reverse': reverse}
    OUT.write_text(banner + 'export const HYP_ROWS = '
                   + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
    print(f'✓ {OUT.relative_to(ROOT)}  forward={len(forward)} reverse={len(reverse)}'
          f'  ({OUT.stat().st_size / 1024:.0f} KB)')


if __name__ == '__main__':
    main()
