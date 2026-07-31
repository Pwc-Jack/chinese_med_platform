// 模擬檔案上傳（僅記錄檔名，供 Wet Lab / 臨床結果使用）
import { icon, esc } from '../dom.js';

export function renderUploader(pid, idx, uploads, allowed, hint) {
  const dis = allowed ? '' : 'disabled';
  const files = (uploads || []).map((f, i) => `
    <div class="file-row"><span>${icon('doc')}</span><span style="flex:1">${esc(f)}</span>
      <button class="btn btn--ghost btn--sm" data-action="del-upload" data-pid="${pid}" data-idx="${idx}" data-file="${i}" ${dis}>${icon('trash')}</button>
    </div>`).join('');
  return `
    <label class="uploader" style="${allowed ? '' : 'opacity:.6;cursor:not-allowed'}">
      <input type="file" multiple style="display:none" data-action="pick-file" data-pid="${pid}" data-idx="${idx}" ${dis} />
      ${icon('upload')}
      <div style="margin-top:6px">${hint || '點擊上傳實驗結果檔案'}</div>
      <div style="font-size:var(--fs-xs);margin-top:2px">Demo 僅記錄檔名，不會實際上傳</div>
    </label>
    ${files ? `<div class="stack" style="gap:8px;margin-top:12px">${files}</div>` : ''}`;
}
