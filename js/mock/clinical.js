// ============================================================
// RWD / Digital Twins 臨床提案（第八步）與臨床結果報告（第九步）mock
// ============================================================

// 第八步：Digital Twins 產出的臨床試驗提案
export const PROPOSALS = [
  {
    pathway: 'NF-κB 發炎路徑抑制',
    drug: 'MSC-Exo v1.1（關節內注射）',
    population: '55–70 歲、K-L 分級 II–III 期膝 OA、CRP 偏高之發炎主導型患者',
    endpoint: 'WOMAC 疼痛分數 24 週改善 ≥ 30%',
    twinConf: 0.86,
  },
  {
    pathway: 'PI3K/AKT 腎小管存活',
    drug: 'MSC-Exo v1.1（靜脈注射）',
    population: '心臟術後 AKI 高風險、eGFR 快速下降之住院患者',
    endpoint: '7 日內 SCr 回復基線比例、需透析率下降',
    twinConf: 0.81,
  },
  {
    pathway: '免疫調節（Treg 誘導）',
    drug: 'MSC-Exo v1.0（靜脈注射）',
    population: '類固醇抗性急性 GvHD（II–IV 級）異體移植患者',
    endpoint: '第 28 天整體反應率（ORR）',
    twinConf: 0.78,
  },
  {
    pathway: 'VEGF 血管新生',
    drug: 'MSC-Exo v1.1（局部敷料）',
    population: '慢性糖尿病足潰瘍、ABI ≥ 0.7 之週邊灌流足夠患者',
    endpoint: '12 週完全癒合率',
    twinConf: 0.72,
  },
  {
    pathway: 'TGF-β 組織修復',
    drug: 'MSC-Exo v1.0（吸入）',
    population: '中重度 ARDS、發炎指標升高之機械通氣患者',
    endpoint: '28 日無通氣天數（VFD-28）',
    twinConf: 0.67,
  },
];

// PKPD 濃度—時間曲線 SVG
export function pkpdChart() {
  const w = 520, h = 240, pad = 44;
  const pts = [0, 0.5, 1, 2, 4, 8, 12, 24, 36, 48];
  const conc = [0, 62, 88, 76, 55, 34, 22, 9, 4, 2]; // 相對濃度
  const maxT = 48, maxC = 100;
  const X = (t) => pad + (t / maxT) * (w - pad - 16);
  const Y = (c) => (h - pad) - (c / maxC) * (h - pad - 16);
  const line = conc.map((c, i) => `${i ? 'L' : 'M'}${X(pts[i]).toFixed(1)} ${Y(c).toFixed(1)}`).join(' ');
  const area = `${line} L${X(maxT)} ${h - pad} L${X(0)} ${h - pad} Z`;
  const grid = [0, 25, 50, 75, 100].map((c) =>
    `<line x1="${pad}" y1="${Y(c)}" x2="${w - 16}" y2="${Y(c)}" stroke="#eef1f6"/><text x="${pad - 8}" y="${Y(c) + 4}" text-anchor="end" font-size="10" fill="#8592a6">${c}</text>`).join('');
  const xlab = [0, 12, 24, 36, 48].map((t) =>
    `<text x="${X(t)}" y="${h - pad + 16}" text-anchor="middle" font-size="10" fill="#8592a6">${t}h</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%">
    ${grid}${xlab}
    <path d="${area}" fill="#3b4cca" opacity="0.08"/>
    <path d="${line}" fill="none" stroke="#3b4cca" stroke-width="2.2"/>
    ${pts.map((t, i) => `<circle cx="${X(t)}" cy="${Y(conc[i])}" r="3" fill="#3b4cca"/>`).join('')}
    <text x="${pad}" y="16" font-size="11" fill="#4a5568">相對血漿濃度 (%)</text>
  </svg>`;
}

const tbl = (headers, rows) => `
  <div class="table-wrap"><table class="tbl">
    <thead><tr>${headers.map((x) => `<th>${x}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;

// 第九步：臨床結果報告區塊
export function clinicalReport() {
  return [
    { type: 'figure', title: '圖：PKPD 濃度—時間曲線', svg: pkpdChart(),
      caption: '圖. 單次給藥後相對血漿濃度；Tmax ≈ 1h、t½ ≈ 6.4h、AUC0-48 相對值 1,240。' },
    { type: 'table', title: '表：生物分佈（給藥 24h）', html: tbl(['器官', '相對訊號', '滯留趨勢'], [
        ['肝', '★★★★☆', '主要清除'], ['脾', '★★★☆☆', '免疫攝取'],
        ['腎', '★★★☆☆', '次要清除'], ['標的組織（關節）', '★★★★☆', '有效累積'],
        ['肺', '★★☆☆☆', '初期一過性'], ['腦', '★☆☆☆☆', '低穿透']]) },
    { type: 'doc', title: '藥效與效力驗證', body: `
        <h5>主要療效指標</h5>
        <p>治療組於第 24 週 WOMAC 疼痛分數改善 <b>38.2%</b>（對照組 12.6%，p&lt;0.01），達到預設主要終點。</p>
        <h5>劑量—效應</h5>
        <ul><li>中劑量與高劑量組療效相近，顯示存在平台效應。</li>
        <li>建議以中劑量作為後續 Phase II 建議劑量（RP2D）。</li></ul>` },
    { type: 'table', title: '表：安全性與免疫原性', html: tbl(['評估項目', '結果', '判定'], [
        ['嚴重不良事件 (SAE)', '2/60，均與試驗藥無關', '可接受'],
        ['注射部位反應', '輕度、可自行緩解 (14%)', '可接受'],
        ['抗藥抗體 (ADA)', '陽轉率 3.3%，無中和活性', '低免疫原性'],
        ['細胞激素釋放', '未觀察到顯著上升', '安全']]) },
    { type: 'manual', title: '說明書：整體結論', body: `
        <ul><li>本次臨床結果支持「NF-κB 抑制 → 抗發炎」路徑假設，主要療效終點達標。</li>
        <li>安全性與免疫原性良好，建議推進至 Phase II 並採中劑量。</li>
        <li>生物分佈顯示標的組織有效累積，肝脾為主要清除器官，符合外泌體預期。</li></ul>` },
  ];
}
