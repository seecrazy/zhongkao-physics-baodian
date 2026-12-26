import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_META, DIAGNOSTIC_QUESTION_IDS } from '../diagnostic';
import { FORMULAS, FORMULA_CATEGORIES } from '../formulas';
import { MODULES } from '../modules';
import { MOCK_PAPER, MOCK_PAPER_2, paperQuestionIds } from '../papers';
import { ALL_QUESTIONS, QUESTIONS, QUESTION_MAP, questionCountByTier, questionsByModule } from '../questions';
import { TOPIC_BY_QUESTION, TOPIC_IDS, TOPICS, topicModuleId } from '../topics';
import { maxPaperScore, paperEntries, validatePaper } from '../../lib/mock';

const lessonDir = path.resolve('src/content/lessons');
const lessonFiles = fs
  .readdirSync(lessonDir)
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.replace(/\.mdx$/, ''));

describe('学习模块与微课', () => {
  it('八个模块与十八节微课一一对应', () => {
    expect(MODULES).toHaveLength(8);
    expect(lessonFiles).toHaveLength(18);
    const moduleLessonSlugs = MODULES.flatMap((module) => module.lessonSlugs);
    expect(new Set(moduleLessonSlugs).size).toBe(18);
    expect([...moduleLessonSlugs].sort()).toEqual([...lessonFiles].sort());
  });

  it('每个模块至少有 5 道题，且模块 ID 唯一', () => {
    expect(new Set(MODULES.map((module) => module.id)).size).toBe(8);
    for (const module of MODULES) {
      expect(questionsByModule(module.id).length).toBeGreaterThanOrEqual(5);
    }
  });
});

describe('题库完整性', () => {
  it('共 1653 道原创题，46 道模考题（两套卷），ID 唯一', () => {
    expect(QUESTIONS).toHaveLength(1653);
    expect(new Set(QUESTIONS.map((question) => question.id)).size).toBe(1653);
    expect(QUESTION_MAP.size).toBe(1699);
  });

  it('每道题都有题干、答案、解析与提示', () => {
    for (const question of QUESTIONS) {
      expect(question.id).toMatch(/^(sl|ht|dn|mv|pr|wk|el|mg)-\d{2,3}$/);
      expect(question.stem.trim().length).toBeGreaterThan(0);
      expect(question.answer.trim().length).toBeGreaterThan(0);
      expect(question.solution.trim().length).toBeGreaterThan(0);
      expect(question.hint.trim().length).toBeGreaterThan(0);
      expect(question.lessonId.length).toBeGreaterThan(0);
      expect(question.difficulty).toBeGreaterThanOrEqual(1);
      expect(question.difficulty).toBeLessThanOrEqual(5);
      expect(['basic', 'medium', 'hard']).toContain(question.tier);
      expect(lessonFiles).toContain(question.lessonId);
    }
  });

  it('选择题选项与正确索引合法，填空题答案非空', () => {
    for (const question of QUESTIONS) {
      if (question.type === 'choice') {
        expect(question.options?.length).toBeGreaterThanOrEqual(2);
        expect(question.correctIndex).toBeTypeOf('number');
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.options!.length);
        expect(question.scoringPoints).toBeUndefined();
      }
      if (question.type === 'fill') {
        expect(question.answer.length).toBeGreaterThan(0);
        expect(question.options).toBeUndefined();
      }
      if (question.type === 'solve') {
        expect(question.correctIndex).toBeUndefined();
        expect(question.options).toBeUndefined();
      }
    }
  });

  it('三个难度层级都有足够题目', () => {
    const counts = questionCountByTier();
    expect(counts.basic).toBeGreaterThan(0);
    expect(counts.medium).toBeGreaterThan(0);
    expect(counts.hard).toBeGreaterThan(0);
    expect(counts.basic + counts.medium + counts.hard).toBe(1653);
  });

  it('每道题的 moduleId 与 lessonId 属于同一模块', () => {
    for (const module of MODULES) {
      const slugs = new Set(module.lessonSlugs);
      for (const question of questionsByModule(module.id)) {
        expect(slugs.has(question.lessonId)).toBe(true);
      }
    }
  });
});

