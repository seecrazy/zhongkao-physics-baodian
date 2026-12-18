import { useEffect, useMemo, useState } from 'react';
import { getModule } from '../data/modules';
import type { Paper, QuestionView } from '../data/types';
import { formatClock, formatDuration } from '../lib/date';
import { convertScore, paperEntries, scoreMock } from '../lib/mock';
import {
  addMistake,
  clearMockSession,
  loadMockSession,
  recordMockAttempt,
  saveMockSession,
} from '../lib/storage';
import type { MockSession, MockResponses } from '../lib/types';
import { useSettings } from './hooks';
import { ChoiceOptions, FillAnswer, MathHtml, SolutionBlock } from './question/QuestionParts';
import ReactDraftPaper from '../modules/draft-paper/ReactDraftPaper';

interface Props {
  paper: Paper;
  questions: QuestionView[];
  baseUrl: string;
}

type Stage = 'intro' | 'exam' | 'grading' | 'report';

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

function hasAnswer(response: MockResponses[string] | undefined, type: 'choice' | 'fill' | 'solve'): boolean {
  if (!response) return false;
  if (type === 'choice') return typeof response.choiceIndex === 'number';
  return Boolean(response.text?.trim());
}

function elapsedSessionSeconds(startedAt: string, endedAt: Date = new Date()): number {
  const start = new Date(startedAt).getTime();
  if (Number.isNaN(start)) return 0;
  return Math.max(0, Math.round((endedAt.getTime() - start) / 1000));
}

