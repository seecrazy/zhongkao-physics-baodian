# 实施进度 — 中考物理满分宝典

> 最后更新：2026-12-27

## 1. 范围与目标

交付一个可部署到 GitHub Pages 的静态站点「中考物理满分宝典」：八大模块、18 节微课（内嵌 46 张读图图解）、1653 道训练题（全站题池 1699 道）、16 道诊断题、两套手写仿真卷（25 + 21 题）与 200 套固定种子智能组卷（跨套频次均衡）、26 条公式、56 个知识点标签，含诊断、训练、模考、错题复习、学习报告与全站搜索的完整闭环。无后端、无登录，数据存本机 localStorage。

## 2. 状态总览

| 工作项 | 状态 |
| --- | --- |
| 方案设计（DESIGN.md） | ✅ 完成 |
| 工程脚手架（Astro 7 + React 19 + MDX + KaTeX + Pagefind + Vitest） | ✅ 完成 |
| 题库：8 个模块 1653 道训练题（每模块新增 190 道：选择 100 / 填空 40 / 实验探究 25 / 计算综合 25；全站题池 1699 道） | ✅ 完成 |
| 知识点标签体系：56 个知识点 × 1699 道题全覆盖（题内嵌 `topic` 字段 + 旧题映射合并） | ✅ 完成 |
| 诊断：16 题（八大模块各 2 题）+ 7 天修复计划 | ✅ 完成 |
| 仿真卷一：25 题 / 100 分 / 90 分钟 / 4 大题 | ✅ 完成 |
| 仿真卷二：21 题 / 实验计算强化 / 大题占 72 分 | ✅ 完成 |
| 公式库：26 条 / 8 分类 | ✅ 完成 |
| 数据层与 lib（判分、复习、模考、进度、存储、路径） | ✅ 完成 |
| 17 个页面文案与结构（含 `/mocks/` 模考大厅） | ✅ 完成 |
| 18 节微课 MDX | ✅ 完成 |
| 微课读图图示：46 张内联 SVG（18 节全覆盖，每节 2~3 张，注册表 + `Diagram.astro`） | ✅ 完成 |
| 视觉主题（实验记录本 × 方格纸 × 蓝墨批注 × 铜色校验章） | ✅ 完成 |
| 测试（10 文件 / 105 条） | ✅ 全部通过 |
| 模考大厅：200 套固定种子智能组卷（跨套频次均衡 + 组卷校验 + 懒加载 JSON + 筛选/跳号/已考徽章） | ✅ 完成 |
| P1 UI：结算页变式推荐 + 30 天正确率趋势图 | ✅ 完成 |
| 草稿纸模块（书写 / 橡皮 / 撤销重做 / 持久化，独立可移植） | ✅ 完成 |
| 类型检查 `astro check` | ✅ 0 errors |
| 生产构建 + Pagefind 索引 | ✅ 通过 |
| 内部链接爬取（125 URL） | ✅ 无 404 |
| 浏览器交互与三档响应式验证 | ✅ 通过 |
| 文档（DESIGN / PROGRESS / README / HANDOFF） | ✅ 完成 |
| 本地 Git 提交并推送远程 `origin/main` | ✅ 完成 |

## 3. 交付清单

### 3.1 内容

