# 中考物理满分宝典

> 把会的，写成得分的。

一个面向中考物理满分与高分的静态学习网站。无需登录、无后端，学习进度保存在浏览器本机；构建产物可直接部署到 GitHub Pages。

站点把「诊断 → 路线 → 微课 → 专项训练 → 错题复习 → 限时模考 → 学习报告」串成一条可执行的训练闭环，强调基础无盲区、实验有步骤、计算有公式、表达有依据、考场稳输出。

## 功能一览

- **满分诊断**：16 道覆盖八大模块的原创诊断题（每模块 2 道），按正确率生成模块表现、基础/中档/综合分层反馈与 7 天修复计划。
- **满分路线**：三种起点路线（先止损 / 稳中档 / 冲满分）与五关方法论（读题圈条件 → 画图建模型 → 写公式带单位 → 计算估量级 → 回读检验），可按 80 / 100 / 120 分制适配。
- **知识地图**：八大模块、56 个知识点（每点标注题量并可直达专项训练）、18 节核心微课、1653 道原创精编训练题（全站题池 1699 道：每模块 190 道新题 = 选择 100 + 填空 40 + 实验探究 25 + 计算综合 25）的内容入口。
- **微课读图图示**：18 节微课内嵌 46 张手绘风格内联 SVG 图解（每节 2~3 张），把串并联、动态电路、伏安法、加热保温挡、家庭电路、安培定则、电磁铁实验、物态变化、密度剩余法、受力分析、滑轮组、浮力状态、压强切割等高频考点画成一张图，配「读图」要点说明；统一由注册表 + `Diagram.astro` 渲染，无外部图片依赖，窄屏可在图框内横向滑动查看。
- **专项训练**：按模块、难度、题型自由组题；选择与填空即时判分，实验与计算题展示评分点并支持自评。
- **模考与真题**：两套手写原创仿真卷——卷一 25 题通用卷（选择 12×2、填空 6×3、实验探究 4×7、计算综合 3×10），卷二 21 题实验计算强化卷（实验探究 6×7、计算综合 3×10，大题共占 72 分）；均为 100 分、90 分钟，答题、计时、交卷确认、自评、模块报告与 80 / 120 分制折算。
- **模考大厅（200 套智能组卷）**：`/mocks/` 一页列出 200 套固定种子组出的仿真卷——三种卷型轮换（经典全真 / 实验计算强化 / 均衡模拟），八大模块全覆盖，同套号永远同一张卷；组卷采用**跨套频次均衡**（优先抽历史使用次数最少的题），200 套共 4600 题次把 1699 道题摊平（单题至少入卷 2 次、每类题型池使用频次极差 ≤ 2），大幅降低套卷重题率；支持卷型筛选、随机来一套、跳到套号与「已考 N 分」徽章，`?set=NNN` 链接可直达、可分享，开考后复用与手写卷完全相同的考场（计时 / 答题卡 / 评分点自评 / 模考报告）。
- **错题本**：答错自动归档，按 1 / 3 / 7 / 21 / 45 天间隔复习；支持重做、错因归类和掌握度分级。
- **变式推荐**：每组练习的结算页按知识点推荐下一组 2 道变式题（优先做错的知识点），一键直达。
- **草稿纸**：练习、模考、诊断做题时可调出悬浮草稿纸自由演算——画笔（3 色 × 3 粗细，支持触控与手写笔）、橡皮、撤销 / 重做、清空、导出 PNG、自动保存；封装为独立可移植模块 `src/modules/draft-paper/`（附使用说明，四文件拷贝即用）。
- **公式速查**：26 条核心公式与结论，按八个模块筛选，标明适用条件与常见陷阱。
- **学习报告**：学习天数、正确率、模块掌握度、近 30 天正确率趋势图、微课完成度、诊断与模考记录；支持设置与 JSON 备份/恢复。
- **全站搜索**：构建时由 Pagefind 生成静态索引，支持中文搜索。
- **响应式与可访问性**：移动优先布局，键盘操作、可见焦点、语义化标题层级与颜色对比度检查。

## 技术栈

