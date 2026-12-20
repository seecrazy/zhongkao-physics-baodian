export const SITE = {
  name: '中考物理满分宝典',
  shortName: '满分宝典',
  tagline: '把会的，写成得分的。',
  description:
    '中考物理满分宝典：通过满分诊断、知识地图、专项训练、错题复习与限时模考，帮助学生把审题、建模、计算和实验表达的每一步都变成得分点，稳步逼近中考物理满分。',
  foundingNote: '无需登录 · 学习数据保存在本机浏览器',
  disclaimer: '满分是训练目标，不构成考试结果承诺。站点内容用于学习训练，请以所在地区教材与考试要求为准。',
};

export const NAV_ITEMS = [
  { href: '/path', label: '满分路线' },
  { href: '/map', label: '知识地图' },
  { href: '/practice', label: '专项训练' },
  { href: '/mocks', label: '限时模考' },
  { href: '/review', label: '错题本' },
  { href: '/formulas', label: '公式速查' },
] as const;

export const MOBILE_NAV_ITEMS = [
  { href: '/', label: '首页', glyph: '⌂' },
  { href: '/path', label: '路线', glyph: '↗' },
  { href: '/practice', label: '训练', glyph: '✎' },
  { href: '/review', label: '错题', glyph: '↻' },
] as const;

export const FIVE_GATES = [
  {
    number: '01',
    key: 'reading',
    title: '读题圈条件',
    description: '圈出已知量、未知量、单位和研究对象，先明确这道题考什么。',
    detail: '物理题的分，一半藏在条件里。',
  },
  {
    number: '02',
    key: 'model',
    title: '画图建模型',
    description: '受力图、电路图、光路图、过程图——把文字翻译成图形。',
    detail: '图画对，公式就写得出。',
  },
  {
    number: '03',
    key: 'formula',
    title: '写公式带单位',
    description: '先写原始公式再代入，每个物理量都带单位，步骤分就稳了。',
    detail: '只写数字不写公式，是最常见的丢分方式。',
  },
  {
    number: '04',
    key: 'compute',
    title: '计算估量级',
    description: '分步计算、统一单位、估算数量级，最后一步别丢。',
    detail: '算完先看量级：人的密度约为 1×10³ kg/m³。',
  },
  {
    number: '05',
    key: 'check',
    title: '回读检验',
    description: '答的是所问、单位写全、结果合理，再进入下一题。',
    detail: '问“密度”答“质量”，会做也拿不到分。',
  },
];

export const START_ROUTES = [
  {
    id: 'foundation',
    eyebrow: '适合 60 分以下',
    title: '先止损',
    description: '基础概念和公式条件还在混，先把送分题与中档计算题的分全部拿回来。',
    focus: ['概念与公式清障', '单位换算稳定性', '错题当日复盘'],
    lesson: '从「读题圈条件」开始',
    goal: 'foundation' as const,
    accent: 'red' as const,
  },
  {
    id: 'steady',
    eyebrow: '适合 60–85 分',
    title: '稳中档',
    description: '会做但常漏条件、少步骤、单位丢分，目标是把实验题与计算题变成稳定得分区。',
    focus: ['实验步骤规范', '计算题模板', '45 分钟小卷'],
    lesson: '从「写公式带单位」开始',
    goal: 'steady' as const,
    accent: 'gold' as const,
  },
  {
    id: 'full',
    eyebrow: '适合 85 分以上',
    title: '冲满分',
    description: '基础与计算已经稳定，最后一公里在实验探究表达、综合题拆解与考场节奏。',
    focus: ['实验探究表达', '电学与浮力综合', '限时全卷'],
    lesson: '从「回读检验」开始',
    goal: 'full' as const,
    accent: 'green' as const,
  },
];