- **8 大模块**：声与光 / 热与能 / 质量与密度 / 运动与力 / 压强与浮力 / 功与机械 / 电学 / 电与磁。
- **56 个知识点标签**（`src/data/modules.ts` 的 `topics` + `src/data/topics.ts`）：每道题（含模考题）登记唯一主知识点；测试强制「每题有标签、标签属于所在模块、每个知识点 ≥2 道题」，缺题即测试失败。
- **18 节微课**（`src/content/lessons/*.mdx`）：每节含目标、要点、易错点、自检清单、正文例题、满分表达与当堂练习（`exerciseIds` 全部指向真实题 ID）。含新增的「密度测量实验」与「电磁铁与安培定则」。每节内嵌 2~3 张读图图示（共 46 张，10 节 3 张 + 8 节 2 张），全部为注册表中的内联 SVG，无外部图片。
- **1653 道训练题**（`src/data/questions/`）：ID 格式 `(sl|ht|dn|mv|pr|wk|el|mg)-\d{2,3}`，三种难度（基础 455 / 中档 798 / 综合 400），题型含选择 868 / 填空 361 / 实验探究 216 / 计算综合 208。各模块题量 209/208/204/208/208/204/208/204（原 19/18/14/18/18/14/18/14 + 每模块 190 道新题：选择 100 + 填空 40 + 实验探究 25 + 计算综合 25）。新题题内直接带 `topic` 字段（`topics.ts` 合并旧题映射与题内 `topic`，`Question.topic?: string`），填空题带 5~8 个 `acceptableAnswers` 变体，实验与计算题带 `solveKind` 与 `scoringPoints`。2026-12-20 曾新增 24 道 `type: 'solve'` 大题（每模块 2 实验 + 1 计算）；2026-12-26 扩充 1520 道后全站题池（含两套仿真卷 46 题）共 1699 道，其中组卷池：选择 888 / 填空 371 / 实验 226 / 计算 214。
- **16 道诊断题**（`src/data/diagnostic.ts`）：八大模块各 2 道，全为选择/填空，自动判分。
- **25 道仿真卷题**（`src/data/questions/paper.ts`，`pk-01..pk-25`）：与 `src/data/papers.ts` 的 4 个大题（choice / fill / experiment / calculation）一一对应；模块分值 11/9/12/8/20/12/22/6，无模块缺席。
- **21 道仿真卷二题**（`src/data/questions/paper2.ts`，`pk2-01..pk2-21`）：实验计算强化卷——选择 8×2=16、填空 4×3=12、实验探究 6×7=42、计算综合 3×10=30，实验+计算共 72 分；八大模块全覆盖，与卷一无重题，每道大题均带评分点。
- **26 条公式**（`src/data/formulas.ts`）：8 个分类，含适用条件与易错提醒。

### 3.2 页面（17 个）

`/`、`/path/`、`/map/`、`/lessons/`、`/lesson/[slug]/`、`/practice/`、`/mock/`、`/mock2/`、`/mocks/`、`/papers/`、`/diagnose/`、`/review/`、`/formulas/`、`/progress/`、`/search/`、`/about/` 等，均使用 `BaseLayout` + `withBase()`。另有 200 个构建期 JSON 端点 `/mocks/gen-001.json … gen-200.json`（`src/pages/mocks/[setNo].json.ts`，含渲染好的试卷与题面 HTML），大厅按套号懒加载。

### 3.3 库与组件

- `src/lib/`：`quiz.ts`（物理单位与上下标归一化）、`mock.ts`（判分与 80/100/120 折算）、`diagnostic.ts`、`review.ts`（1/3/7/21/45 天间隔）、`progress.ts`、`storage.ts`（`zkwl:` 键）、`types.ts`、`paths.ts`。
- `src/components/`：`PracticeApp` / `MockApp` / `DiagnosticApp` / `ProgressApp` / `QuestionRunner` / `HomeToday` 等 React 岛；`Diagram.astro` 为微课图示包装组件。
- **微课读图图示系统**（`src/components/Diagram.astro` + `src/components/diagrams/` + `src/styles/diagrams.css`）：集中式 SVG 注册表按知识模块拆为 11 个文件（`sound-light` 8 / `heat` 5 / `density` 6 / `motion` 5 / `pressure` 6 / `machines` 5 / `electricity` 3 / `electricity-experiment` 2 / `electricity-power` 2 / `electromagnetism` 2 / `electromagnet` 2，共 46 张），`index.ts` 合并导出；MDX 只需 `import Diagram` 并写 `<Diagram name="..." caption="...<strong>...</strong>..." />`。组件渲染 `<figure class="lesson-figure">` + 内联 `<svg role="img">`（含 `<title>` 与 `aria-labelledby`），按图名自动生成 6 种箭头 marker；统一采用站内色板（蓝=电流/受力、红=放热/危险/N 极、绿=磁感线/结论、铜=强调）。窄屏下图框内横向滚动，不撑宽页面。
- `src/modules/draft-paper/`：**草稿纸独立模块**（`core.ts` 纯逻辑 + `ReactDraftPaper.tsx` 面板 + `draft-paper.css` 自带样式 + `README.md` 移植说明），零依赖、类名前缀 `draft-`，已集成到练习 / 模考 / 诊断三处做题场景。
- `src/lib/paperGen.ts`：**200 套智能组卷生成器**（mulberry32 固定种子、三种卷型轮换、约束组卷与 `validateGeneratedPaper` 自检、`listPaperSets` 元数据），同 setNo 永远同卷；**跨套频次均衡**：`ensureSequence(upTo)` 按 1..N 顺序生成并缓存（`sequenceState`），每题选择用 `pickLeastUsed` 优先挑历史使用次数最少的题，导出 `questionUsage()` 统计 200 套题次分布（4600 题次摊到 1699 道题：选择 2~3 次、填空 2~4 次、实验 4~5 次、计算 2~4 次，无冷门题，每类池频次极差 ≤ 2）；`src/components/MocksHall.tsx`：模考大厅岛组件（卷型筛选 / 随机 / 跳号 / 已考徽章 / `?set=NNN` 进考场并懒加载试卷 JSON，复用 `MockApp`）。