- [Astro 7](https://astro.build/)：静态站点生成、文件路由、内容集合。
- [React 19](https://react.dev/)：诊断、训练、模考、错题本、学习报告等交互岛。
- MDX + KaTeX：微课内容与物理公式静态渲染。
- 内联 SVG 图示：`Diagram.astro` + `src/components/diagrams/` 注册表，构建时直接输出 `<svg>`，无需图片请求或客户端脚本。
- [Pagefind 1.6](https://pagefind.app/)：构建后生成静态搜索索引。
- 原生 CSS 设计系统：不使用 Tailwind 或其他 CSS 框架。
- Vitest：核心判分、复习调度、诊断、模考、进度与内容完整性测试。

## 本地运行

要求 Node.js **≥ 22.23.4**（CI 使用 Node 24）。

```bash
npm install
npm run dev
```

默认开发地址为 `http://localhost:4321/`。

### 常用命令

```bash
npm run dev       # 开发服务器
npm run check     # Astro / TypeScript 检查
npm test          # Vitest 单元测试
npm run build     # 生产构建 + Pagefind 索引
npm run preview   # 预览 dist
npm run validate  # check + test + build
```

> 搜索索引只在生产构建后存在。开发服务器中搜索页可能提示索引不可用，这是 Pagefind 的正常行为。

## 构建与部署

### GitHub Pages（推荐）

仓库已包含 `.github/workflows/deploy.yml`。推送到 `main` 后，GitHub Actions 会：

1. `npm ci`
2. 读取 Pages 配置的站点地址与基路径
3. 执行 `npm run build`
4. 上传 `dist` 并部署到 GitHub Pages

首次使用时，在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。

### 手动构建

站点通过环境变量适配 GitHub Pages 的项目子路径：

```bash
# 用户/组织站点，部署在根路径
SITE_URL=https://username.github.io npm run build

# 项目站点，例如 https://username.github.io/zhongkao-physics-baodian/
SITE_URL=https://username.github.io BASE_PATH=/zhongkao-physics-baodian/ npm run build
```

PowerShell 写法：

```powershell
$env:SITE_URL='https://username.github.io'
$env:BASE_PATH='/zhongkao-physics-baodian/'
npm run build
```

- `SITE_URL`：用于 canonical、Open Graph 等绝对地址。
- `BASE_PATH`：站点子路径，必须以 `/` 开头和结尾；根路径可留空或设为 `/`。
- 所有站内链接通过 `src/lib/paths.ts` 的 `withBase()` 生成，新增页面时不要写死 `/xxx`。
- `.nojekyll` 已放入 `public/`，避免 GitHub Pages 的 Jekyll 处理。

## 目录结构

```text
.
├─ .github/workflows/deploy.yml   # GitHub Pages 部署
├─ public/                        # favicon、manifest、robots、.nojekyll
├─ src/
│  ├─ components/                 # React 交互岛与 Astro 通用组件（Diagram.astro 图示包装）
│  │  └─ diagrams/                # 46 张微课 SVG 图示注册表（11 个模块文件 + 测试）
│  ├─ content/lessons/            # 18 节 MDX 微课（内嵌 46 张 <Diagram />）
│  ├─ data/                       # 模块、题库、诊断、公式、仿真卷、站点文案
│  ├─ layouts/                    # BaseLayout
│  ├─ lib/                        # 判分、复习、诊断、模考、进度、存储、路径
│  ├─ modules/draft-paper/        # 草稿纸独立模块（核心逻辑、面板、样式、README）
│  ├─ pages/                      # 全部静态页面
│  └─ styles/                     # global.css 设计系统 + diagrams.css 图示样式
├─ astro.config.mjs
├─ DESIGN.md                      # 设计系统与视觉规范
├─ PROGRESS.md                    # 实施进度与验证记录
├─ HANDOFF.md                     # 维护与交接手册
└─ README.md
```

## 数据与隐私

- 不收集账号、手机号或服务端学习数据。
- 学习记录存储在本机 `localStorage`，键名统一以 `zkwl:` 开头：
  - `zkwl:settings:v1`
  - `zkwl:progress:v1`
  - `zkwl:mistakes:v1`
  - `zkwl:mock-session:v1`
- 清理浏览器数据、换设备或使用隐私模式会导致记录丢失。学习报告页提供 JSON 导出/导入备份（格式标识 `zhongkao-physics-baodian-backup`）。
- 存储不可用时，页面会降级为仅当前会话可用的状态，不会阻塞核心练习。

## 内容边界

- 1653 道训练题（每模块 190 道：选择 100 / 填空 40 / 实验探究 25 / 计算综合 25，全站题池 1699 道）、16 道诊断题与 46 道手写仿真卷题目（两套卷）均为**原创精编题**，不冒充历年真题；200 套智能组卷从这些原创题中按固定种子抽取组卷，不引入外部题目。
- 知识范围按全国中考物理核心内容（声光、热、密度、运动与力、压强浮力、功与机械、电学、电与磁）设计；不同地区教材、题型与分值存在差异，请以所在地区教材、考试说明和学校要求为准。
- 「满分」是训练目标，不构成考试结果承诺。
- 物理公式与表达式使用 KaTeX 静态渲染；微课图示全部为站内原创内联 SVG（注册于 `src/components/diagrams/`），不引用外部图片；新增内容时请在构建后检查公式、图示与移动端横向布局。

## 测试与质量

```bash
npm run check
npm test
npm run build
```

当前基线：Astro 检查 0 errors；Vitest 10 个测试文件、105 条测试通过（含 200 套组卷频次均衡断言与 46 张微课图示注册 / MDX 引用约束）；生产构建生成 34 个静态页面与 200 份组卷 JSON，Pagefind 索引 31 个页面 / 9071 词；内部链接爬取 125 URL 无 404。详细记录见 [PROGRESS.md](./PROGRESS.md)。

## 文档

- [DESIGN.md](./DESIGN.md)：视觉概念、设计令牌、页面模式与交互规范。
- [PROGRESS.md](./PROGRESS.md)：已完成范围、验证证据、已知限制与后续计划。
- [HANDOFF.md](./HANDOFF.md)：维护者运行手册、内容扩展方式与常见问题。
