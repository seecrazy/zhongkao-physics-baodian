import type { ModuleId } from '../data/modules';
import type { QuestionTier } from '../data/types';

export type ScoreSystem = 80 | 100 | 120;
export type LearningGoal = 'foundation' | 'steady' | 'full';

export interface AppSettings {
  version: 1;
  scoreSystem: ScoreSystem;
  goal: LearningGoal;
  region: string;
  updatedAt: string;
}

export interface AttemptRecord {
  attempts: number;
  correct: number;
  lastAt: string;
  lastCorrect: boolean;
}

/** 每日作答统计（用于近 30 天正确率趋势图）。 */
export interface DailyStat {
  correct: number;
  total: number;
}

export interface LessonProgress {
  completedAt?: string;
  lastVisitedAt?: string;
}

export interface PlanDay {
  day: number;
  title: string;
  description: string;
  minutes: number;
  moduleId?: ModuleId;
  lessonSlug?: string;
  taskType: 'diagnose' | 'lesson' | 'practice' | 'review' | 'mock';
}

export interface DiagnosticModuleResult {
  moduleId: ModuleId;
  correct: number;
  total: number;
}

export interface DiagnosticResult {
  completedAt: string;
  correct: number;
  total: number;
  percent: number;
  byTier: Record<QuestionTier, { correct: number; total: number }>;
  byModule: DiagnosticModuleResult[];
  wrongIds: string[];
  plan: PlanDay[];
}

export interface MockAttemptRecord {
  paperId: string;
  paperTitle: string;
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  score: number;
  maxScore: number;
  percent: number;
  byModule: Array<{ moduleId: ModuleId; score: number; maxScore: number }>;
  wrongIds: string[];
}

export interface ProgressState {
  version: 1;
  attempts: Record<string, AttemptRecord>;
  lessons: Record<string, LessonProgress>;
  activity: Record<string, number>;
  /** 每日作答正确率统计；旧数据可能没有该字段。 */
  daily?: Record<string, DailyStat>;
  diagnostic?: DiagnosticResult;
  mockAttempts: MockAttemptRecord[];
}

export type ReviewGrade = 'again' | 'hard' | 'good';

export interface MistakeRecord {
  questionId: string;
  moduleId: ModuleId;
  errorType: string;
  stage: number;
  lapses: number;
  createdAt: string;
  updatedAt: string;
  nextReviewAt: string;
  reviewCount: number;
}

export interface MistakeState {
  version: 1;
  items: Record<string, MistakeRecord>;
}

export type QuestionResponse = {
  choiceIndex?: number;
  text?: string;
};

export type MockResponses = Record<string, QuestionResponse>;
export type SelfScores = Record<string, number>;

export interface MockSession {
  version: 1;
  paperId: string;
  startedAt: string;
  endsAt: string;
  answers: MockResponses;
  selfScores: SelfScores;
  submitted: boolean;
  submittedAt?: string;
  attemptSaved?: boolean;
}

export interface BackupData {
  format: 'zhongkao-physics-baodian-backup';
  version: 1;
  exportedAt: string;
  settings: AppSettings;
  progress: ProgressState;
  mistakes: MistakeState;
  mockSession: MockSession | null;
}