## 4. 验证记录

### 4.1 静态检查

```
npm run check   →  0 errors（仅 content.config.ts 中 Astro 内置 zod 的 deprecation warning）
```

### 4.2 单元测试

```
npm test        →  Test Files 10 passed (10)，Tests 105 passed (105)
```

覆盖：内容完整性（题 ID、18 微课、1653 题 / 题池 1699、56 知识点标签全覆盖、两套试卷结构与分值均衡、卷二无重题且大题带评分点、公式数量）、模考判分与分制折算、诊断评分与 7 天计划、复习调度、进度统计（含每日正确率累加与 30 天趋势序列）、答案归一化、日期工具、草稿纸核心逻辑（绘制 / 擦除 / 撤销 / 重做 / 清空 / 命中判定 / 序列化容错 / 栈裁剪与笔画上限）、组卷生成器（setNo 范围、同 seed 确定性、200 套结构合规且两两不同、模板轮换、同卷不重复、元数据一致、**200 套频次均衡：题次合计 2000/1000/1000/600，单题 ≥1 次且池内频次极差 ≤2**）、微课图示（注册名合法、标题非空、viewBox 为 `0 0 720 xxx`、SVG 片段不含 `svg/script/image/foreignObject` 与外链 / 事件属性、marker 引用均带图名前缀；18 篇 MDX 全部导入 `Diagram` 且每篇 ≥2 张、总数 36~48、无未引用图与重复引用）。

### 4.3 生产构建

```
BASE_PATH=/zhongkao-physics-baodian/ npm run build
→ 34 个静态页面 + 200 份试卷 JSON（/mocks/gen-001..200.json，约 42.3 MB，按套懒加载）；Pagefind 索引 31 页 / 9071 词（zh-cn）
```

### 4.4 链接验证

`scripts/crawl.mjs` 爬取预览站点：**visited 125 urls, all links ok**，无 404、无资源缺失（新增的知识点直达链接、`/mock2/` 与 `/mocks/` 大厅均可达；试卷 JSON 由 JS 懒加载，不入爬虫）。

### 4.5 浏览器交互验证

