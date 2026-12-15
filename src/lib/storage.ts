import { toDateKey } from './date';
import { bumpDaily } from './progress';
import { createMistake, scheduleReview } from './review';
import type {
  AppSettings,
  AttemptRecord,
  BackupData,
  DailyStat,
  DiagnosticResult,
  LearningGoal,
  LessonProgress,
  MistakeRecord,
  MistakeState,
  MockAttemptRecord,
  MockSession,
  ProgressState,
  ReviewGrade,
  ScoreSystem,
} from './types';
import type { ModuleId } from '../data/modules';

export const DATA_CHANGED_EVENT = 'zkwl:data-changed';

export const STORAGE_KEYS = {
  settings: 'zkwl:settings:v1',
  progress: 'zkwl:progress:v1',
  mistakes: 'zkwl:mistakes:v1',
  mockSession: 'zkwl:mock-session:v1',
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

function hasBrowserStorage(): boolean {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

function readJson<T>(key: StorageKey, fallback: T): T {
  if (!hasBrowserStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: StorageKey, value: unknown): boolean {
  if (!hasBrowserStorage()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    emitDataChanged(key);
    return true;
  } catch {
    return false;
  }
}

export function emitDataChanged(key?: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(DATA_CHANGED_EVENT, { detail: { key } }));
}

export function createDefaultSettings(now: Date = new Date()): AppSettings {
  return {
    version: 1,
    scoreSystem: 100,
    goal: 'steady',
    region: '',
    updatedAt: now.toISOString(),
  };
}

export function loadSettings(): AppSettings {
  const fallback = createDefaultSettings();
  const stored = readJson<Partial<AppSettings>>(STORAGE_KEYS.settings, {});
  const scoreSystem: ScoreSystem =
    stored.scoreSystem === 80 || stored.scoreSystem === 120 ? stored.scoreSystem : 100;
  const goal: LearningGoal =
    stored.goal === 'foundation' || stored.goal === 'full' || stored.goal === 'steady'
      ? stored.goal
      : 'steady';
  return {
    ...fallback,
    ...stored,
    scoreSystem,
    goal,
    region: typeof stored.region === 'string' ? stored.region : '',
  };
}

export function saveSettings(
  patch: Partial<Pick<AppSettings, 'scoreSystem' | 'goal' | 'region'>>,
  now: Date = new Date(),
): AppSettings {
  const next: AppSettings = {
    ...loadSettings(),
    ...patch,
    version: 1,
    updatedAt: now.toISOString(),
  };
  writeJson(STORAGE_KEYS.settings, next);
  return next;
}

export function createDefaultProgress(): ProgressState {
  return {
    version: 1,
    attempts: {},
    lessons: {},
    activity: {},
    daily: {},
    mockAttempts: [],
  };
}

function sanitizeDaily(value: unknown): Record<string, DailyStat> {
  if (!value || typeof value !== 'object') return {};
  const result: Record<string, DailyStat> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!entry || typeof entry !== 'object') continue;
    const { correct, total } = entry as Partial<DailyStat>;
    if (typeof correct === 'number' && typeof total === 'number') {
      result[key] = { correct, total };
    }
  }
  return result;
}

export function loadProgress(): ProgressState {
  const raw = readJson<Partial<ProgressState>>(STORAGE_KEYS.progress, {});
  const fallback = createDefaultProgress();
  return {
    ...fallback,
    ...raw,
    version: 1,
    attempts: raw.attempts && typeof raw.attempts === 'object' ? raw.attempts : {},
    lessons: raw.lessons && typeof raw.lessons === 'object' ? raw.lessons : {},
    activity: raw.activity && typeof raw.activity === 'object' ? raw.activity : {},
    daily: sanitizeDaily(raw.daily),
    mockAttempts: Array.isArray(raw.mockAttempts) ? raw.mockAttempts : [],
  };
}

export function saveProgress(progress: ProgressState): boolean {
  return writeJson(STORAGE_KEYS.progress, progress);
}

export function updateProgress(mutator: (progress: ProgressState) => ProgressState): ProgressState {
  const current = loadProgress();
  const next = mutator(current);
  saveProgress(next);
  return next;
}

export function recordAttempt(
  questionId: string,
  correct: boolean,
  now: Date = new Date(),
): ProgressState {
  return updateProgress((progress) => {
    const previous: AttemptRecord | undefined = progress.attempts[questionId];
    const attempt: AttemptRecord = {
      attempts: (previous?.attempts ?? 0) + 1,
      correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
      lastAt: now.toISOString(),
      lastCorrect: correct,
    };
    const key = toDateKey(now);
    return {
      ...progress,
      attempts: { ...progress.attempts, [questionId]: attempt },
      activity: {
        ...progress.activity,
        [key]: (progress.activity[key] ?? 0) + 1,
      },
      daily: bumpDaily(progress.daily ?? {}, key, correct),
    };
  });
}

export function recordLessonVisit(slug: string, now: Date = new Date()): ProgressState {
  return updateProgress((progress) => {
    const previous: LessonProgress = progress.lessons[slug] ?? {};
    return {
      ...progress,
      lessons: {
        ...progress.lessons,
        [slug]: { ...previous, lastVisitedAt: now.toISOString() },
      },
    };
  });
}

