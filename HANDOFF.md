# 维护与交接手册 — 中考物理满分宝典

## 1. 一分钟了解

- **这是什么**：面向中考物理的静态学习站，Astro 7 + React 19 岛 + MDX + KaTeX + Pagefind，无后端、无登录。
- **数据在哪**：全部在浏览器 `localStorage`（键前缀 `zkwl:`），支持 JSON 备份。
- **部署方式**：GitHub Actions（`.github/workflows/deploy.yml`）推送到 `main` 自动构建部署到 GitHub Pages。
- **四份文档**：`DESIGN.md`（视觉与规范）、`PROGRESS.md`（进度与验证）、`README.md`（对外说明）、本文件（维护手册）。

## 2. 快速开始

```bash
npm install
npm run dev        # http://localhost:4321/
```

### 验证命令

```bash
npm run check      # Astro / TypeScript 检查（0 errors 才算通过）
npm test           # Vitest：10 文件 / 105 条测试
npm run build      # 生产构建 + Pagefind 索引
npm run validate   # check + test + build 一次跑完
```

本地预览带子路径的生产构建：

```powershell
$env:BASE_PATH='/zhongkao-physics-baodian/'
npm run build
npm run preview    # http://localhost:4321/zhongkao-physics-baodian/
node scripts/crawl.mjs   # 爬取内部链接，确认无 404
```

## 3. 部署

### 3.1 GitHub Pages

1. 推送仓库到 GitHub（默认分支 `main`）。
2. 仓库 **Settings → Pages → Build and deployment** 选择 **GitHub Actions**。
3. 推送后 Actions 自动：`npm ci` → `configure-pages`（读取 `SITE_URL` / `BASE_PATH`）→ `npm run build` → 部署 `dist`。

工作流已写好，无需改动；它通过 `actions/configure-pages` 自动注入站点地址与子路径。

### 3.2 本地模拟项目子路径

```powershell
$env:SITE_URL='https://username.github.io'
$env:BASE_PATH='/zhongkao-physics-baodian/'
npm run build
```

### 3.3 路由铁律

所有站内链接必须经 `src/lib/paths.ts` 的 `withBase()` 生成。**不要**在组件里写死 `/practice/` 这类绝对路径，否则子路径部署会 404。

## 4. 内容维护

### 4.1 新增一节微课

1. 在 `src/content/lessons/<slug>.mdx` 创建文件，frontmatter 字段：

```yaml
---
title: "标题"
moduleId: "electricity"        # 8 个模块 ID 之一
order: 4                       # 模块内排序
summary: "一句话摘要"
goal: "本节目标"
time: 15                       # 阅读分钟数
difficulty: "基础" | "中档" | "综合"
tags: ["标签"]
prerequisites: ["前置知识"]
exerciseIds: ["el-01", "el-02"]   # 必须是真实存在的题 ID
keyPoints: ["本节必须记住"]
pitfalls: ["易错点"]
checks: ["30 秒自检问题"]
---
```

2. 正文结构建议：小节标题 → 公式/表格 → 例题 → 「满分提醒」引用块 → 「30 秒检查」。
3. 公式用 `$...$`（行内）与 `$$...$$`（块级），由 KaTeX 渲染。
4. 图示按 4.9 插入：`import Diagram from '../../components/Diagram.astro';` 后写 `<Diagram name="..." caption="..." />`。
5. 运行 `npm run check && npm test`（内容测试会校验 exerciseIds 存在、模块 ID 合法；`diagrams.test.ts` 会校验每篇微课至少 2 张已注册图示）。

### 4.2 新增题目

- 训练题：`src/data/questions/<module>.ts`，ID 格式 `(sl|ht|dn|mv|pr|wk|el|mg)-\d{2,3}`（当前各模块尾号 209/208/204/208/208/204/208/204），需填 `lessonId` / `difficulty` / `tier` / `type` / `stem` / `answer` / `solution` / `hint`，建议新题直接写 `topic`（合法值见 `src/data/modules.ts` 对应模块 `topics`）；填空题另填 `acceptableAnswers`（5~8 个可接受写法，自动判分用，不强制 `scoringPoints`）；实验与计算题填 `solveKind: 'experiment' | 'calculation'` 与 `scoringPoints`。
- **知识点登记**：早期题目在 `src/data/topics.ts` 的 `LEGACY_TOPIC_BY_QUESTION` 登记；2026-12-26 起扩充的新题在题对象内直接写 `topic`，`topics.ts` 将两者合并生成 `TOPIC_BY_QUESTION`。测试强制：每题有标签、标签属于所在模块、每个知识点 ≥2 道题。新增知识点时同步更新 `modules.ts` 的 `topics` 数组与 `TOPICS` 数量断言（当前 56 个）。
- 仿真卷题：卷一 `src/data/questions/paper.ts`（`pk-xx`）、卷二 `src/data/questions/paper2.ts`（`pk2-xx`），并在 `src/data/papers.ts` 的 `sections` 中登记 `questionIds` 与 `pointsByQuestion`。
- 新题必须同步更新 `src/data/__tests__/content.test.ts` 中的数量断言。

