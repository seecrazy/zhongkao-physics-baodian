import type { Paper, PaperSection, Question } from '../data/types';
import type { ModuleId } from '../data/modules';
import { MODULES } from '../data/modules';
import { ALL_QUESTIONS } from '../data/questions';

/**
 * 限时模考组卷生成器：从全题库（1699 题）按固定种子确定性生成 200 套仿真卷。
 *
 * - 同一 setNo 永远得到同一张卷（可分享、可复现、可测试）；
 * - 结构从三种模板轮换（分值均为 100 分 / 90 分钟）；
 * - 约束：同卷不重复、八大模块全覆盖、题型与分值合规、
 *   experiment 区只放 solveKind='experiment'、calculation 区只放 solveKind='calculation'。
 */

export const GENERATED_SET_COUNT = 200;

export interface PaperTemplate {
  id: 'classic' | 'heavy' | 'balanced';
  label: string;
  choice: number;
  fill: number;
  experiment: number;
  calculation: number;
}

/** 三种结构模板，按 setNo 轮换；分值均合 100 分。 */
export const PAPER_TEMPLATES: PaperTemplate[] = [
  { id: 'classic', label: '经典全真卷', choice: 12, fill: 6, experiment: 4, calculation: 3 },
  { id: 'heavy', label: '实验计算强化卷', choice: 8, fill: 4, experiment: 6, calculation: 3 },
  { id: 'balanced', label: '均衡模拟卷', choice: 10, fill: 5, experiment: 5, calculation: 3 },
];

export const SECTION_POINTS = {
  choice: 2,
  fill: 3,
  experiment: 7,
  calculation: 10,
} as const;

type PoolKind = 'choice' | 'fill' | 'experiment' | 'calculation';

const MODULE_IDS = MODULES.map((module) => module.id);
const MODULE_TITLE = new Map(MODULES.map((module) => [module.id, module.title]));

/** 确定性伪随机数（mulberry32）。 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rand: () => number): T[] {
  const result = items.slice();
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rand() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

function pickOne<T>(items: T[], rand: () => number): T {
  return items[Math.floor(rand() * items.length)];
}

interface Pools {
  choice: Map<ModuleId, Question[]>;
  fill: Map<ModuleId, Question[]>;
  experiment: Map<ModuleId, Question[]>;
  calculation: Map<ModuleId, Question[]>;
}

function emptyPoolMap(): Map<ModuleId, Question[]> {
  return new Map(MODULE_IDS.map((id) => [id, [] as Question[]]));
}

let cachedPools: Pools | null = null;

/** 按题型 × 模块建池（模块内顺序稳定，随机由种子驱动）。 */
function getPools(): Pools {
  if (cachedPools) return cachedPools;
  const pools: Pools = {
    choice: emptyPoolMap(),
    fill: emptyPoolMap(),
    experiment: emptyPoolMap(),
    calculation: emptyPoolMap(),
  };
  for (const question of ALL_QUESTIONS) {
    if (question.type === 'choice') {
      pools.choice.get(question.moduleId)!.push(question);
    } else if (question.type === 'fill') {
      pools.fill.get(question.moduleId)!.push(question);
    } else if (question.type === 'solve') {
      const kind = question.solveKind ?? 'experiment';
      pools[kind].get(question.moduleId)!.push(question);
    }
  }
  cachedPools = pools;
  return pools;
}

function templateFor(setNo: number): PaperTemplate {
  return PAPER_TEMPLATES[(setNo - 1) % PAPER_TEMPLATES.length];
}

function pickModulesForSlots(
  kind: PoolKind,
  slots: number,
  taken: Set<ModuleId>,
  pools: Pools,
  rand: () => number,
): ModuleId[] {
  // 优先选尚未被其他题型占用的模块，保证覆盖；再从有池量的模块里随机补齐。
  const available = MODULE_IDS.filter(
    (id) => !taken.has(id) && pools[kind].get(id)!.length > 0,
  );
  const rest = MODULE_IDS.filter(
    (id) => taken.has(id) === false || true,
  ).filter((id) => !available.includes(id) && pools[kind].get(id)!.length > 0);
  const chosen: ModuleId[] = [];
  const candidates = [...shuffle(available, rand), ...shuffle(rest, rand)];
  for (const id of candidates) {
    if (chosen.length >= slots) break;
    if (chosen.includes(id)) continue;
    chosen.push(id);
    taken.add(id);
  }
  return chosen;
}

