import type { Question } from '../types';
import type { ModuleId } from '../modules';
import { soundLightQuestions } from './sound-light';
import { heatQuestions } from './heat';
import { densityQuestions } from './density';
import { motionQuestions } from './motion';
import { pressureQuestions } from './pressure';
import { workQuestions } from './work';
import { electricityQuestions } from './electricity';
import { magnetQuestions } from './magnet';
import { paperQuestions } from './paper';
import { paper2Questions } from './paper2';

/** 训练题库（专项训练与诊断使用）。 */
export const QUESTIONS: Question[] = [
  ...soundLightQuestions,
  ...heatQuestions,
  ...densityQuestions,
  ...motionQuestions,
  ...pressureQuestions,
  ...workQuestions,
  ...electricityQuestions,
  ...magnetQuestions,
];

/** 全部题目：训练题库 + 模考卷题目（两套仿真卷）。 */
export const ALL_QUESTIONS: Question[] = [...QUESTIONS, ...paperQuestions, ...paper2Questions];

export const QUESTION_MAP = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));

export function getQuestion(id: string): Question {
  const question = QUESTION_MAP.get(id);
  if (!question) throw new Error(`Unknown question: ${id}`);
  return question;
}

export function getQuestions(ids: string[]): Question[] {
  return ids.map(getQuestion);
}

export function questionsByModule(moduleId: ModuleId): Question[] {
  return QUESTIONS.filter((question) => question.moduleId === moduleId);
}

export function questionsByLesson(lessonId: string): Question[] {
  return QUESTIONS.filter((question) => question.lessonId === lessonId);
}

export function questionCountByTier(): Record<string, number> {
  return QUESTIONS.reduce<Record<string, number>>((counts, question) => {
    counts[question.tier] = (counts[question.tier] ?? 0) + 1;
    return counts;
  }, {});
}
