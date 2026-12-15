import type { ModuleId } from '../data/modules';
import { addDays, toDateKey } from './date';
import type { DailyStat, LearningGoal, ProgressState, ScoreSystem } from './types';

interface QuestionRef {
  id: string;
  moduleId: ModuleId;
}

export type MasteryState = 'untouched' | 'learning' | 'practicing' | 'stable';

export interface AttemptSummary {
  questionTotal: number;
  attemptedQuestions: number;
  attempts: number;
  correct: number;
  accuracy: number;
  lastAt?: string;
}

export interface ModuleStats extends AttemptSummary {
  moduleId: ModuleId;
  state: MasteryState;
}

export const MASTERY_LABELS: Record<MasteryState, string> = {
  untouched: '未学',
  learning: '待巩固',
  practicing: '已会',
  stable: '稳拿',
};

export function summarizeQuestions(ids: string[], progress: ProgressState): AttemptSummary {
  let attemptedQuestions = 0;
  let attempts = 0;
  let correct = 0;
  let lastAt: string | undefined;
  for (const id of ids) {
    const record = progress.attempts[id];
    if (!record) continue;
    attemptedQuestions += 1;
    attempts += record.attempts;
    correct += record.correct;
    if (!lastAt || record.lastAt > lastAt) lastAt = record.lastAt;
  }
  return {
    questionTotal: ids.length,
    attemptedQuestions,
    attempts,
    correct,
    accuracy: attempts > 0 ? correct / attempts : 0,
    lastAt,
  };
}

export function masteryState(summary: AttemptSummary): MasteryState {
  if (summary.attempts === 0) return 'untouched';
  const coverage = summary.questionTotal
    ? summary.attemptedQuestions / summary.questionTotal
    : 0;
  if (summary.accuracy >= 0.88 && coverage >= 0.55) return 'stable';
  if (summary.accuracy >= 0.62) return 'practicing';
  return 'learning';
}

export function moduleStats(moduleId: ModuleId, questions: QuestionRef[], progress: ProgressState): ModuleStats {
  const ids = questions
    .filter((question) => question.moduleId === moduleId)
    .map((question) => question.id);
  const summary = summarizeQuestions(ids, progress);
  return { moduleId, ...summary, state: masteryState(summary) };
}

export function allModuleStats(questions: QuestionRef[], progress: ProgressState): ModuleStats[] {
  const moduleIds = new Set<ModuleId>();
  questions.forEach((question) => moduleIds.add(question.moduleId));
  return Array.from(moduleIds).map((moduleId) => moduleStats(moduleId, questions, progress));
}

export function lessonStats(lessonQuestionIds: string[], progress: ProgressState) {
  const summary = summarizeQuestions(lessonQuestionIds, progress);
  return { ...summary, state: masteryState(summary) };
}

export function overallSummary(questions: QuestionRef[], progress: ProgressState): AttemptSummary {
  return summarizeQuestions(
    questions.map((question) => question.id),
    progress,
  );
}

export interface ActivityPoint {
  date: string;
  label: string;
  count: number;
}

export function activitySeries(progress: ProgressState, days = 14, now: Date = new Date()): ActivityPoint[] {
  const safeDays = Math.max(1, days);
  return Array.from({ length: safeDays }, (_, index) => {
    const date = addDays(now, index - safeDays + 1);
    const key = toDateKey(date);
    return {
      date: key,
      label: `${date.getMonth() + 1}/${date.getDate()}`,
      count: progress.activity[key] ?? 0,
    };
  });
}

export function currentStreak(progress: ProgressState, now: Date = new Date()): number {
  let streak = 0;
  for (let offset = 0; offset < 365; offset += 1) {
    const key = toDateKey(addDays(now, -offset));
    if ((progress.activity[key] ?? 0) > 0) {
      streak += 1;
    } else if (offset > 0) {
      break;
    }
  }
  return streak;
}

/** 累加某一天的作答统计（纯函数，便于测试）。 */
export function bumpDaily(
  daily: Record<string, DailyStat>,
  dateKey: string,
  correct: boolean,
): Record<string, DailyStat> {
  const previous = daily[dateKey] ?? { correct: 0, total: 0 };
  return {
    ...daily,
    [dateKey]: {
      correct: previous.correct + (correct ? 1 : 0),
      total: previous.total + 1,
    },
  };
}

export interface TrendPoint {
  date: string;
  label: string;
  total: number;
  correct: number;
  /** 当天没有作答时为 null（趋势线断开）。 */
  accuracy: number | null;
}

/** 近 N 天每日作答量与正确率（按时间正序）。 */
export function accuracySeries(
  progress: ProgressState,
  days = 30,
  now: Date = new Date(),
): TrendPoint[] {
  const safeDays = Math.max(1, days);
  const daily = progress.daily ?? {};
  return Array.from({ length: safeDays }, (_, index) => {
    const date = addDays(now, index - safeDays + 1);
    const key = toDateKey(date);
    const stat = daily[key];
    return {
      date: key,
      label: `${date.getMonth() + 1}/${date.getDate()}`,
      total: stat?.total ?? 0,
      correct: stat?.correct ?? 0,
      accuracy: stat && stat.total > 0 ? stat.correct / stat.total : null,
    };
  });
}

export function weakestModuleStats(stats: ModuleStats[], count = 2): ModuleStats[] {
  return [...stats]
    .filter((item) => item.questionTotal > 0)
    .sort((a, b) => {
      if (a.state !== b.state) {
        const order: Record<MasteryState, number> = {
          untouched: 0,
          learning: 1,
          practicing: 2,
          stable: 3,
        };
        return order[a.state] - order[b.state];
      }
      return a.accuracy - b.accuracy;
    })
    .slice(0, count);
}

export function scoreSystemLabel(scoreSystem: ScoreSystem): string {
  return `${scoreSystem} 分制`;
}

export function goalLabel(goal: LearningGoal): string {
  if (goal === 'foundation') return '基础止损';
  if (goal === 'full') return '冲刺满分';
  return '中档稳定';
}
