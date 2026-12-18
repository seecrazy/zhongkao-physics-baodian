/**
 * 草稿纸核心逻辑：笔画模型、撤销 / 重做、擦除、序列化。
 *
 * 纯函数实现，不依赖 DOM、React 或浏览器 API，可整包移植到任意前端项目。
 * 坐标约定：逻辑画布像素（绘制时由组件把指针坐标换算到固定逻辑尺寸），
 * 这样窗口缩放不会影响已有笔画。
 */

export interface DraftPoint {
  x: number;
  y: number;
}

export interface DraftStroke {
  id: number;
  color: string;
  /** 线宽，逻辑像素 */
  size: number;
  points: DraftPoint[];
}

/** 一次擦除中被移除的笔画及其原位置（撤销时按原位插回）。 */
export interface DraftEntry {
  stroke: DraftStroke;
  index: number;
}

export type DraftAction =
  | { type: 'draw'; stroke: DraftStroke }
  | { type: 'erase'; entries: DraftEntry[] }
  | { type: 'clear'; entries: DraftEntry[] };

export interface DraftState {
  /** 当前可见笔画（绘制顺序即叠放顺序） */
  strokes: DraftStroke[];
  /** 可撤销的操作栈（旧 → 新） */
  past: DraftAction[];
  /** 可重做的操作栈（新 → 旧） */
  future: DraftAction[];
  /** 下一个笔画 ID */
  nextId: number;
}

export const DRAFT_LIMITS = {
  /** 最多保留的撤销 / 重做步数 */
  history: 120,
  /** 画布最多笔画数 */
  strokes: 3000,
  /** 单条笔画最多采样点数 */
  pointsPerStroke: 4000,
} as const;

export function createDraft(): DraftState {
  return { strokes: [], past: [], future: [], nextId: 1 };
}

export function canUndo(state: DraftState): boolean {
  return state.past.length > 0;
}

export function canRedo(state: DraftState): boolean {
  return state.future.length > 0;
}

function trimHistory(stack: DraftAction[]): DraftAction[] {
  return stack.length > DRAFT_LIMITS.history
    ? stack.slice(stack.length - DRAFT_LIMITS.history)
    : stack;
}

/** 记录一笔。返回新状态（原状态不可变）。 */
export function drawStroke(
  state: DraftState,
  stroke: { color: string; size: number; points: DraftPoint[] },
): DraftState {
  if (stroke.points.length === 0) return state;
  if (state.strokes.length >= DRAFT_LIMITS.strokes) return state;
  const points = stroke.points.slice(0, DRAFT_LIMITS.pointsPerStroke);
  const full: DraftStroke = { id: state.nextId, color: stroke.color, size: stroke.size, points };
  return {
    strokes: [...state.strokes, full],
    past: trimHistory([...state.past, { type: 'draw', stroke: full }]),
    future: [],
    nextId: state.nextId + 1,
  };
}

/** 按 ID 擦除若干笔画（一次手势合并为一步撤销）。 */
export function eraseStrokes(state: DraftState, ids: Iterable<number>): DraftState {
  const idSet = new Set(ids);
  if (idSet.size === 0) return state;
  const entries: DraftEntry[] = [];
  state.strokes.forEach((stroke, index) => {
    if (idSet.has(stroke.id)) entries.push({ stroke, index });
  });
  if (entries.length === 0) return state;
  const kept = state.strokes.filter((stroke) => !idSet.has(stroke.id));
  return {
    ...state,
    strokes: kept,
    past: trimHistory([...state.past, { type: 'erase', entries }]),
    future: [],
  };
}

/** 清空画布（整页可一步撤销）。 */
export function clearDraft(state: DraftState): DraftState {
  if (state.strokes.length === 0) return state;
  const entries = state.strokes.map((stroke, index) => ({ stroke, index }));
  return {
    ...state,
    strokes: [],
    past: trimHistory([...state.past, { type: 'clear', entries }]),
    future: [],
  };
}

/** 把被移除的笔画按原位置插回。 */
function restoreEntries(strokes: DraftStroke[], entries: DraftEntry[]): DraftStroke[] {
  const result = strokes.slice();
  const ordered = [...entries].sort((a, b) => a.index - b.index);
  for (const entry of ordered) {
    result.splice(Math.min(entry.index, result.length), 0, entry.stroke);
  }
  return result;
}

/** 撤销一步；无历史时原样返回。 */
export function undo(state: DraftState): DraftState {
  if (state.past.length === 0) return state;
  const action = state.past[state.past.length - 1];
  const past = state.past.slice(0, -1);
  if (action.type === 'draw') {
    return {
      ...state,
      strokes: state.strokes.filter((stroke) => stroke.id !== action.stroke.id),
      past,
      future: trimHistory([action, ...state.future]),
    };
  }
  return {
    ...state,
    strokes: restoreEntries(state.strokes, action.entries),
    past,
    future: trimHistory([action, ...state.future]),
  };
}

