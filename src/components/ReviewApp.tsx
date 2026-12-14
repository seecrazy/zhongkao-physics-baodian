import { useMemo, useState } from 'react';
import { getModule } from '../data/modules';
import type { QuestionView } from '../data/types';
import { formatDateTime, relativeDayLabel } from '../lib/date';
import { autoGrade } from '../lib/quiz';
import {
  ERROR_TYPES,
  REVIEW_INTERVAL_DAYS,
  REVIEW_LABELS,
  dueMistakes,
  reviewStageLabel,
} from '../lib/review';
import {
  recordAttempt,
  removeMistake,
  reviewMistake,
  setMistakeErrorType,
} from '../lib/storage';
import type { MistakeRecord, QuestionResponse, ReviewGrade } from '../lib/types';
import { useMistakes, useProgress } from './hooks';
import { ChoiceOptions, FillAnswer, MathHtml, SolutionBlock } from './question/QuestionParts';

interface Props {
  questions: QuestionView[];
  baseUrl: string;
}

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

function ReviewCard({
  record,
  question,
  index,
  onReviewed,
  onRemove,
}: {
  record: MistakeRecord;
  question: QuestionView;
  index: number;
  onReviewed: (message: string) => void;
  onRemove: () => void;
}) {
  const [response, setResponse] = useState<QuestionResponse>({});
  const [checked, setChecked] = useState<'correct' | 'incorrect' | null>(null);
  const [solveRevealed, setSolveRevealed] = useState(false);

  const canCheck =
    question.type === 'choice'
      ? typeof response.choiceIndex === 'number'
      : question.type === 'fill'
        ? Boolean(response.text?.trim())
        : true;

  const check = () => {
    if (question.type === 'solve') {
      setSolveRevealed(true);
      return;
    }
    const graded = autoGrade(question, response);
    setChecked(graded === true ? 'correct' : 'incorrect');
    setSolveRevealed(true);
  };

  const grade = (value: ReviewGrade) => {
    reviewMistake(record.questionId, value);
    recordAttempt(record.questionId, value === 'good');
    onReviewed(
      value === 'good'
        ? '已掌握。下次复习间隔会往后延长。'
        : value === 'hard'
          ? '已记录“有点卡”，下次仍按当前阶段复习。'
          : '已记录“还不会”，明天会再次出现。',
    );
  };

  return (
    <article className="review-card paper-card">
      <header className="review-card__head">
        <div className="review-card__index">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <div>
            <span className="tag tag--gold">{getModule(question.moduleId).title}</span>
            <span className="tag">{reviewStageLabel(record.stage)}</span>
          </div>
        </div>
        <div className="review-card__due">
          <span>下次复习</span>
          <strong className={record.nextReviewAt <= relativeTodayKey() ? 'is-due' : ''}>
            {relativeDayLabel(record.nextReviewAt)}
          </strong>
        </div>
      </header>

      <div className="review-card__stem">
        <MathHtml html={question.stemHtml} />
      </div>

      <div className="review-card__answer-area">
        {question.type === 'choice' && (
          <ChoiceOptions
            view={question}
            selectedIndex={response.choiceIndex}
            onSelect={(choiceIndex) => {
              setResponse({ choiceIndex });
              setChecked(null);
            }}
            disabled={Boolean(checked)}
            reveal={Boolean(checked)}
          />
        )}
        {question.type === 'fill' && (
          <FillAnswer
            value={response.text ?? ''}
            onChange={(text) => {
              setResponse({ text });
              setChecked(null);
            }}
            disabled={Boolean(checked)}
            label="重做答案"
            placeholder="先独立重做，再对答案"
          />
        )}
        {question.type === 'solve' && !solveRevealed && (
          <div className="review-solve-note">
            <p>先在纸上完整重做一遍，再展开参考答案与评分点。</p>
          </div>
        )}

        {!checked && (!solveRevealed || question.type !== 'solve') && (
          <div className="review-check-row">
            <button type="button" className="btn btn--ink btn--sm" onClick={check} disabled={!canCheck}>
              {question.type === 'solve' ? '查看答案与评分点' : '检查重做'}
            </button>
            {checked === 'incorrect' && <span className="review-check-note">这次还没有做对，先看解析再决定复习等级。</span>}
          </div>
        )}

        {(solveRevealed || checked) && (
          <details className="review-solution" open={checked === 'incorrect'}>
            <summary>答案与解析</summary>
            <SolutionBlock view={question} result={checked ?? 'review'} />
          </details>
        )}
      </div>

      <div className="review-card__options">
        <div className="review-error-type">
          <span className="field-label">错因归类</span>
          <div className="review-error-chips">
            {ERROR_TYPES.map((type) => (
              <button
                type="button"
                key={type.id}
                className={`error-chip${record.errorType === type.id ? ' is-selected' : ''}`}
                title={type.description}
                onClick={() => setMistakeErrorType(record.questionId, type.id)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
        <div className="review-card__actions">
          <div className="review-grade-actions">
            <span>本次掌握程度</span>
            <div className="btn-row">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => grade('again')}>
                {REVIEW_LABELS.again}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => grade('hard')}>
                {REVIEW_LABELS.hard}
              </button>
              <button type="button" className="btn btn--green btn--sm" onClick={() => grade('good')}>
                {REVIEW_LABELS.good}
              </button>
            </div>
          </div>
          <button type="button" className="text-link review-remove" onClick={onRemove}>
            从错题本移除
          </button>
        </div>
      </div>

      <footer className="review-card__meta">
        <span>加入时间：{formatDateTime(record.createdAt)}</span>
        <span>已复习 {record.reviewCount} 次 · 遗忘 {record.lapses} 次</span>
      </footer>
    </article>
  );
}

function relativeTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')}`;
}

export default function ReviewApp({ questions, baseUrl }: Props) {
  const { mistakes, mounted } = useMistakes();
  const { progress } = useProgress();
  const [filter, setFilter] = useState<'due' | 'all'>('due');
  const [toast, setToast] = useState('');
  const [removedToast, setRemovedToast] = useState('');

  const questionMap = useMemo(
    () => new Map(questions.map((question) => [question.id, question])),
    [questions],
  );

  const records = useMemo(() => {
    if (!mistakes) return [];
    return Object.values(mistakes.items)
      .map((record) => ({ record, question: questionMap.get(record.questionId) }))
      .filter((item): item is { record: MistakeRecord; question: QuestionView } => Boolean(item.question))
      .sort((a, b) => a.record.nextReviewAt.localeCompare(b.record.nextReviewAt));
  }, [mistakes, questionMap]);

  const due = useMemo(
    () => dueMistakes(records.map((item) => item.record)).map((record) => records.find((item) => item.record.questionId === record.questionId)!).filter(Boolean),
    [records],
  );
  const active = filter === 'due' ? due : records;
  const reviewedToday = progress
    ? Object.values(progress.attempts).filter((attempt) => attempt.lastAt.slice(0, 10) === relativeTodayKey()).length
    : 0;

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3200);
  };

  const handleRemove = (record: MistakeRecord) => {
    if (!window.confirm('把这个错题从错题本移除？历史练习记录不会删除。')) return;
    removeMistake(record.questionId);
    setRemovedToast('已从错题本移除。');
    window.setTimeout(() => setRemovedToast(''), 2500);
  };

  if (!mounted || !mistakes) {
    return <div className="mock-loading">正在读取本机错题本…</div>;
  }

  return (
    <div className="review-app">
      <section className="review-overview paper-card">
        <div className="review-overview__copy">
          <span className="eyebrow">Spaced review</span>
          <h2>错题不是收藏，是下一次要重做的事</h2>
          <p>
            按 1、3、7、21、45 天的间隔复习。每次做完，给掌握程度一个诚实判断，
            系统会自动安排下一次出现时间。
          </p>
          <div className="review-overview__stats">
            <div>
              <strong>{due.length}</strong>
              <span>今日待复习</span>
            </div>
            <div>
              <strong>{records.length}</strong>
              <span>错题本总数</span>
            </div>
            <div>
              <strong>{reviewedToday}</strong>
              <span>今日已练题</span>
            </div>
          </div>
        </div>
        <div className="review-intervals" aria-label="间隔复习节奏">
          {REVIEW_INTERVAL_DAYS.map((days, index) => (
            <div key={days} className="review-interval">
              <span>{index + 1}</span>
              <strong>{days}</strong>
              <small>天</small>
            </div>
          ))}
        </div>
      </section>

      <div className="review-toolbar">
        <div className="segmented" role="group" aria-label="筛选错题">
          <button type="button" className={filter === 'due' ? 'is-active' : ''} onClick={() => setFilter('due')}>
            今日待复习 ({due.length})
          </button>
          <button type="button" className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>
            全部错题 ({records.length})
          </button>
        </div>
        <a className="text-link" href={joinUrl(baseUrl, 'practice/')}>
          去专项训练 ↗
        </a>
      </div>

      {(toast || removedToast) && (
        <div className="review-toast" role="status">
          <span>{toast || removedToast}</span>
        </div>
      )}

      {records.length === 0 ? (
        <div className="empty-state review-empty">
          <strong>错题本还是空的</strong>
          <p>做错题会自动进入这里。先去诊断或专项训练，让真实问题暴露出来。</p>
          <div className="btn-row">
            <a className="btn btn--ink" href={joinUrl(baseUrl, 'diagnose/')}>开始诊断</a>
            <a className="btn btn--ghost" href={joinUrl(baseUrl, 'practice/')}>专项训练</a>
          </div>
        </div>
      ) : active.length === 0 ? (
        <div className="empty-state review-empty">
          <strong>今天的复习已经清空</strong>
          <p>下一批错题还没到期。你可以在“全部错题”里提前复习，或者去做一组新题。</p>
          <div className="btn-row">
            <button type="button" className="btn btn--ink" onClick={() => setFilter('all')}>
              查看全部错题
            </button>
            <a className="btn btn--ghost" href={joinUrl(baseUrl, 'practice/')}>做一组新题</a>
          </div>
        </div>
      ) : (
        <div className="review-list">
          {active.map(({ record, question }, index) => (
            <ReviewCard
              key={record.questionId}
              record={record}
              question={question}
              index={index}
              onReviewed={notify}
              onRemove={() => handleRemove(record)}
            />
          ))}
        </div>
      )}

      <aside className="review-footnote">
        <span className="notice__icon">i</span>
        <p>
          复习安排保存在本机浏览器。换设备或清理浏览器数据前，请先到「学习报告」导出备份。
          错因标签中，{ERROR_TYPES.map((type) => type.label).join('、')}比“粗心”更有用。
        </p>
      </aside>
    </div>
  );
}
