import katex from 'katex';
import type { Question, QuestionView } from '../data/types';

const MATH_PATTERN = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderFormula(formula: string, displayMode: boolean): string {
  try {
    return katex.renderToString(formula, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return `<code>${escapeHtml(formula)}</code>`;
  }
}

/**
 * Renders a small subset of text with `$...$` / `$$...$$` math.
 * All non-math text is escaped because the result is injected as HTML.
 */
export function renderMathHtml(value: string): string {
  if (!value) return '';
  return value
    .split(MATH_PATTERN)
    .map((part) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        return renderFormula(part.slice(2, -2).trim(), true);
      }
      if (part.startsWith('$') && part.endsWith('$')) {
        return renderFormula(part.slice(1, -1).trim(), false);
      }
      return escapeHtml(part).replace(/\r?\n/g, '<br />');
    })
    .join('');
}

export function renderQuestionView(question: Question): QuestionView {
  const { options, stem, solution, answer, hint, commonMistake, scoringPoints, ...rest } = question;
  return {
    ...rest,
    answer,
    stemHtml: renderMathHtml(stem),
    solutionHtml: renderMathHtml(solution),
    answerHtml: renderMathHtml(answer),
    hintHtml: renderMathHtml(hint),
    optionsHtml: options?.map((option) => renderMathHtml(option)),
    commonMistakeHtml: commonMistake ? renderMathHtml(commonMistake) : undefined,
    scoringPointsHtml: scoringPoints?.map((point) => renderMathHtml(point)),
  };
}

export function renderQuestionViews(questions: Question[]): QuestionView[] {
  return questions.map(renderQuestionView);
}
