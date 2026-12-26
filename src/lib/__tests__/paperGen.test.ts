import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS } from '../../data/questions';
import {
  GENERATED_SET_COUNT,
  PAPER_TEMPLATES,
  SECTION_POINTS,
  generatePaperSet,
  listPaperSets,
  paperSetMeta,
  questionUsage,
  validateGeneratedPaper,
} from '../paperGen';

describe('组卷生成器 paperGen', () => {
  it('范围校验：setNo 必须在 1..200', () => {
    expect(() => generatePaperSet(0)).toThrow();
    expect(() => generatePaperSet(201)).toThrow();
    expect(() => generatePaperSet(1.5)).toThrow();
    expect(generatePaperSet(1).id).toBe('gen-001');
    expect(generatePaperSet(GENERATED_SET_COUNT).id).toBe('gen-200');
  });

  it('确定性：同一 setNo 两次生成完全一致', () => {
    for (const setNo of [1, 7, 42, 100, 199]) {
      expect(JSON.stringify(generatePaperSet(setNo))).toBe(
        JSON.stringify(generatePaperSet(setNo)),
      );
    }
  });

  it('结构合规：100 分、4 大题、八大模块全覆盖、题型与分值正确', () => {
    for (const setNo of [1, 2, 3, 50, 123, 200]) {
      const errors = validateGeneratedPaper(generatePaperSet(setNo));
      expect(errors, `第 ${setNo} 套: ${errors.join('; ')}`).toEqual([]);
    }
  });

  it('200 套全部可生成且合规', () => {
    const metas = listPaperSets();
    expect(metas).toHaveLength(200);
    for (const meta of metas) {
      const errors = validateGeneratedPaper(generatePaperSet(meta.setNo));
      expect(errors, `第 ${meta.setNo} 套: ${errors.join('; ')}`).toEqual([]);
    }
  });

  it('200 套两两不同（题目组合唯一）', () => {
    const signatures = new Set<string>();
    for (let setNo = 1; setNo <= GENERATED_SET_COUNT; setNo += 1) {
      const paper = generatePaperSet(setNo);
      const signature = paper.sections.map((section) => section.questionIds.join(',')).join('|');
      expect(signatures.has(signature), `第 ${setNo} 套与其他卷重复`).toBe(false);
      signatures.add(signature);
    }
    expect(signatures.size).toBe(200);
  });

  it('结构模板按 setNo 轮换且分值都合 100 分', () => {
    expect(PAPER_TEMPLATES).toHaveLength(3);
    for (const template of PAPER_TEMPLATES) {
      const total =
        template.choice * SECTION_POINTS.choice +
        template.fill * SECTION_POINTS.fill +
        template.experiment * SECTION_POINTS.experiment +
        template.calculation * SECTION_POINTS.calculation;
      expect(total).toBe(100);
    }
    expect(paperSetMeta(1).templateLabel).toBe(PAPER_TEMPLATES[0].label);
    expect(paperSetMeta(2).templateLabel).toBe(PAPER_TEMPLATES[1].label);
    expect(paperSetMeta(3).templateLabel).toBe(PAPER_TEMPLATES[2].label);
    expect(paperSetMeta(4).templateLabel).toBe(PAPER_TEMPLATES[0].label);
  });

  it('元数据：题量与卷型一致，侧重模块非空', () => {
    for (const setNo of [1, 2, 3, 99, 200]) {
      const meta = paperSetMeta(setNo);
      const template = PAPER_TEMPLATES[(setNo - 1) % PAPER_TEMPLATES.length];
      expect(meta.questionCount).toBe(
        template.choice + template.fill + template.experiment + template.calculation,
      );
      expect(meta.focus.length).toBeGreaterThan(0);
      expect(meta.id).toBe(`gen-${String(setNo).padStart(3, '0')}`);
    }
  });

  it('同卷题目不重复', () => {
    for (const setNo of [1, 4, 77, 150]) {
      const paper = generatePaperSet(setNo);
      const ids = paper.sections.flatMap((section) => section.questionIds);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('频次均衡：200 套摊平题次，全部题目都被用上且单题频次极差 ≤ 2', () => {
    const usage = questionUsage();
    const groups = new Map<string, number[]>();
    for (const question of ALL_QUESTIONS) {
      const key =
        question.type === 'solve' ? `solve:${question.solveKind ?? 'experiment'}` : question.type;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(usage.get(question.id) ?? 0);
    }

    const expected: Record<string, number> = {
      choice: 0,
      fill: 0,
      'solve:experiment': 0,
      'solve:calculation': 0,
    };
    for (let setNo = 1; setNo <= GENERATED_SET_COUNT; setNo += 1) {
      const template = PAPER_TEMPLATES[(setNo - 1) % PAPER_TEMPLATES.length];
      expected.choice += template.choice;
      expected.fill += template.fill;
      expected['solve:experiment'] += template.experiment;
      expected['solve:calculation'] += template.calculation;
    }

    for (const [key, total] of Object.entries(expected)) {
      const counts = groups.get(key) ?? [];
      expect(counts.length, `${key} 池为空`).toBeGreaterThan(0);
      expect(
        counts.reduce((sum, count) => sum + count, 0),
        `${key} 题次合计`,
      ).toBe(total);
      const min = Math.min(...counts);
      const max = Math.max(...counts);
      expect(min, `${key} 存在从未入卷的冷门题`).toBeGreaterThan(0);
      expect(max - min, `${key} 使用频次极差过大`).toBeLessThanOrEqual(2);
    }

    const uncovered = ALL_QUESTIONS.filter((question) => (usage.get(question.id) ?? 0) === 0);
    expect(uncovered.map((question) => question.id)).toEqual([]);
  });
});