- 首页、知识地图、公式速查、微课页视觉正常，无 console error。
- **诊断全流程**：开始 → 答题 → 确认提交（含未作答提醒）→ 结果页（正确率、三层表现、模块表现、7 天计划、错题回顾）。
- **模考全流程**：考前说明（100 分制 / 25 题 / 90 分钟 / 四大题分值 24+18+28+30）→ 计时答题（89:59 倒计时、答题卡四分区）；卷二 `/mock2/` 同流程（21 题，分值 16+12+42+30），两卷共用 `MockApp` 与 `zkwl:mock-session:v1`（按 `paperId` 区分，仅保持一个进行中的考场）。
- **专项训练**：组题条件（8 模块题量 16/15/11/15/15/11/15/11，题型含"实验与计算"）→ 知识点筛选（选中模块后展示 6~8 个知识点芯片，带题数）→ 10 题作答 → 检查答案；`?module=&topic=` URL 参数直达。
- **全站搜索**：输入「欧姆定律」返回 8 条结果（微课、公式、页面）。
- **草稿纸（练习 / 模考 / 诊断三处入口）**：打开面板 → 画笔画 2 笔（持久化 `zkwl:draft:practice`）→ 撤销（2→1，重做按钮解锁）→ 重做（→2）→ 橡皮整笔擦除（→0）→ 撤销擦除恢复（→1）→ 清空（→0）→ 撤销清空（→1）；刷新页面重开面板画面仍在（历史栈不持久化属预期）；模考场 toolbar「✎ 草稿纸」打开后书写写入独立键 `zkwl:draft:mock:<paperId>`，与练习键互不干扰；诊断 quiz 同入口正常；全程无 console error。390px 宽度下面板避开底部 tabbar。
- **模考大厅 `/mocks/`（200 套组卷）**：列表 200 张卡片渲染 → 卷型筛选（实验计算强化卷 67 张、标签唯一）→ 点卡片进考场（URL 变 `?set=002`、顶栏「第 2 套 · 21 题 · 100 分 · 90 分钟」）→ 开始计时答卷（89:51 倒计时、答题卡四分区 8/4/6/3、作答自动保存）→ 跳计算题验证 KaTeX 渲染（6 处公式）→ 交卷确认弹窗 → 9 道大题评分点自评（0 分 / 一半 / 满分）→ 生成报告 **74/100**（客观题 2 + 自评 72，判分正确）→ 返回大厅出现「已考 74 分」徽章 → `?set=010` 直达、跳号 137、浏览器前进后退均正常，全程无 console error。
- **微课图示（2026-12-27）**：浏览器遍历 18 个微课页共 46 张图，脚本检查每个 SVG 内全部 `<text>` 的 `getBBox()`：无越界、无文字相互重叠（初检 9 张有重叠，调整坐标后复检 0 处）；逐张截图抽查 `home-circuit`、`circuit-dynamic-rheostat`、`circuit-fault`、`ohm-voltmeter-circuit`、`ohm-iu-curves`、`power-heating-gears`、`ampere-rule-solenoid`、`electromagnet-experiment`、`em-three-phenomena`、`em-wave`、`density-remaining-method`、`force-analysis`、`machines-pulley-n3`、`buoyancy-states`、`pressure-cut-block`、`phase-change-cycle`、`phase-change-curve`，修正螺线管与电磁铁实验标注、家庭电路插座引线与跳线弧等排版问题；同时修复图示引入的两处样式问题：`figcaption` 改为块级流 + inline-block 胶囊（原先 flex 会把文字与 `<strong>` 拆成多列）、微课页移动端 `.lesson-article` / `.lesson-sidebar` `min-width: 0` 与 `grid-template-columns: minmax(0, 1fr)`（消除 18 页整页横向溢出，图框内部横向滚动保留）。

### 4.6 响应式与可访问性

- 390 / 768 / 1280 三档宽度截图验证，布局无溢出、导航正常折叠。
- 微课图示在窄屏（实测视口宽约 552px）下 18 页 `document.scrollWidth == clientWidth` 无整页横向溢出；图框内可横向滑动查看 720 宽画布；`figure` 内 SVG 带 `role="img"`、`<title>` 与 `aria-labelledby`，阅读顺序与正文一致；打印样式取消最小宽度并避免跨页拆图。
- 键盘可达、焦点环可见、每页唯一 `h1`、颜色对比度按 AA 检查。

### 4.7 未执行的验证

- 未做真实 GitHub Pages 线上复核：已完成本地提交并推送到 `origin/main`，线上部署由仓库 Actions 执行，待启用 Pages 后复核。
- 未做多浏览器（Firefox / Safari）与真实设备测试。
- 未做自动化端到端测试（Playwright 未引入）。
- 2026-12-26 扩题库轮次 UI 未改动，未重跑浏览器全流程；已用构建 + 爬虫（125 URL）+ 组卷 JSON 抽查（gen-001/100/200 均 200 且题量 25/25/21）+ 单元测试覆盖回归。
- 2026-12-27 微课图示轮次未改动交互逻辑，未重跑诊断 / 训练 / 模考全流程；已用 `check` + 10 文件 105 条单测 + 生产构建 + 爬虫（125 URL）+ 18 页图示文字包围盒脚本 + 关键图截图抽查覆盖回归。

## 5. 已知限制与注意事项

