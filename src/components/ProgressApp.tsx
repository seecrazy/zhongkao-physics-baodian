import { useEffect, useMemo, useState } from 'react';
import { getModule } from '../data/modules';
import type { ModuleId } from '../data/modules';
import { createBackup, dataBytes, isBackupData, resetAllData, restoreBackup } from '../lib/storage';
import { dueMistakes } from '../lib/review';
import { formatDateTime } from '../lib/date';
import {
  MASTERY_LABELS,
  accuracySeries,
  activitySeries,
  allModuleStats,
  currentStreak,
  goalLabel,
  overallSummary,
  scoreSystemLabel,
  weakestModuleStats,
} from '../lib/progress';
import type { TrendPoint } from '../lib/progress';
import type { LearningGoal } from '../lib/types';
import { useMistakes, useProgress, useSettings } from './hooks';

interface LessonRef {
  slug: string;
  title: string;
  moduleId: ModuleId;
  time: number;
}

interface QuestionRef {
  id: string;
  moduleId: ModuleId;
}

interface Props {
  questions: QuestionRef[];
  lessons: LessonRef[];
  baseUrl: string;
}

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

/** 近 30 天正确率趋势：柱=当日作答量，折线=当日正确率（无作答的日期断开）。 */
function TrendChart({ points }: { points: TrendPoint[] }) {
  const width = 640;
  const height = 190;
  const padX = 30;
  const padTop = 14;
  const padBottom = 26;
  const chartHeight = height - padTop - padBottom;
  const step = points.length > 1 ? (width - padX * 2) / (points.length - 1) : 0;
  const maxTotal = Math.max(1, ...points.map((point) => point.total));
  const xAt = (index: number) => padX + index * step;
  const yAt = (accuracy: number) => padTop + (1 - accuracy) * chartHeight;

  const segments: string[] = [];
  let buffer: string[] = [];
  points.forEach((point, index) => {
    if (point.accuracy === null) {
      if (buffer.length > 1) segments.push(buffer.join(' '));
      buffer = [];
    } else {
      buffer.push(`${xAt(index)},${yAt(point.accuracy)}`);
    }
  });
  if (buffer.length > 1) segments.push(buffer.join(' '));

  const dots = points
    .map((point, index) => ({ point, index }))
    .filter((item) => item.point.accuracy !== null);
  const barWidth = Math.max(3, step * 0.45);

  return (
    <svg
      className="trend-svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="近 30 天每日作答量与正确率趋势"
    >
      {[1, 0.5, 0].map((accuracy) => (
        <g key={accuracy}>
          <line
            className="trend-grid"
            x1={padX}
            x2={width - padX}
            y1={yAt(accuracy)}
            y2={yAt(accuracy)}
          />
          <text className="trend-axis" x={2} y={yAt(accuracy) + 4}>
            {Math.round(accuracy * 100)}%
          </text>
        </g>
      ))}
      {points.map((point, index) => {
        if (point.total <= 0) return null;
        const barHeight = (point.total / maxTotal) * chartHeight * 0.86;
        return (
          <rect
            key={point.date}
            className="trend-bar"
            x={xAt(index) - barWidth / 2}
            y={padTop + chartHeight - barHeight}
            width={barWidth}
            height={barHeight}
            rx={1.5}
          />
        );
      })}
      {segments.map((segment, segmentIndex) => (
        <polyline key={segmentIndex} className="trend-line" points={segment} />
      ))}
      {dots.map(({ point, index }) => (
        <circle
          key={point.date}
          className="trend-dot"
          cx={xAt(index)}
          cy={yAt(point.accuracy!)}
          r={3}
        />
      ))}
      {points.map((point, index) =>
        index % 7 === 0 || index === points.length - 1 ? (
          <text key={`label-${point.date}`} className="trend-x" x={xAt(index)} y={height - 8}>
            {point.label}
          </text>
        ) : null,
      )}
    </svg>
  );
}