### 4.3 修改仿真卷结构

`src/data/papers.ts`：卷一 `MOCK_PAPER`（100 分 / 90 分钟，choice 12×2 / fill 6×3 / experiment 4×7 / calculation 3×10）；卷二 `MOCK_PAPER_2`（100 分 / 90 分钟，choice 8×2 / fill 4×3 / experiment 6×7 / calculation 3×10，实验+计算 72 分）。`PAPERS` 数组注册全部试卷；`validatePaper()` 会在测试中校验题号、分值与总分一致性。考场路由：卷一 `/mock/`、卷二 `/mock2/`，共用 `MockApp`，进行中的考场按 `paperId` 区分（同一时刻只保存一场）。

### 4.4 修改公式库

`src/data/formulas.ts`：`FORMULA_CATEGORIES`（8 个）与 `FORMULAS`（26 条）。每条含 `formula`（LaTeX）、`condition`（适用条件）、`trap`（易错提醒）。

### 4.5 修改站点文案 / 导航 / 五关方法论

集中在 `src/data/site.ts`（tagline、导航、五关、路线、FAQ）。改这里即可全站生效。

### 4.6 修改视觉

`src/styles/global.css` 的 `:root` 令牌（见 DESIGN.md 第 3 节）。铜色 `--gold: #b07a3c`、电光蓝 `--blue: #35689e`、蓝黑墨 `--ink: #102a43`。改色后请检查焦点环与对比度。

### 4.7 草稿纸模块（独立可移植）

`src/modules/draft-paper/` 四个文件自成一体，**移植到其他项目只需整目录拷贝**（详见模块内 `README.md`）：

| 文件 | 职责 |
| --- | --- |
| `core.ts` | 纯逻辑（笔画、撤销 / 重做、擦除命中、序列化），零依赖，可单测 |
| `ReactDraftPaper.tsx` | 悬浮面板组件（画笔 / 橡皮 / 快捷键 / 持久化 / PNG 导出） |
| `draft-paper.css` | 全部样式（自带 `--dp-*` 变量与 fallback，类名前缀 `draft-`） |
| `README.md` | 使用说明（Props、快捷键、移植边界） |

- 集成点：`QuestionRunner`（练习顶栏）、`MockApp`（模考 toolbar，`storageKey` 按 `paperId`）、`DiagnosticApp`（诊断 quiz）。
- `storageKey` 由调用方传入（本项目 `zkwl:draft:*`）；面板组件始终挂载、仅控制显隐，保证书写内容不因关闭丢失。
- 改动后必跑 `npm test`（`core.test.ts` 覆盖撤销栈、擦除、序列化容错）。

### 4.8 模考大厅与 200 套智能组卷

| 文件 | 职责 |
| --- | --- |
| `src/lib/paperGen.ts` | 组卷生成器：mulberry32 固定种子、三种卷型轮换（`PAPER_TEMPLATES`）、约束组卷、`validateGeneratedPaper` 自检、`listPaperSets` 大厅元数据、跨套频次均衡（`ensureSequence` / `pickLeastUsed` / `questionUsage`）、`GENERATED_SET_COUNT = 200` |
| `src/pages/mocks/index.astro` | 大厅页（构建期调用 `listPaperSets()` 生成 200 张卡片数据） |
| `src/pages/mocks/[setNo].json.ts` | 构建期 JSON 端点，输出 `/mocks/gen-001.json … gen-200.json`（试卷 + KaTeX 题面） |
| `src/components/MocksHall.tsx` | 大厅岛组件：卷型筛选 / 随机 / 跳号 / 已考徽章 / `?set=NNN` 进考场（懒加载 JSON 后复用 `MockApp`） |