export const ROADMAP_STAGES = [
  {
    id: 'diagnose',
    number: '00',
    title: '诊断定位',
    timeframe: '约 16 分钟',
    description: '先用一套覆盖八大模块的小卷，找到最该先补的三个漏洞。不要凭感觉决定复习顺序。',
    deliverables: ['模块掌握度', '基础 / 中档 / 综合表现', '7 天修复计划'],
    gate: '完成诊断，知道下一步做什么',
    href: '/diagnose',
    cta: '开始诊断',
  },
  {
    id: 'foundation',
    number: '01',
    title: '基础清障',
    timeframe: '1–2 周',
    description: '回归概念、公式与适用条件。每个知识点都要经历“看懂 → 自己做 → 说清楚”。',
    deliverables: ['18 节核心微课', '公式适用条件', '基础题限时训练'],
    gate: '基础题正确率 ≥ 95%',
    href: '/map',
    cta: '打开知识地图',
  },
  {
    id: 'steady',
    number: '02',
    title: '中档固化',
    timeframe: '2–4 周',
    description: '按题型整理标准解法：审题、建模、公式、代入、单位。会做只是起点，写全才算掌握。',
    deliverables: ['题型模板', '得分点标注', '错因统计'],
    gate: '中档题正确率 ≥ 90%',
    href: '/practice',
    cta: '开始专项训练',
  },
  {
    id: 'finale',
    number: '03',
    title: '实验与综合拆解',
    timeframe: '3–5 周',
    description: '实验题按“原理—器材—步骤—数据—误差”拆，计算题按“受力/电路—公式—代入”拆，一段一段拿分。',
    deliverables: ['实验探究专题', '计算题评分点', '一题多解复盘'],
    gate: '实验题丢分 ≤ 2 分，综合题拿到前两问',
    href: '/map#electricity',
    cta: '进入实验专题',
  },
  {
    id: 'exam',
    number: '04',
    title: '考场稳定',
    timeframe: '考前 2–3 周',
    description: '用完整限时卷训练时间分配、答题顺序与检查顺序。模考后必须做错因复盘，而不是只看分数。',
    deliverables: ['限时模拟卷', '时间分配报告', '考前检查清单'],
    gate: '连续两次达到目标分数区间',
    href: '/mocks',
    cta: '进入考场模式',
  },
];

export const METHOD_STEPS = [
  {
    number: '01',
    title: '先自己想',
    description: '遮住解析，给思路留 30 秒。不会也没关系，先让大脑真正参与。',
  },
  {
    number: '02',
    title: '再对照评分点',
    description: '逐条对照步骤分，标出“没想到”与“写不全”的地方。',
  },
  {
    number: '03',
    title: '说出错因',
    description: '从概念、计算、审题、表达、策略五类错因中选一个，别只写“粗心”。',
  },
  {
    number: '04',
    title: '隔天再做变式',
    description: '用 1、3、7、21 天间隔复习，把一次看懂变成长期稳定。',
  },
];

export const FAQS = [
  {
    q: '不注册会不会丢失学习记录？',
    a: '学习记录保存在当前浏览器的 localStorage 中，不需要注册，也不会上传。清理浏览器数据、换浏览器或换设备后不会自动同步，建议在「学习报告」中定期导出备份。',
  },
  {
    q: '80 分制、100 分制、120 分制都能用吗？',
    a: '可以。诊断按正确率与模块表现评分，不依赖卷面总分；仿真卷以 100 分制命题，选择其他分制时报告会同时显示折算分。题目难度和知识范围按全国通用核心内容设计。',
  },
  {
    q: '实验题和计算题能自动判分吗？',
    a: '不能完全自动判分。选择题与填空题自动判分；实验与计算题展示参考答案与评分点，由你按步骤自评得分，这样反而更接近真实阅卷方式。',
  },
  {
    q: '这些题目是真题吗？',
    a: '首版题目为站点自编与改编训练题，侧重诊断和训练，不冒充历年真题。后续扩展真实试卷时会标注年份、地区和来源，并遵守相应版权要求。',
  },
  {
    q: '满分宝典能保证中考满分吗？',
    a: '不能，也不应该这样承诺。它提供的是可执行的诊断、训练和复盘路径。最终成绩取决于基础、练习质量、考场状态和所在地区试卷难度。',
  },
];

export const FOOTER_LINKS = [
  { href: '/path', label: '满分路线' },
  { href: '/map', label: '知识地图' },
  { href: '/diagnose', label: '满分诊断' },
  { href: '/mocks', label: '限时模考' },
  { href: '/formulas', label: '公式速查' },
  { href: '/progress', label: '学习报告' },
  { href: '/about', label: '关于与说明' },
  { href: '/search', label: '全站搜索' },
];
