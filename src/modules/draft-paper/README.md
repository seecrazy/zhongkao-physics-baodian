# 草稿纸模块（draft-paper）

自由书写、橡皮擦、撤销 / 重做、清空、持久化、导出 PNG 的悬浮草稿纸面板。
独立封装、零依赖（仅 React + 原生 Canvas），可整包移植到任意 React 项目。

## 文件构成（4 个文件，拷贝即用）

| 文件 | 职责 |
| --- | --- |
| `core.ts` | 纯逻辑：笔画模型、撤销 / 重做栈、擦除命中、序列化。无 DOM / React 依赖，可单独测试。 |
| `ReactDraftPaper.tsx` | React 悬浮面板组件：指针绘制、工具栏、快捷键、localStorage 持久化、PNG 导出。 |
| `draft-paper.css` | 模块全部样式（自带 `--dp-*` 变量与 fallback，不依赖宿主样式）。 |
| `README.md` | 本说明。 |

依赖要求：React 17+（仅用到 `useState / useRef / useEffect / useCallback`）。
组件内 `import './draft-paper.css'`，由打包器（Vite / webpack / Astro）处理；若你的项目不支持 CSS 导入，把该文件挂到全局样式即可。

## 快速开始

```tsx
import { useState } from 'react';
import ReactDraftPaper from './draft-paper/ReactDraftPaper';

export function ExamPage() {
  const [draftOpen, setDraftOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setDraftOpen((open) => !open)}>草稿纸</button>
      {/* 面板始终挂载（内部控制显隐），保证书写内容不因关闭而丢失 */}
      <ReactDraftPaper
        visible={draftOpen}
        onClose={() => setDraftOpen(false)}
        storageKey="my-app:draft:exam-1"   // 可选：传入即自动持久化
        title="草稿纸"                      // 可选：默认「草稿纸」
      />
    </div>
  );
}
```

## Props

| 属性 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `visible` | `boolean` | ✅ | 是否展开。组件始终挂载，仅控制显隐与快捷键。 |
| `onClose` | `() => void` | ✅ | 点击 × 或按 Esc 时回调（收起面板）。 |
| `storageKey` | `string` | ❌ | localStorage 键。传入则载入历史并自动保存（防抖 400ms，仅存当前画面，不含撤销栈）。 |
| `title` | `string` | ❌ | 面板标题，默认「草稿纸」。 |

## 功能与快捷键

- **画笔**：3 色（蓝墨 / 黑 / 红）× 3 粗细（细 / 中 / 粗），鼠标、触摸、手写笔（Pointer Events）。
- **橡皮**：按笔画整条擦除（命中半径随粗细自适应），一次手势 = 一步撤销。
- **撤销 / 重做**：最多 120 步；清空也可一步撤销。
- 快捷键（面板内聚焦时）：`Ctrl/⌘+Z` 撤销、`Ctrl/⌘+Y` 或 `Ctrl/⌘+Shift+Z` 重做、`P` 画笔、`E` 橡皮、`Esc` 收起。
- **保存图片**：导出「白底 + 方格 + 笔迹」PNG（1200×800 逻辑尺寸）。
- 坐标基于固定逻辑画布（1200×800），窗口缩放、设备像素比不影响已有笔画。

## 与宿主项目的边界

- 样式全部在 `draft-paper.css`，类名前缀 `draft-`，不污染宿主；引用宿主设计变量处均带字面量 fallback。
- 持久化键由调用方通过 `storageKey` 传入（本项目约定 `zkwl:` 前缀），模块自身不写死键名。
- 序列化带版本号 `v: 1`，不合法数据自动回退空白画布。

## 纯逻辑测试

`core.ts` 为纯函数，可直接在 Vitest / Jest 中测试（本项目见 `src/modules/draft-paper/__tests__/core.test.ts`）：
绘制、擦除、撤销、重做、清空、序列化往返、命中判定。
