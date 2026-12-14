import type { GradableQuestion } from '../data/types';
import type { QuestionResponse } from './types';

const SUPERSCRIPTS: Record<string, string> = {
  '⁰': '^0',
  '¹': '^1',
  '²': '^2',
  '³': '^3',
  '⁴': '^4',
  '⁵': '^5',
  '⁶': '^6',
  '⁷': '^7',
  '⁸': '^8',
  '⁹': '^9',
  '⁻': '^-',
  '⁺': '^+',
};

/**
 * 归一化填空答案：
 * 统一全角/半角、上下标、LaTeX 片段、科学记数法与常见符号，
 * 使「$1.5\times10^{7}\,\text{J}$」与「1.5×10⁷J」「15000000J」可被分别比对。
 */
export function normalizeAnswer(value: string): string {
  let text = value;
  // 先把 Unicode 上标转成 ^ 形式，避免 NFKC 把 10⁴ 变成 104。
  text = text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, (char) => SUPERSCRIPTS[char] ?? char);
  text = text.normalize('NFKC');
  text = text.trim().toLowerCase();
  text = text.replace(/\s+/g, '');
  text = text.replace(/\$/g, '');
  // LaTeX 常用片段
  text = text.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2');
  text = text.replace(/\\text\{([^{}]*)\}/g, '$1');
  text = text.replace(/\\mathrm\{([^{}]*)\}/g, '$1');
  text = text.replace(/\\times/g, '*');
  text = text.replace(/\\cdot/g, '*');
  text = text.replace(/\\div/g, '/');
  text = text.replace(/\\,|\\;|\\!|\\ /g, '');
  text = text.replace(/\\left|\\right/g, '');
  text = text.replace(/\^\{([^{}]*)\}/g, '^$1');
  text = text.replace(/[{}]/g, '');
  text = text.replace(/\\[a-zA-Z]+/g, '');
  text = text.replace(/\\/g, '');
  // 单位里的上标：cm^3 → cm3；数字底数保留：10^4
  text = text.replace(/([^0-9])\^(-?\d+)/g, '$1$2');
  // 符号统一
  text = text.replace(/[−–—]/g, '-');
  text = text.replace(/×/g, '*');
  text = text.replace(/÷/g, '/');
  text = text.replace(/根号/g, '√');
  text = text.replace(/sqrt/g, '√');
  text = text.replace(/pi/g, 'π');
  text = text.replace(/[Ω]|ohm|欧姆/g, '');
  text = text.replace(/[。；;，,、]+$/g, '');
  text = text.replace(/（/g, '(');
  text = text.replace(/）/g, ')');
  text = text.replace(/厘米$/g, '');
  text = text.replace(/cm$/g, '');
  text = text.replace(/米$/g, '');
  text = text.replace(/m$/g, 'm');
  text = text.replace(/度$/g, '');
  text = text.replace(/°/g, '');
  return text;
}

export function isFillCorrect(question: GradableQuestion, value: string): boolean {
  if (question.type !== 'fill') return false;
  const normalized = normalizeAnswer(value);
  if (!normalized) return false;
  const accepted = new Set(
    [question.answer, ...(question.acceptableAnswers ?? [])].map((item) => normalizeAnswer(item)),
  );
  return accepted.has(normalized);
}

export function isChoiceCorrect(question: GradableQuestion, choiceIndex: number | undefined): boolean {
  if (question.type !== 'choice') return false;
  return typeof choiceIndex === 'number' && choiceIndex === question.correctIndex;
}

export type AutoGrade = boolean | null;

export function autoGrade(question: GradableQuestion, response: QuestionResponse | undefined): AutoGrade {
  if (!response) {
    if (question.type === 'choice' || question.type === 'fill') return false;
    return null;
  }
  if (question.type === 'choice') return isChoiceCorrect(question, response.choiceIndex);
  if (question.type === 'fill') return isFillCorrect(question, response.text ?? '');
  return null;
}

export function formatChoiceLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function responseText(
  question: GradableQuestion & { options?: string[] },
  response: QuestionResponse | undefined,
): string {
  if (!response) return '未作答';
  if (question.type === 'choice') {
    if (typeof response.choiceIndex !== 'number') return '未作答';
    const option = question.options?.[response.choiceIndex] ?? '';
    return `${formatChoiceLetter(response.choiceIndex)}. ${option}`;
  }
  return response.text?.trim() || '未作答';
}
