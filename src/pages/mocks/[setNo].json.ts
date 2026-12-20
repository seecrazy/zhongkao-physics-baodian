import type { APIRoute } from 'astro';
import { GENERATED_SET_COUNT, generatePaperSet } from '../../lib/paperGen';
import { getQuestions } from '../../data/questions';
import { renderQuestionViews } from '../../lib/math';

/**
 * 构建期为每套智能组卷输出一份 JSON：
 *   /mocks/gen-001.json … /mocks/gen-200.json
 * 大厅页在开考时按套号懒加载，避免把 200 套卷一次性塞进页面。
 */
export function getStaticPaths() {
  return Array.from({ length: GENERATED_SET_COUNT }, (_, index) => ({
    params: { setNo: `gen-${String(index + 1).padStart(3, '0')}` },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const match = /^gen-(\d{3})$/.exec(params.setNo ?? '');
  if (!match) {
    return new Response('Not found', { status: 404 });
  }
  const setNo = Number.parseInt(match[1], 10);
  const paper = generatePaperSet(setNo);
  const questions = renderQuestionViews(
    getQuestions(paper.sections.flatMap((section) => section.questionIds)),
  );
  return new Response(JSON.stringify({ paper, questions }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