/**
 * 在候选中选择「历史使用次数最少」的题（并列时用种子随机挑）。
 * 配合按套号顺序生成的全局计数，把题库使用摊平——重复越少、两两重题期望越低。
 */
function pickLeastUsed(
  candidates: Question[],
  rand: () => number,
  countOf: (questionId: string) => number,
): Question {
  let min = Infinity;
  for (const question of candidates) {
    const count = countOf(question.id);
    if (count < min) min = count;
  }
  const least = candidates.filter((question) => countOf(question.id) === min);
  return pickOne(least, rand);
}

function fillRandomSlots(
  kind: PoolKind,
  slots: number,
  usedIds: Set<string>,
  pools: Pools,
  rand: () => number,
  countOf: (questionId: string) => number,
): Question[] {
  const picked: Question[] = [];
  for (let index = 0; index < slots; index += 1) {
    const candidates: Question[] = [];
    for (const id of MODULE_IDS) {
      for (const question of pools[kind].get(id)!) {
        if (!usedIds.has(question.id)) candidates.push(question);
      }
    }
    if (candidates.length === 0) break;
    const question = pickLeastUsed(candidates, rand, countOf);
    picked.push(question);
    usedIds.add(question.id);
  }
  return picked;
}

function assignSectionQuestions(
  kind: PoolKind,
  slots: number,
  pools: Pools,
  rand: () => number,
  usedIds: Set<string>,
  covered: Set<ModuleId>,
  countOf: (questionId: string) => number,
): Question[] {
  const chosenModules = pickModulesForSlots(kind, slots, covered, pools, rand);
  const picked: Question[] = [];
  for (const moduleId of chosenModules) {
    const candidates = pools[kind].get(moduleId)!.filter((question) => !usedIds.has(question.id));
    if (candidates.length === 0) continue;
    const question = pickLeastUsed(candidates, rand, countOf);
    picked.push(question);
    usedIds.add(question.id);
  }
  if (picked.length < slots) {
    picked.push(...fillRandomSlots(kind, slots - picked.length, usedIds, pools, rand, countOf));
  }
  return picked;
}

function sectionOf(id: string, title: string, count: number, points: number, kind: PoolKind): PaperSection {
  const tail =
    kind === 'choice'
      ? '每小题只有一个正确选项。'
      : kind === 'fill'
        ? '请把答案写在横线上，注意数值与单位。'
        : kind === 'experiment'
          ? '请写出必要的依据与步骤，交卷后按评分点自评。'
          : '请写出必要的文字说明、公式、代入过程与单位。';
  return {
    id,
    title,
    instruction: `本大题共 ${count} 小题，每小题 ${points} 分，共 ${count * points} 分。${tail}`,
    questionIds: [],
    pointsByQuestion: {},
  };
}

function buildSections(
  template: PaperTemplate,
  questions: Record<PoolKind, Question[]>,
): PaperSection[] {
  const sections: PaperSection[] = [
    sectionOf('choice', '一、选择题', template.choice, SECTION_POINTS.choice, 'choice'),
    sectionOf('fill', '二、填空题', template.fill, SECTION_POINTS.fill, 'fill'),
    sectionOf('experiment', '三、实验与探究', template.experiment, SECTION_POINTS.experiment, 'experiment'),
    sectionOf('calculation', '四、计算与综合', template.calculation, SECTION_POINTS.calculation, 'calculation'),
  ];
  const kinds: PoolKind[] = ['choice', 'fill', 'experiment', 'calculation'];
  sections.forEach((section, index) => {
    const kind = kinds[index];
    const points = SECTION_POINTS[kind];
    for (const question of questions[kind]) {
      section.questionIds.push(question.id);
      section.pointsByQuestion[question.id] = points;
    }
  });
  return sections;
}

/**
 * 尝试生成第 setNo 套：`baseline` 是前序套号已用题次（跨卷频次），返回的 delta 是本套增量。
 * 校验失败返回 null，delta 一并丢弃（不污染全局计数）。
 */