1. **分制折算**：仿真卷固定 100 分制，80 / 120 分制为线性折算展示，不等于各地实际卷面结构。
2. **主观题判分**：实验与计算题采用"评分点自评"，依赖学生诚实自评，无智能判分。
3. **数据仅在本机**：清缓存 / 换设备即丢失，依赖学习报告页的 JSON 备份（格式 `zhongkao-physics-baodian-backup`）。
4. **搜索索引**：仅生产构建后存在，`npm run dev` 下搜索页会提示索引不可用（Pagefind 正常行为）。
5. **`astro check` 的 `z` 弃用警告**：来自 Astro 内容集合内置 zod，非项目代码问题。
6. **内容边界**：全部题目为原创精编，不冒充历年真题；地区差异以当地教材与考试说明为准。

## 6. 后续计划

### P0（发布前必做）

- ✅ 已推送到 GitHub（`origin/main`，2026-12-26）；在 Settings → Pages 启用 GitHub Actions 后做线上复核。
- 部署后用真实 `SITE_URL` 复查 canonical / OG 与搜索。

### P1（内容扩展）

- 按地区真题结构补充仿真卷；扩充公式库的"典型例题"字段。

### P2（体验强化）

- 模考增加"逐题计时"与更细的失分归因。
- 引入 Playwright 做关键流程冒烟测试。

## 7. 关键决策日志

| 决策 | 理由 |
| --- | --- |
| 复用 `zhongkao-math-baodian` 架构 | 同一作者已验证的静态站架构，降低风险 |
| 分制改为 `80 / 100 / 120` | 适配多数地区物理卷面分值 |
| 难度 `hard` 文案改为「综合」 | 物理试卷通常称"综合题"而非"压轴题" |
| localStorage 键前缀 `zkwl:` | 与姊妹站 `zkbaodian:` 区分，避免同域冲突 |
| 模考 4 大题（含实验探究） | 对应物理中考真实题型结构 |
| `papers.ts` 页面保留并改造 | 作为"模考与真题"入口，避免死链 |
| 组卷采用跨套频次均衡（`pickLeastUsed` + `questionUsage`） | 200 套 4600 题次摊平到 1699 道题，单题最多 5 次，彻底解决"200 套重题率太高" |
| 新题题内嵌 `topic` 字段、旧题保留映射合并 | 新增 1520 题无需逐条改 `topics.ts` 大映射，合法值仍由 `modules.ts` 约束 |
| 填空题用 `acceptableAnswers` 多写法、不强制 `scoringPoints` | 填空题自动判分依赖归一化多写法；评分点只属于实验/计算大题 |
| 微课图示用内联 SVG 注册表 + `Diagram.astro`，不引外部图片与客户端渲染 | 零额外请求、随 HTML 静态输出可被 Pagefind 检索；统一 viewBox 与 marker 前缀避免 id 冲突，约束由单测强制 |
| 图示按模块拆文件、MDX 只写 `<Diagram name caption />` | 内容维护与图形维护分离；新增图只需注册 + 测试校验引用，不改 MDX 结构 |

## 8. 变更记录

