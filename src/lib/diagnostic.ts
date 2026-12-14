import { MODULES } from '../data/modules';
import type { ModuleId } from '../data/modules';
import type { GradableQuestion, QuestionTier } from '../data/types';
import type { DiagnosticModuleResult, DiagnosticResult, PlanDay, QuestionResponse } from './types';
import { autoGrade } from './quiz';

export const DIAGNOSTIC_TIERS: QuestionTier[] = ['basic', 'medium', 'hard'];

type DiagnosticQuestion = GradableQuestion & {
  moduleId: NonNullable<GradableQuestion['moduleId']>;
  tier: NonNullable<GradableQuestion['tier']>;
};

export function diagnosticTierLabel(tier: QuestionTier): string {
  if (tier === 'basic') return '基础题';
  if (tier === 'medium') return '中档题';
  return '综合题';
}

export function diagnosticLevel(percent: number): {
  label: string;
  title: string;
  description: string;
} {
  if (percent >= 90) {
    return {
      label: '稳定区',
      title: '已经具备满分底盘',
      description: '接下来不是盲目刷题，而是把实验探究表达、综合题拆解和时间稳定性练到极致。',
    };
  }
  if (percent >= 70) {
    return {
      label: '提升区',
      title: '离高分只差几个漏洞',
      description: '优先修复诊断中暴露的薄弱模块，再把中档题的公式、单位和步骤稳定性固化下来。',
    };
  }
  if (percent >= 45) {
    return {
      label: '修复区',
      title: '先把会做的分全部拿回',
      description: '当前最值得投入的是基础概念、公式条件与审题。不要急着攻综合题，先让送分题不再流失。',
    };
  }
  return {
    label: '起步区',
    title: '从一条清晰的路径开始',
    description: '暂时不用追求速度。按知识地图补基础，每天只解决一个小漏洞，把正确率稳稳抬起来。',
  };
}

function sortModulesByWeakness(results: DiagnosticModuleResult[]): DiagnosticModuleResult[] {
  return [...results].sort((a, b) => {
    const aRate = a.total === 0 ? 0 : a.correct / a.total;
    const bRate = b.total === 0 ? 0 : b.correct / b.total;
    if (aRate !== bRate) return aRate - bRate;
    return a.total - b.total;
  });
}

export function buildSevenDayPlan(results: DiagnosticModuleResult[]): PlanDay[] {
  const weakest = sortModulesByWeakness(results);
  const fallback = MODULES.filter(
    (module) => !weakest.some((result) => result.moduleId === module.id),
  ).map((module) => ({ moduleId: module.id, correct: 0, total: 0 }));
  const ordered = [...weakest, ...fallback];
  const pickModule = (index: number): ModuleId => ordered[index % ordered.length].moduleId;
  const moduleInfo = (moduleId: ModuleId) => MODULES.find((item) => item.id === moduleId)!;
  const first = moduleInfo(pickModule(0));
  const second = moduleInfo(pickModule(1));
  const third = moduleInfo(pickModule(2));

  return [
    {
      day: 1,
      title: `补上「${first.title}」的第一处漏洞`,
      description: `先看微课，把概念和适用条件说清楚，再做 3 道基础题。不要追求速度。`,
      minutes: 25,
      moduleId: first.id,
      lessonSlug: first.lessonSlugs[0],
      taskType: 'lesson',
    },
    {
      day: 2,
      title: '把今天的错题重新做一遍',
      description: '遮住答案，独立重做。做对后写出错因，并安排下一次复习。',
      minutes: 20,
      taskType: 'review',
    },
    {
      day: 3,
      title: `转向「${second.title}」`,
      description: `用 15 分钟理解「${second.title}」的核心模型，再做 5 道中档题，重点看步骤是否完整。`,
      minutes: 30,
      moduleId: second.id,
      lessonSlug: second.lessonSlugs[0],
      taskType: 'lesson',
    },
    {
      day: 4,
      title: `在「${first.title}」做一次短时专项`,
      description: '限时 15 分钟完成一组专项题。做完先检查，再对答案，把“会但慢”和“会但错”分开记录。',
      minutes: 25,
      moduleId: first.id,
      taskType: 'practice',
    },
    {
      day: 5,
      title: `补齐「${third.title}」`,
      description: '先看一道典型例题的审题与规范表达，再完成 3 道变式题。',
      minutes: 25,
      moduleId: third.id,
      lessonSlug: third.lessonSlugs[0],
      taskType: 'lesson',
    },
    {
      day: 6,
      title: '做一组混合限时训练',
      description: '从不同模块抽题，限时 20 分钟。训练切换思维，也训练遇到卡题时的取舍。',
      minutes: 25,
      taskType: 'practice',
    },
    {
      day: 7,
      title: '复盘一周，准备下一次诊断',
      description: '统计本周错因，重新做 5 道最容易反复错的题。如果基础题正确率稳定，再开始加量。',
      minutes: 25,
      taskType: 'review',
    },
  ];
}

export function scoreDiagnostic(
  questions: DiagnosticQuestion[],
  responses: Record<string, QuestionResponse>,
  now: Date = new Date(),
): DiagnosticResult {
  const byTier: Record<QuestionTier, { correct: number; total: number }> = {
    basic: { correct: 0, total: 0 },
    medium: { correct: 0, total: 0 },
    hard: { correct: 0, total: 0 },
  };
  const moduleAccumulator = new Map<ModuleId, { correct: number; total: number }>();
  const wrongIds: string[] = [];
  let correct = 0;

  for (const question of questions) {
    byTier[question.tier].total += 1;
    const moduleStats = moduleAccumulator.get(question.moduleId) ?? { correct: 0, total: 0 };
    moduleStats.total += 1;
    const graded = autoGrade(question, responses[question.id]);
    if (graded === true) {
      correct += 1;
      byTier[question.tier].correct += 1;
      moduleStats.correct += 1;
    } else {
      wrongIds.push(question.id);
    }
    moduleAccumulator.set(question.moduleId, moduleStats);
  }

  const byModule = MODULES.filter((module) => moduleAccumulator.has(module.id)).map((module) => {
    const stats = moduleAccumulator.get(module.id)!;
    return { moduleId: module.id, correct: stats.correct, total: stats.total };
  });

  const percent = questions.length === 0 ? 0 : Math.round((correct / questions.length) * 100);
  return {
    completedAt: now.toISOString(),
    correct,
    total: questions.length,
    percent,
    byTier,
    byModule,
    wrongIds,
    plan: buildSevenDayPlan(byModule),
  };
}

export function strongestModule(results: DiagnosticModuleResult[]): DiagnosticModuleResult | null {
  return (
    [...results].sort((a, b) => {
      const aRate = a.total ? a.correct / a.total : 0;
      const bRate = b.total ? b.correct / b.total : 0;
      return bRate - aRate;
    })[0] ?? null
  );
}

export function weakestModules(results: DiagnosticModuleResult[], count = 2): ModuleId[] {
  return sortModulesByWeakness(results)
    .slice(0, count)
    .map((item) => item.moduleId);
}