describe('诊断配置', () => {
  it('16 道诊断题全部存在且不重复', () => {
    expect(DIAGNOSTIC_QUESTION_IDS).toHaveLength(16);
    expect(new Set(DIAGNOSTIC_QUESTION_IDS).size).toBe(16);
    expect(DIAGNOSTIC_META.questionCount).toBe(16);
    for (const id of DIAGNOSTIC_QUESTION_IDS) {
      expect(QUESTION_MAP.has(id)).toBe(true);
    }
  });

  it('诊断题八大模块各 2 道', () => {
    const questions = DIAGNOSTIC_QUESTION_IDS.map((id) => QUESTION_MAP.get(id)!);
    for (const module of MODULES) {
      expect(questions.filter((question) => question.moduleId === module.id)).toHaveLength(2);
    }
  });

  it('诊断覆盖八大模块与三个难度', () => {
    const questions = DIAGNOSTIC_QUESTION_IDS.map((id) => QUESTION_MAP.get(id)!);
    expect(new Set(questions.map((question) => question.moduleId)).size).toBe(8);
    expect(new Set(questions.map((question) => question.tier))).toEqual(
      new Set(['basic', 'medium', 'hard']),
    );
  });

  it('诊断题都能自动判分，适合限时自测', () => {
    const questions = DIAGNOSTIC_QUESTION_IDS.map((id) => QUESTION_MAP.get(id)!);
    for (const question of questions) {
      expect(['choice', 'fill']).toContain(question.type);
    }
  });
});