export function markLessonComplete(slug: string, now: Date = new Date()): ProgressState {
  return updateProgress((progress) => {
    const previous: LessonProgress = progress.lessons[slug] ?? {};
    const key = toDateKey(now);
    return {
      ...progress,
      lessons: {
        ...progress.lessons,
        [slug]: {
          ...previous,
          lastVisitedAt: previous.lastVisitedAt ?? now.toISOString(),
          completedAt: now.toISOString(),
        },
      },
      activity: {
        ...progress.activity,
        [key]: (progress.activity[key] ?? 0) + 1,
      },
    };
  });
}

export function saveDiagnostic(result: DiagnosticResult): ProgressState {
  return updateProgress((progress) => ({ ...progress, diagnostic: result }));
}

export function recordMockAttempt(attempt: MockAttemptRecord): ProgressState {
  return updateProgress((progress) => ({
    ...progress,
    mockAttempts: [attempt, ...progress.mockAttempts].slice(0, 20),
  }));
}

export function createDefaultMistakes(): MistakeState {
  return { version: 1, items: {} };
}

export function loadMistakes(): MistakeState {
  const raw = readJson<Partial<MistakeState>>(STORAGE_KEYS.mistakes, {});
  return {
    ...createDefaultMistakes(),
    ...raw,
    version: 1,
    items: raw.items && typeof raw.items === 'object' ? raw.items : {},
  };
}

export function saveMistakes(state: MistakeState): boolean {
  return writeJson(STORAGE_KEYS.mistakes, state);
}

export function addMistake(
  questionId: string,
  moduleId: ModuleId,
  errorType: string,
  now: Date = new Date(),
): MistakeState {
  const state = loadMistakes();
  const previous = state.items[questionId];
  const nextRecord: MistakeRecord = previous
    ? {
        ...createMistake(questionId, moduleId, errorType, now),
        createdAt: previous.createdAt,
        lapses: previous.lapses + 1,
      }
    : createMistake(questionId, moduleId, errorType, now);
  const next = {
    ...state,
    items: { ...state.items, [questionId]: nextRecord },
  };
  saveMistakes(next);
  return next;
}

export function reviewMistake(
  questionId: string,
  grade: ReviewGrade,
  now: Date = new Date(),
): MistakeState {
  const state = loadMistakes();
  const record = state.items[questionId];
  if (!record) return state;
  const nextRecord = scheduleReview(record, grade, now);
  const next = { ...state, items: { ...state.items, [questionId]: nextRecord } };
  saveMistakes(next);
  return next;
}

export function setMistakeErrorType(questionId: string, errorType: string): MistakeState {
  const state = loadMistakes();
  const record = state.items[questionId];
  if (!record) return state;
  const next = {
    ...state,
    items: {
      ...state.items,
      [questionId]: { ...record, errorType, updatedAt: new Date().toISOString() },
    },
  };
  saveMistakes(next);
  return next;
}

export function removeMistake(questionId: string): MistakeState {
  const state = loadMistakes();
  const items = { ...state.items };
  delete items[questionId];
  const next = { ...state, items };
  saveMistakes(next);
  return next;
}

export function loadMockSession(): MockSession | null {
  const value = readJson<MockSession | null>(STORAGE_KEYS.mockSession, null);
  if (!value || value.version !== 1 || typeof value.answers !== 'object') return null;
  return value;
}

export function saveMockSession(session: MockSession): boolean {
  return writeJson(STORAGE_KEYS.mockSession, session);
}

export function clearMockSession(): void {
  if (!hasBrowserStorage()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEYS.mockSession);
    emitDataChanged(STORAGE_KEYS.mockSession);
  } catch {
    // Ignore storage failures.
  }
}

export function createBackup(now: Date = new Date()): BackupData {
  return {
    format: 'zhongkao-physics-baodian-backup',
    version: 1,
    exportedAt: now.toISOString(),
    settings: loadSettings(),
    progress: loadProgress(),
    mistakes: loadMistakes(),
    mockSession: loadMockSession(),
  };
}

export function isBackupData(value: unknown): value is BackupData {
  if (!value || typeof value !== 'object') return false;
  const data = value as Partial<BackupData>;
  return (
    data.format === 'zhongkao-physics-baodian-backup' &&
    data.version === 1 &&
    Boolean(data.settings) &&
    Boolean(data.progress) &&
    Boolean(data.mistakes)
  );
}

export function restoreBackup(
  backup: BackupData,
): { settings: boolean; progress: boolean; mistakes: boolean; mockSession: boolean } {
  const result = {
    settings: writeJson(STORAGE_KEYS.settings, backup.settings),
    progress: writeJson(STORAGE_KEYS.progress, backup.progress),
    mistakes: writeJson(STORAGE_KEYS.mistakes, backup.mistakes),
    mockSession:
      backup.mockSession === null
        ? (clearMockSession(), true)
        : writeJson(STORAGE_KEYS.mockSession, backup.mockSession),
  };
  emitDataChanged();
  return result;
}

export function resetAllData(): void {
  if (!hasBrowserStorage()) return;
  try {
    Object.values(STORAGE_KEYS).forEach((key) => window.localStorage.removeItem(key));
    emitDataChanged();
  } catch {
    // Ignore storage failures.
  }
}

export function dataBytes(): number {
  if (!hasBrowserStorage()) return 0;
  try {
    return Object.values(STORAGE_KEYS).reduce((total, key) => {
      const value = window.localStorage.getItem(key);
      return total + (value ? new Blob([value]).size : 0);
    }, 0);
  } catch {
    return 0;
  }
}
