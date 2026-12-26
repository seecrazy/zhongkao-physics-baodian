import type { ModuleId } from './modules';

export type QuestionType = 'choice' | 'fill' | 'solve';
export type QuestionTier = 'basic' | 'medium' | 'hard';

export interface Question {
  id: string;
  moduleId: ModuleId;
  /** 主知识点标签：新题直接写在题内（必须完全匹配 modules.ts 中该模块的 topics 之一）。 */
  topic?: string;
  lessonId: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  tier: QuestionTier;
  type: QuestionType;
  stem: string;
  options?: string[];
  /** Choice questions use a zero-based index. */
  correctIndex?: number;
  /** Display answer for every question type. */
  answer: string;
  /** Fill-in answers accepted after normalisation. */
  acceptableAnswers?: string[];
  solution: string;
  hint: string;
  commonMistake?: string;
  scoringPoints?: string[];
  /** solve 题归属：实验探究 or 计算综合（组卷时按 section 分配，仅 solve 题需要）。 */
  solveKind?: 'experiment' | 'calculation';
  source?: string;
  estimatedSeconds?: number;
}

export interface QuestionView
  extends Omit<
    Question,
    'options' | 'stem' | 'solution' | 'hint' | 'commonMistake' | 'scoringPoints'
  > {
  optionsHtml?: string[];
  stemHtml: string;
  solutionHtml: string;
  answerHtml: string;
  hintHtml: string;
  commonMistakeHtml?: string;
  scoringPointsHtml?: string[];
}

export type GradableQuestion = Pick<
  Question,
  'id' | 'type' | 'correctIndex' | 'answer' | 'acceptableAnswers'
> & {
  tier?: QuestionTier;
  moduleId?: ModuleId;
};

export interface LessonMeta {
  slug: string;
  title: string;
  moduleId: ModuleId;
  order: number;
  summary: string;
  goal: string;
  time: number;
  difficulty: '基础' | '中档' | '综合';
  tags: string[];
  prerequisites: string[];
  exerciseIds: string[];
  keyPoints: string[];
  pitfalls: string[];
  checks: string[];
}

export interface PaperSection {
  id: string;
  title: string;
  instruction: string;
  questionIds: string[];
  pointsByQuestion: Record<string, number>;
}

export interface Paper {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  scoreSystem: 80 | 100 | 120;
  totalScore: number;
  intro: string;
  sections: PaperSection[];
}

export interface FormulaItem {
  id: string;
  category: string;
  title: string;
  formula: string;
  plain: string;
  condition: string;
  caution?: string;
}

export interface DiagnosticQuestionRef {
  id: string;
  section: 'diagnostic';
}
