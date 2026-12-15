export type ModuleId =
  | 'soundLight'
  | 'heat'
  | 'density'
  | 'motion'
  | 'pressure'
  | 'work'
  | 'electricity'
  | 'magnet';

export interface LearningModule {
  id: ModuleId;
  index: string;
  title: string;
  subtitle: string;
  glyph: string;
  accent: 'copper' | 'red' | 'green' | 'blue' | 'teal' | 'brown' | 'ink' | 'plum';
  description: string;
  topics: string[];
  lessonSlugs: string[];
}

export const MODULES: LearningModule[] = [
  {
    id: 'soundLight',
    index: '01',
    title: '声与光',
    subtitle: 'Sound & Light',
    glyph: '◈',
    accent: 'blue',
    description: '声音的产生与传播、光的反射折射、透镜成像，是实验题与选择题的高产区。',
    topics: [
      '声音的产生与传播',
      '声音三要素',
      '噪声控制',
      '光的直线传播',
      '光的反射',
      '光的折射',
      '平面镜成像',
      '凸透镜成像',
    ],
    lessonSlugs: ['sound', 'light-reflection', 'lens'],
  },
  {
    id: 'heat',
    index: '02',
    title: '热与能',
    subtitle: 'Heat & Energy',
    glyph: '◉',
    accent: 'red',
    description: '物态变化图像、比热容与热机效率，考概念辨析，也考读图与计算。',
    topics: [
      '温度与温度计',
      '熔化与凝固',
      '汽化与液化',
      '升华与凝华',
      '物态变化图像',
      '比热容与吸放热',
      '热值与热机',
      '内能与热量',
    ],
    lessonSlugs: ['phase-change', 'thermal-energy'],
  },
  {
    id: 'density',
    index: '03',
    title: '质量与密度',
    subtitle: 'Mass & Density',
    glyph: '◱',
    accent: 'copper',
    description: '天平量筒的读数与误差分析、密度公式计算，实验探究的必考模块。',
    topics: [
      '质量及其测量',
      '天平的使用',
      '密度及其计算',
      '密度测量实验',
      '密度的应用',
      '密度与温度',
    ],
    lessonSlugs: ['mass-density', 'measuring-density'],
  },
  {
    id: 'motion',
    index: '04',
    title: '运动与力',
    subtitle: 'Motion & Force',
    glyph: '→',
    accent: 'green',
    description: '速度图像、受力分析与惯性，力学综合的第一块基石。',
    topics: [
      '机械运动与参照物',
      '速度及其计算',
      '运动图像',
      '惯性',
      '牛顿第一定律与阻力实验',
      '二力平衡',
      '摩擦力',
    ],
    lessonSlugs: ['mechanical-motion', 'force-motion'],
  },
  {
    id: 'pressure',
    index: '05',
    title: '压强与浮力',
    subtitle: 'Pressure & Buoyancy',
    glyph: '⇊',
    accent: 'teal',
    description: '固体、液体、大气压强的区分与阿基米德原理，中考力学最易丢分处。',
    topics: [
      '增大减小压强',
      '压强及其计算',
      '液体压强',
      '大气压强',
      '流体压强',
      '浮力的计算',
      '物体的浮沉条件',
    ],
    lessonSlugs: ['pressure', 'buoyancy'],
  },
  {
    id: 'work',
    index: '06',
    title: '功与机械',
    subtitle: 'Work & Machines',
    glyph: '⚙',
    accent: 'brown',
    description: '功、功率、机械能与机械效率，滑轮组与杠杆的综合计算。',
    topics: [
      '做功的判断',
      '功率',
      '机械能及其转化',
      '杠杆的分类与力臂',
      '杠杆平衡条件',
      '滑轮组与机械效率',
    ],
    lessonSlugs: ['work-power', 'simple-machines'],
  },
  {
    id: 'electricity',
    index: '07',
    title: '电学',
    subtitle: 'Electricity',
    glyph: '⌁',
    accent: 'ink',
    description: '电路识别、欧姆定律与电功率，分值最高、失分最集中的核心模块。',
    topics: [
      '电路的识别与连接',
      '电流与电压的规律',
      '欧姆定律',
      '伏安法测电阻',
      '电功率',
      '焦耳定律与电热',
      '电功与电能表',
      '家庭电路与安全用电',
    ],
    lessonSlugs: ['circuit-ohm', 'ohm-experiment', 'electric-power-home'],
  },
  {
    id: 'magnet',
    index: '08',
    title: '电与磁',
    subtitle: 'Magnetism & Energy',
    glyph: '⊛',
    accent: 'plum',
    description: '电生磁、磁生电、电磁波与能源，概念点多，是送分与易错并存的收尾模块。',
    topics: [
      '磁现象与磁场',
      '电流的磁效应',
      '电磁铁',
      '磁场对电流的作用',
      '电磁感应',
      '电磁波与能源',
    ],
    lessonSlugs: ['electromagnetism-info', 'electromagnet'],
  },
];

export const MODULE_MAP = new Map(MODULES.map((module) => [module.id, module]));

export function getModule(moduleId: ModuleId): LearningModule {
  const found = MODULE_MAP.get(moduleId);
  if (!found) {
    throw new Error(`Unknown module: ${moduleId}`);
  }
  return found;
}

export function moduleTitle(moduleId: ModuleId): string {
  return getModule(moduleId).title;
}
