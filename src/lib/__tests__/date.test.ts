import { describe, expect, it } from 'vitest';
import {
  addDays,
  addDaysToKey,
  daysBetween,
  formatClock,
  formatDateLong,
  formatDateShort,
  formatDateTime,
  formatDuration,
  relativeDayLabel,
  startOfLocalDay,
  toDateKey,
} from '../date';

describe('date keys', () => {
  it('使用本地日期并补零', () => {
    expect(toDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('跨月与闰年日期正确', () => {
    expect(addDaysToKey(new Date(2026, 0, 31, 8), 1)).toBe('2026-02-01');
    expect(addDaysToKey(new Date(2028, 1, 28, 8), 1)).toBe('2028-02-29');
    expect(addDaysToKey(new Date(2026, 11, 31, 8), 1)).toBe('2027-01-01');
  });

  it('startOfLocalDay 与 addDays 保留本地日历语义', () => {
    const start = startOfLocalDay(new Date(2026, 5, 10, 16, 30));
    expect([start.getHours(), start.getMinutes(), start.getSeconds()]).toEqual([0, 0, 0]);
    expect(toDateKey(addDays(start, 5))).toBe('2026-06-15');
    expect(daysBetween(new Date(2026, 5, 10, 23), new Date(2026, 5, 12, 1))).toBe(2);
  });
});

describe('format helpers', () => {
  it('格式化日期与时间', () => {
    expect(formatDateShort(new Date(2026, 11, 13))).toBe('12 月 13 日');
    expect(formatDateLong(new Date(2026, 11, 13))).toBe('2026 年 12 月 13 日');
    expect(formatDateTime('2026-12-13T08:05:00')).toBe('2026 年 12 月 13 日 08:05');
    expect(formatDateTime('not-a-date')).toBe('—');
  });

  it('格式化倒计时与时长', () => {
    expect(formatClock(0)).toBe('00:00');
    expect(formatClock(65)).toBe('01:05');
    expect(formatClock(3599)).toBe('59:59');
    expect(formatDuration(45)).toBe('45 秒');
    expect(formatDuration(65)).toBe('1 分 05 秒');
    expect(formatDuration(3665)).toBe('1 小时 1 分');
  });
});

describe('relativeDayLabel', () => {
  const today = new Date(2026, 11, 13, 9);

  it('覆盖逾期、今天、明天与更远日期', () => {
    expect(relativeDayLabel('2026-12-11', today)).toBe('逾期 2 天');
    expect(relativeDayLabel('2026-12-13', today)).toBe('今天');
    expect(relativeDayLabel('2026-12-14', today)).toBe('明天');
    expect(relativeDayLabel('2026-12-17', today)).toBe('4 天后');
    expect(relativeDayLabel('2026-12-25', today)).toBe('12 月 25 日');
  });
});