export default function MockApp({ paper, questions, baseUrl }: Props) {
  const { settings } = useSettings();
  const entries = useMemo(() => paperEntries(paper), [paper]);
  const questionMap = useMemo(
    () => new Map(questions.map((question) => [question.id, question])),
    [questions],
  );
  const [stage, setStage] = useState<Stage>('intro');
  const [session, setSession] = useState<MockSession | null>(null);
  const [savedSession, setSavedSession] = useState<MockSession | null>(null);
  const [remaining, setRemaining] = useState(paper.durationMinutes * 60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadMockSession();
    if (loaded && loaded.paperId === paper.id) {
      setSavedSession(loaded);
      setRemaining(
        Math.max(
          0,
          Math.ceil((new Date(loaded.endsAt).getTime() - Date.now()) / 1000),
        ),
      );
      if (loaded.submitted) {
        setSession(loaded);
        setStage(loaded.attemptSaved ? 'report' : 'grading');
      }
    }
    setHydrated(true);
  }, [paper.id]);

  useEffect(() => {
    if (stage !== 'exam' || !session) return;
    const update = () => {
      const seconds = Math.max(
        0,
        Math.ceil((new Date(session.endsAt).getTime() - Date.now()) / 1000),
      );
      setRemaining(seconds);
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [stage, session]);

  useEffect(() => {
    if (stage !== 'exam' || !session || session.submitted || remaining > 0) return;
    const next: MockSession = {
      ...session,
      submitted: true,
      submittedAt: new Date().toISOString(),
    };
    setSession(next);
    saveMockSession(next);
    setConfirmSubmit(false);
    setStage('grading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // The timer crossing zero submits once; stage changes prevent a second run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, stage, session?.submitted]);

  const persist = (next: MockSession) => {
    setSession(next);
    saveMockSession(next);
  };

  const startPaper = () => {
    if (savedSession && !window.confirm('重新开始会清空上次未完成的作答，确定吗？')) return;
    const now = new Date();
    const next: MockSession = {
      version: 1,
      paperId: paper.id,
      startedAt: now.toISOString(),
      endsAt: new Date(now.getTime() + paper.durationMinutes * 60 * 1000).toISOString(),
      answers: {},
      selfScores: {},
      submitted: false,
    };
    saveMockSession(next);
    setSavedSession(null);
    setSession(next);
    setRemaining(paper.durationMinutes * 60);
    setCurrentIndex(0);
    setConfirmSubmit(false);
    setStage('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumePaper = () => {
    if (!savedSession) return;
    setSession(savedSession);
    setRemaining(
      Math.max(0, Math.ceil((new Date(savedSession.endsAt).getTime() - Date.now()) / 1000)),
    );
    setStage(savedSession.submitted ? (savedSession.attemptSaved ? 'report' : 'grading') : 'exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateAnswer = (questionId: string, value: MockResponses[string]) => {
    if (!session) return;
    persist({
      ...session,
      answers: { ...session.answers, [questionId]: value },
    });
  };

  const markSubmitted = () => {
    if (!session) return;
    const next: MockSession = {
      ...session,
      submitted: true,
      submittedAt: new Date().toISOString(),
    };
    persist(next);
    setConfirmSubmit(false);
    setStage('grading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setSolveScore = (questionId: string, value: number) => {
    if (!session) return;
    persist({
      ...session,
      selfScores: { ...session.selfScores, [questionId]: Math.max(0, Math.round(value)) },
    });
  };

  const result = useMemo(
    () => (session ? scoreMock(paper, questions, session.answers, session.selfScores) : null),
    [session, paper, questions],
  );

  const answeredCount = useMemo(() => {
    if (!session) return 0;
    return entries.filter((entry) => {
      const question = questionMap.get(entry.questionId);
      if (!question) return false;
      return hasAnswer(session.answers[entry.questionId], question.type);
    }).length;
  }, [entries, questionMap, session]);

  const currentEntry = entries[currentIndex];
  const currentQuestion = currentEntry ? questionMap.get(currentEntry.questionId) : undefined;
  const currentSection = currentEntry
    ? paper.sections.find((section) => section.id === currentEntry.sectionId)
    : undefined;
  const currentAnswer = currentEntry && session ? session.answers[currentEntry.questionId] : undefined;
  const objectiveCount = entries.filter((entry) => questionMap.get(entry.questionId)?.type !== 'solve').length;
  const solveCount = entries.length - objectiveCount;

  const finalize = () => {
    if (!session || !result) return;
    if (result.pendingSolveIds.length > 0) return;
    const next: MockSession = { ...session, attemptSaved: true };
    saveMockSession(next);
    setSession(next);

    if (!session.attemptSaved) {
      const completedAt = new Date().toISOString();
      recordMockAttempt({
        paperId: paper.id,
        paperTitle: paper.title,
        startedAt: session.startedAt,
        completedAt,
        durationSeconds: Math.min(
          paper.durationMinutes * 60,
          elapsedSessionSeconds(session.startedAt),
        ),
        score: result.total,
        maxScore: result.maxScore,
        percent: result.percent,
        byModule: result.byModule,
        wrongIds: result.wrongIds,
      });
      result.wrongIds.forEach((questionId) => {
        const question = questionMap.get(questionId);
        if (question) addMistake(questionId, question.moduleId, '');
      });
    }
    setStage('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restart = () => {
    clearMockSession();
    setSession(null);
    setSavedSession(null);
    setStage('intro');
    setRemaining(paper.durationMinutes * 60);
    setCurrentIndex(0);
    setConfirmSubmit(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hydrated) {
    return <div className="mock-loading">正在准备模考试卷…</div>;
  }

  if (stage === 'intro') {
    return (
      <div className="mock-intro">
        <section className="mock-paper-cover paper-card">
          <div className="mock-cover-stripe" aria-hidden="true"></div>
          <div className="mock-cover-head">
            <div>
              <span className="eyebrow">Timed mock · {paper.scoreSystem} 分制</span>
              <h1>{paper.title}</h1>
              <p>{paper.subtitle}</p>
            </div>
            <div className="mock-seal" aria-hidden="true">
              <span>模拟</span>
              <span>考场</span>
            </div>
          </div>
          <div className="mock-meta-strip">
            <div>
              <strong>{entries.length}</strong>
              <span>道题</span>
            </div>
            <div>
              <strong>{paper.totalScore}</strong>
              <span>分满分</span>
            </div>
            <div>
              <strong>{paper.durationMinutes}</strong>
              <span>分钟</span>
            </div>
            <div>
              <strong>{solveCount}</strong>
              <span>道实验与计算题</span>
            </div>
          </div>
          <p className="mock-intro-copy">{paper.intro}</p>
          <div className="mock-rule-grid">
            <div>
              <span>01</span>
              <strong>一次连续完成</strong>
              <p>中途离开会自动保存，回来可以继续计时答卷。</p>
            </div>
            <div>
              <span>02</span>
              <strong>客观题自动判分</strong>
              <p>选择、填空交卷后立即出结果，实验与计算题按评分点自评。</p>
            </div>
            <div>
              <span>03</span>
              <strong>结果写进错题本</strong>
              <p>未拿满分的题会进入错题本，并按间隔复习安排重做。</p>
            </div>
          </div>
          <div className="mock-start-row">
            {savedSession && !savedSession.submitted ? (
              <>
                <div className="mock-resume">
                  <strong>上次模考尚未交卷</strong>
                  <span>
                    剩余 {formatClock(remaining)} · 已作答 {answeredCount}/{entries.length}
                  </span>
                </div>
                <div className="btn-row">
                  <button type="button" className="btn btn--ink btn--lg" onClick={resumePaper}>
                    继续答卷
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={startPaper}>
                    重新开始
                  </button>
                </div>
              </>
            ) : (
              <button type="button" className="btn btn--ink btn--lg" onClick={startPaper}>
                开始计时答卷
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </button>
            )}
          </div>
        </section>

        <aside className="mock-intro-aside">
          <div className="panel">
            <span className="eyebrow eyebrow--gold">Before you start</span>
            <h3>把这次当成一次真实考试</h3>
            <ul className="check-list">
              <li>准备好草稿纸、直尺和笔，关闭消息提醒。</li>
              <li>先易后难，单题卡住超过 3 分钟先跳过。</li>
              <li>最后留 10 分钟检查姓名栏、计算和答题规范。</li>
              <li>自评实验与计算题时按评分点给分，不要凭感觉放水。</li>
            </ul>
          </div>
          <div className="panel mock-paper-map">
            <span className="eyebrow">Paper structure</span>
            {paper.sections.map((section) => (
              <div key={section.id} className="mock-paper-map__row">
                <div>
                  <strong>{section.title}</strong>
                  <span>{section.instruction}</span>
                </div>
                <em>
                  {section.questionIds.reduce(
                    (total, id) => total + (section.pointsByQuestion[id] ?? 0),
                    0,
                  )}{' '}
                  分
                </em>
              </div>
            ))}
          </div>
        </aside>
      </div>
    );
  }

  if (stage === 'exam' && session) {
    if (!currentEntry || !currentQuestion) {
      return (
        <div className="empty-state">
          <strong>试卷数据不完整</strong>
          <button type="button" className="btn btn--ink" onClick={restart}>
            返回
          </button>
        </div>
      );
    }
    return (
      <div className="mock-exam">
        <header className="mock-toolbar">
          <div className="mock-toolbar__title">
            <span className="eyebrow">Mock exam in progress</span>
            <strong>{paper.title}</strong>
          </div>
          <div className={`mock-timer${remaining <= 600 ? ' is-urgent' : ''}`}>
            <span>剩余时间</span>
            <strong>{formatClock(remaining)}</strong>
          </div>
          <div className="mock-toolbar__progress">
            <span>
              已作答 <strong>{answeredCount}</strong> / {entries.length}
            </span>
            <div className="runner-progress-track">
              <span style={{ width: `${Math.round((answeredCount / entries.length) * 100)}%` }}></span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            aria-expanded={draftOpen}
            onClick={() => setDraftOpen((open) => !open)}
          >
            {draftOpen ? '收起草稿纸' : '✎ 草稿纸'}
          </button>
          <button type="button" className="btn btn--red btn--sm" onClick={() => setConfirmSubmit(true)}>
            交卷
          </button>
        </header>

        <ReactDraftPaper
          visible={draftOpen}
          onClose={() => setDraftOpen(false)}
          storageKey={`zkwl:draft:mock:${paper.id}`}
          title="草稿纸 · 演算"
        />

        <div className="mock-exam-layout">
          <main className="mock-exam-main">
            <article className="question-card question-card--mock paper-card">
              <div className="question-meta-row">
                <span className="question-number">第 {currentEntry.number} 题</span>
                <span className="tag tag--gold">{currentSection?.title}</span>
                <span className="tag">{getModule(currentQuestion.moduleId).title}</span>
                <span className="question-type-label">
                  {currentQuestion.type === 'choice'
                    ? '选择题'
                    : currentQuestion.type === 'fill'
                      ? '填空题'
                      : '实验与计算题'}
                </span>
                <span className="question-points">{currentEntry.points} 分</span>
              </div>

              <MathHtml html={currentQuestion.stemHtml} className="question-stem" />

              {currentQuestion.type === 'choice' && (
                <ChoiceOptions
                  view={currentQuestion}
                  selectedIndex={currentAnswer?.choiceIndex}
                  onSelect={(choiceIndex) => updateAnswer(currentQuestion.id, { choiceIndex })}
                />
              )}

              {currentQuestion.type === 'fill' && (
                <FillAnswer
                  value={currentAnswer?.text ?? ''}
                  onChange={(text) => updateAnswer(currentQuestion.id, { text })}
                  label={`第 ${currentEntry.number} 题答案`}
                  placeholder="填写最终答案"
                />
              )}

              {currentQuestion.type === 'solve' && (
                <div className="mock-solve-input">
                  <label className="field-label" htmlFor={`mock-${currentQuestion.id}`}>
                    本题解答过程
                  </label>
                  <textarea
                    id={`mock-${currentQuestion.id}`}
                    className="field-input mock-textarea"
                    value={currentAnswer?.text ?? ''}
                    onChange={(event) => updateAnswer(currentQuestion.id, { text: event.target.value })}
                    placeholder="在纸上完成完整过程；这里可记录关键步骤，交卷后按评分点自评。"
                  />
                  <p className="form-note">本题 {currentEntry.points} 分。实验与计算题不自动判分，交卷后自评。</p>
                </div>
              )}

              <footer className="mock-question-footer">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))}
                >
                  上一题
                </button>
                <span className="form-note">作答自动保存在本机</span>
                {currentIndex < entries.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn--ink btn--sm"
                    onClick={() => setCurrentIndex((value) => Math.min(entries.length - 1, value + 1))}
                  >
                    下一题 <span className="btn-arrow" aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button type="button" className="btn btn--red btn--sm" onClick={() => setConfirmSubmit(true)}>
                    交卷
                  </button>
                )}
              </footer>
            </article>

            {confirmSubmit && (
              <div className="mock-confirm" role="dialog" aria-modal="true" aria-label="确认交卷">
                <div className="mock-confirm__card">
                  <span className="eyebrow">Submit paper</span>
                  <h2>确认现在交卷？</h2>
                  <p>
                    已作答 {answeredCount} / {entries.length} 题，还有{' '}
                    {entries.length - answeredCount} 题未作答。未作答的客观题会按错误计分，实验与计算题自评时给 0 分。
                  </p>
                  <div className="btn-row">
                    <button type="button" className="btn btn--ghost" onClick={() => setConfirmSubmit(false)}>
                      继续检查
                    </button>
                    <button type="button" className="btn btn--red" onClick={markSubmitted}>
                      确认交卷
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>

          <aside className="mock-palette paper-card">
            <div className="mock-palette__head">
              <span className="eyebrow eyebrow--gold">Answer sheet</span>
              <strong>答题卡</strong>
            </div>
            {paper.sections.map((section) => {
              const sectionEntries = entries.filter((entry) => entry.sectionId === section.id);
              return (
                <div className="mock-palette__group" key={section.id}>
                  <div className="mock-palette__label">
                    <span>{section.title}</span>
                    <em>{sectionEntries.length} 题</em>
                  </div>
                  <div className="mock-palette__grid">
                    {sectionEntries.map((entry) => {
                      const question = questionMap.get(entry.questionId);
                      const entryIndex = entries.findIndex((item) => item.questionId === entry.questionId);
                      const done = question
                        ? hasAnswer(session.answers[entry.questionId], question.type)
                        : false;
                      return (
                        <button
                          type="button"
                          key={entry.questionId}
                          className={`mock-palette__dot${done ? ' is-done' : ''}${
                            entryIndex === currentIndex ? ' is-current' : ''
                          }`}
                          onClick={() => {
                            setCurrentIndex(entryIndex);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          aria-label={`第 ${entry.number} 题，${done ? '已作答' : '未作答'}`}
                        >
                          {entry.number}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <div className="mock-palette__legend">
              <span><i className="is-current"></i>当前</span>
              <span><i className="is-done"></i>已作答</span>
              <span><i></i>未作答</span>
            </div>
            <button type="button" className="btn btn--red mock-palette__submit" onClick={() => setConfirmSubmit(true)}>
              交卷并自评
            </button>
            <p className="form-note">离开页面不会停止计时；可随时回来继续。</p>
          </aside>
        </div>
      </div>
    );
  }

  if (stage === 'grading' && session && result) {
    const solveEntries = entries.filter(
      (entry) => questionMap.get(entry.questionId)?.type === 'solve',
    );
    const pending = new Set(result.pendingSolveIds);
    return (
      <div className="mock-grading">
        <header className="mock-grading-head">
          <span className="eyebrow">Self assessment</span>
          <h1>客观题已判分，实验与计算题按评分点自评</h1>
          <p>
            客观题得分 <strong>{result.autoScore}</strong> / {result.maxScore - solveEntries.reduce((sum, entry) => sum + entry.points, 0)} 分。
            请诚实对照每个评分点给分，自评完成后生成完整报告。
          </p>
          <div className="mock-grading-stats">
            <div>
              <strong>{result.autoScore}</strong>
              <span>客观题得分</span>
            </div>
            <div>
              <strong>{pending.size}</strong>
              <span>待自评实验与计算题</span>
            </div>
            <div>
              <strong>{solveEntries.length}</strong>
              <span>实验与计算题总数</span>
            </div>
          </div>
        </header>

        <div className="mock-grading-list">
          {solveEntries.map((entry) => {
            const question = questionMap.get(entry.questionId);
            if (!question) return null;
            const value = session.selfScores[entry.questionId];
            return (
              <article className="grading-card paper-card" key={entry.questionId}>
                <div className="grading-card__head">
                  <div>
                    <span className="question-number">第 {entry.number} 题</span>
                    <span className="tag">{getModule(question.moduleId).title}</span>
                    <span className="tag tag--gold">满分 {entry.points} 分</span>
                  </div>
                  <div className={`grading-score${typeof value === 'number' ? ' is-set' : ''}`}>
                    <strong>{typeof value === 'number' ? value : '—'}</strong>
                    <span>/ {entry.points}</span>
                  </div>
                </div>
                <MathHtml html={question.stemHtml} className="grading-stem" />
                {session.answers[entry.questionId]?.text?.trim() && (
                  <div className="grading-note">
                    <span>你的关键步骤</span>
                    <p>{session.answers[entry.questionId]?.text}</p>
                  </div>
                )}
                <details className="grading-solution">
                  <summary>对照参考答案与评分点</summary>
                  <SolutionBlock view={question} result="review" />
                </details>
                <div className="grading-controls">
                  <label className="field-label" htmlFor={`score-${entry.questionId}`}>
                    本题实际得分
                  </label>
                  <div className="grading-slider-row">
                    <input
                      id={`score-${entry.questionId}`}
                      type="range"
                      min={0}
                      max={entry.points}
                      step={1}
                      value={typeof value === 'number' ? value : 0}
                      onChange={(event) => setSolveScore(entry.questionId, Number(event.target.value))}
                    />
                    <div className="grading-presets">
                      <button type="button" onClick={() => setSolveScore(entry.questionId, 0)}>0 分</button>
                      <button type="button" onClick={() => setSolveScore(entry.questionId, entry.points / 2)}>
                        一半
                      </button>
                      <button type="button" onClick={() => setSolveScore(entry.questionId, entry.points)}>
                        满分
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="grading-footer paper-card">
          <div>
            <strong>当前总分：{result.total} / {result.maxScore}</strong>
            <p>
              {pending.size > 0
                ? `还有 ${pending.size} 道实验与计算题没有自评分数，完成后生成报告。`
                : '所有题目已完成评分，可以生成完整模考报告。'}
            </p>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setStage('exam')}
            >
              返回检查试卷
            </button>
            <button
              type="button"
              className="btn btn--ink btn--lg"
              onClick={finalize}
              disabled={pending.size > 0}
            >
              生成模考报告
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'report' && session && result) {
    const converted =
      settings.scoreSystem === 100
        ? result.total
        : convertScore(result.total, result.maxScore, settings.scoreSystem);
    const wrongQuestions = result.wrongIds
      .map((id) => questionMap.get(id))
      .filter((question): question is QuestionView => Boolean(question));
    const duration = elapsedSessionSeconds(
      session.startedAt,
      session.submittedAt ? new Date(session.submittedAt) : new Date(),
    );
    return (
      <div className="mock-report">
        <section className="mock-report-hero">
          <div>
            <span className="eyebrow">Mock report</span>
            <h1>这次模考，暴露了什么？</h1>
            <p>
              分数只是结果。先看时间、模块和错因，再决定下一次训练的重点。
              这份报告已经保存到学习记录中。
            </p>
            <div className="btn-row">
              <button type="button" className="btn btn--ink" onClick={restart}>
                再模考一次
              </button>
              <a className="btn btn--ghost" href={joinUrl(baseUrl, 'review/')}>
                去错题本
              </a>
              <a className="btn btn--ghost" href={joinUrl(baseUrl, 'progress/')}>
                查看学习报告
              </a>
            </div>
          </div>
          <div className="mock-score-card">
            <span className="eyebrow eyebrow--gold">Score</span>
            <div className="mock-score-main">
              <strong>{result.total}</strong>
              <span>/ {result.maxScore}</span>
            </div>
            <div className="mock-score-convert">
              {settings.scoreSystem === 100 ? (
                <span>当前按 100 分制显示</span>
              ) : (
                <span>{settings.scoreSystem} 分制约 {converted} 分</span>
              )}
              <em>{result.percent}%</em>
            </div>
            <div className="mock-score-meta">
              <span>客观题 {result.autoScore} 分</span>
              <span>自评 {result.selfScore} 分</span>
              <span>用时约 {formatDuration(Math.min(duration, paper.durationMinutes * 60))}</span>
            </div>
          </div>
        </section>

        <div className="mock-report-grid">
          <section className="report-card panel">
            <div className="report-card__head">
              <div>
                <span className="eyebrow">Module breakdown</span>
                <h2>模块得分</h2>
              </div>
              <span className="muted">本卷共 {entries.length} 题</span>
            </div>
            <div className="mock-module-list">
              {result.byModule.map((item) => {
                const percent = item.maxScore ? Math.round((item.score / item.maxScore) * 100) : 0;
                return (
                  <div className="mock-module-row" key={item.moduleId}>
                    <span className="mock-module-row__glyph">{getModule(item.moduleId).glyph}</span>
                    <span className="mock-module-row__name">{getModule(item.moduleId).title}</span>
                    <span className="mock-module-row__score">{item.score}/{item.maxScore}</span>
                    <span className="mock-module-row__bar">
                      <i style={{ width: `${percent}%` }}></i>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="report-card panel">
            <div className="report-card__head">
              <div>
                <span className="eyebrow">Action plan</span>
                <h2>下一步</h2>
              </div>
            </div>
            <div className="mock-advice-list">
              <div>
                <strong>{result.wrongIds.length > 0 ? `${result.wrongIds.length} 道题需要复盘` : '本次全部拿满'}</strong>
                <p>
                  {result.wrongIds.length > 0
                    ? '错题已加入错题本。先看“卡住的那一步”，再做同类变式。'
                    : '不要只满足于这一次。换一份卷，验证稳定性。'}
                </p>
              </div>
              <div>
                <strong>自评是否偏松？</strong>
                <p>实验与计算题的自评要按评分点给分；步骤缺失、单位遗漏都应扣分。</p>
              </div>
              <div>
                <strong>下一次重点</strong>
                <p>
                  {result.percent >= 90
                    ? '压缩基础题用时，把时间留给检查与实验综合题。'
                    : result.percent >= 75
                      ? '把中档题过程写全，同时训练 3 分钟卡题止损。'
                      : '先回到基础模块，把送分题和计算稳定性补起来。'}
                </p>
              </div>
            </div>
          </section>
        </div>

        {wrongQuestions.length > 0 && (
          <section className="mock-wrong-list panel">
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">Wrong answers</span>
                <h2>本卷需要复盘的题</h2>
              </div>
              <p className="section-header__aside">先重做，再看解析。不要在刚交卷时连续抄答案。</p>
            </div>
            <div className="mock-wrong-grid">
              {wrongQuestions.map((question) => (
                <details className="mock-wrong-item" key={question.id}>
                  <summary>
                    <span>{getModule(question.moduleId).title}</span>
                    <span>{question.id}</span>
                    <span aria-hidden="true">展开</span>
                  </summary>
                  <MathHtml html={question.stemHtml} />
                  <SolutionBlock view={question} result="review" />
                </details>
              ))}
            </div>
          </section>
        )}

        <p className="report-footnote">
          模考分数用于训练定位，不代表正式考试成绩。{settings.scoreSystem !== 100 && `报告可按 ${settings.scoreSystem} 分制显示折算分。`}
        </p>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <strong>模考试卷尚未准备好</strong>
      <p>刷新页面或重新进入模考。</p>
      <button type="button" className="btn btn--ink" onClick={restart}>
        返回模考首页
      </button>
    </div>
  );
}