- **组卷规则**：同 `setNo` 永远同一张卷（可分享、可重考）；卷型按 `(setNo - 1) % 3` 轮换；约束=同卷不重复、八大模块全覆盖、分值合计 100、experiment / calculation 区只放对应 `solveKind` 的题。改题库后无需改组卷代码，生成器会自动适配（约束无解时生成期自检会失败并报错）。
- **频次均衡**：`ensureSequence` 按 1..200 顺序生成并缓存（`sequenceState.papers` / `.used`），每选一题用 `pickLeastUsed` 优先挑历史使用次数最少的题（并列用种子随机）。结果：200 套共 4600 题次，1699 道题全部至少入卷 2 次，选择 2~3 / 填空 2~4 / 实验 4~5 / 计算 2~4 次，每类池频次极差 ≤ 2。`questionUsage()` 返回题 ID → 200 套中被用次数。
- **题库依赖**：组卷从全站 1699 道题抽取（训练题 1653 + 手写仿真卷 46；组卷池：选择 888 / 填空 371 / 实验 226 / 计算 214）。新增大题时给 `type: 'solve'` 加 `solveKind: 'experiment' | 'calculation'`、题内写 `topic` 即可入池。
- **考场会话**：`paperId = gen-XXX`，与卷一 `paper-1`、卷二共用 `zkwl:mock-session:v1`（同一时刻只保存一场）；成绩进 `progress.mockAttempts`，大厅据此显示「已考 N 分」。
- 改动后必跑 `npm test`（`paperGen.test.ts` 覆盖确定性、200 套合规且两两不同、模板轮换、频次均衡断言）。

### 4.9 微课读图图示（46 张内联 SVG）

| 文件 | 职责 |
| --- | --- |
| `src/components/Diagram.astro` | MDX 图示包装组件：按 `name` 查注册表，输出 `figure.lesson-figure` + `svg role="img"`（`<title>` / `aria-labelledby`），自动注入 6 种 marker（`arrow/gold/red/blue/green/muted`，id 前缀 `${name}-arrow-`），`set:html` 渲染 `body` 与 `caption`；未注册 `name` 直接抛错 |
| `src/components/diagrams/types.ts` / `helpers.ts` | `DiagramDef = { title; viewBox; body }`；色板 `C` 与 `wave / triWave / squareWave / hatchHorizontal / hatchVertical` 工具 |
| `src/components/diagrams/*.ts` | 注册表按模块拆 11 个文件：`sound-light`(8) / `heat`(5) / `density`(6) / `motion`(5) / `pressure`(6，含浮力) / `machines`(5，含功功率) / `electricity`(3) / `electricity-experiment`(2) / `electricity-power`(2) / `electromagnetism`(2) / `electromagnet`(2)；`index.ts` 合并导出 `DIAGRAMS` |
| `src/styles/diagrams.css` | 图框、图注「读图」胶囊、窄屏图框内横向滚动、打印样式 |
| `src/components/diagrams/__tests__/diagrams.test.ts` | 约束测试（3 条） |

- **MDX 用法**：

```mdx
import Diagram from '../../components/Diagram.astro';

<Diagram name="home-circuit" caption="火线先过保险丝、再进开关，<strong>开关接火线、灯泡接零线</strong>；三孔插座<strong>左零右火上接地</strong>。" />
```

- **新增 / 修改图示步骤**：① 在 `src/components/diagrams/<模块>.ts` 的 `Record<string, DiagramDef>` 中添加条目（`viewBox` 必须是 `0 0 720 xxx`，高度三位数；`title` 写成一句完整结论；`body` 只放 SVG 内部元素，不写 `<svg>` 外壳）；② 箭头引用格式 `url(#${name}-arrow-<suffix>)`，`suffix` 仅限 `arrow / gold / red / blue / green / muted`，组件会按图名生成对应 marker；③ 颜色用 `helpers.ts` 的 `C` 色板；④ 在目标 MDX 中 `import Diagram` 并插入 `<Diagram name="..." caption="...<strong>...</strong>..." />`，caption 是 HTML 片段，不要写 Markdown `**`；⑤ 运行 `npm test`（校验注册表约束、每篇微课 ≥2 张、总数 36~48、无未引用 / 重复引用）。
- **物理正确性约定**：动态电路滑片右移 → 接入电阻变大；加热挡 S 闭合短路 R₂（R₁=44Ω，1100W，5A），保温挡串联（R总=220Ω，R₂=176Ω，220W，1A）；家庭电路 `S 接火线、灯泡接零线`，三孔插座 `左零右火上接地`；安培定则题电流从左端流入、正面导线向上 → 左端 N 极；电动机图必须有电源、发电机图无电源接电流表；电磁铁实验用串联保证电流相同、转换法看吸引大头针数目，结论必须带「电流相同时」。
- **排版自检**：新增图后除了单测，建议在浏览器里检查：文字 `getBBox()` 不越出 viewBox、互不重叠；文字不压导线 / 元件；窄屏（≤720px）整页无横向溢出（`document.documentElement.scrollWidth === clientWidth`），只有 `.lesson-figure__canvas` 内部滚动。`.lesson-figure figcaption` 必须保持块级流（不能用 flex，否则文字与 `<strong>` 会被拆成多列）；微课网格项需保持 `min-width: 0`。
- **当前引用分布**：10 节 3 张（声现象、光的反射、物态变化、质量与密度、密度测量、力与运动、压强、浮力、简单机械、电路识别与欧姆定律）+ 8 节 2 张（透镜、内能与热机、机械运动、功与功率、伏安法、电功率与家庭电路、电与磁、电磁铁），共 46 张。

