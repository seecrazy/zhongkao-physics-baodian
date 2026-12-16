import { describe, expect, it } from 'vitest';
import { MOCK_PAPER, MOCK_PAPER_2, paperQuestionIds } from '../../data/papers';
import { ALL_QUESTIONS } from '../../data/questions';
import type { MockResponses, SelfScores } from '../types';
import {
  convertScore,
  maxPaperScore,
  paperEntries,
  scoreMock,
  validatePaper,
} from '../mock';

describe('paper structure', () => {
  it('仿真卷为 25 题、100 分、90 分钟', () => {
    expect(paperQuestionIds(MOCK_PAPER)).toHaveLength(25);
    expect(maxPaperScore(MOCK_PAPER)).toBe(100);
    expect(MOCK_PAPER.durationMinutes).toBe(90);
    expect(MOCK_PAPER.totalScore).toBe(100);
    expect(validatePaper(MOCK_PAPER, ALL_QUESTIONS)).toEqual([]);
  });

  it('题号连续，四个大题分值正确', () => {
    const entries = paperEntries(MOCK_PAPER);
    expect(entries.map((entry) => entry.number)).toEqual(
      Array.from({ length: 25 }, (_, index) => index + 1),
    );
    const bySection = new Map<string, number>();
    for (const entry of entries) {
      bySection.set(entry.sectionId, (bySection.get(entry.sectionId) ?? 0) + entry.points);
    }
    expect(bySection.get('choice')).toBe(24);
    expect(bySection.get('fill')).toBe(18);
    expect(bySection.get('experiment')).toBe(28);
    expect(bySection.get('calculation')).toBe(30);
  });

  it('校验能发现重复、缺题与总分错误', () => {
    const broken = {
      ...MOCK_PAPER,
      totalScore: 999,
      sections: [
        {
          ...MOCK_PAPER.sections[0],
          questionIds: ['sl-01', 'sl-01', 'missing-question'],
          pointsByQuestion: { 'sl-01': 3, 'missing-question': 0 },
        },
      ],
    };
    const errors = validatePaper(broken, ALL_QUESTIONS);
    expect(errors.some((error) => error.includes('重复题目'))).toBe(true);
    expect(errors.some((error) => error.includes('缺少题目 missing-question'))).toBe(true);
    expect(errors.some((error) => error.includes('分值无效'))).toBe(true);
    expect(errors.some((error) => error.includes('试卷标注 999 分'))).toBe(true);
  });
});

describe('scoreMock', () => {
  const questionMap = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));
  const ids = paperQuestionIds(MOCK_PAPER);

  it('未作答时客观题判零，实验与计算题等待自评', () => {
    const result = scoreMock(MOCK_PAPER, ALL_QUESTIONS, {}, {});
    expect(result.maxScore).toBe(100);
    expect(result.total).toBe(0);
    expect(result.percent).toBe(0);
    expect(result.pendingSolveIds).toHaveLength(7);
    expect(result.wrongIds).toHaveLength(18);
    expect(result.questionScores).toHaveLength(25);
    expect(result.byModule.length).toBeGreaterThan(0);
  });

  it('客观题全对且实验计算题满分自评得到 100 分', () => {
    const responses: MockResponses = {};
    const selfScores: SelfScores = {};
    for (const id of ids) {
      const question = questionMap.get(id)!;
      if (question.type === 'choice') {
        responses[id] = { choiceIndex: question.correctIndex };
      } else if (question.type === 'fill') {
        responses[id] = { text: question.answer };
      } else {
        const points = paperEntries(MOCK_PAPER).find((entry) => entry.questionId === id)!.points;
        selfScores[id] = points;
      }
    }
    const result = scoreMock(MOCK_PAPER, ALL_QUESTIONS, responses, selfScores);
    expect(result.total).toBe(100);
    expect(result.autoScore).toBe(42);
    expect(result.selfScore).toBe(58);
    expect(result.percent).toBe(100);
    expect(result.pendingSolveIds).toEqual([]);
    expect(result.wrongIds).toEqual([]);
  });

  it('自评分数会被限制在 0 到该题满分之间', () => {
    const solveId = 'pk-19';
    const result = scoreMock(MOCK_PAPER, ALL_QUESTIONS, {}, { [solveId]: 999 });
    const solveScore = result.questionScores.find((item) => item.questionId === solveId);
    expect(solveScore?.awarded).toBe(7);
    expect(result.selfScore).toBe(7);

    const negative = scoreMock(MOCK_PAPER, ALL_QUESTIONS, {}, { [solveId]: -10 });
    expect(negative.questionScores.find((item) => item.questionId === solveId)?.awarded).toBe(0);
  });

  it('试卷引用不存在的题目会直接报错', () => {
    const broken = {
      ...MOCK_PAPER,
      sections: [
        {
          id: 'bad',
          title: 'bad',
          instruction: '',
          questionIds: ['does-not-exist'],
          pointsByQuestion: { 'does-not-exist': 3 },
        },
      ],
    };
    expect(() => scoreMock(broken, ALL_QUESTIONS, {}, {})).toThrow(
      'Paper references missing question',
    );
  });
});

describe('卷二 scoring', () => {
  const questionMap = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));
  const ids = paperQuestionIds(MOCK_PAPER_2);

  it('结构合法：21 题、100 分、9 道大题待自评', () => {
    expect(validatePaper(MOCK_PAPER_2, ALL_QUESTIONS)).toEqual([]);
    expect(maxPaperScore(MOCK_PAPER_2)).toBe(100);
    const result = scoreMock(MOCK_PAPER_2, ALL_QUESTIONS, {}, {});
    expect(result.maxScore).toBe(100);
    expect(result.pendingSolveIds).toHaveLength(9);
    expect(result.questionScores).toHaveLength(21);
  });

  it('客观题全对且大题满分自评得到 100 分', () => {
    const responses: MockResponses = {};
    const selfScores: SelfScores = {};
    for (const id of ids) {
      const question = questionMap.get(id)!;
      if (question.type === 'choice') {
        responses[id] = { choiceIndex: question.correctIndex };
      } else if (question.type === 'fill') {
        responses[id] = { text: question.answer };
      } else {
        const points = paperEntries(MOCK_PAPER_2).find((entry) => entry.questionId === id)!.points;
        selfScores[id] = points;
      }
    }
    const result = scoreMock(MOCK_PAPER_2, ALL_QUESTIONS, responses, selfScores);
    expect(result.total).toBe(100);
    expect(result.autoScore).toBe(28);
    expect(result.selfScore).toBe(72);
    expect(result.percent).toBe(100);
    expect(result.pendingSolveIds).toEqual([]);
    expect(result.wrongIds).toEqual([]);
  });
});

describe('convertScore', () => {
  it('100 分制折算到 120 分制并保留一位小数', () => {
    expect(convertScore(50, 100, 120)).toBe(60);
    expect(convertScore(95, 100, 80)).toBe(76);
    expect(convertScore(100, 100, 120)).toBe(120);
  });

  it('异常满分不会产生除零结果', () => {
    expect(convertScore(50, 0, 120)).toBe(0);
  });
});
