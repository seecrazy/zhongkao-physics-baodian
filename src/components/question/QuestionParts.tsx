import type { ReactNode } from 'react';
import type { QuestionView } from '../../data/types';
import { formatChoiceLetter } from '../../lib/quiz';
import { ERROR_TYPES } from '../../lib/review';

export function MathHtml({ html, className = '' }: { html: string; className?: string }) {
  return <div className={`math-rich ${className}`.trim()} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function ChoiceOptions({
  view,
  selectedIndex,
  onSelect,
  disabled = false,
  reveal = false,
}: {
  view: QuestionView;
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  disabled?: boolean;
  reveal?: boolean;
}) {
  if (!view.optionsHtml) return null;
  return (
    <div className="choice-options" role="group" aria-label="选项">
      {view.optionsHtml.map((option, index) => {
        const selected = selectedIndex === index;
        const correct = reveal && view.correctIndex === index;
        const wrong = reveal && selected && view.correctIndex !== index;
        return (
          <button
            key={`${view.id}-option-${index}`}
            type="button"
            className={`choice-option${selected ? ' is-selected' : ''}${correct ? ' is-correct' : ''}${wrong ? ' is-wrong' : ''}`}
            onClick={() => onSelect?.(index)}
            disabled={disabled}
            aria-pressed={selected}
          >
            <span className="choice-letter">{formatChoiceLetter(index)}</span>
            <span className="choice-text">
              <MathHtml html={option} />
            </span>
            {correct && <span className="choice-mark">✓</span>}
            {wrong && <span className="choice-mark">×</span>}
          </button>
        );
      })}
    </div>
  );
}

export function FillAnswer({
  value,
  onChange,
  disabled = false,
  label = '填写答案',
  placeholder = '输入你的答案',
}: {
  value: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
}) {
  return (
    <label className="fill-answer">
      <span className="sr-only">{label}</span>
      <input
        className="field-input"
        type="text"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
      />
    </label>
  );
}

export function SolutionBlock({
  view,
  showHint = false,
  result,
  children,
}: {
  view: QuestionView;
  showHint?: boolean;
  result?: 'correct' | 'incorrect' | 'review';
  children?: ReactNode;
}) {
  return (
    <section className="solution-block" aria-live="polite">
      {result && (
        <div className={`solution-result solution-result--${result}`}>
          <span className="solution-result__label">
            {result === 'correct' ? '答对了' : result === 'incorrect' ? '这次没做对' : '参考答案'}
          </span>
          <span className="solution-result__note">
            {result === 'correct'
              ? '把方法保留下来，再试一道变式。'
              : result === 'incorrect'
                ? '看解析时先找“卡住的那一步”，不要只抄答案。'
                : '先独立想一遍，再看下面的解析。'}
          </span>
        </div>
      )}

      {showHint && view.hintHtml && (
        <div className="hint-block">
          <span className="hint-block__label">提示</span>
          <MathHtml html={view.hintHtml} />
        </div>
      )}

      <div className="solution-answer">
        <span className="solution-label">答案</span>
        <MathHtml html={view.answerHtml} />
      </div>

      <div className="solution-body">
        <span className="solution-label">解析</span>
        <MathHtml html={view.solutionHtml} />
      </div>

      {view.commonMistakeHtml && (
        <div className="solution-warning">
          <span className="solution-label">易错点</span>
          <MathHtml html={view.commonMistakeHtml} />
        </div>
      )}

      {view.scoringPointsHtml && view.scoringPointsHtml.length > 0 && (
        <div className="solution-points">
          <span className="solution-label">得分点</span>
          <ol>
            {view.scoringPointsHtml.map((point, index) => (
              <li key={`${view.id}-point-${index}`}>
                <MathHtml html={point} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {children}
    </section>
  );
}

export function ErrorCausePicker({
  value,
  onChange,
  disabled = false,
}: {
  value: string;
  onChange: (errorType: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="error-picker">
      <p className="error-picker__title">把这次错误归个因</p>
      <div className="error-picker__options">
        {ERROR_TYPES.map((type) => (
          <button
            key={type.id}
            type="button"
            className={`error-chip${value === type.id ? ' is-selected' : ''}`}
            onClick={() => onChange(type.id)}
            disabled={disabled}
            title={type.description}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
}