## 5. 数据状态

### 5.1 localStorage 键

| 键 | 内容 |
| --- | --- |
| `zkwl:settings:v1` | 分制（80/100/120，默认 100）、学习目标等设置 |
| `zkwl:progress:v1` | 答题记录、微课完成度、活跃度、模考记录、每日作答统计 `daily`（趋势图用，旧数据无此字段时自动降级） |
| `zkwl:mistakes:v1` | 错题与复习调度（1/3/7/21/45 天间隔） |
| `zkwl:mock-session:v1` | 进行中的模考场（计时、作答、自评） |
| `zkwl:draft:practice` | 练习草稿纸（当前画面笔画，不含撤销栈） |
| `zkwl:draft:mock:<paperId>` | 模考草稿纸（按卷隔离，如 `zkwl:draft:mock:paper-2`） |
| `zkwl:draft:diagnostic` | 诊断草稿纸 |

另有事件名 `zkwl:data-changed`，组件间通过 `window.dispatchEvent` 同步状态。
草稿纸键不参与备份导出（属演算草稿，非学习记录）。

### 5.2 备份 / 恢复

- 学习报告页可导出 / 导入 JSON，格式标识 `zhongkao-physics-baodian-backup`。
- 导入时校验 `format` 与 `version`，不匹配会拒绝，避免覆盖数据。
- 与姊妹站 `zhongkao-math-baodian`（键前缀 `zkbaodian:`）互不干扰，可同域共存。

### 5.3 存储不可用

`storage.ts` 对 `localStorage` 的读写全部 try/catch，隐私模式或配额超限时降级为内存态，不阻塞练习。

## 6. 测试

```bash
npm test
```

| 文件 | 覆盖 |
| --- | --- |
| `src/data/__tests__/content.test.ts` | 8 模块、18 微课、1653 题 / 题池 1699、56 知识点全覆盖、16 诊断题、两套卷结构与分值均衡（卷二无重题、大题带评分点）、26 条公式 |
| `src/lib/__tests__/mock.test.ts` | 卷面校验、两套卷判分与满分场景、自评限制、80/100/120 折算 |
| `src/lib/__tests__/diagnostic.test.ts` | 诊断评分、分层、7 天计划、最弱模块 |
| `src/lib/__tests__/review.test.ts` | 复习阶段推进与到期计算 |
| `src/lib/__tests__/progress.test.ts` | 模块掌握度、分制与目标标签、每日正确率累加与 30 天趋势序列 |
| `src/lib/__tests__/quiz.test.ts` | 物理答案归一化（单位、上下标、LaTeX） |
| `src/lib/__tests__/date.test.ts` | 日期工具 |
| `src/modules/draft-paper/__tests__/core.test.ts` | 草稿纸：绘制、撤销 / 重做、擦除命中与恢复、清空、序列化往返与容错、栈裁剪与笔画上限 |
| `src/lib/__tests__/paperGen.test.ts` | 组卷生成器：setNo 范围、同 seed 确定性、200 套结构合规（100 分 / 模块覆盖 / 题型分值）、200 套两两不同、模板轮换与元数据、同卷不重复、200 套频次均衡（题次合计、无冷门题、池内频次极差 ≤2） |
| `src/components/diagrams/__tests__/diagrams.test.ts` | 微课图示：名称合法、`title` 非空、viewBox `0 0 720 xxx`、禁止 `svg/script/image/foreignObject` / 外链 / 事件属性、marker 引用带 `${name}-arrow-` 前缀；18 篇 MDX 全部导入 `Diagram` 且每篇 ≥2 张、总数 36~48、无未引用图与重复引用 |

