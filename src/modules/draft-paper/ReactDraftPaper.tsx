import { useCallback, useEffect, useRef, useState } from 'react';
import {
  canRedo,
  canUndo,
  clearDraft,
  createDraft,
  drawStroke,
  eraseStrokes,
  findHits,
  parseDraft,
  redo,
  serializeDraft,
  undo,
  type DraftState,
} from './core';
import './draft-paper.css';

/** 逻辑画布尺寸：坐标始终基于该固定尺寸，窗口缩放不影响已有笔画。 */
const LOGICAL_W = 1200;
const LOGICAL_H = 800;

const COLORS = [
  { key: 'blue', value: '#1d4e89', label: '蓝墨' },
  { key: 'ink', value: '#1f2937', label: '黑' },
  { key: 'red', value: '#c2413a', label: '红笔' },
] as const;

const SIZES = [
  { key: 'thin', value: 2.5, label: '细' },
  { key: 'mid', value: 5, label: '中' },
  { key: 'thick', value: 10, label: '粗' },
] as const;

interface Props {
  visible: boolean;
  onClose: () => void;
  /** 传入后自动持久化到 localStorage（同一块草稿跨会话保留）。 */
  storageKey?: string;
  title?: string;
}

type Tool = 'pen' | 'eraser';

/**
 * 草稿纸悬浮面板：自由书写 / 橡皮擦 / 撤销 / 重做 / 清空 / 下载 PNG。
 * 独立模块（core.ts + draft-paper.css + 本文件），移植时三个文件一起拷贝。
 */
