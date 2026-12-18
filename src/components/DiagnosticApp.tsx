import { useEffect, useMemo, useState } from 'react';
import { MODULES, getModule } from '../data/modules';
import type { QuestionView } from '../data/types';
import { DIAGNOSTIC_META } from '../data/diagnostic';
import {
  diagnosticLevel,
  diagnosticTierLabel,
  scoreDiagnostic,
  weakestModules,
} from '../lib/diagnostic';
import { addMistake, saveDiagnostic } from '../lib/storage';
import type { DiagnosticResult, LearningGoal, QuestionResponse } from '../lib/types';
import { useProgress, useSettings } from './hooks';
import { MathHtml, ChoiceOptions, FillAnswer, SolutionBlock } from './question/QuestionParts';
import ReactDraftPaper from '../modules/draft-paper/ReactDraftPaper';

interface Props {
  questions: QuestionView[];
  baseUrl: string;
  initialGoal?: LearningGoal;
}

type Stage = 'intro' | 'quiz' | 'result';

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

function planHref(baseUrl: string, result: DiagnosticResult, dayIndex: number): string {
  const day = result.plan[dayIndex];
  if (!day) return joinUrl(baseUrl, 'practice/');
  if (day.taskType === 'lesson' && day.lessonSlug) {
    return joinUrl(baseUrl, `lesson/${day.lessonSlug}/`);
  }
  if (day.taskType === 'review') return joinUrl(baseUrl, 'review/');
  if (day.taskType === 'mock') return joinUrl(baseUrl, 'mock/');
  if (day.taskType === 'diagnose') return joinUrl(baseUrl, 'diagnose/');
  if (day.moduleId) return joinUrl(baseUrl, `practice/?module=${day.moduleId}`);
  return joinUrl(baseUrl, 'practice/');
}

