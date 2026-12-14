import { describe, expect, it } from 'vitest';
import {
  REVIEW_INTERVAL_DAYS,
  createMistake,
  dueMistakes,
  isMistakeDue,
  nextStage,
  reviewStageLabel,
  scheduleReview,
} from '../review';
import type { MistakeRecord } from '../types';

const now = new Date(2026, 11, 13, 15, 30);

function record(patch: Partial<MistakeRecord> = {}): MistakeRecord {
  return {
    questionId: 'm1-01',
    moduleId: 'soundLight',
    errorType: 'concept',
    stage: 0,
    lapses: 0,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    nextReviewAt: '2026-12-14',
    reviewCount: 0,
    ...patch,
  };
}

describe('nextStage', () => {
  it('已掌握前进一阶，有点卡保持，还不会回到第一阶', () => {
    expect(nextStage(0, 'good')).toBe(1);
    expect(nextStage(2, 'hard')).toBe(2);
    expect(nextStage(4, 'again')).toBe(0);
  });

  it('阶段不会越过最大间隔', () => {
    const last = REVIEW_INTERVAL_DAYS.length - 1;
    expect(nextStage(last, 'good')).toBe(last);
    expect(nextStage(99, 'good')).toBe(last);
    expect(nextStage(-1, 'hard')).toBe(0);
  });
});

describe('scheduleReview', () => {
  it('按阶段使用 1、3、7、21、45 天间隔', () => {
    const scheduled = scheduleReview(record({ stage: 1 }), 'good', now);
    expect(scheduled.stage).toBe(2);
    expect(scheduled.nextReviewAt).toBe('2026-12-20');
    expect(scheduled.reviewCount).toBe(1);
    expect(scheduled.lapses).toBe(0);
  });

  it('还不会会重置阶段并累计遗忘次数', () => {
    const scheduled = scheduleReview(record({ stage: 3, lapses: 2 }), 'again', now);
    expect(scheduled.stage).toBe(0);
    expect(scheduled.nextReviewAt).toBe('2026-12-14');
    expect(scheduled.lapses).toBe(3);
  });
});

describe('createMistake', () => {
  it('新错题第二天首次复习', () => {
    const created = createMistake('ht-01', 'heat', 'calculation', now);
    expect(created.stage).toBe(0);
    expect(created.nextReviewAt).toBe('2026-12-14');
    expect(created.reviewCount).toBe(0);
    expect(created.errorType).toBe('calculation');
  });
});

describe('dueMistakes', () => {
  it('只返回到期错题，并按到期日期排序', () => {
    const records = [
      record({ questionId: 'later', nextReviewAt: '2026-12-15' }),
      record({ questionId: 'due-today', nextReviewAt: '2026-12-13' }),
      record({ questionId: 'overdue', nextReviewAt: '2026-12-10' }),
    ];
    expect(isMistakeDue(records[1], now)).toBe(true);
    expect(isMistakeDue(records[0], now)).toBe(false);
    expect(dueMistakes(records, now).map((item) => item.questionId)).toEqual([
      'overdue',
      'due-today',
    ]);
  });
});

describe('reviewStageLabel', () => {
  it('输出可读的阶段与间隔，并做边界保护', () => {
    expect(reviewStageLabel(0)).toBe('第 1 阶 · 1 天间隔');
    expect(reviewStageLabel(4)).toBe('第 5 阶 · 45 天间隔');
    expect(reviewStageLabel(99)).toBe('第 5 阶 · 45 天间隔');
    expect(reviewStageLabel(-3)).toBe('第 1 阶 · 1 天间隔');
  });
});
