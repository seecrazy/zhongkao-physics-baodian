import { describe, expect, it } from 'vitest';
import type { GradableQuestion } from '../../data/types';
import {
  autoGrade,
  formatChoiceLetter,
  isChoiceCorrect,
  isFillCorrect,
  normalizeAnswer,
  responseText,
} from '../quiz';

const fillQuestion: GradableQuestion = {
  id: 'fill-1',
  type: 'fill',
  answer: '$\\frac{1}{2}$',
  acceptableAnswers: ['0.5', '二分之一'],
};

const choiceQuestion: GradableQuestion = {
  id: 'choice-1',
  type: 'choice',
  correctIndex: 2,
  answer: '$C$',
};

describe('normalizeAnswer', () => {
  it('统一全角字符、空格、单位与符号', () => {
    expect(normalizeAnswer(' ３ √ ２ CM ')).toBe('3√2');
    expect(normalizeAnswer('45°')).toBe('45');
    expect(normalizeAnswer('（x+1）²')).toBe('(x+1)2');
    expect(normalizeAnswer('$\\frac{1}{2}$')).toBe('1/2');
  });

  it('把常见 LaTeX 与中文写法转换为可比较形式', () => {
    expect(normalizeAnswer('\\frac{3}{4}')).toBe('3/4');
    expect(normalizeAnswer('根号2')).toBe('√2');
    expect(normalizeAnswer('2pi')).toBe('2π');
    expect(normalizeAnswer('−3')).toBe('-3');
  });
});

describe('isFillCorrect', () => {
  it('接受标准答案与可接受答案', () => {
    expect(isFillCorrect(fillQuestion, '1/2')).toBe(true);
    expect(isFillCorrect(fillQuestion, ' 0.5 ')).toBe(true);
    expect(isFillCorrect(fillQuestion, '二分之一')).toBe(true);
  });

  it('拒绝空答案和错误答案', () => {
    expect(isFillCorrect(fillQuestion, '')).toBe(false);
    expect(isFillCorrect(fillQuestion, '2/3')).toBe(false);
  });

  it('非填空题永远不返回正确', () => {
    expect(isFillCorrect(choiceQuestion, '2')).toBe(false);
  });
});

describe('choice grading', () => {
  it('按选项索引判定，而不是按选项文本', () => {
    expect(isChoiceCorrect(choiceQuestion, 2)).toBe(true);
    expect(isChoiceCorrect(choiceQuestion, 0)).toBe(false);
    expect(isChoiceCorrect(choiceQuestion, undefined)).toBe(false);
  });

  it('把索引格式化为选项字母', () => {
    expect(formatChoiceLetter(0)).toBe('A');
    expect(formatChoiceLetter(25)).toBe('Z');
  });
});

describe('autoGrade', () => {
  it('未作答的选择填空判错，解答题保持待自评', () => {
    expect(autoGrade(choiceQuestion, undefined)).toBe(false);
    expect(autoGrade(fillQuestion, {})).toBe(false);
    expect(autoGrade({ id: 'solve-1', type: 'solve', answer: '见解析' }, undefined)).toBeNull();
  });

  it('正常选择题返回布尔结果', () => {
    expect(autoGrade(choiceQuestion, { choiceIndex: 2 })).toBe(true);
    expect(autoGrade(choiceQuestion, { choiceIndex: 1 })).toBe(false);
  });
});

describe('responseText', () => {
  it('描述未作答与不同题型答案', () => {
    expect(responseText(choiceQuestion, undefined)).toBe('未作答');
    expect(responseText({ ...choiceQuestion, options: ['甲', '乙', '丙'] }, { choiceIndex: 2 })).toBe(
      'C. 丙',
    );
    expect(responseText(fillQuestion, { text: ' 0.5 ' })).toBe('0.5');
  });
});