/** 重做一步；无未来栈时原样返回。 */
export function redo(state: DraftState): DraftState {
  if (state.future.length === 0) return state;
  const action = state.future[0];
  const future = state.future.slice(1);
  if (action.type === 'draw') {
    // 未来栈是线性后缀，被重做的 draw 当初一定是栈尾笔画，追加到末尾即可。
    return { ...state, strokes: [...state.strokes, action.stroke], past: trimHistory([...state.past, action]), future };
  }
  const idSet = new Set(action.entries.map((entry) => entry.stroke.id));
  const kept = state.strokes.filter((stroke) => !idSet.has(stroke.id));
  return {
    ...state,
    strokes: restoreEntries(kept, action.entries),
    past: trimHistory([...state.past, action]),
    future,
  };
}

function distanceToSegment2(
  px: number,
  py: number,
  a: DraftPoint,
  b: DraftPoint,
): number {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  const wx = px - a.x;
  const wy = py - a.y;
  const length2 = vx * vx + vy * vy;
  const t = length2 > 0 ? Math.max(0, Math.min(1, (wx * vx + wy * vy) / length2)) : 0;
  const dx = px - (a.x + t * vx);
  const dy = py - (a.y + t * vy);
  return dx * dx + dy * dy;
}

/** 点 (x, y) 是否落在笔画上（橡皮命中判定），radius 为逻辑像素半径。 */
export function hitStroke(points: DraftPoint[], x: number, y: number, radius: number): boolean {
  if (points.length === 0) return false;
  const radius2 = radius * radius;
  if (points.length === 1) {
    const dx = x - points[0].x;
    const dy = y - points[0].y;
    return dx * dx + dy * dy <= radius2;
  }
  for (let index = 1; index < points.length; index += 1) {
    if (distanceToSegment2(x, y, points[index - 1], points[index]) <= radius2) return true;
  }
  return false;
}

/** 找出与点相交的所有笔画 ID（按绘制顺序）。 */
export function findHits(
  strokes: DraftStroke[],
  x: number,
  y: number,
  radius: number,
): number[] {
  const hits: number[] = [];
  for (const stroke of strokes) {
    if (hitStroke(stroke.points, x, y, radius)) hits.push(stroke.id);
  }
  return hits;
}

const STORAGE_VERSION = 1;

/** 序列化为可存入 localStorage 的字符串（只保留当前画面，不含历史栈）。 */
export function serializeDraft(state: DraftState): string {
  return JSON.stringify({
    v: STORAGE_VERSION,
    nextId: state.nextId,
    strokes: state.strokes,
  });
}

/**
 * 解析序列化数据。任何不合法内容返回 null（调用方回退到空白画布）。
 * 恢复的历史栈为空：载入后只能撤销载入之后的操作。
 */
export function parseDraft(raw: string | null | undefined): DraftState | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== 'object') return null;
  const record = data as { v?: unknown; nextId?: unknown; strokes?: unknown };
  if (record.v !== STORAGE_VERSION || !Array.isArray(record.strokes)) return null;

  const strokes: DraftStroke[] = [];
  let maxId = 0;
  for (const item of record.strokes as unknown[]) {
    if (!item || typeof item !== 'object') continue;
    const stroke = item as Partial<DraftStroke>;
    if (
      typeof stroke.id !== 'number' ||
      typeof stroke.color !== 'string' ||
      typeof stroke.size !== 'number' ||
      !Number.isFinite(stroke.size) ||
      !Array.isArray(stroke.points)
    ) {
      continue;
    }
    const points: DraftPoint[] = [];
    for (const point of stroke.points as unknown[]) {
      if (!point || typeof point !== 'object') continue;
      const p = point as Partial<DraftPoint>;
      if (typeof p.x === 'number' && typeof p.y === 'number' && Number.isFinite(p.x) && Number.isFinite(p.y)) {
        points.push({ x: p.x, y: p.y });
      }
    }
    if (points.length === 0 || points.length > DRAFT_LIMITS.pointsPerStroke) continue;
    strokes.push({ id: stroke.id, color: stroke.color, size: stroke.size, points });
    maxId = Math.max(maxId, stroke.id);
    if (strokes.length >= DRAFT_LIMITS.strokes) break;
  }

  const nextId =
    typeof record.nextId === 'number' && record.nextId > maxId ? record.nextId : maxId + 1;
  return { strokes, past: [], future: [], nextId };
}
