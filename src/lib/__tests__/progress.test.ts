import { describe, expect, it } from 'vitest';
import type { ModuleStats } from '../progress';
import {
  MASTERY_LABELS,
  accuracySeries,
  bumpDaily,
  goalLabel,
  masteryState,
  scoreSystemLabel,
  summarizeQuestions,
  weakestModuleStats,
} from '../progress';
import type { ProgressState } from '../types';

function progress(patch: Partial<ProgressState> = {}): ProgressState {
  return {
    version: 1,
    attempts: {},
    lessons: {},
    activity: {},
    mockAttempts: [],
    ...patch,
  };
}

describe('summarizeQuestions', () => {
  it('只统计做过的题，正确率按作答次数计算', () => {
    const state = progress({
      attempts: {
        a: { attempts: 2, correct: 1, lastAt: '2026-12-11T10:00:00.000Z', lastCorrect: false },
        b: { attempts: 2, correct: 2, lastAt: '2026-12-13T10:00:00.000Z', lastCorrect: true },
      },
    });
    const summary = summarizeQuestions(['a', 'b', 'c'], state);
    expect(summary.questionTotal).toBe(3);
    expect(summary.attemptedQuestions).toBe(2);
    expect(summary.attempts).toBe(4);
    expect(summary.correct).toBe(3);
    expect(summary.accuracy).toBe(0.75);
    expect(summary.lastAt).toBe('2026-12-13T10:00:00.000Z');
  });

  it('没有记录时统一返回零值', () => {
    const summary = summarizeQuestions(['a'], progress());
    expect(summary).toEqual({
      questionTotal: 1,
      attemptedQuestions: 0,
      attempts: 0,
      correct: 0,
      accuracy: 0,
      lastAt: undefined,
    });
  });
});

describe('masteryState', () => {
  const base = {
    questionTotal: 10,
    attemptedQuestions: 6,
    attempts: 8,
    correct: 8,
    accuracy: 1,
  };

  it('未做过的题标记为未学', () => {
    expect(masteryState({ ...base, attempts: 0, correct: 0 })).toBe('untouched');
  });

  it('正确率与覆盖度都达标才是稳拿', () => {
    expect(masteryState({ ...base, accuracy: 0.88, attemptedQuestions: 6 })).toBe('stable');
    expect(masteryState({ ...base, accuracy: 0.88, attemptedQuestions: 5 })).toBe('practicing');
    expect(masteryState({ ...base, accuracy: 0.87, attemptedQuestions: 9 })).toBe('practicing');
  });

  it('正确率过低归入待巩固', () => {
    expect(masteryState({ ...base, accuracy: 0.61 })).toBe('learning');
  });

  it('掌握度文案齐全', () => {
    expect(Object.keys(MASTERY_LABELS)).toEqual([
      'untouched',
      'learning',
      'practicing',
      'stable',
    ]);
  });
});

describe('weakestModuleStats', () => {
  const stats: ModuleStats[] = [
    {
      moduleId: 'soundLight',
      questionTotal: 8,
      attemptedQuestions: 8,
      attempts: 8,
      correct: 8,
      accuracy: 1,
      state: 'stable',
    },
    {
      moduleId: 'heat',
      questionTotal: 8,
      attemptedQuestions: 4,
      attempts: 6,
      correct: 3,
      accuracy: 0.5,
      state: 'learning',
    },
    {
      moduleId: 'electricity',
      questionTotal: 8,
      attemptedQuestions: 6,
      attempts: 8,
      correct: 6,
      accuracy: 0.75,
      state: 'practicing',
    },
    {
      moduleId: 'magnet',
      questionTotal: 0,
      attemptedQuestions: 0,
      attempts: 0,
      correct: 0,
      accuracy: 0,
      state: 'untouched',
    },
  ];

  it('优先返回掌握最弱且存在题目的模块', () => {
    expect(weakestModuleStats(stats, 2).map((item) => item.moduleId)).toEqual([
      'heat',
      'electricity',
    ]);
  });
});

describe('labels', () => {
  it('输出分制与目标名称', () => {
    expect(scoreSystemLabel(80)).toBe('80 分制');
    expect(scoreSystemLabel(120)).toBe('120 分制');
    expect(goalLabel('foundation')).toBe('基础止损');
    expect(goalLabel('steady')).toBe('中档稳定');
    expect(goalLabel('full')).toBe('冲刺满分');
  });
});

describe('bumpDaily', () => {
  it('按天累加作答次数与正确次数', () => {
    let daily = bumpDaily({}, '2026-12-15', true);
    daily = bumpDaily(daily, '2026-12-15', false);
    daily = bumpDaily(daily, '2026-12-14', true);
    expect(daily['2026-12-15']).toEqual({ correct: 1, total: 2 });
    expect(daily['2026-12-14']).toEqual({ correct: 1, total: 1 });
  });
});

describe('accuracySeries', () => {
  const now = new Date('2026-12-15T12:00:00');

  it('返回 30 天正序列，无作答日正确率为 null', () => {
    const state = progress({
      daily: {
        '2026-12-14': { correct: 3, total: 4 },
        '2026-11-20': { correct: 1, total: 1 },
      },
    });
    const series = accuracySeries(state, 30, now);
    expect(series).toHaveLength(30);
    expect(series[0].date).toBe('2026-11-16');
    expect(series[29].date).toBe('2026-12-15');

    const dec14 = series.find((point) => point.date === '2026-12-14');
    expect(dec14?.total).toBe(4);
    expect(dec14?.correct).toBe(3);
    expect(dec14?.accuracy).toBeCloseTo(0.75);

    const nov20 = series.find((point) => point.date === '2026-11-20');
    expect(nov20?.accuracy).toBe(1);

    expect(series[29].accuracy).toBeNull();
    expect(series.find((point) => point.date === '2026-11-16')?.accuracy).toBeNull();
  });

  it('旧数据没有 daily 字段时全部返回 null', () => {
    const series = accuracySeries(progress(), 30, now);
    expect(series).toHaveLength(30);
    expect(series.every((point) => point.accuracy === null)).toBe(true);
    expect(series.every((point) => point.total === 0)).toBe(true);
  });
});