function attempt(
  setNo: number,
  round: number,
  baseline: Map<string, number>,
): { paper: Paper; delta: Map<string, number> } | null {
  const template = templateFor(setNo);
  const pools = getPools();
  const rand = mulberry32(setNo * 1921 + round * 7919 + 13);
  const usedIds = new Set<string>();
  const covered = new Set<ModuleId>();
  const countOf = (questionId: string) => baseline.get(questionId) ?? 0;

  const byKind: Record<PoolKind, Question[]> = {
    choice: [],
    fill: [],
    experiment: [],
    calculation: [],
  };
  byKind.calculation = assignSectionQuestions('calculation', template.calculation, pools, rand, usedIds, covered, countOf);
  byKind.experiment = assignSectionQuestions('experiment', template.experiment, pools, rand, usedIds, covered, countOf);
  byKind.choice = assignSectionQuestions('choice', template.choice, pools, rand, usedIds, covered, countOf);
  byKind.fill = assignSectionQuestions('fill', template.fill, pools, rand, usedIds, covered, countOf);

  if (
    byKind.choice.length !== template.choice ||
    byKind.fill.length !== template.fill ||
    byKind.experiment.length !== template.experiment ||
    byKind.calculation.length !== template.calculation
  ) {
    return null;
  }

  const delta = new Map<string, number>();
  for (const questions of Object.values(byKind)) {
    for (const question of questions) {
      delta.set(question.id, (delta.get(question.id) ?? 0) + 1);
    }
  }

  const sections = buildSections(template, byKind);
  const pad = String(setNo).padStart(3, '0');
  const paper: Paper = {
    id: `gen-${pad}`,
    title: `组卷仿真卷 ${pad} · ${template.label}`,
    subtitle: `100 分制 · ${template.choice + template.fill + template.experiment + template.calculation} 题 · 90 分钟`,
    durationMinutes: 90,
    scoreSystem: 100,
    totalScore: 100,
    intro:
      `第 ${setNo} 套智能组卷，${template.label}结构：选择 ${template.choice}、填空 ${template.fill}、` +
      `实验探究 ${template.experiment}、计算综合 ${template.calculation}，八大模块全覆盖。` +
      '按考场节奏作答：先易后难，卡题超过 3 分钟先跳过。交卷后选择与填空自动判分，实验与计算题按评分点自评。',
    sections,
  };

  const errors = validateGeneratedPaper(paper);
  return errors.length === 0 ? { paper, delta } : null;
}

/**
 * 校验生成卷；返回错误列表（空数组 = 合规）。
 * 同时供测试与生成时自检。
 */
export function validateGeneratedPaper(paper: Paper): string[] {
  const errors: string[] = [];
  const pools = getPools();
  const pointFor: Record<string, number> = {
    choice: SECTION_POINTS.choice,
    fill: SECTION_POINTS.fill,
    experiment: SECTION_POINTS.experiment,
    calculation: SECTION_POINTS.calculation,
  };
  const kindFor: Record<string, PoolKind> = {
    choice: 'choice',
    fill: 'fill',
    experiment: 'experiment',
    calculation: 'calculation',
  };

  if (paper.totalScore !== 100) errors.push(`总分 ${paper.totalScore} ≠ 100`);
  if (paper.sections.length !== 4) errors.push('大题数不是 4');

  const seen = new Set<string>();
  const covered = new Set<ModuleId>();
  for (const section of paper.sections) {
    const kind = kindFor[section.id];
    if (!kind) {
      errors.push(`未知大题 ${section.id}`);
      continue;
    }
    for (const questionId of section.questionIds) {
      if (seen.has(questionId)) errors.push(`重复题 ${questionId}`);
      seen.add(questionId);
      const question = ALL_QUESTIONS.find((item) => item.id === questionId);
      if (!question) {
        errors.push(`题目不存在 ${questionId}`);
        continue;
      }
      covered.add(question.moduleId);
      if (kind === 'choice' || kind === 'fill') {
        if (question.type !== kind) errors.push(`${questionId} 应为 ${kind} 型`);
      } else if (question.type !== 'solve' || question.solveKind !== kind) {
        errors.push(`${questionId} 不属于 ${kind}`);
      }
      if (section.pointsByQuestion[questionId] !== pointFor[kind]) {
        errors.push(`${questionId} 分值错误`);
      }
      // 该题必须真的来自对应模块题型池（防手改）
      const pool = pools[kind].get(question.moduleId) ?? [];
      if (!pool.some((item) => item.id === questionId)) {
        errors.push(`${questionId} 不在 ${kind} 池`);
      }
    }
    const expected = paper.sections.find((item) => item.id === section.id);
    void expected;
  }
  for (const moduleId of MODULE_IDS) {
    if (!covered.has(moduleId)) errors.push(`模块缺席 ${moduleId}`);
  }
  const total = paper.sections.reduce(
    (sum, section) =>
      sum + section.questionIds.reduce((s, id) => s + (section.pointsByQuestion[id] ?? 0), 0),
    0,
  );
  if (total !== 100) errors.push(`分值合计 ${total} ≠ 100`);
  return errors;
}