export default function DiagnosticApp({ questions, baseUrl, initialGoal }: Props) {
  const { settings, updateSettings } = useSettings();
  const { progress, mounted } = useProgress();
  const [stage, setStage] = useState<Stage>('intro');
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuestionResponse>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [mistakesAdded, setMistakesAdded] = useState(false);

  const savedDiagnostic = progress?.diagnostic ?? null;
  const current = questions[index];
  const answeredCount = useMemo(
    () => questions.filter((question) => responses[question.id]).length,
    [questions, responses],
  );
  const unanswered = questions.length - answeredCount;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  useEffect(() => {
    if (initialGoal && initialGoal !== settings.goal) {
      updateSettings({ goal: initialGoal });
    }
    // The URL choice should only seed the initial setup, not override later choices.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialGoal]);

  const setResponse = (questionId: string, response: QuestionResponse) => {
    setResponses((previous) => ({ ...previous, [questionId]: response }));
    setConfirming(false);
  };

  const startQuiz = () => {
    setStage('quiz');
    setIndex(0);
    setConfirming(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewSavedResult = () => {
    if (!savedDiagnostic) return;
    setResult(savedDiagnostic);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finish = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    const nextResult = scoreDiagnostic(questions, responses);
    saveDiagnostic(nextResult);
    setResult(nextResult);
    setStage('result');
    setConfirming(false);
    setMistakesAdded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addWrongToMistakes = () => {
    if (!result) return;
    for (const id of result.wrongIds) {
      const question = questions.find((item) => item.id === id);
      if (question) addMistake(id, question.moduleId, '');
    }
    setMistakesAdded(true);
  };

  const resetDiagnostic = () => {
    setStage('intro');
    setResponses({});
    setResult(null);
    setIndex(0);
    setConfirming(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (stage === 'intro') {
    return (
      <div className="diagnostic-app">
        <section className="diagnostic-intro-grid">
          <article className="diagnostic-intro panel">
            <span className="eyebrow">Diagnose · 先定位，再努力</span>
            <h2>16 道题，找到最该先补的三个漏洞</h2>
            <p>
              覆盖八大模块和基础、中档、综合三个层级。诊断按正确率评分，不制造虚假的分数预测；
              结果会直接生成一份 7 天修复计划。
            </p>
            <div className="diagnostic-specs">
              <div>
                <strong>{DIAGNOSTIC_META.questionCount}</strong>
                <span>道诊断题</span>
              </div>
              <div>
                <strong>{DIAGNOSTIC_META.durationMinutes}</strong>
                <span>分钟建议用时</span>
              </div>
              <div>
                <strong>8</strong>
                <span>大知识模块</span>
              </div>
            </div>
            <div className="diagnostic-rules">
              <div>
                <span className="rule-index">01</span>
                <p>不查资料、不使用计算器，按真实考试状态作答。</p>
              </div>
              <div>
                <span className="rule-index">02</span>
                <p>遇到卡题可以先跳过，诊断结束再回看解析。</p>
              </div>
              <div>
                <span className="rule-index">03</span>
                <p>数据只保存在本机浏览器，不会上传。</p>
              </div>
            </div>
          </article>

          <aside className="diagnostic-settings panel">
            <span className="eyebrow eyebrow--gold">开始前设置</span>
            <h3>让训练适配你的卷面</h3>
            <div className="setup-field">
              <span className="field-label">卷面满分</span>
              <div className="segmented" role="group" aria-label="选择卷面满分">
                {[80, 100, 120].map((value) => (
                  <button
                    type="button"
                    key={value}
                    className={settings.scoreSystem === value ? 'is-active' : ''}
                    onClick={() => updateSettings({ scoreSystem: value as 80 | 100 | 120 })}
                    aria-pressed={settings.scoreSystem === value}
                  >
                    {value} 分制
                  </button>
                ))}
              </div>
            </div>
            <div className="setup-field">
              <span className="field-label">当前目标</span>
              <div className="setup-goal-list">
                {[
                  { id: 'foundation' as const, title: '基础止损', note: '先把基础和中档分拿稳' },
                  { id: 'steady' as const, title: '中档稳定', note: '减少步骤与计算失误' },
                  { id: 'full' as const, title: '冲刺满分', note: '主攻实验探究与考场节奏' },
                ].map((goal) => (
                  <button
                    type="button"
                    key={goal.id}
                    className={`setup-goal${settings.goal === goal.id ? ' is-active' : ''}`}
                    onClick={() => updateSettings({ goal: goal.id })}
                    aria-pressed={settings.goal === goal.id}
                  >
                    <span>
                      <strong>{goal.title}</strong>
                      <small>{goal.note}</small>
                    </span>
                    <span className="setup-goal__check">{settings.goal === goal.id ? '✓' : ''}</span>
                  </button>
                ))}
              </div>
            </div>
            <button className="btn btn--ink btn--lg diagnostic-start" type="button" onClick={startQuiz}>
              开始诊断
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </button>
            <p className="form-note">建议在安静环境下连续完成，中途可自由返回修改。</p>

            {mounted && savedDiagnostic && (
              <div className="saved-diagnostic">
                <div>
                  <span>上次诊断</span>
                  <strong>{savedDiagnostic.correct}/{savedDiagnostic.total}</strong>
                </div>
                <button type="button" className="text-link" onClick={viewSavedResult}>
                  查看报告 ↗
                </button>
              </div>
            )}
          </aside>
        </section>
      </div>
    );
  }

  if (stage === 'quiz') {
    return (
      <div className="diagnostic-app diagnostic-quiz">
        <header className="quiz-topbar">
          <div>
            <span className="quiz-kicker">满分诊断</span>
            <strong>
              第 {index + 1} 题 <span>/ {questions.length}</span>
            </strong>
          </div>
          <div className="quiz-progress">
            <div className="quiz-progress__track">
              <span style={{ width: `${progressPercent}%` }}></span>
            </div>
            <span>{answeredCount} 已作答</span>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            aria-expanded={draftOpen}
            onClick={() => setDraftOpen((open) => !open)}
          >
            {draftOpen ? '收起草稿纸' : '✎ 草稿纸'}
          </button>
        </header>

        <ReactDraftPaper
          visible={draftOpen}
          onClose={() => setDraftOpen(false)}
          storageKey="zkwl:draft:diagnostic"
          title="草稿纸 · 演算"
        />

        {current && (
          <article className="question-card question-card--diagnostic">
            <div className="question-meta-row">
              <span className="tag tag--gold">{diagnosticTierLabel(current.tier)}</span>
              <span className="tag">{getModule(current.moduleId).title}</span>
              <span className="question-type-label">
                {current.type === 'choice' ? '选择题' : '填空题'}
              </span>
            </div>
            <div className="question-number-row">
              <span className="question-number">Q{String(index + 1).padStart(2, '0')}</span>
              <MathHtml html={current.stemHtml} className="question-stem" />
            </div>

            {current.type === 'choice' ? (
              <ChoiceOptions
                view={current}
                selectedIndex={responses[current.id]?.choiceIndex}
                onSelect={(choiceIndex) => setResponse(current.id, { choiceIndex })}
              />
            ) : (
              <FillAnswer
                value={responses[current.id]?.text ?? ''}
                onChange={(text) => setResponse(current.id, { text })}
                label={`第 ${index + 1} 题答案`}
              />
            )}

            <div className="quiz-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setIndex((value) => Math.max(0, value - 1))}
                disabled={index === 0}
              >
                上一题
              </button>
              {index < questions.length - 1 ? (
                <button
                  type="button"
                  className="btn btn--ink"
                  onClick={() => {
                    setIndex((value) => Math.min(questions.length - 1, value + 1));
                    setConfirming(false);
                  }}
                >
                  下一题 <span className="btn-arrow" aria-hidden="true">→</span>
                </button>
              ) : (
                <button type="button" className="btn btn--red" onClick={finish}>
                  提交诊断
                </button>
              )}
            </div>

            {confirming && (
              <div className="submit-confirm" role="alert">
                <strong>确认提交诊断？</strong>
                <p>
                  {unanswered > 0
                    ? `还有 ${unanswered} 道题未作答，未作答会按错误记录。`
                    : '所有题目都已作答。提交后将生成诊断报告。'}
                </p>
                <div className="btn-row">
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirming(false)}>
                    返回检查
                  </button>
                  <button type="button" className="btn btn--red btn--sm" onClick={finish}>
                    确认提交
                  </button>
                </div>
              </div>
            )}
          </article>
        )}

        <div className="diagnostic-dots" aria-label="题目导航">
          {questions.map((question, questionIndex) => (
            <button
              type="button"
              key={question.id}
              className={`diagnostic-dot${responses[question.id] ? ' is-answered' : ''}${questionIndex === index ? ' is-current' : ''}`}
              onClick={() => {
                setIndex(questionIndex);
                setConfirming(false);
              }}
              aria-label={`第 ${questionIndex + 1} 题${responses[question.id] ? '，已作答' : ''}`}
              aria-current={questionIndex === index ? 'step' : undefined}
            >
              {questionIndex + 1}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const displayResult = result ?? savedDiagnostic;
  if (!displayResult) {
    return (
      <div className="empty-state">
        <strong>还没有诊断报告</strong>
        <p>完成诊断后，这里会显示你的模块表现和 7 天修复计划。</p>
        <button type="button" className="btn btn--ink" onClick={startQuiz}>
          开始诊断
        </button>
      </div>
    );
  }

  const level = diagnosticLevel(displayResult.percent);
  const weakest = weakestModules(displayResult.byModule, 3);
  const wrongQuestions = displayResult.wrongIds
    .map((id) => questions.find((question) => question.id === id))
    .filter((question): question is QuestionView => Boolean(question));

  return (
    <div className="diagnostic-app diagnostic-report">
      <section className="report-hero">
        <div className="report-hero__copy">
          <span className="eyebrow">Diagnostic report</span>
          <span className="report-level-tag">{level.label}</span>
          <h2>{level.title}</h2>
          <p>{level.description}</p>
          <div className="report-stat-row">
            <div>
              <strong>{displayResult.percent}%</strong>
              <span>本次正确率</span>
            </div>
            <div>
              <strong>{displayResult.correct}/{displayResult.total}</strong>
              <span>答对题数</span>
            </div>
            <div>
              <strong>{weakest.length}</strong>
              <span>优先修复模块</span>
            </div>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn--ink"
              onClick={addWrongToMistakes}
              disabled={mistakesAdded || wrongQuestions.length === 0}
            >
              {mistakesAdded ? '已加入错题本' : wrongQuestions.length ? '把错题加入错题本' : '本次没有错题'}
            </button>
            <a className="btn btn--ghost" href={joinUrl(baseUrl, 'practice/')}>
              去专项训练
            </a>
            <button type="button" className="btn btn--ghost" onClick={resetDiagnostic}>
              重新诊断
            </button>
          </div>
        </div>
        <div className="score-orbit" aria-label={`诊断正确率 ${displayResult.percent}%`}>
          <svg viewBox="0 0 180 180" aria-hidden="true">
            <circle cx="90" cy="90" r="72" className="orbit-track"></circle>
            <circle
              cx="90"
              cy="90"
              r="72"
              className="orbit-value"
              style={{ strokeDasharray: `${displayResult.percent * 4.52} 452` }}
            ></circle>
          </svg>
          <div className="score-orbit__content">
            <strong>{displayResult.percent}</strong>
            <span>满分指数</span>
          </div>
          <span className="score-orbit__stamp">诊断</span>
        </div>
      </section>

      <div className="report-grid">
        <section className="report-card panel">
          <div className="report-card__head">
            <div>
              <span className="eyebrow">Tier breakdown</span>
              <h3>三层表现</h3>
            </div>
          </div>
          <div className="tier-bars">
            {(['basic', 'medium', 'hard'] as const).map((tier) => {
              const stats = displayResult.byTier[tier];
              const percent = stats.total ? Math.round((stats.correct / stats.total) * 100) : 0;
              return (
                <div className="tier-row" key={tier}>
                  <div className="tier-row__label">
                    <strong>{diagnosticTierLabel(tier)}</strong>
                    <span>{stats.correct}/{stats.total}</span>
                  </div>
                  <div className="tier-row__bar">
                    <span style={{ width: `${percent}%` }}></span>
                  </div>
                  <strong className={`tier-row__percent${percent < 60 ? ' is-low' : ''}`}>{percent}%</strong>
                </div>
              );
            })}
          </div>
          <p className="report-insight">
            {displayResult.byTier.basic.correct < displayResult.byTier.basic.total
              ? '基础层仍有漏洞，先不要把时间全部投给综合题。'
              : '基础层表现稳定，接下来可以增加中档与综合题的限时训练。'}
          </p>
        </section>

        <section className="report-card panel">
          <div className="report-card__head">
            <div>
              <span className="eyebrow">Module map</span>
              <h3>模块表现</h3>
            </div>
          </div>
          <div className="diagnostic-module-list">
            {displayResult.byModule.map((item) => {
              const percent = item.total ? Math.round((item.correct / item.total) * 100) : 0;
              return (
                <div className="diagnostic-module-row" key={item.moduleId}>
                  <span className="diagnostic-module-row__glyph">{getModule(item.moduleId).glyph}</span>
                  <span className="diagnostic-module-row__name">{getModule(item.moduleId).title}</span>
                  <span className="diagnostic-module-row__score">{item.correct}/{item.total}</span>
                  <span className={`diagnostic-module-row__bar${percent < 60 ? ' is-low' : ''}`}>
                    <i style={{ width: `${percent}%` }}></i>
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="seven-day panel">
        <div className="section-header">
          <div className="section-header__copy">
            <span className="eyebrow">7-day repair plan</span>
            <h3>接下来 7 天，只做这条修复路线</h3>
          </div>
          <p className="section-header__aside">
            每天 20–30 分钟。先修复诊断中暴露的薄弱模块，再用混合训练检验。
          </p>
        </div>
        <div className="plan-list">
          {displayResult.plan.map((day, dayIndex) => (
            <a
              key={day.day}
              className="plan-row"
              href={planHref(baseUrl, displayResult, dayIndex)}
            >
              <span className="plan-day">D{day.day}</span>
              <span className="plan-main">
                <strong>{day.title}</strong>
                <span>{day.description}</span>
              </span>
              <span className="plan-meta">
                {day.minutes} 分钟
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {wrongQuestions.length > 0 && (
        <section className="wrong-review panel">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Review before retry</span>
              <h3>错题回顾</h3>
            </div>
            <p className="section-header__aside">先看题目，再展开解析。错因可在错题本中补充。</p>
          </div>
          <div className="wrong-review-list">
            {wrongQuestions.map((question, wrongIndex) => (
              <details className="wrong-review-item" key={question.id}>
                <summary>
                  <span>错题 {wrongIndex + 1}</span>
                  <span>{getModule(question.moduleId).title}</span>
                  <span aria-hidden="true">展开解析</span>
                </summary>
                <div className="wrong-review-body">
                  <MathHtml html={question.stemHtml} />
                  <SolutionBlock view={question} result="review" />
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      <p className="report-footnote">
        诊断建议根据本次练习表现生成，不代表正式考试预测。{MODULES.length} 个模块的长期状态会随训练记录更新。
      </p>
    </div>
  );
}
