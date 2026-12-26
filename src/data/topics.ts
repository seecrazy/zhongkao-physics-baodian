import type { ModuleId } from './modules';
import { MODULES } from './modules';
import type { Question } from './types';
import { ALL_QUESTIONS } from './questions';

/**
 * 知识点标签体系：
 * - 知识点定义在 modules.ts 的 topics（每个模块 6~8 个，全站 56 个）；
 * - TOPIC_BY_QUESTION 登记每道题（训练题 + 模考题）的主知识点；
 * - 测试强制：每题有标签、标签属于该题模块、每个知识点至少 1 道题。
 *
 * 该表同时是"覆盖审计表"：知识点缺题时测试直接失败。
 */

export interface TopicRef {
  id: string;
  moduleId: ModuleId;
  moduleTitle: string;
}

/** 全部知识点（按模块顺序展开）。 */
export const TOPICS: TopicRef[] = MODULES.flatMap((module) =>
  module.topics.map((topic) => ({
    id: topic,
    moduleId: module.id,
    moduleTitle: module.title,
  })),
);

export const TOPIC_IDS = TOPICS.map((topic) => topic.id);

const TOPIC_MODULE = new Map(TOPICS.map((topic) => [topic.id, topic.moduleId]));

export function isTopicId(topicId: string): boolean {
  return TOPIC_MODULE.has(topicId);
}

export function topicModuleId(topicId: string): ModuleId | undefined {
  return TOPIC_MODULE.get(topicId);
}

export function topicsOfModule(moduleId: ModuleId): string[] {
  const module = MODULES.find((item) => item.id === moduleId);
  return module ? module.topics : [];
}