### 改动后必跑

```bash
npm run check && npm test && BASE_PATH=/zhongkao-physics-baodian/ npm run build
node scripts/crawl.mjs     # 需先 npm run preview
```

## 7. 常见问题

### Q1：搜索页提示"索引不可用"？

Pagefind 索引只在 `npm run build` 后生成。开发服务器下属正常现象，构建后预览即可搜索。

### Q2：GitHub Pages 样式 / 脚本 404？

`BASE_PATH` 未设置或链接写死了绝对路径。确认经 `withBase()` 生成，且构建时注入了 `BASE_PATH=/zhongkao-physics-baodian/`（Actions 已自动处理）。

### Q3：刷新模考页面，时间 / 答案还在吗？

在。作答与计时写入 `zkwl:mock-session:v1`，离开页面计时不中断，回来继续。

### Q4：学习数据会丢吗？

只存在本机浏览器。清缓存、换设备、隐私模式都会丢；请定期在学习报告页导出 JSON 备份。

### Q5：为什么模考是 100 分制，却能折算 80 / 120？

仿真卷固定 100 分（24+18+28+30），折算为线性换算，用于适配不同地区卷面展示，不代表各地实际题型结构。

### Q6：`astro check` 提示 `z` deprecated？

来自 Astro 内容集合内置 zod 的弃用提示（warning），非项目代码错误，可忽略。

### Q7：新增微课后页面报错？

检查 frontmatter：`moduleId` 必须是 8 个枚举之一，`exerciseIds` 必须指向真实题 ID，`difficulty` 只能是 `基础 | 中档 | 综合`。

### Q8：填空题判分过严 / 过松？

`src/lib/quiz.ts` 的 `normalizeAnswer()` 负责归一化（单位、上下标、`×`、`Ω`、LaTeX 片段等）。新增答案写法时同步补 `acceptableAnswers` 与测试用例。

### Q9：新增 / 修改图示后页面报错或显示异常？

- 报「未注册的图示：xxx」：检查 `name` 是否拼写一致、对应模块是否已在 `diagrams/index.ts` 注册并导出。
- 箭头不显示：`body` 中的 `url(#...)` 必须写成 `url(#${name}-arrow-<suffix>)`，`suffix` 只能是 `arrow / gold / red / blue / green / muted` 之一。
- 图注排版散开成多列：确认 `src/styles/diagrams.css` 中 `figcaption` 仍是块级流；caption 内写 `<strong>`，不要写 `**`。
- 整页左右晃动 / 出现横向滚动条：检查微课网格项 `.lesson-article` 是否保留 `min-width: 0`、移动端 `.lesson-layout` 是否仍是 `minmax(0, 1fr)`，图示只在 `.lesson-figure__canvas` 内部滚动。
- 文字重叠 / 出界：用浏览器 `getBBox()` 检查或截图复核，调整坐标后再跑 `npm test`。

## 8. 发布前检查清单

- [ ] `npm run validate` 全绿（check 0 errors / 105 测试通过 / 构建成功）
- [ ] `node scripts/crawl.mjs` 无 404
- [ ] 浏览器走一遍：诊断 → 训练 → 模考 → 错题 → 报告
- [ ] 390 / 768 / 1280 三档宽度无溢出（含微课图示页整页不横向溢出）
- [ ] `public/site.webmanifest`、`favicon.svg` 文案与品牌一致
- [ ] 四份文档已同步更新
- [ ] `git status` 干净，已提交

## 9. 当前仓库状态

- 仓库已推送到 `origin`（`https://github.com/seecrazy/zhongkao-physics-baodian.git`，默认分支 `main`）；2026-12-26 题库扩充（1653 道训练题 / 1699 题池 + 组卷频次均衡）提交并推送；2026-12-27 微课读图图示（18 节 46 张内联 SVG）提交并推送。
- 忽略规则：`node_modules/`、`dist/`、`.astro/`、日志与系统文件（见 `.gitignore`）。
- 下一步（见 PROGRESS.md「后续计划」）：确认 GitHub Pages 启用 GitHub Actions 并线上复核；按地区补充仿真卷与微课。
