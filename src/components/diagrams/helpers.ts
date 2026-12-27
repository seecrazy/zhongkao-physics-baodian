/** 统一色板（与 global.css 的暖纸主题一致） */
export const C = {
  ink: '#102a43',
  ink2: '#29455f',
  muted: '#66727e',
  line: '#d9d1c1',
  paper: '#fbf8f1',
  paperStrong: '#efe9dc',
  white: '#fffdf8',
  gold: '#b07a3c',
  goldDeep: '#7a4d1e',
  goldSoft: '#f5e8d6',
  red: '#c94b3c',
  redDeep: '#9e3328',
  redSoft: '#f7e6e1',
  blue: '#35689e',
  blueSoft: '#e3edf7',
  water: '#dbe9f5',
  green: '#2e7d6e',
  greenDeep: '#205c51',
  greenSoft: '#e3f0eb',
};

/** 生成平滑正弦波路径：从 (x, y) 开始，向右延伸 width，共 cycles 个周期 */
export function wave(x: number, y: number, width: number, cycles: number, amp: number): string {
  const half = width / (cycles * 2);
  const c = 1.333 * amp;
  let d = `M${x} ${y}`;
  let cx = x;
  for (let i = 0; i < cycles * 2; i += 1) {
    const dir = i % 2 === 0 ? -1 : 1;
    const yc = round(y + dir * c);
    d += ` C${round(cx + half * 0.364)} ${yc} ${round(cx + half * 0.636)} ${yc} ${round(cx + half)} ${y}`;
    cx += half;
  }
  return d;
}

/** 生成三角波（音色对比用）：折线路径 */
export function triWave(x: number, y: number, width: number, cycles: number, amp: number): string {
  const half = width / (cycles * 2);
  let d = `M${x} ${y}`;
  let cx = x;
  for (let i = 0; i < cycles * 2; i += 1) {
    const dir = i % 2 === 0 ? -1 : 1;
    cx += half;
    d += ` L${round(cx)} ${round(y + dir * amp)}`;
  }
  return d;
}

/** 生成矩形波（音色对比用） */
export function squareWave(x: number, y: number, width: number, cycles: number, amp: number): string {
  const seg = width / (cycles * 2);
  let d = `M${x} ${y - amp}`;
  let cx = x;
  for (let i = 0; i < cycles * 2; i += 1) {
    const dir = i % 2 === 0 ? 1 : -1;
    cx += seg;
    d += ` L${round(cx - seg)} ${round(y + dir * amp)} L${round(cx)} ${round(y + dir * amp)}`;
  }
  return d;
}

/** 水平镜面/背面的斜线阴影（从 y 向下） */
export function hatchHorizontal(x0: number, x1: number, y: number, step = 16, len = 12): string {
  let out = '';
  for (let x = x0; x <= x1 + 0.01; x += step) {
    out += `<line x1="${round(x)}" y1="${y + 2}" x2="${round(x - len)}" y2="${y + 2 + len}" stroke="#66727e" stroke-width="1.4" opacity="0.55" />`;
  }
  return out;
}

/** 竖直镜面/背面的斜线阴影（从 x 向右） */
export function hatchVertical(x: number, y0: number, y1: number, step = 16, len = 12): string {
  let out = '';
  for (let y = y0; y <= y1 + 0.01; y += step) {
    out += `<line x1="${x + 2}" y1="${round(y)}" x2="${x + 2 + len}" y2="${round(y - len)}" stroke="#66727e" stroke-width="1.4" opacity="0.55" />`;
  }
  return out;
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
