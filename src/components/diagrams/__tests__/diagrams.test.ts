import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGRAMS } from '../index';

const lessonDir = path.resolve('src/content/lessons');
const lessonFiles = fs
  .readdirSync(lessonDir)
  .filter((file) => file.endsWith('.mdx'))
  .sort();

function readLesson(file: string): string {
  return fs.readFileSync(path.join(lessonDir, file), 'utf8');
}

function diagramRefs(source: string): string[] {
  return [...source.matchAll(/<Diagram\s+name="([^"]+)"/g)].map((match) => match[1]);
}

describe('微课图示', () => {
  it('图示注册表：title、viewBox 与 body 均合法', () => {
    const names = Object.keys(DIAGRAMS);
    expect(names.length).toBeGreaterThanOrEqual(36);
    for (const name of names) {
      expect(name, '图示名使用小写短横线').toMatch(/^[a-z0-9-]+$/);
      const def = DIAGRAMS[name];
      expect(def.title.trim().length, `${name} 缺少 title`).toBeGreaterThan(0);
      expect(def.viewBox, `${name} viewBox 格式`).toMatch(/^0 0 720 \d{3}$/);
      expect(def.body.trim().length, `${name} 缺少 body`).toBeGreaterThan(0);
      expect(def.body, `${name} 应为自闭合片段而非完整 svg`).not.toMatch(/<svg|<script|<image|<foreignObject/i);
      expect(def.body, `${name} 不应包含外链或事件属性`).not.toMatch(/https?:\/\/|\son[a-z]+\s*=/i);
      const urlRefs = [...def.body.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1]);
      expect(
        urlRefs.every((ref) => ref.startsWith(`${name}-arrow-`)),
        `${name} 的 url(#...) 引用必须指向本图箭头`,
      ).toBe(true);
    }
  });

  it('每节微课至少嵌入 2 张已注册图示，且图示标题不重复堆叠', () => {
    let total = 0;
    for (const file of lessonFiles) {
      const source = readLesson(file);
      expect(source, `${file} 需导入 Diagram.astro`).toContain("import Diagram from '../../components/Diagram.astro'");
      const refs = diagramRefs(source);
      expect(refs.length, `${file} 至少 2 张图示`).toBeGreaterThanOrEqual(2);
      for (const name of refs) {
        expect(DIAGRAMS[name], `${file} 引用了未注册图示 ${name}`).toBeTruthy();
      }
      total += refs.length;
    }
    expect(lessonFiles.length).toBe(18);
    expect(total).toBeGreaterThanOrEqual(36);
    expect(total).toBeLessThanOrEqual(48);
  });

  it('所有注册图示都被微课引用，没有闲置图示，也没有同名重复引用', () => {
    const referenced = new Set<string>();
    for (const file of lessonFiles) {
      const refs = diagramRefs(readLesson(file));
      for (const name of refs) {
        expect(referenced.has(name), `${file} 重复引用 ${name}`).toBe(false);
        referenced.add(name);
      }
    }
    const unused = Object.keys(DIAGRAMS).filter((name) => !referenced.has(name));
    expect(unused, `未被任何微课引用的图示：${unused.join('、')}`).toEqual([]);
  });
});
