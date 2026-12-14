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
    topics: ['声音三要素', '回声测距', '反射与折射', '平面镜成像', '凸透镜规律'],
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
    topics: ['温度计读数', '六种物态变化', '比热容', '热量计算', '热机效率'],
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
    topics: ['质量属性', '天平使用', '密度公式', '密度测量', '密度应用'],
    lessonSlugs: ['mass-density'],
  },
  {
    id: 'motion',
    index: '04',
    title: '运动与力',
    subtitle: 'Motion & Force',
    glyph: '→',
    accent: 'green',
    description: '速度图像、受力分析与惯性，力学综合的第一块基石。',
    topics: ['机械运动', '速度图像', '二力平衡', '牛顿第一定律', '摩擦力'],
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
    topics: ['压强公式', '液体压强', '大气压', '流体压强', '浮力与浮沉'],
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
    topics: ['做功两要素', '功率', '机械能', '杠杆平衡', '滑轮组效率'],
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
    topics: ['电路连接', '电流电压规律', '欧姆定律', '伏安法', '电功率与焦耳定律'],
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
    topics: ['磁场与磁感线', '电动机', '发电机', '电磁波', '能源与可持续发展'],
    lessonSlugs: ['electromagnetism-info'],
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
