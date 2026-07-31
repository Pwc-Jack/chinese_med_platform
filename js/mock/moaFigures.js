// ============================================================
// MOA Result 的非編輯視覺區塊：D1×D6 四象限散點圖 + 互動式網路圖 iframe
// （純視覺，不列入可編輯範圍）
// ============================================================

// D1(因果證據) × D6(競爭差異化) 四象限戰場散點；點大小=D4 中心性，顏色=競爭象限
const POINTS = [
  { sym: 'IL13', d1: 0.753, d4: 0.842, d6: 0.15, zone: 'red' },
  { sym: 'IL4R', d1: 0.08, d4: 0.5, d6: 0.15, zone: 'red' },
  { sym: 'JAK1', d1: 0.05, d4: 0.7, d6: 0.15, zone: 'red' },
  { sym: 'IL31RA', d1: 0.0, d4: 0.35, d6: 0.15, zone: 'red' },
  { sym: 'TYK2', d1: 0.019, d4: 0.6, d6: 0.35, zone: 'orange' },
  { sym: 'IL22', d1: 0.567, d4: 0.632, d6: 0.6, zone: 'orange' },
  { sym: 'TNFSF4', d1: 0.698, d4: 0.4, d6: 0.6, zone: 'orange' },
  { sym: 'IL1RL1', d1: 0.607, d4: 0.3, d6: 0.6, zone: 'orange' },
  { sym: 'IL7R', d1: 0.71, d4: 0.789, d6: 1.0, zone: 'green' },
  { sym: 'IL6R', d1: 0.665, d4: 0.526, d6: 1.0, zone: 'green' },
  { sym: 'IL2', d1: 0.44, d4: 1.0, d6: 1.0, zone: 'green' },
  { sym: 'IL18R1', d1: 0.659, d4: 0.158, d6: 1.0, zone: 'green' },
  { sym: 'IL2RA', d1: 0.646, d4: 0.789, d6: 1.0, zone: 'green' },
  { sym: 'FLG', d1: 0.741, d4: 0.053, d6: 1.0, zone: 'gray' },
];

export function battlefieldScatterSvg(points = POINTS) {
  const w = 580, h = 388, x0 = 56, x1 = 548, y0 = 30, y1 = 322;
  const ZC = { red: '#d64545', orange: '#c77800', green: '#1f9d6b', gray: '#8592a6' };
  const X = (d) => x0 + d * (x1 - x0);
  const Y = (d) => y1 - d * (y1 - y0);
  const grid = `
    <line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="#cdd5e3"/>
    <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="#cdd5e3"/>
    <line x1="${X(0.45)}" y1="${y0}" x2="${X(0.45)}" y2="${y1}" stroke="#e3e8f0" stroke-dasharray="4 4"/>
    <line x1="${x0}" y1="${Y(0.5)}" x2="${x1}" y2="${Y(0.5)}" stroke="#e3e8f0" stroke-dasharray="4 4"/>`;
  const quad = `
    <text x="${x1 - 6}" y="${y0 + 14}" text-anchor="end" font-size="12" fill="#1f9d6b" font-weight="600">🟢 白地（高證據·無藥）</text>
    <text x="${x1 - 6}" y="${y1 - 8}" text-anchor="end" font-size="12" fill="#d64545" font-weight="600">🔴 紅海（高證據·已擁擠）</text>
    <text x="${x0 + 6}" y="${y0 + 14}" font-size="12" fill="#c77800" font-weight="600">🟠 新興 / 其他</text>`;
  const axes = `
    <text x="${(x0 + x1) / 2}" y="${h - 30}" text-anchor="middle" font-size="12" fill="#4a5568">D1 因果證據 →</text>
    <text x="18" y="${(y0 + y1) / 2}" text-anchor="middle" font-size="12" fill="#4a5568" transform="rotate(-90 18 ${(y0 + y1) / 2})">D6 競爭差異化 →</text>`;
  const dots = points.map((p) => {
    const r = 5 + p.d4 * 13;
    return `<circle cx="${X(p.d1).toFixed(1)}" cy="${Y(p.d6).toFixed(1)}" r="${r.toFixed(1)}" fill="${ZC[p.zone]}" fill-opacity="0.35" stroke="${ZC[p.zone]}" stroke-width="1.5"/>
      <text x="${(X(p.d1) + r + 3).toFixed(1)}" y="${(Y(p.d6) + 4).toFixed(1)}" font-size="11" fill="#1b2436" font-weight="600">${p.sym}</text>`;
  }).join('');
  const legend = ['red|🔴 紅海（已驗證）', 'orange|🟠 新興', 'green|🟢 白地', 'gray|⚪ 屏障軸'].map((s, i) => {
    const [c, label] = s.split('|');
    return `<circle cx="${70 + i * 130}" cy="${h - 10}" r="5" fill="${ZC[c]}" fill-opacity="0.35" stroke="${ZC[c]}"/><text x="${80 + i * 130}" y="${h - 6}" font-size="11" fill="#4a5568">${label}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%">${grid}${quad}${axes}${dots}${legend}</svg>`;
}

export function networkIframeHtml() {
  return `<iframe src="./assets/ad_pathway_network.html" title="AD Pathway-Target Network" loading="lazy" style="width:100%;height:600px;border:1px solid var(--border);border-radius:10px;background:#0d1017"></iframe>`;
}