/** 手写登记表（历史题目）。新题不进这张表——直接在题对象上写 `topic` 字段。 */
const LEGACY_TOPIC_BY_QUESTION: Record<string, string> = {
  // 声与光
  'sl-01': '声音的产生与传播',
  'sl-02': '声音的产生与传播',
  'sl-03': '声音三要素',
  'sl-04': '光的直线传播',
  'sl-05': '平面镜成像',
  'sl-06': '光的反射',
  'sl-07': '凸透镜成像',
  'sl-08': '凸透镜成像',
  'sl-09': '光的折射',
  'sl-10': '噪声控制',
  'sl-11': '凸透镜成像',
  'sl-12': '声音三要素',
  'sl-13': '噪声控制',
  'sl-14': '光的直线传播',
  'sl-15': '光的反射',
  'sl-16': '平面镜成像',
  // 热与能
  'ht-01': '温度与温度计',
  'ht-02': '汽化与液化',
  'ht-03': '熔化与凝固',
  'ht-04': '汽化与液化',
  'ht-05': '比热容与吸放热',
  'ht-06': '热值与热机',
  'ht-07': '内能与热量',
  'ht-08': '温度与温度计',
  'ht-09': '物态变化图像',
  'ht-10': '汽化与液化',
  'ht-11': '热值与热机',
  'ht-12': '升华与凝华',
  'ht-13': '熔化与凝固',
  'ht-14': '物态变化图像',
  'ht-15': '内能与热量',
  // 质量与密度
  'dn-01': '质量及其测量',
  'dn-02': '天平的使用',
  'dn-03': '密度及其计算',
  'dn-04': '密度的应用',
  'dn-05': '密度测量实验',
  'dn-06': '密度测量实验',
  'dn-07': '密度测量实验',
  'dn-08': '天平的使用',
  'dn-09': '密度的应用',
  'dn-10': '密度与温度',
  'dn-11': '密度与温度',
  // 运动与力
  'mv-01': '机械运动与参照物',
  'mv-02': '速度及其计算',
  'mv-03': '运动图像',
  'mv-04': '速度及其计算',
  'mv-05': '惯性',
  'mv-06': '牛顿第一定律与阻力实验',
  'mv-07': '牛顿第一定律与阻力实验',
  'mv-08': '摩擦力',
  'mv-09': '二力平衡',
  'mv-10': '惯性',
  'mv-11': '速度及其计算',
  'mv-12': '机械运动与参照物',
  'mv-13': '运动图像',
  'mv-14': '二力平衡',
  'mv-15': '摩擦力',
  // 压强与浮力
  'pr-01': '增大减小压强',
  'pr-02': '压强及其计算',
  'pr-03': '液体压强',
  'pr-04': '液体压强',
  'pr-05': '大气压强',
  'pr-06': '流体压强',
  'pr-07': '浮力的计算',
  'pr-08': '物体的浮沉条件',
  'pr-09': '大气压强',
  'pr-10': '液体压强',
  'pr-11': '浮力的计算',
  'pr-12': '增大减小压强',
  'pr-13': '压强及其计算',
  'pr-14': '流体压强',
  'pr-15': '物体的浮沉条件',
  // 功与机械
  'wk-01': '做功的判断',
  'wk-02': '做功的判断',
  'wk-03': '功率',
  'wk-04': '机械能及其转化',
  'wk-05': '杠杆的分类与力臂',
  'wk-06': '滑轮组与机械效率',
  'wk-07': '滑轮组与机械效率',
  'wk-08': '杠杆平衡条件',
  'wk-09': '杠杆的分类与力臂',
  'wk-10': '机械能及其转化',
  'wk-11': '杠杆平衡条件',
  // 电学
  'el-01': '电路的识别与连接',
  'el-02': '电流与电压的规律',
  'el-03': '电路的识别与连接',
  'el-04': '欧姆定律',
  'el-05': '伏安法测电阻',
  'el-06': '电功率',
  'el-07': '电功率',
  'el-08': '家庭电路与安全用电',
  'el-09': '焦耳定律与电热',
  'el-10': '电流与电压的规律',
  'el-11': '欧姆定律',
  'el-12': '电功与电能表',
  'el-13': '焦耳定律与电热',
  'el-14': '电功与电能表',
  'el-15': '家庭电路与安全用电',
  // 电与磁
  'mg-01': '磁现象与磁场',
  'mg-02': '电流的磁效应',
  'mg-03': '磁场对电流的作用',
  'mg-04': '电磁感应',
  'mg-05': '电磁波与能源',
  'mg-06': '电磁波与能源',
  'mg-07': '电磁铁',
  'mg-08': '电磁铁',
  'mg-09': '磁现象与磁场',
  'mg-10': '电流的磁效应',
  'mg-11': '磁场对电流的作用',
  // 模考卷
  'pk-01': '声音的产生与传播',
  'pk-02': '光的折射',
  'pk-03': '升华与凝华',
  'pk-04': '质量及其测量',
  'pk-05': '牛顿第一定律与阻力实验',
  'pk-06': '电磁铁',
  'pk-07': '功率',
  'pk-08': '欧姆定律',
  'pk-09': '磁现象与磁场',
  'pk-10': '电磁感应',
  'pk-11': '汽化与液化',
  'pk-12': '比热容与吸放热',
  'pk-13': '速度及其计算',
  'pk-14': '热值与热机',
  'pk-15': '密度及其计算',
  'pk-16': '速度及其计算',
  'pk-17': '浮力的计算',
  'pk-18': '电功率',
  'pk-19': '凸透镜成像',
  'pk-20': '密度测量实验',
  'pk-21': '浮力的计算',
  'pk-22': '伏安法测电阻',
  'pk-23': '滑轮组与机械效率',
  'pk-24': '液体压强',
  'pk-25': '电功率',
  // 实验计算强化卷（二）
  'pk2-01': '光的折射',
  'pk2-02': '熔化与凝固',
  'pk2-03': '天平的使用',
  'pk2-04': '二力平衡',
  'pk2-05': '大气压强',
  'pk2-06': '杠杆的分类与力臂',
  'pk2-07': '电路的识别与连接',
  'pk2-08': '磁场对电流的作用',
  'pk2-09': '声音三要素',
  'pk2-10': '比热容与吸放热',
  'pk2-11': '焦耳定律与电热',
  'pk2-12': '电磁波与能源',
  'pk2-13': '平面镜成像',
  'pk2-14': '汽化与液化',
  'pk2-15': '密度测量实验',
  'pk2-16': '浮力的计算',
  'pk2-17': '牛顿第一定律与阻力实验',
  'pk2-18': '电功率',
  'pk2-19': '浮力的计算',
  'pk2-20': '杠杆平衡条件',
  'pk2-21': '电功率',
  // 训练题扩充：实验与计算（2026-12）
  'sl-17': '声音三要素',
  'sl-18': '平面镜成像',
  'sl-19': '声音的产生与传播',
  'ht-16': '汽化与液化',
  'ht-17': '比热容与吸放热',
  'ht-18': '比热容与吸放热',
  'dn-12': '密度测量实验',
  'dn-13': '密度测量实验',
  'dn-14': '密度及其计算',
  'mv-16': '速度及其计算',
  'mv-17': '二力平衡',
  'mv-18': '速度及其计算',
  'pr-16': '液体压强',
  'pr-17': '大气压强',
  'pr-18': '浮力的计算',
  'wk-12': '杠杆平衡条件',
  'wk-13': '滑轮组与机械效率',
  'wk-14': '滑轮组与机械效率',
  'el-16': '伏安法测电阻',
  'el-17': '欧姆定律',
  'el-18': '欧姆定律',
  'mg-12': '电磁铁',
  'mg-13': '电磁感应',
  'mg-14': '磁场对电流的作用',
};

/**
 * 每道题的主知识点：
 * - 手写登记（LEGACY）+ 题对象上的显式 `topic` 字段（大规模扩题时新题直接带 topic）；
 * - 测试保证两者合并后与 ALL_QUESTIONS 的 id 集合完全一致、且知识点属于该题模块。
 */
export const TOPIC_BY_QUESTION: Record<string, string> = {
  ...LEGACY_TOPIC_BY_QUESTION,
  ...Object.fromEntries(
    ALL_QUESTIONS.filter((question) => question.topic).map((question) => [
      question.id,
      question.topic as string,
    ]),
  ),
};

export function topicOfQuestion(questionId: string): string | undefined {
  return TOPIC_BY_QUESTION[questionId];
}

/** 统计一组题在各知识点上的数量（按知识点定义顺序）。 */
export function topicCounts(questions: Array<Pick<Question, 'id'>>): Map<string, number> {
  const counts = new Map<string, number>(TOPIC_IDS.map((id) => [id, 0]));
  for (const question of questions) {
    const topic = TOPIC_BY_QUESTION[question.id];
    if (topic) counts.set(topic, (counts.get(topic) ?? 0) + 1);
  }
  return counts;
}

/** 某模块下各知识点的题量（用于知识地图覆盖显示）。 */
export function moduleTopicCounts(
  moduleId: ModuleId,
  questions: Array<Pick<Question, 'id'>>,
): Array<{ topic: string; count: number }> {
  const counts = topicCounts(questions);
  return topicsOfModule(moduleId).map((topic) => ({
    topic,
    count: counts.get(topic) ?? 0,
  }));
}
