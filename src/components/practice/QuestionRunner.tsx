import { useRef, useState } from 'react';
import { getModule } from '../../data/modules';
import type { ModuleId } from '../../data/modules';
import { QUESTIONS } from '../../data/questions';
import { TOPIC_BY_QUESTION } from '../../data/topics';
import type { QuestionView } from '../../data/types';
import { autoGrade } from '../../lib/quiz';
import { diagnosticTierLabel } from '../../lib/diagnostic';
import { addMistake, loadProgress, recordAttempt, setMistakeErrorType } from '../../lib/storage';
import type { AttemptRecord, QuestionResponse } from '../../lib/types';
import { ChoiceOptions, FillAnswer, MathHtml, SolutionBlock, ErrorCausePicker } from '../question/QuestionParts';
import ReactDraftPaper from '../../modules/draft-paper/ReactDraftPaper';

export type AnswerResult = 'correct' | 'incorrect';

interface TopicRecommendation {
  key: string;
  label: string;
  sub: string;
  href: string;
}

/** 推荐逻辑只需要 id 与模块，兼容 Question 与 QuestionView。 */
interface RecQuestion {
  id: string;
  moduleId: ModuleId;
}

interface Props {
  questions: QuestionView[];
  baseUrl: string;
  title?: string;
  contextLabel?: string;
  onExit?: () => void;
  onComplete?: () => void;
  completeLabel?: string;
  exitLabel?: string;
  showBackLink?: boolean;
}

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

function resultLabel(result: AnswerResult | undefined): string {
  if (result === 'correct') return '已答对';
  if (result === 'incorrect') return '已记录错题';
  return '待作答';
}

/**
 * 结算页变式推荐：优先推荐做错知识点的剩余题，其次按本组顺序补齐；
 * 本组知识点的题已练完时，退回同模块综合巩固。每个入口最多带 2 道题。
 */
function buildRecommendations(
  session: RecQuestion[],
  results: Record<string, AnswerResult>,
  attempts: Record<string, AttemptRecord>,
): TopicRecommendation[] {
  const sessionIds = new Set(session.map((question) => question.id));
  const topics: string[] = [];
  const wrongTopics = new Set<string>();
  for (const question of session) {
    const topic = TOPIC_BY_QUESTION[question.id];
    if (!topic) continue;
    if (!topics.includes(topic)) topics.push(topic);
    if (results[question.id] === 'incorrect') wrongTopics.add(topic);
  }
  const orderedTopics = [
    ...topics.filter((topic) => wrongTopics.has(topic)),
    ...topics.filter((topic) => !wrongTopics.has(topic)),
  ];

  // 未做过的题优先，其次按历史正确率从低到高。
  const rank = (id: string): number => {
    const record = attempts[id];
    if (!record) return 0;
    return 0.5 + record.correct / Math.max(1, record.attempts);
  };
  const pick = (pool: RecQuestion[], limit = 2): RecQuestion[] =>
    [...pool].sort((a, b) => rank(a.id) - rank(b.id)).slice(0, limit);

  const recs: TopicRecommendation[] = [];
  for (const topic of orderedTopics) {
    const candidates = QUESTIONS.filter(
      (question) => TOPIC_BY_QUESTION[question.id] === topic && !sessionIds.has(question.id),
    );
    if (candidates.length === 0) continue;
    const chosen = pick(candidates);
    recs.push({
      key: `topic-${topic}`,
      label: topic,
      sub: `${getModule(chosen[0].moduleId).title} · 还剩 ${candidates.length} 题`,
      href: `practice/?topic=${encodeURIComponent(topic)}&q=${chosen.map((item) => item.id).join(',')}`,
    });
    if (recs.length >= 2) break;
  }
  if (recs.length > 0) return recs;

  // 知识点题已练完：退回模块级综合巩固。
  const wrongModules = new Set<ModuleId>(
    session
      .filter((question) => results[question.id] === 'incorrect')
      .map((question) => question.moduleId),
  );
  const modules: ModuleId[] = [];
  for (const question of session) {
    if (!modules.includes(question.moduleId)) modules.push(question.moduleId);
  }
  const orderedModules = [
    ...modules.filter((id) => wrongModules.has(id)),
    ...modules.filter((id) => !wrongModules.has(id)),
  ];
  for (const moduleId of orderedModules) {
    const candidates = QUESTIONS.filter(
      (question) => question.moduleId === moduleId && !sessionIds.has(question.id),
    );
    if (candidates.length === 0) continue;
    const chosen = pick(candidates);
    recs.push({
      key: `module-${moduleId}`,
      label: `${getModule(moduleId).title} · 综合巩固`,
      sub: `还剩 ${candidates.length} 题`,
      href: `practice/?module=${moduleId}&q=${chosen.map((item) => item.id).join(',')}`,
    });
    if (recs.length >= 2) break;
  }
  return recs;
}