export default function ReactDraftPaper({ visible, onClose, storageKey, title = '草稿纸' }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<DraftState>(createDraft());
  const penRef = useRef<{ color: string; size: number; points: { x: number; y: number }[] } | null>(null);
  const eraseRef = useRef<Set<number> | null>(null);
  const frameRef = useRef(0);

  const [state, setState] = useState<DraftState>(() => {
    if (storageKey && typeof localStorage !== 'undefined') {
      try {
        const restored = parseDraft(localStorage.getItem(storageKey));
        if (restored) return restored;
      } catch {
        /* localStorage 不可用时回退空白画布 */
      }
    }
    return createDraft();
  });
  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState<string>(COLORS[0].value);
  const [size, setSize] = useState<number>(SIZES[1].value);

  stateRef.current = state;

  /** 把指针事件坐标换算到逻辑画布坐标。 */
  const toLogical = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
    return {
      x: ((event.clientX - rect.left) / rect.width) * LOGICAL_W,
      y: ((event.clientY - rect.top) / rect.height) * LOGICAL_H,
    };
  }, []);

  /** 全量重绘（拖动过程中按帧节流调用）。 */
  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== LOGICAL_W * dpr || canvas.height !== LOGICAL_H * dpr) {
      canvas.width = LOGICAL_W * dpr;
      canvas.height = LOGICAL_H * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
    const hidden = eraseRef.current;
    for (const stroke of stateRef.current.strokes) {
      if (hidden && hidden.has(stroke.id)) continue;
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const points = stroke.points;
      if (points.length === 1) {
        ctx.beginPath();
        ctx.arc(points[0].x, points[0].y, stroke.size / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let index = 1; index < points.length; index += 1) {
        ctx.lineTo(points[index].x, points[index].y);
      }
      ctx.stroke();
    }
  }, []);

  const scheduleRedraw = useCallback(() => {
    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      redraw();
    });
  }, [redraw]);

  // 笔画变化 → 重绘。
  useEffect(() => {
    redraw();
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
    };
  }, [state, redraw]);

  // 持久化（防抖）。
  useEffect(() => {
    if (!storageKey) return;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(storageKey, serializeDraft(state));
      } catch {
        /* 存储失败不影响使用 */
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [state, storageKey]);

  // 打开时聚焦画布，使快捷键（Ctrl+Z 等）作用于草稿纸。
  useEffect(() => {
    if (visible) {
      canvasRef.current?.focus();
    }
  }, [visible]);

  // Esc 收起；面板内 Ctrl+Z / Ctrl+Y 撤销重做。
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      const panel = panelRef.current;
      if (!panel || !panel.contains(document.activeElement)) return;
      const mod = event.ctrlKey || event.metaKey;
      if (mod && event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault();
        setState((current) => undo(current));
      } else if (mod && (event.key.toLowerCase() === 'y' || (event.key.toLowerCase() === 'z' && event.shiftKey))) {
        event.preventDefault();
        setState((current) => redo(current));
      } else if (!mod && event.key.toLowerCase() === 'e') {
        setTool('eraser');
      } else if (!mod && event.key.toLowerCase() === 'p') {
        setTool('pen');
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [visible, onClose]);

  const applyEraser = useCallback(
    (x: number, y: number) => {
      const hidden = eraseRef.current;
      if (!hidden) return;
      const radius = Math.max(12, size * 2.5);
      const hits = findHits(stateRef.current.strokes, x, y, radius);
      let added = false;
      for (const id of hits) {
        if (!hidden.has(id)) {
          hidden.add(id);
          added = true;
        }
      }
      if (added) scheduleRedraw();
    },
    [size, scheduleRedraw],
  );

  const onPointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    try {
      // 部分环境（如合成事件）无活动指针会抛错，捕获失败不影响绘制。
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* ignore */
    }
    const point = toLogical(event);
    if (tool === 'pen') {
      penRef.current = { color, size, points: [point] };
      // 立即点下一个点，保证单击也有笔迹。
      const ctx = event.currentTarget.getContext('2d');
      if (ctx) {
        const dpr = window.devicePixelRatio || 1;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      eraseRef.current = new Set();
      applyEraser(point.x, point.y);
    }
  };

  const onPointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const point = toLogical(event);
    if (tool === 'pen') {
      const stroke = penRef.current;
      if (!stroke) return;
      const last = stroke.points[stroke.points.length - 1];
      stroke.points.push(point);
      const ctx = event.currentTarget.getContext('2d');
      if (ctx) {
        const dpr = window.devicePixelRatio || 1;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
      }
      return;
    }
    if (eraseRef.current) applyEraser(point.x, point.y);
  };

  const endGesture = () => {
    if (penRef.current) {
      const stroke = penRef.current;
      penRef.current = null;
      if (stroke.points.length > 0) {
        setState((current) => drawStroke(current, stroke));
      }
      return;
    }
    const hidden = eraseRef.current;
    eraseRef.current = null;
    if (hidden && hidden.size > 0) {
      setState((current) => eraseStrokes(current, hidden));
    } else {
      redraw();
    }
  };

  /** 导出 PNG：白底 + 方格 + 笔迹。 */
  const downloadPng = () => {
    const canvas = document.createElement('canvas');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    ctx.strokeStyle = 'rgba(53, 104, 158, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= LOGICAL_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_H);
      ctx.stroke();
    }
    for (let y = 0; y <= LOGICAL_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_W, y);
      ctx.stroke();
    }
    for (const stroke of state.strokes) {
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (stroke.points.length === 1) {
        ctx.beginPath();
        ctx.arc(stroke.points[0].x, stroke.points[0].y, stroke.size / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let index = 1; index < stroke.points.length; index += 1) {
        ctx.lineTo(stroke.points[index].x, stroke.points[index].y);
      }
      ctx.stroke();
    }
    const link = document.createElement('a');
    link.download = `草稿纸-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const undoDisabled = !canUndo(state);
  const redoDisabled = !canRedo(state);

  return (
    <div
      ref={panelRef}
      className={`draft-panel${visible ? ' is-open' : ''}`}
      aria-hidden={!visible}
      role="dialog"
      aria-label={title}
    >
      <header className="draft-panel__head">
        <strong className="draft-panel__title">{title}</strong>
        <span className="draft-panel__hint">P 画笔 · E 橡皮 · Ctrl+Z 撤销</span>
        <button type="button" className="draft-panel__close" onClick={onClose} aria-label="收起草稿纸">
          ×
        </button>
      </header>

      <div className="draft-panel__tools">
        <div className="draft-tool-group" role="group" aria-label="工具">
          <button
            type="button"
            className={`draft-tool${tool === 'pen' ? ' is-active' : ''}`}
            aria-pressed={tool === 'pen'}
            onClick={() => setTool('pen')}
          >
            ✎ 画笔
          </button>
          <button
            type="button"
            className={`draft-tool${tool === 'eraser' ? ' is-active' : ''}`}
            aria-pressed={tool === 'eraser'}
            onClick={() => setTool('eraser')}
          >
            ⌫ 橡皮
          </button>
        </div>

        <div className="draft-tool-group" role="group" aria-label="颜色">
          {COLORS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`draft-color${color === item.value ? ' is-active' : ''}`}
              style={{ background: item.value }}
              aria-label={item.label}
              aria-pressed={color === item.value}
              onClick={() => {
                setColor(item.value);
                setTool('pen');
              }}
            />
          ))}
        </div>

        <div className="draft-tool-group" role="group" aria-label="粗细">
          {SIZES.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`draft-size${size === item.value ? ' is-active' : ''}`}
              aria-pressed={size === item.value}
              onClick={() => setSize(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="draft-tool-group draft-tool-group--end" role="group" aria-label="操作">
          <button
            type="button"
            className="draft-tool"
            disabled={undoDisabled}
            onClick={() => setState((current) => undo(current))}
          >
            ↶ 撤销
          </button>
          <button
            type="button"
            className="draft-tool"
            disabled={redoDisabled}
            onClick={() => setState((current) => redo(current))}
          >
            ↷ 重做
          </button>
          <button
            type="button"
            className="draft-tool"
            disabled={state.strokes.length === 0}
            onClick={() => setState((current) => clearDraft(current))}
          >
            清空
          </button>
          <button type="button" className="draft-tool" disabled={state.strokes.length === 0} onClick={downloadPng}>
            保存图片
          </button>
        </div>
      </div>

      <div className="draft-panel__canvas">
        <canvas
          ref={canvasRef}
          className="draft-canvas"
          tabIndex={0}
          aria-label="草稿纸画布，可书写演算"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endGesture}
          onPointerCancel={endGesture}
          onPointerLeave={(event) => {
            // 指针移出时若仍按下（已 capture），保持手势；否则结束。
            let captured = false;
            try {
              captured = event.currentTarget.hasPointerCapture(event.pointerId);
            } catch {
              captured = false;
            }
            if (!captured) endGesture();
          }}
        />
      </div>
    </div>
  );
}
