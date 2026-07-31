// ============================================================
// 角色 → 可執行動作 對照表（改權限只改這裡）
// ============================================================
import { getState } from '../store.js';

// 動作定義（用於權限矩陣顯示）
export const ACTIONS = [
  { key: 'pipeline.create', label: '建立研究' },
  { key: 'pipeline.run',   label: '執行 / 核對 Agent 步驟' },
  { key: 'content.edit',   label: '編輯研究內容（MOA 文件）' },
  { key: 'data.upload',    label: '上傳實驗 / 臨床結果' },
  { key: 'admin.manage',   label: '使用者與權限管理' },
];

// 每個角色擁有的動作
export const ROLE_ACTIONS = {
  admin:      ['pipeline.create', 'pipeline.run', 'content.edit', 'data.upload', 'admin.manage'],
  researcher: ['pipeline.create', 'pipeline.run', 'content.edit', 'data.upload'],
  viewer:     [], // 僅檢視
};

export function roleHas(roleId, action) {
  return (ROLE_ACTIONS[roleId] || []).includes(action);
}

// 目前登入者是否可執行某動作
export function can(action) {
  const roleId = getState().currentUser.roleId;
  return roleHas(roleId, action);
}