export default function QuestionRunner({
  questions,
  baseUrl,
  title = '专项练习',
  contextLabel = 'Practice',
  onExit,
  onComplete,
  completeLabel = '完成本组练习',
  exitLabel = '返回筛选',
  showBackLink = true,
}: Props) {
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuestionResponse>>({});
  const [results, setResults] = useState<Record<string, AnswerResult>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [solveNotes, setSolveNotes] = useState<Record<string, string>>({});
  const [errorTypes, setErrorTypes] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const recorded = useRef(new Set<string>());
  const completedRef = useRef(false);

  const current = questions[index];
  const result = current ? results[current.id] : undefined;
  const isRevealed = current ? Boolean(revealed[current.id]) : false;
  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter((item) => item === 'correct').length;
  const percent = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
  const response = current ? responses[current.id] : undefined;

  const updateResponse = (responseValue: QuestionResponse) => {
    if (!current) return;
    setResponses((previous) => ({ ...previous, [current.id]: responseValue }));
  };

  const saveAttempt = (question: QuestionView, correct: boolean) => {
    if (recorded.current.has(question.id)) return;
    recorded.current.add(question.id);
    recordAttempt(question.id, correct);
    if (!correct) {
      addMistake(question.id, question.moduleId, '');
    }
  };

  const checkObjective = () => {
    if (!current || current.type === 'solve') return;
    const graded = autoGrade(current, response);
    const nextResult: AnswerResult = graded === true ? 'correct' : 'incorrect';
    setResults((previous) => ({ ...previous, [current.id]: nextResult }));
    setRevealed((previous) => ({ ...previous, [current.id]: true }));
    saveAttempt(current, nextResult === 'correct');
  };

  const revealSolve = () => {
    if (!current) return;
    setRevealed((previous) => ({ ...previous, [current.id]: true }));
  };

  const evaluateSolve = (correct: boolean) => {
    if (!current) return;
    setResults((previous) => ({
      ...previous,
      [current.id]: correct ? 'correct' : 'incorrect',
    }));
    saveAttempt(current, correct);
  };

  const handleErrorType = (type: string) => {
    if (!current) return;
    setErrorTypes((previous) => ({ ...previous, [current.id]: type }));
    setMistakeErrorType(current.id, type);
  };

  const goNext = () => {
    if (index < questions.length - 1) {
      setIndex((value) => value + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setFinished(true);
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete?.();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restart = () => {
    setIndex(0);
    setResponses({});
    setResults({});
    setRevealed({});
    setSolveNotes({});
    setErrorTypes({});
    setFinished(false);
    recorded.current = new Set();
    completedRef.current = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (questions.length === 0) {
    return (
      <div className="empty-state">
        <strong>这组题目暂时为空</strong>
        <p>换一个模块或难度再试试。</p>
        {onExit && (
          <button type="button" className="btn btn--ink" onClick={onExit}>
            返回筛选
          </button>
        )}
      </div>
    );
  }

  const canCheck =
    current?.type === 'choice'
      ? typeof response?.choiceIndex === 'number'
      : Boolean(response?.text?.trim());

  if (finished) {
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const recommendations = buildRecommendations(questions, results, loadProgress().attempts ?? {});
    return (
      <section className="runner-finish paper-card">
        <span className="finish-stamp" aria-hidden="true">
          完成
        </span>
        <span className="eyebrow">Session complete</span>
        <h2>{title}完成</h2>
        <p className="runner-finish__lead">
          本组共 {questions.length} 题，完成 {answeredCount} 题，答对 {correctCount} 题，正确率{' '}
          <strong>{accuracy}%</strong>。
        </p>
        <div className="runner-finish__stats">
          <div>
            <strong>{answeredCount}</strong>
            <span>完成题数</span>
          </div>
          <div>
            <strong>{questions.length - answeredCount}</strong>
            <span>未作答</span>
          </div>
          <div>
            <strong>{accuracy}%</strong>
            <span>本组正确率</span>
          </div>
        </div>
        <div className="runner-finish__advice">
          <strong>下一步建议</strong>
          <p>
            {accuracy >= 85
              ? '正确率已经不错，把本组做错的题加入错题本，隔天再重做一次。'
              : '先不要急着刷新题。回看错题解析，确认是概念、计算还是审题导致的失分。'}
          </p>
        </div>
        {recommendations.length > 0 && (
          <div className="runner-finish__next">
            <strong>同知识点巩固</strong>
            <p>趁热打铁，把这组变式再过一遍：</p>
            <div className="runner-finish__recs">
              {recommendations.map((rec) => (
                <a key={rec.key} className="topic-rec" href={joinUrl(baseUrl, rec.href)}>
                  <span>
                    <strong>{rec.label}</strong>
                    <em>{rec.sub}</em>
                  </span>
                  <b aria-hidden="true">→</b>
                </a>
              ))}
            </div>
          </div>
        )}
        <div className="btn-row">
          <button type="button" className="btn btn--ink" onClick={restart}>
            再做一组
          </button>
          <a className="btn btn--ghost" href={joinUrl(baseUrl, 'review/')}>
            打开错题本
          </a>
          {onExit && (
            <button type="button" className="btn btn--ghost" onClick={onExit}>
              {exitLabel}
            </button>
          )}
        </div>
        {onComplete && <p className="form-note">本节训练进度已记录。</p>}
      </section>
    );
  }

  return (
    <section className="question-runner">
      <header className="runner-topbar">
        <div className="runner-topbar__copy">
          <span className="eyebrow">{contextLabel}</span>
          <h1>{title}</h1>
        </div>
        <div className="runner-topbar__progress">
          <div className="runner-progress-copy">
            <span>
              第 <strong>{index + 1}</strong> / {questions.length} 题
            </span>
            <span>{percent}%</span>
          </div>
          <div className="runner-progress-track">
            <span style={{ width: `${percent}%` }}></span>
          </div>
        </div>
        <div className="runner-topbar__draft">
          <button
            type="button"
            className="btn btn--ghost"
            aria-expanded={draftOpen}
            onClick={() => setDraftOpen((open) => !open)}
          >
            {draftOpen ? '收起草稿纸' : '✎ 草稿纸演算'}
          </button>
        </div>
      </header>

      <div className="runner-layout">
        <div className="runner-main">
          {current && (
            <article className="question-card question-card--runner paper-card">
              <div className="question-meta-row">
                <span className="question-number">Q{String(index + 1).padStart(2, '0')}</span>
                <span className="tag tag--gold">{diagnosticTierLabel(current.tier)}</span>
                <span className="tag">{getModule(current.moduleId).title}</span>
                <span className="question-type-label">
                  {current.type === 'choice' ? '选择题' : current.type === 'fill' ? '填空题' : '实验与计算'}
                </span>
                <span className={`answer-state${result ? ` answer-state--${result}` : ''}`}>
                  {resultLabel(result)}
                </span>
              </div>

              <MathHtml html={current.stemHtml} className="question-stem" />

              {current.type === 'choice' && (
                <ChoiceOptions
                  view={current}
                  selectedIndex={response?.choiceIndex}
                  onSelect={(choiceIndex) => updateResponse({ choiceIndex })}
                  disabled={Boolean(result)}
                  reveal={Boolean(result)}
                />
              )}

              {current.type === 'fill' && (
                <div className="fill-answer-wrap">
                  <FillAnswer
                    value={response?.text ?? ''}
                    onChange={(text) => updateResponse({ text })}
                    disabled={Boolean(result)}
                    label="填写答案"
                    placeholder="例如：3 或 1≤x≤2"
                  />
                  <p className="form-note">
                    系统会忽略空格和常见符号差异；分数可写 1/2，根号可写 √2。
                  </p>
                </div>
              )}

              {current.type === 'solve' && (
                <div className="solve-answer-area">
                  <label className="field-label" htmlFor={`solve-note-${current.id}`}>
                    先在纸上完成，再写下关键步骤或卡点（可留空）
                  </label>
                  <textarea
                    id={`solve-note-${current.id}`}
                    className="field-input solve-note-input"
                    value={solveNotes[current.id] ?? ''}
                    onChange={(event) =>
                      setSolveNotes((previous) => ({ ...previous, [current.id]: event.target.value }))
                    }
                    placeholder="例如：漏掉单位换算，受力图漏了一个力，最后忘记检验量级……"
                    disabled={Boolean(result)}
                  />
                </div>
              )}

              {!result && (
                <div className="question-actions">
                  {current.type === 'solve' ? (
                    !isRevealed ? (
                      <button type="button" className="btn btn--ink" onClick={revealSolve}>
                        查看答案与评分点
                      </button>
                    ) : (
                      <div className="self-evaluate">
                        <p>对照评分点，给这次作答一个诚实判断：</p>
                        <div className="btn-row">
                          <button type="button" className="btn btn--green" onClick={() => evaluateSolve(true)}>
                            基本拿稳
                          </button>
                          <button type="button" className="btn btn--ghost" onClick={() => evaluateSolve(false)}>
                            还需要练
                          </button>
                        </div>
                      </div>
                    )
                  ) : (
                    <button
                      type="button"
                      className="btn btn--ink"
                      onClick={checkObjective}
                      disabled={!canCheck}
                    >
                      检查答案
                    </button>
                  )}
                </div>
              )}

              {isRevealed && current.type !== 'solve' && (
                <SolutionBlock view={current} result={result} />
              )}

              {isRevealed && current.type === 'solve' && (
                <SolutionBlock view={current} result={result ?? 'review'} />
              )}

              {result === 'incorrect' && (
                <ErrorCausePicker value={errorTypes[current.id] ?? ''} onChange={handleErrorType} />
              )}

              <footer className="question-footer">
                <div className="question-footer__nav">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setIndex((value) => Math.max(0, value - 1))}
                    disabled={index === 0}
                  >
                    上一题
                  </button>
                  {result ? (
                    <button type="button" className="btn btn--ink" onClick={goNext}>
                      {index === questions.length - 1 ? completeLabel : '下一题'}
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <span className="question-footer__hint">作答后继续</span>
                  )}
                </div>
                {showBackLink && onExit && (
                  <button type="button" className="text-link" onClick={onExit}>
                    {exitLabel}
                  </button>
                )}
              </footer>
            </article>
          )}
        </div>

        <aside className="runner-side paper-card">
          <div className="runner-side__head">
            <span className="eyebrow eyebrow--gold">Progress</span>
            <strong>本组进度</strong>
          </div>
          <div className="runner-dots" aria-label="题目进度">
            {questions.map((question, questionIndex) => {
              const questionResult = results[question.id];
              return (
                <button
                  key={question.id}
                  type="button"
                  className={`runner-dot${questionIndex === index ? ' is-current' : ''}${
                    questionResult ? ` is-${questionResult}` : ''
                  }`}
                  onClick={() => setIndex(questionIndex)}
                  aria-label={`第 ${questionIndex + 1} 题，${resultLabel(questionResult)}`}
                  aria-current={questionIndex === index ? 'step' : undefined}
                >
                  {questionIndex + 1}
                </button>
              );
            })}
          </div>
          <div className="runner-score">
            <div>
              <strong>{correctCount}</strong>
              <span>答对</span>
            </div>
            <div>
              <strong>{answeredCount - correctCount}</strong>
              <span>待复盘</span>
            </div>
          </div>
          <div className="notice">
            <span className="notice__icon">!</span>
            <p>做错的题会自动加入错题本，并按 1、3、7、21、45 天安排复习。</p>
          </div>
        </aside>
      </div>

      <ReactDraftPaper
        visible={draftOpen}
        onClose={() => setDraftOpen(false)}
        storageKey="zkwl:draft:practice"
        title="草稿纸 · 演算"
      />
    </section>
  );
}