describe('知识点标签与覆盖', () => {
  it('知识点共 56 个，属于八大模块且 ID 唯一', () => {
    expect(TOPICS).toHaveLength(56);
    expect(new Set(TOPIC_IDS).size).toBe(56);
    const moduleIds = new Set(MODULES.map((module) => module.id));
    for (const topic of TOPICS) {
      expect(moduleIds.has(topic.moduleId)).toBe(true);
    }
  });

  it('每道题（含模考题）都登记了知识点，且属于所在模块', () => {
    for (const question of ALL_QUESTIONS) {
      const topic = TOPIC_BY_QUESTION[question.id];
      expect(topic, `缺少知识点标签：${question.id}`).toBeTruthy();
      expect(topicModuleId(topic!), `知识点不属于任何模块：${topic}`).toBe(question.moduleId);
    }
    expect(Object.keys(TOPIC_BY_QUESTION).sort()).toEqual(
      ALL_QUESTIONS.map((question) => question.id).sort(),
    );
  });

  it('每个知识点至少有 1 道练习题', () => {
    const counts = new Map<string, number>(TOPIC_IDS.map((id) => [id, 0]));
    for (const question of QUESTIONS) {
      const topic = TOPIC_BY_QUESTION[question.id];
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
    const missing = [...counts.entries()].filter(([, count]) => count === 0);
    expect(missing, `无题的知识点：${missing.map(([id]) => id).join('、')}`).toEqual([]);
  });

  it('核心知识点至少 2 道题（训练题 + 模考题合计）', () => {
    const counts = new Map<string, number>(TOPIC_IDS.map((id) => [id, 0]));
    for (const question of ALL_QUESTIONS) {
      const topic = TOPIC_BY_QUESTION[question.id];
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
    const thin = [...counts.entries()].filter(([, count]) => count < 2);
    expect(thin, `题量不足的知识点：${thin.map(([id]) => id).join('、')}`).toEqual([]);
  });
});

describe('仿真卷', () => {
  it('25 道题、100 分，题目全部来自题库', () => {
    const ids = paperQuestionIds(MOCK_PAPER);
    expect(ids).toHaveLength(25);
    expect(new Set(ids).size).toBe(25);
    expect(ids.every((id) => QUESTION_MAP.has(id))).toBe(true);
    expect(maxPaperScore(MOCK_PAPER)).toBe(100);
    expect(validatePaper(MOCK_PAPER, ALL_QUESTIONS)).toEqual([]);
  });

  it('模考卷模块分值分布均衡，无模块缺席', () => {
    const byModule = new Map<string, number>();
    for (const section of MOCK_PAPER.sections) {
      for (const id of section.questionIds) {
        const question = QUESTION_MAP.get(id)!;
        byModule.set(
          question.moduleId,
          (byModule.get(question.moduleId) ?? 0) + section.pointsByQuestion[id],
        );
      }
    }
    expect(byModule.size).toBe(8);
    expect([...byModule.values()].reduce((sum, value) => sum + value, 0)).toBe(100);
    expect(byModule.get('magnet')).toBeGreaterThanOrEqual(4);
    expect(byModule.get('motion')).toBeGreaterThanOrEqual(6);
    expect(byModule.get('heat')).toBeGreaterThanOrEqual(8);
    expect(byModule.get('electricity')).toBeGreaterThanOrEqual(15);
    expect(byModule.get('pressure')).toBeGreaterThanOrEqual(15);
  });

  it('四个大题结构与说明完整', () => {
    expect(MOCK_PAPER.sections).toHaveLength(4);
    expect(MOCK_PAPER.sections.map((section) => section.id)).toEqual([
      'choice',
      'fill',
      'experiment',
      'calculation',
    ]);
    for (const section of MOCK_PAPER.sections) {
      expect(section.title.length).toBeGreaterThan(0);
      expect(section.instruction.length).toBeGreaterThan(0);
      for (const id of section.questionIds) {
        expect(section.pointsByQuestion[id]).toBeGreaterThan(0);
        expect(QUESTION_MAP.get(id)?.type).toBe(
          section.id === 'choice' ? 'choice' : section.id === 'fill' ? 'fill' : 'solve',
        );
      }
    }
  });
});

describe('实验计算强化卷（二）', () => {
  it('21 题、100 分、90 分钟，题目全部来自题库且不重复', () => {
    const ids = paperQuestionIds(MOCK_PAPER_2);
    expect(ids).toHaveLength(21);
    expect(new Set(ids).size).toBe(21);
    expect(ids.every((id) => QUESTION_MAP.has(id))).toBe(true);
    expect(MOCK_PAPER_2.durationMinutes).toBe(90);
    expect(MOCK_PAPER_2.totalScore).toBe(100);
    expect(maxPaperScore(MOCK_PAPER_2)).toBe(100);
    expect(validatePaper(MOCK_PAPER_2, ALL_QUESTIONS)).toEqual([]);
    // 与卷一无重题
    const paper1Ids = new Set(paperQuestionIds(MOCK_PAPER));
    expect(ids.filter((id) => paper1Ids.has(id))).toEqual([]);
  });

  it('四大题分值：选择 16、填空 12、实验 42、计算 30', () => {
    const bySection = new Map<string, number>();
    for (const entry of paperEntries(MOCK_PAPER_2)) {
      bySection.set(entry.sectionId, (bySection.get(entry.sectionId) ?? 0) + entry.points);
    }
    expect(bySection.get('choice')).toBe(16);
    expect(bySection.get('fill')).toBe(12);
    expect(bySection.get('experiment')).toBe(42);
    expect(bySection.get('calculation')).toBe(30);
    expect(bySection.get('experiment')! + bySection.get('calculation')!).toBe(72);
  });

  it('八大模块全部覆盖，题型与大题匹配', () => {
    const byModule = new Map<string, number>();
    for (const entry of paperEntries(MOCK_PAPER_2)) {
      const question = QUESTION_MAP.get(entry.questionId)!;
      byModule.set(question.moduleId, (byModule.get(question.moduleId) ?? 0) + entry.points);
    }
    expect(byModule.size).toBe(8);
    expect([...byModule.values()].reduce((sum, value) => sum + value, 0)).toBe(100);
    for (const section of MOCK_PAPER_2.sections) {
      for (const id of section.questionIds) {
        expect(section.pointsByQuestion[id]).toBeGreaterThan(0);
        expect(QUESTION_MAP.get(id)?.type).toBe(
          section.id === 'choice' ? 'choice' : section.id === 'fill' ? 'fill' : 'solve',
        );
      }
    }
  });

  it('实验与计算题都有评分点', () => {
    for (const section of MOCK_PAPER_2.sections) {
      if (section.id !== 'experiment' && section.id !== 'calculation') continue;
      for (const id of section.questionIds) {
        const question = QUESTION_MAP.get(id)!;
        expect(question.scoringPoints?.length, `${id} 缺少评分点`).toBeGreaterThan(0);
      }
    }
  });
});

describe('公式速查', () => {
  it('26 条公式，ID 唯一，分类合法', () => {
    expect(FORMULAS).toHaveLength(26);
    expect(new Set(FORMULAS.map((formula) => formula.id)).size).toBe(26);
    const categoryIds = new Set<string>(FORMULA_CATEGORIES.map((category) => category.id));
    expect(categoryIds.size).toBe(8);
    for (const formula of FORMULAS) {
      expect(categoryIds.has(formula.category)).toBe(true);
    }
  });

  it('每条公式都有标题、表达式、文字说明与适用条件', () => {
    for (const formula of FORMULAS) {
      expect(formula.title.trim().length).toBeGreaterThan(0);
      expect(formula.formula.trim().length).toBeGreaterThan(0);
      expect(formula.plain.trim().length).toBeGreaterThan(0);
      expect(formula.condition.trim().length).toBeGreaterThan(0);
    }
  });
});