export default function ProgressApp({ questions, lessons, baseUrl }: Props) {
  const { settings, updateSettings, mounted: settingsMounted } = useSettings();
  const { progress, mounted: progressMounted } = useProgress();
  const { mistakes, mounted: mistakesMounted } = useMistakes();
  const [region, setRegion] = useState(settings.region);
  const [notice, setNotice] = useState('');
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    setRegion(settings.region);
  }, [settings.region]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 4200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const mounted = settingsMounted && progressMounted && mistakesMounted;
  const stats = useMemo(
    () => (progress ? allModuleStats(questions, progress) : []),
    [questions, progress],
  );
  const overall = progress ? overallSummary(questions, progress) : null;
  const activity = progress ? activitySeries(progress, 14) : [];
  const maxActivity = Math.max(1, ...activity.map((point) => point.count));
  const trend = progress ? accuracySeries(progress, 30) : [];
  const trendActive = trend.filter((point) => point.total > 0);
  const trendTotal = trendActive.reduce((sum, point) => sum + point.total, 0);
  const trendCorrect = trendActive.reduce((sum, point) => sum + point.correct, 0);
  const trendAvg = trendTotal > 0 ? Math.round((trendCorrect / trendTotal) * 100) : null;
  const streak = progress ? currentStreak(progress) : 0;
  const weakest = progress ? weakestModuleStats(stats, 1)[0] : undefined;
  const completedLessons = progress
    ? lessons.filter((lesson) => Boolean(progress.lessons[lesson.slug]?.completedAt))
    : [];
  const nextLesson = progress
    ? lessons.find((lesson) => !progress.lessons[lesson.slug]?.completedAt) ?? lessons[0]
    : lessons[0];
  const dueCount = mistakes ? dueMistakes(Object.values(mistakes.items)).length : 0;
  const recentMocks = progress?.mockAttempts.slice(0, 4) ?? [];
  const learnedDays = progress ? Object.keys(progress.activity).filter((key) => (progress.activity[key] ?? 0) > 0).length : 0;

  const handleSettings = (patch: Parameters<typeof updateSettings>[0]) => {
    updateSettings(patch);
    setNotice('设置已保存，新的报告会按这个标准显示。');
  };

  const handleExport = () => {
    const backup = createBackup();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    anchor.href = url;
    anchor.download = `zhongkao-physics-backup-${stamp}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setNotice('备份已导出。请把 JSON 文件保存到安全的位置。');
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const value: unknown = JSON.parse(text);
      if (!isBackupData(value)) {
        setNotice('备份文件格式不正确，未恢复任何数据。');
        return;
      }
      const result = restoreBackup(value);
      const ok = Object.values(result).every(Boolean);
      setNotice(ok ? '备份已恢复，学习记录和设置已更新。' : '部分数据恢复失败，请检查浏览器存储空间。');
    } catch {
      setNotice('无法读取该文件。请选择由本站导出的 JSON 备份。');
    } finally {
      setImporting(false);
    }
  };

  const handleReset = () => {
    if (!window.confirm('确定清空所有学习记录、错题、模考与设置？此操作不可撤销，建议先导出备份。')) {
      return;
    }
    resetAllData();
    setNotice('本机学习数据已清空。');
  };

  if (!mounted || !progress || !overall) {
    return <div className="mock-loading">正在读取本机学习记录…</div>;
  }

  return (
    <div className="progress-app">
      <section className="progress-hero paper-card">
        <div className="progress-hero__copy">
          <span className="eyebrow">Learning report</span>
          <h2>把训练留下痕迹，才知道哪里真的在变好</h2>
          <p>
            所有记录只保存在本机浏览器。稳定性来自持续的小进步，不来自一次抄完的答案。
          </p>
          <div className="progress-hero__badges">
            <span className="tag tag--gold">{scoreSystemLabel(settings.scoreSystem)}</span>
            <span className="tag">{goalLabel(settings.goal)}</span>
            {settings.region && <span className="tag">{settings.region}</span>}
          </div>
        </div>
        <div className="progress-hero__stats">
          <div>
            <strong>{learnedDays}</strong>
            <span>学习天数</span>
          </div>
          <div>
            <strong>{streak}</strong>
            <span>连续天数</span>
          </div>
          <div>
            <strong>{Math.round(overall.accuracy * 100)}%</strong>
            <span>累计正确率</span>
          </div>
          <div>
            <strong>{overall.attemptedQuestions}</strong>
            <span>练过题数</span>
          </div>
        </div>
      </section>

      {notice && (
        <div className="progress-notice" role="status">
          <span className="notice__icon">✓</span>
          <span>{notice}</span>
        </div>
      )}

      <div className="progress-grid">
        <section className="progress-card progress-activity panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Last 14 days</span>
              <h3>练习节奏</h3>
            </div>
            <span className="muted">共 {overall.attempts} 次作答</span>
          </div>
          <div className="activity-chart" role="img" aria-label="最近 14 天练习次数">
            {activity.map((point) => (
              <div className="activity-column" key={point.date} title={`${point.label}：${point.count} 次`}>
                <span className="activity-count">{point.count > 0 ? point.count : ''}</span>
                <div className="activity-track">
                  <span
                    className={`activity-bar${point.count === 0 ? ' is-empty' : ''}`}
                    style={{ height: `${point.count ? Math.max(12, (point.count / maxActivity) * 100) : 4}%` }}
                  ></span>
                </div>
                <span className="activity-label">{point.label}</span>
              </div>
            ))}
          </div>
          <p className="progress-insight">
            {streak >= 3
              ? `已经连续学习 ${streak} 天。保持“少量、每天、可回看”的节奏，比周末突击更有效。`
              : '把目标缩小到今天只完成一组题。连续记录一旦建立，复习会轻很多。'}
          </p>
        </section>

        <section className="progress-card progress-trend panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Last 30 days</span>
              <h3>正确率趋势</h3>
            </div>
            <span className="muted">
              {trendAvg !== null ? `近 30 天平均正确率 ${trendAvg}%` : '暂无作答记录'}
            </span>
          </div>
          {trendActive.length > 0 ? (
            <>
              <div className="trend-legend" aria-hidden="true">
                <span><i className="trend-legend__bar"></i>当日作答量</span>
                <span><i className="trend-legend__line"></i>当日正确率</span>
              </div>
              <TrendChart points={trend} />
              <p className="progress-insight">
                近 30 天作答 {trendTotal} 次、练习 {trendActive.length} 天。
                {trendAvg !== null && trendAvg >= 80
                  ? '正确率保持在高位，可以把综合题的稳定性当作下一个目标。'
                  : '正确率偏低的日子，回看当天错题，确认是概念、计算还是审题丢的分。'}
              </p>
            </>
          ) : (
            <div className="progress-empty-card">
              <strong>还没有趋势数据</strong>
              <p>完成一组练习或诊断后，这里会显示近 30 天的每日正确率走势。</p>
              <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, 'practice/')}>去练一组</a>
            </div>
          )}
        </section>

        <section className="progress-card progress-next panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Next move</span>
              <h3>下一步做什么</h3>
            </div>
          </div>
          <div className="progress-next__main">
            <span className="progress-next__index">{weakest ? getModule(weakest.moduleId).index : '00'}</span>
            <div>
              <strong>
                {weakest
                  ? `优先补「${getModule(weakest.moduleId).title}」`
                  : '先做一次 16 分钟诊断'}
              </strong>
              <p>
                {weakest
                  ? `当前正确率 ${Math.round(weakest.accuracy * 100)}%，练过 ${weakest.attemptedQuestions}/${weakest.questionTotal} 道。先把这一块的“会”和“稳”分开。`
                  : '还没有足够记录判断薄弱模块。先完成诊断，再按修复路线训练。'}
              </p>
            </div>
          </div>
          <div className="btn-row">
            {weakest ? (
              <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, `practice/?module=${weakest.moduleId}`)}>
                练这个模块
              </a>
            ) : (
              <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, 'diagnose/')}>
                开始诊断
              </a>
            )}
            <a className="btn btn--ghost btn--sm" href={joinUrl(baseUrl, 'review/')}>
              今日复习 {dueCount} 题
            </a>
          </div>
        </section>

        <section className="progress-card progress-modules panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Mastery map</span>
              <h3>八大模块掌握度</h3>
            </div>
            <span className="muted">正确率与覆盖度综合</span>
          </div>
          <div className="progress-module-list">
            {stats.map((item) => {
              const module = getModule(item.moduleId);
              const accuracy = Math.round(item.accuracy * 100);
              const coverage = item.questionTotal
                ? Math.round((item.attemptedQuestions / item.questionTotal) * 100)
                : 0;
              return (
                <a
                  className="progress-module-row"
                  key={item.moduleId}
                  href={joinUrl(baseUrl, `practice/?module=${item.moduleId}`)}
                >
                  <span className="progress-module-row__glyph">{module.glyph}</span>
                  <span className="progress-module-row__name">
                    <strong>{module.title}</strong>
                    <small>
                      覆盖 {coverage}% · 正确率 {accuracy}%
                    </small>
                  </span>
                  <span className="progress-module-row__bar">
                    <i style={{ width: `${accuracy}%` }}></i>
                  </span>
                  <span className={`mastery-badge mastery-badge--${item.state}`}>{MASTERY_LABELS[item.state]}</span>
                </a>
              );
            })}
          </div>
        </section>

        <section className="progress-card progress-diagnostic panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Diagnostic</span>
              <h3>最近一次诊断</h3>
            </div>
          </div>
          {progress.diagnostic ? (
            <>
              <div className="progress-diagnostic__score">
                <strong>{progress.diagnostic.percent}%</strong>
                <span>
                  {progress.diagnostic.correct}/{progress.diagnostic.total} 题 ·{' '}
                  {formatDateTime(progress.diagnostic.completedAt)}
                </span>
              </div>
              <div className="diagnostic-mini-tiers">
                {(['basic', 'medium', 'hard'] as const).map((tier) => {
                  const tierStat = progress.diagnostic!.byTier[tier];
                  const percent = tierStat.total ? Math.round((tierStat.correct / tierStat.total) * 100) : 0;
                  return (
                    <div key={tier}>
                      <span>{tier === 'basic' ? '基础' : tier === 'medium' ? '中档' : '综合'}</span>
                      <i><b style={{ width: `${percent}%` }}></b></i>
                      <em>{percent}%</em>
                    </div>
                  );
                })}
              </div>
              <div className="btn-row">
                <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, 'diagnose/')}>
                  查看完整诊断
                </a>
                <a className="btn btn--ghost btn--sm" href={joinUrl(baseUrl, 'path/')}>
                  查看路线
                </a>
              </div>
            </>
          ) : (
            <div className="progress-empty-card">
              <strong>还没有诊断记录</strong>
              <p>16 道题，定位最该补的三个漏洞，并生成 7 天修复计划。</p>
              <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, 'diagnose/')}>开始诊断</a>
            </div>
          )}
        </section>

        <section className="progress-card progress-lessons panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Lessons</span>
              <h3>微课完成度</h3>
            </div>
            <span className="muted">{completedLessons.length}/{lessons.length} 节已完成</span>
          </div>
          <div className="lesson-completion-track">
            <span style={{ width: `${Math.round((completedLessons.length / lessons.length) * 100)}%` }}></span>
          </div>
          <div className="progress-lesson-list">
            {lessons.slice(0, 5).map((lesson) => {
              const done = Boolean(progress.lessons[lesson.slug]?.completedAt);
              return (
                <a key={lesson.slug} href={joinUrl(baseUrl, `lesson/${lesson.slug}/`)}>
                  <span className={`lesson-dot${done ? ' is-done' : ''}`} aria-hidden="true"></span>
                  <span>
                    <strong>{lesson.title}</strong>
                    <small>{getModule(lesson.moduleId).title} · {lesson.time} 分钟</small>
                  </span>
                  <em>{done ? '已完成' : '去学习'}</em>
                </a>
              );
            })}
          </div>
          <div className="btn-row">
            {nextLesson && (
              <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, `lesson/${nextLesson.slug}/`)}>
                继续下一节
              </a>
            )}
            <a className="btn btn--ghost btn--sm" href={joinUrl(baseUrl, 'lessons/')}>
              全部微课
            </a>
          </div>
        </section>

        <section className="progress-card progress-mocks panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Mock exams</span>
              <h3>模考记录</h3>
            </div>
          </div>
          {recentMocks.length > 0 ? (
            <div className="mock-history-list">
              {recentMocks.map((attempt, index) => (
                <div className="mock-history-row" key={`${attempt.completedAt}-${index}`}>
                  <div>
                    <strong>{attempt.paperTitle}</strong>
                    <span>{formatDateTime(attempt.completedAt)}</span>
                  </div>
                  <em>
                    {attempt.score}<small>/{attempt.maxScore}</small>
                  </em>
                </div>
              ))}
            </div>
          ) : (
            <div className="progress-empty-card">
              <strong>还没有完成过限时模考</strong>
              <p>用一份完整卷检验时间分配、检查习惯和真实得分。</p>
              <a className="btn btn--ink btn--sm" href={joinUrl(baseUrl, 'mock/')}>进入仿真考场</a>
            </div>
          )}
        </section>
      </div>

      <div className="progress-settings-grid">
        <section className="settings-panel panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Preferences</span>
              <h3>评分制与目标</h3>
            </div>
          </div>
          <div className="settings-row">
            <span className="field-label">卷面满分</span>
            <div className="segmented">
              {[80, 100, 120].map((value) => (
                <button
                  type="button"
                  key={value}
                  className={settings.scoreSystem === value ? 'is-active' : ''}
                  onClick={() => handleSettings({ scoreSystem: value as 80 | 100 | 120 })}
                >
                  {value} 分制
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <span className="field-label">当前目标</span>
            <div className="segmented">
              {(['foundation', 'steady', 'full'] as LearningGoal[]).map((goal) => (
                <button
                  type="button"
                  key={goal}
                  className={settings.goal === goal ? 'is-active' : ''}
                  onClick={() => handleSettings({ goal })}
                >
                  {goalLabel(goal)}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <label className="field-label" htmlFor="region-input">所在地区（可选）</label>
            <div className="settings-inline">
              <input
                id="region-input"
                className="field-input"
                value={region}
                onChange={(event) => setRegion(event.target.value)}
                placeholder="例如：杭州"
                maxLength={20}
              />
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => handleSettings({ region: region.trim() })}
              >
                保存
              </button>
            </div>
            <p className="form-note">仅用于页面显示，不会上传，也不影响题目内容。</p>
          </div>
        </section>

        <section className="settings-panel settings-panel--data panel">
          <div className="progress-card__head">
            <div>
              <span className="eyebrow">Your data</span>
              <h3>数据与备份</h3>
            </div>
            <span className="tag">{formatBytes(dataBytes())}</span>
          </div>
          <p className="settings-data-copy">
            不需要账号，也没有云端同步。清理浏览器、换设备或换浏览器前，请先导出 JSON 备份。
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn--ink btn--sm" onClick={handleExport}>
              导出备份
            </button>
            <label className={`btn btn--ghost btn--sm${importing ? ' is-disabled' : ''}`}>
              {importing ? '正在导入…' : '导入备份'}
              <input
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(event) => {
                  void handleImport(event.target.files?.[0]);
                  event.target.value = '';
                }}
              />
            </label>
          </div>
          <div className="settings-danger">
            <div>
              <strong>清空本机数据</strong>
              <p>删除学习记录、错题、模考和设置，不可撤销。</p>
            </div>
            <button type="button" className="btn btn--ghost btn--sm settings-danger__button" onClick={handleReset}>
              清空
            </button>
          </div>
        </section>
      </div>

      <p className="report-footnote">
        学习报告根据本机练习记录生成，只用于训练参考。目标分数不是结果承诺，持续练习和考场状态同样重要。
      </p>
    </div>
  );
}