- **2026-12-27（微课读图图示 46 张）**：**18 节微课全部内嵌读图图解，每节 ≥2 张、共 46 张**（10 节 3 张 + 8 节 2 张；声光 8 / 热 5 / 密度 6 / 运动力 5 / 压强浮力 6 / 功与机械 5 / 电学 3+2+2 / 电磁 2+2）——① 基础设施：`Diagram.astro`（`figure.lesson-figure` + `svg role="img"` + `<title>` / `aria-labelledby`，自动生成 `arrow/gold/red/blue/green/muted` 六种 marker，未注册 name 直接抛错）、`src/components/diagrams/`（`types.ts`、`helpers.ts` 色板与波形 / 阴影工具、11 个模块文件 + `index.ts` 注册表）、`src/styles/diagrams.css`；caption 统一用 `<strong>` HTML 片段；② 内容：13 篇非电学微课补 35 张（声现象 3、光的反射 3、透镜 2、物态变化 3、内能与热机 2、质量与密度 3、密度测量 3、机械运动 2、力与运动 3、压强 3、浮力 3、功与功率 2、简单机械 3），5 篇电学 / 电磁微课补 11 张（电路识别 3：串并联 / 动态电路 / 故障判断；伏安法 2：电路图 / I-U 图像；电功率与家庭电路 2：加热保温挡 / 家庭电路；电与磁 2：三大现象 / 电磁波；电磁铁 2：安培定则 / 磁性强弱实验），全部附「读图」要点；③ 测试：新增 `diagrams.test.ts` 3 条，约束命名、标题、viewBox `0 0 720 xxx`、禁止 `svg/script/image/foreignObject` / 外链 / 事件属性、marker 前缀、MDX 导入与引用数量（18 篇、每篇 ≥2、总数 36~48、无未引用与重复）；共 10 文件 105 条全绿；④ 验证与修复：`astro check` 0 errors；构建 34 页 + 200 JSON、Pagefind 31 页 9071 词、爬虫 125 URL 无 404；浏览器脚本检查 46 张图全部文字无越界 / 互叠（修 9 张重叠图），截图抽查关键图并修正电路 / 家庭电路 / 螺线管 / 电磁铁标注；修 `figcaption` flex 拆列与微课页移动端整页横向溢出（`min-width: 0` + `minmax(0, 1fr)`）；⑤ 文档四份同步并推送 `origin/main`。
- **2026-12-26（题库扩充至 1653 道 + 组卷频次均衡）**：**训练题 133 → 1653（+1520），全站题池 179 → 1699，200 套组卷重题率大幅下降**——① 基础设施：`Question` 新增可选 `topic?: string`，`topics.ts` 合并旧题映射 `LEGACY_TOPIC_BY_QUESTION` 与题内 `topic` 生成 `TOPIC_BY_QUESTION`；ID 正则放宽 `\d{2,3}`；填空题 `acceptableAnswers` 5~8 变体；② 题库：每模块新增 190 道（选择 100 + 填空 40 + 实验探究 25 + 计算综合 25），8 模块共 +800 选择 / +320 填空 / +200 实验 / +200 计算，各模块终态题量 sl 209 / ht 208 / dn 204 / mv 208 / pr 208 / wk 204 / el 208 / mg 204，难度基础 455 / 中档 798 / 综合 400，全部新题带合法 `topic`；顺带修正历史重复题干 `pr-01/pr-12`（改写 `pr-12` 为冰面爬行情境题）与 `sl-88` 题干；③ 组卷：`paperGen.ts` 新增 `pickLeastUsed`、`ensureSequence` 顺序缓存与 `questionUsage()`，200 套 4600 题次摊平（选择 888 题池 2~3 次、填空 371 题池 2~4 次、实验 226 题池 4~5 次、计算 214 题池 2~4 次，全部 1699 题至少入卷 2 次，池内频次极差 ≤2）；④ 测试：`content.test.ts` 断言更新为 1653/1699，`paperGen.test.ts` 新增频次均衡断言，共 9 文件 102 条全绿；`astro check` 0 errors（23 hints）；构建 34 页 + 200 JSON（约 42.3 MB）、Pagefind 31 页 8703 词、爬虫 125 URL 无 404；⑤ 页面文案（`papers.astro`、`MocksHall.tsx`、`mocks/index.astro`）题量从 179/40 更新为 1699/440；⑥ 文档四份同步并推送 `origin/main`。
- **2026-12-20（模考扩充 200 套）**：**限时模考 2 套 → 202 套（手写 2 + 智能组卷 200）**——① 扩题库：8 个模块各新增 2 道实验探究 + 1 道计算大题共 24 道 `type: 'solve'`（带 `scoringPoints`、`solveKind: 'experiment' | 'calculation'` 归类，`types.ts` 新增字段并给旧 16 道大题补标），训练题 109 → 133、全站 179 题、solve 池 16 → 40，`topics.ts` 补 24 条标签、`content.test.ts` 数量断言同步；② 组卷生成器 `src/lib/paperGen.ts`：mulberry32 固定种子确定性生成，三种卷型轮换（经典全真 12/6/4/3、实验计算强化 8/4/6/3、均衡 10/5/5/3，均 100 分 90 分钟），约束含同卷不重复、八大模块全覆盖、题型与分值合规、experiment/calculation 区只放对应 `solveKind`，`validateGeneratedPaper` 生成期自检；③ 模考大厅 `/mocks/`（`mocks/index.astro` + `MocksHall.tsx`）：200 张卡片、卷型筛选、随机来一套、跳到套号、已考分数徽章（读 `progress.mockAttempts`），`?set=NNN` 带套号进考场可刷新可分享；④ 构建期端点 `src/pages/mocks/[setNo].json.ts` 输出 200 份 `/mocks/gen-XXX.json`（渲染好的试卷 + KaTeX 题面，按套懒加载），考场复用 `MockApp`（计时/答题卡/自评/草稿纸/报告，按 `paperId=gen-XXX` 区分会话）；导航「限时模考」与首页、papers 页入口改指大厅；测试 93 → 101 条（`paperGen.test.ts` 8 条）；构建 33 → 34 页 + 200 JSON、Pagefind 31 页 8692 词、爬虫 125 URL 无 404；浏览器全流程实测通过（筛选/开考/计时/作答保存/KaTeX/交卷自评/报告 74 分/徽章/直达）。
- **2026-12-18（草稿纸模块）**：**做题草稿纸（独立可移植模块）**——新建 `src/modules/draft-paper/`：`core.ts` 纯逻辑（笔画模型、撤销 / 重做栈各 120 步、橡皮按笔画命中、一次手势一步撤销、清空可撤销、序列化 `v:1` 容错、笔画与采样点上限）、`ReactDraftPaper.tsx` 悬浮面板（画笔 3 色 × 3 粗细、橡皮、撤销 / 重做 / 清空 / 导出 PNG、Pointer Events 支持触控与手写笔、`Ctrl+Z` / `Ctrl+Y` / `P` / `E` / `Esc` 快捷键、固定 1200×800 逻辑画布抗缩放）、`draft-paper.css` 自带 `--dp-*` 变量与方格纸底纹、`README.md` 移植说明（4 文件拷贝即用）；集成到练习 `QuestionRunner` 顶栏、模考 `MockApp` toolbar（键按 `paperId` 隔离）、诊断 `DiagnosticApp` quiz 三处，面板 `z-index: 150`（低于交卷确认 200、高于移动底栏 90）；持久化键 `zkwl:draft:*`（不入备份导出）；测试 77 → 93 条（`core.test.ts` 16 条）。
- **2026-12-16（P1 收尾）**：**第二套仿真卷（实验计算强化）**——新建 `src/data/questions/paper2.ts`（21 题 `pk2-01..21`：选择 8×2、填空 4×3、实验探究 6×7、计算综合 3×10，实验+计算共 72 分，八大模块全覆盖、与卷一无重题、大题均带评分点）；`papers.ts` 新增 `MOCK_PAPER_2` 与 `PAPERS` 双卷注册；新增 `/mock2/` 考场页（复用 `MockApp`，会话按 `paperId` 区分）；`papers.astro` 改为双卷卡片列表（PAPER 01/02 封面、分区表、双 CTA）；`topics.ts` 补 21 条知识点标签（134 → 155 题）；测试 71 → 77 条（卷二结构、分值、无重题、评分点、判分满分场景）。
- **2026-12-15（P1 UI）**：**变式推荐 + 正确率趋势图**——练习结算页按知识点推荐下一组 2 道变式题（做错的知识点优先，未做过的题优先，知识点练完自动退回模块综合巩固），链接 `practice/?topic=&q=` 直达并自动开始；`ProgressState` 新增 `daily` 每日作答统计（`bumpDaily` 纯函数 + `loadProgress` 容错降级），学习报告新增近 30 天正确率趋势图（SVG：柱=当日作答量、折线=当日正确率、断日断开）；测试 68 → 71 条。
- **2026-12-15**：**知识点覆盖审计与补强（P0）**——新建 `src/data/topics.ts`（56 个知识点 × 134 道题标签映射与覆盖统计）；训练题 60 → 109（按审计缺口补齐折射/噪声/色散类光学、读数图像蒸发热值、天平调节、二力平衡惯性、大气压连通器阿基米德、杠杆平衡力臂机械能、串并联电压动态电路电能表、安培定则电磁铁磁感线等）；诊断 15 → 16 题（八大模块各 2 题）；知识地图每个知识点显示题量并可点击按知识点组题；专项训练新增知识点筛选（含 URL 参数）；模考重写 pk-06/09/11/13 修正模块分值失衡（磁 2→6、运动 5→8、压强 24→20、声光 14→11、热 7→9、电学 24→22）；新增 2 节微课（密度测量实验、电磁铁与安培定则）16→18；测试 62 → 68 条（含知识点覆盖强制断言）。
- **2026-12-14**：完成全部内容、页面、测试、构建、浏览器验证与四份文档；本地 Git 提交。
