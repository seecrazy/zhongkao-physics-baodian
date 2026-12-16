import type { Paper } from './types';

/**
 * 限时模考：25 题 · 100 分 · 90 分钟。
 * 结构参照全国主流中考物理试卷：选择 / 填空 / 实验探究 / 计算综合。
 */
export const MOCK_PAPER: Paper = {
  id: 'universal-100-01',
  title: '满分冲刺通用仿真卷（一）',
  subtitle: '100 分制 · 模拟考场',
  durationMinutes: 90,
  scoreSystem: 100,
  totalScore: 100,
  intro:
    '这份精编卷覆盖八大模块，按真实中考结构命题。请按考场节奏作答：先易后难，卡题超过 3 分钟先跳过。交卷后，选择与填空自动判分，实验与计算题按评分点自评。',
  sections: [
    {
      id: 'choice',
      title: '一、选择题',
      instruction: '本大题共 12 小题，每小题 2 分，共 24 分。每小题只有一个正确选项。',
      questionIds: [
        'pk-01',
        'pk-02',
        'pk-03',
        'pk-04',
        'pk-05',
        'pk-06',
        'pk-07',
        'pk-08',
        'pk-09',
        'pk-10',
        'pk-11',
        'pk-12',
      ],
      pointsByQuestion: {
        'pk-01': 2,
        'pk-02': 2,
        'pk-03': 2,
        'pk-04': 2,
        'pk-05': 2,
        'pk-06': 2,
        'pk-07': 2,
        'pk-08': 2,
        'pk-09': 2,
        'pk-10': 2,
        'pk-11': 2,
        'pk-12': 2,
      },
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: '本大题共 6 小题，每小题 3 分，共 18 分。请把答案写在横线上，注意数值与单位。',
      questionIds: ['pk-13', 'pk-14', 'pk-15', 'pk-16', 'pk-17', 'pk-18'],
      pointsByQuestion: {
        'pk-13': 3,
        'pk-14': 3,
        'pk-15': 3,
        'pk-16': 3,
        'pk-17': 3,
        'pk-18': 3,
      },
    },
    {
      id: 'experiment',
      title: '三、实验与探究',
      instruction: '本大题共 4 小题，每小题 7 分，共 28 分。请写出必要的依据与步骤，交卷后按评分点自评。',
      questionIds: ['pk-19', 'pk-20', 'pk-21', 'pk-22'],
      pointsByQuestion: {
        'pk-19': 7,
        'pk-20': 7,
        'pk-21': 7,
        'pk-22': 7,
      },
    },
    {
      id: 'calculation',
      title: '四、计算与综合',
      instruction: '本大题共 3 小题，每小题 10 分，共 30 分。请写出必要的文字说明、公式、代入过程与单位。',
      questionIds: ['pk-23', 'pk-24', 'pk-25'],
      pointsByQuestion: {
        'pk-23': 10,
        'pk-24': 10,
        'pk-25': 10,
      },
    },
  ],
};

/**
 * 限时模考卷（二）：21 题 · 100 分 · 90 分钟。
 * 实验与计算强化卷：实验探究 42 分、计算综合 30 分，共占 72 分。
 */
export const MOCK_PAPER_2: Paper = {
  id: 'universal-100-02',
  title: '实验计算强化仿真卷（二）',
  subtitle: '100 分制 · 实验计算占 72 分',
  durationMinutes: 90,
  scoreSystem: 100,
  totalScore: 100,
  intro:
    '这份强化卷专攻中考最容易拉开分差的两块：实验探究与计算综合。实验题按步骤给分，计算题按公式、代入、结果、单位四个环节自评。先做完整卷（一）打基础，再用本卷检验输出的稳定性。',
  sections: [
    {
      id: 'choice',
      title: '一、选择题',
      instruction: '本大题共 8 小题，每小题 2 分，共 16 分。每小题只有一个正确选项。',
      questionIds: [
        'pk2-01',
        'pk2-02',
        'pk2-03',
        'pk2-04',
        'pk2-05',
        'pk2-06',
        'pk2-07',
        'pk2-08',
      ],
      pointsByQuestion: {
        'pk2-01': 2,
        'pk2-02': 2,
        'pk2-03': 2,
        'pk2-04': 2,
        'pk2-05': 2,
        'pk2-06': 2,
        'pk2-07': 2,
        'pk2-08': 2,
      },
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: '本大题共 4 小题，每小题 3 分，共 12 分。',
      questionIds: ['pk2-09', 'pk2-10', 'pk2-11', 'pk2-12'],
      pointsByQuestion: {
        'pk2-09': 3,
        'pk2-10': 3,
        'pk2-11': 3,
        'pk2-12': 3,
      },
    },
    {
      id: 'experiment',
      title: '三、实验与探究',
      instruction: '本大题共 6 小题，每小题 7 分，共 42 分。按实验步骤与结论给分。',
      questionIds: [
        'pk2-13',
        'pk2-14',
        'pk2-15',
        'pk2-16',
        'pk2-17',
        'pk2-18',
      ],
      pointsByQuestion: {
        'pk2-13': 7,
        'pk2-14': 7,
        'pk2-15': 7,
        'pk2-16': 7,
        'pk2-17': 7,
        'pk2-18': 7,
      },
    },
    {
      id: 'calculation',
      title: '四、计算与综合',
      instruction: '本大题共 3 小题，每小题 10 分，共 30 分。写出必要的公式、代入过程与单位。',
      questionIds: ['pk2-19', 'pk2-20', 'pk2-21'],
      pointsByQuestion: {
        'pk2-19': 10,
        'pk2-20': 10,
        'pk2-21': 10,
      },
    },
  ],
};

export const PAPERS = [MOCK_PAPER, MOCK_PAPER_2];

export function paperQuestionIds(paper: Paper): string[] {
  return paper.sections.flatMap((section) => section.questionIds);
}

export function paperPoints(paper: Paper, questionId: string): number {
  for (const section of paper.sections) {
    if (section.questionIds.includes(questionId)) {
      return section.pointsByQuestion[questionId] ?? 0;
    }
  }
  return 0;
}

export function computedPaperTotal(paper: Paper): number {
  return paper.sections.reduce(
    (total, section) =>
      total +
      section.questionIds.reduce(
        (sectionTotal, questionId) => sectionTotal + (section.pointsByQuestion[questionId] ?? 0),
        0,
      ),
    0,
  );
}
