import { describe, expect, it } from 'vitest';
import {
  DRAFT_LIMITS,
  canRedo,
  canUndo,
  clearDraft,
  createDraft,
  drawStroke,
  eraseStrokes,
  findHits,
  hitStroke,
  parseDraft,
  redo,
  serializeDraft,
  undo,
  type DraftState,
} from '../core';

function stroke(state: DraftState, points: Array<{ x: number; y: number }>) {
  return drawStroke(state, { color: '#1d4e89', size: 4, points });
}

describe('draft-paper core', () => {
  it('初始状态为空且不可撤销重做', () => {
    const state = createDraft();
    expect(state.strokes).toHaveLength(0);
    expect(canUndo(state)).toBe(false);
    expect(canRedo(state)).toBe(false);
  });

  it('绘制追加笔画并分配递增 ID', () => {
    let state = createDraft();
    state = stroke(state, [{ x: 0, y: 0 }, { x: 10, y: 10 }]);
    state = stroke(state, [{ x: 20, y: 20 }]);
    expect(state.strokes).toHaveLength(2);
    expect(state.strokes.map((item) => item.id)).toEqual([1, 2]);
    expect(canUndo(state)).toBe(true);
  });

  it('空点集不产生笔画', () => {
    const state = drawStroke(createDraft(), { color: '#000', size: 3, points: [] });
    expect(state.strokes).toHaveLength(0);
    expect(canUndo(state)).toBe(false);
  });

  it('撤销一笔、重做恢复', () => {
    let state = stroke(createDraft(), [{ x: 1, y: 1 }, { x: 2, y: 2 }]);
    state = stroke(state, [{ x: 3, y: 3 }]);
    const undone = undo(state);
    expect(undone.strokes).toHaveLength(1);
    expect(canRedo(undone)).toBe(true);
    const redone = redo(undone);
    expect(redone.strokes).toHaveLength(2);
    expect(redone.strokes[1].points).toEqual([{ x: 3, y: 3 }]);
    expect(canRedo(redone)).toBe(false);
  });

  it('新笔画清空重做栈', () => {
    let state = stroke(createDraft(), [{ x: 1, y: 1 }]);
    state = undo(state);
    state = stroke(state, [{ x: 9, y: 9 }]);
    expect(canRedo(state)).toBe(false);
    expect(state.strokes).toHaveLength(1);
  });

  it('擦除命中笔画，撤销后按原位置恢复', () => {
    let state = createDraft();
    state = stroke(state, [{ x: 0, y: 0 }, { x: 10, y: 0 }]); // id 1
    state = stroke(state, [{ x: 0, y: 50 }, { x: 10, y: 50 }]); // id 2
    state = stroke(state, [{ x: 0, y: 100 }, { x: 10, y: 100 }]); // id 3

    const erased = eraseStrokes(state, [2]);
    expect(erased.strokes.map((item) => item.id)).toEqual([1, 3]);

    const restored = undo(erased);
    expect(restored.strokes.map((item) => item.id)).toEqual([1, 2, 3]);
  });

  it('一次手势擦除多笔只算一步撤销', () => {
    let state = createDraft();
    state = stroke(state, [{ x: 0, y: 0 }]);
    state = stroke(state, [{ x: 5, y: 5 }]);
    state = stroke(state, [{ x: 10, y: 10 }]);
    const erased = eraseStrokes(state, [1, 3]);
    expect(erased.strokes).toHaveLength(1);
    const restored = undo(erased);
    expect(restored.strokes).toHaveLength(3);
    expect(restored.past).toHaveLength(3); // 两笔 draw + 一步 erase
  });

  it('擦除不存在的 ID 与空擦除不改变状态', () => {
    const state = stroke(createDraft(), [{ x: 0, y: 0 }]);
    expect(eraseStrokes(state, [])).toBe(state);
    expect(eraseStrokes(state, [999])).toBe(state);
  });

  it('清空可一步撤销', () => {
    let state = createDraft();
    state = stroke(state, [{ x: 0, y: 0 }]);
    state = stroke(state, [{ x: 1, y: 1 }]);
    const cleared = clearDraft(state);
    expect(cleared.strokes).toHaveLength(0);
    expect(clearDraft(cleared)).toBe(cleared); // 空画布清空不入栈
    const restored = undo(cleared);
    expect(restored.strokes).toHaveLength(2);
    expect(restored.strokes.map((item) => item.id)).toEqual([1, 2]);
  });

  it('命中判定：线段半径内命中、远离不命中', () => {
    const points = [{ x: 0, y: 0 }, { x: 100, y: 0 }];
    expect(hitStroke(points, 50, 3, 5)).toBe(true);
    expect(hitStroke(points, 50, 30, 5)).toBe(false);
    expect(hitStroke([{ x: 10, y: 10 }], 13, 10, 4)).toBe(true);
    expect(hitStroke([], 0, 0, 5)).toBe(false);
  });

  it('findHits 按绘制顺序返回全部命中笔画', () => {
    let state = createDraft();
    state = stroke(state, [{ x: 0, y: 0 }, { x: 100, y: 0 }]);
    state = stroke(state, [{ x: 0, y: 4 }, { x: 100, y: 4 }]);
    state = stroke(state, [{ x: 0, y: 200 }, { x: 100, y: 200 }]);
    expect(findHits(state.strokes, 50, 2, 6)).toEqual([1, 2]);
  });

  it('序列化往返保留笔画、重置历史栈', () => {
    let state = createDraft();
    state = stroke(state, [{ x: 1.5, y: 2.5 }, { x: 3, y: 4 }]);
    state = stroke(state, [{ x: 9, y: 9 }]);
    const restored = parseDraft(serializeDraft(state));
    expect(restored).not.toBeNull();
    expect(restored!.strokes).toEqual(state.strokes);
    expect(restored!.nextId).toBe(state.nextId);
    expect(restored!.past).toHaveLength(0);
    expect(restored!.future).toHaveLength(0);
  });

  it('非法序列化数据返回 null', () => {
    expect(parseDraft(null)).toBeNull();
    expect(parseDraft('')).toBeNull();
    expect(parseDraft('not json')).toBeNull();
    expect(parseDraft('{"v":99,"strokes":[]}')).toBeNull();
    expect(parseDraft('{"v":1,"strokes":"oops"}')).toBeNull();
    expect(
      parseDraft('{"v":1,"nextId":1,"strokes":[{"id":"x","color":"#000","size":4,"points":[{"x":0,"y":0}]}]}'),
    ).toEqual({ strokes: [], past: [], future: [], nextId: 1 });
  });

  it('序列化丢弃非法坐标与超长笔画', () => {
    const nan = JSON.stringify({ x: Number.NaN, y: 1 }); // JSON 化后为 null
    expect(nan).toBe('{"x":null,"y":1}');
    const raw = JSON.stringify({
      v: 1,
      nextId: 9,
      strokes: [
        { id: 1, color: '#000', size: 4, points: [{ x: 0, y: 0 }, { x: null, y: 1 }] },
        { id: 2, color: '#000', size: 4, points: [{ x: 0, y: 0 }] },
        { id: 3, color: '#000', size: 4, points: [] },
        {
          id: 4,
          color: '#000',
          size: 4,
          points: Array.from({ length: DRAFT_LIMITS.pointsPerStroke + 1 }, (_, i) => ({ x: i, y: 0 })),
        },
      ],
    });
    const restored = parseDraft(raw)!;
    // id 1 非法点被过滤后仍剩 1 个合法点 → 保留；id 3 空点集丢弃；id 4 超长丢弃
    expect(restored.strokes.map((item) => item.id)).toEqual([1, 2]);
    expect(restored.strokes[0].points).toEqual([{ x: 0, y: 0 }]);
    expect(restored.nextId).toBe(9);
  });

  it('历史栈超限裁剪但保留最新操作', () => {
    let state = createDraft();
    for (let index = 0; index < DRAFT_LIMITS.history + 20; index += 1) {
      state = stroke(state, [{ x: index, y: 0 }]);
    }
    expect(state.past).toHaveLength(DRAFT_LIMITS.history);
    expect(state.strokes).toHaveLength(DRAFT_LIMITS.history + 20);
    // 仍可逐步撤销，且撤销不会越界
    let cursor = state;
    for (let index = 0; index < 5; index += 1) cursor = undo(cursor);
    expect(cursor.strokes).toHaveLength(DRAFT_LIMITS.history + 15);
  });

  it('笔画数达到上限后拒绝新笔画', () => {
    let state = createDraft();
    state = {
      ...state,
      strokes: Array.from({ length: DRAFT_LIMITS.strokes }, (_, index) => ({
        id: index + 1,
        color: '#000',
        size: 2,
        points: [{ x: 0, y: 0 }],
      })),
      nextId: DRAFT_LIMITS.strokes + 1,
    };
    const next = stroke(state, [{ x: 1, y: 1 }]);
    expect(next.strokes).toHaveLength(DRAFT_LIMITS.strokes);
    expect(next.past).toHaveLength(0);
  });
});
