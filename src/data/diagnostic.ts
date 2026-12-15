/**
 * 满分诊断：16 道题，八大模块各 2 道，覆盖三个难度层级。
 * 全部为选择题/填空题，可自动判分。
 */
export const DIAGNOSTIC_QUESTION_IDS = [
  'sl-03',
  'sl-07',
  'ht-01',
  'ht-05',
  'dn-03',
  'dn-05',
  'mv-01',
  'mv-05',
  'pr-02',
  'pr-04',
  'wk-03',
  'wk-08',
  'el-01',
  'el-04',
  'mg-01',
  'mg-04',
] as const;

export const DIAGNOSTIC_META = {
  title: '16 分钟满分诊断',
  shortTitle: '满分诊断',
  description: '八大模块各 2 题、覆盖三个难度层级，用 16 道题找出最该先补的三个漏洞。',
  durationMinutes: 16,
  questionCount: DIAGNOSTIC_QUESTION_IDS.length,
};