interface SequenceState {
  /** 已生成的套（按 1..N 连续填充）。 */
  papers: Map<number, Paper>;
  /** 跨卷题次计数：某题已被多少套用过（频次均衡的依据）。 */
  used: Map<string, number>;
}

let sequenceState: SequenceState | null = null;

/**
 * 按 1..upTo 顺序生成并缓存全部套。
 * 频次均衡依赖「先来后到」，所以第 N 套的结果由前 N-1 套决定——
 * 生成顺序固定（1→N），同一 setNo 永远得到同一张卷，确定性不受影响。
 */
function ensureSequence(upTo: number): Map<number, Paper> {
  if (!sequenceState) sequenceState = { papers: new Map(), used: new Map() };
  const state = sequenceState;
  for (let setNo = state.papers.size + 1; setNo <= upTo; setNo += 1) {
    let result: { paper: Paper; delta: Map<string, number> } | null = null;
    for (let round = 0; round < 20 && !result; round += 1) {
      result = attempt(setNo, round, state.used);
    }
    if (!result) throw new Error(`生成第 ${setNo} 套失败：题库约束无解`);
    for (const [questionId, count] of result.delta) {
      state.used.set(questionId, (state.used.get(questionId) ?? 0) + count);
    }
    state.papers.set(setNo, result.paper);
  }
  return state.papers;
}

/** 生成第 setNo 套（1..GENERATED_SET_COUNT）；约束无解时最多重试 20 轮。 */
export function generatePaperSet(setNo: number): Paper {
  if (!Number.isInteger(setNo) || setNo < 1 || setNo > GENERATED_SET_COUNT) {
    throw new Error(`setNo 超出范围: ${setNo}`);
  }
  return ensureSequence(setNo).get(setNo)!;
}

/**
 * 全部 200 套生成后，每道题被多少套用过（仅统计生成卷引用的题）。
 * 测试用它断言「频次上限」——任何一题都不会被过度重复。
 */
export function questionUsage(): Map<string, number> {
  ensureSequence(GENERATED_SET_COUNT);
  return new Map(sequenceState!.used);
}

export interface PaperSetMeta {
  setNo: number;
  id: string;
  title: string;
  templateLabel: string;
  questionCount: number;
  /** 分值最高的模块（列表页“侧重”展示）。 */
  focus: string;
}

/** 单套元数据（列表页 / 测试用）。 */
export function paperSetMeta(setNo: number): PaperSetMeta {
  const paper = generatePaperSet(setNo);
  const scores = new Map<ModuleId, number>();
  const questionById = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));
  for (const section of paper.sections) {
    for (const questionId of section.questionIds) {
      const question = questionById.get(questionId);
      if (!question) continue;
      scores.set(question.moduleId, (scores.get(question.moduleId) ?? 0) + (section.pointsByQuestion[questionId] ?? 0));
    }
  }
  let focusId: ModuleId = MODULE_IDS[0];
  let focusScore = -1;
  for (const [moduleId, score] of scores) {
    if (score > focusScore) {
      focusId = moduleId;
      focusScore = score;
    }
  }
  const template = templateFor(setNo);
  return {
    setNo,
    id: paper.id,
    title: paper.title,
    templateLabel: template.label,
    questionCount: paper.sections.reduce((sum, section) => sum + section.questionIds.length, 0),
    focus: MODULE_TITLE.get(focusId) ?? '',
  };
}

/** 全部 200 套元数据（构建期调用一次）。 */
export function listPaperSets(): PaperSetMeta[] {
  return Array.from({ length: GENERATED_SET_COUNT }, (_, index) => paperSetMeta(index + 1));
}
