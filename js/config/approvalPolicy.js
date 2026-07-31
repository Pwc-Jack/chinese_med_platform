// ============================================================
// 審核政策（政策骨架，宣告式）
// Wet Lab 閘門的必經關卡序列；綁「角色槽位」而非特定人，
// 送出時由專案指派（ownerId / labManagerId）解析成實際簽核者。
// 改政策只改這裡。
// ============================================================

export const WETLAB_APPROVAL_POLICY = [
  { slot: 'owner', label: '專案負責人（科學審查）' },
  { slot: 'lab_manager', label: '實驗室主管（資源可行性）' },
];

// 槽位 → 專案上的指派欄位
const SLOT_FIELD = { owner: 'ownerId', lab_manager: 'labManagerId' };

// 解析必經簽核鏈：回傳 [{ slot, label, userId, name, auto, missing }]
//   auto    = 解析到的人就是提案人本人（職責分離 → 自動通過）
//   missing = 專案未指派該槽位（→ 應擋下送出）
export function resolveRequiredChain(pipeline, users, submitterId, policy = WETLAB_APPROVAL_POLICY) {
  return policy.map((step) => {
    const userId = pipeline[SLOT_FIELD[step.slot]] || null;
    const u = userId ? users.find((x) => x.id === userId) : null;
    return {
      slot: step.slot,
      label: step.label,
      userId: u ? u.id : null,
      name: u ? u.name : null,
      auto: !!(u && u.id === submitterId),
      missing: !u,
    };
  });
}

export function missingSlots(chain) {
  return chain.filter((c) => c.missing);
}
