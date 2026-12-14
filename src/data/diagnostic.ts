/**
 * 满分诊断：15 道题，覆盖八大模块与三个难度层级。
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
  'el-01',
  'el-04',
  'mg-01',
  'mg-04',
] as const;

export const DIAGNOSTIC_META = {
  title: '15 分钟满分诊断',
  shortTitle: '满分诊断',
  description: '覆盖八大模块与三个难度层级，用 15 道题找出最该先补的三个漏洞。',
  durationMinutes: 15,
  questionCount: DIAGNOSTIC_QUESTION_IDS.length,
};
