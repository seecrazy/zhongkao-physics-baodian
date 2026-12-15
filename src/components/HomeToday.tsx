import { useMemo } from 'react';
import type { ModuleId } from '../data/modules';
import { getModule } from '../data/modules';
import { formatDateShort, daysBetween, toDateKey } from '../lib/date';
import { dueMistakes } from '../lib/review';
import { currentStreak, goalLabel, overallSummary, weakestModuleStats, allModuleStats } from '../lib/progress';
import type { PlanDay } from '../lib/types';
import { useMistakes, useProgress, useSettings } from './hooks';

interface LessonRef {
  slug: string;
  title: string;
  moduleId: ModuleId;
  time: number;
}

interface Props {
  questions: Array<{ id: string; moduleId: ModuleId }>;
  lessons: LessonRef[];
  baseUrl: string;
}

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

function planHref(baseUrl: string, day: PlanDay | undefined, fallbackModule?: ModuleId): string {
  if (!day) {
    return fallbackModule
      ? joinUrl(baseUrl, `practice/?module=${fallbackModule}`)
      : joinUrl(baseUrl, 'practice/');
  }
  if (day.taskType === 'lesson' && day.lessonSlug) return joinUrl(baseUrl, `lesson/${day.lessonSlug}/`);
  if (day.taskType === 'review') return joinUrl(baseUrl, 'review/');
  if (day.taskType === 'mock') return joinUrl(baseUrl, 'mock/');
  if (day.taskType === 'diagnose') return joinUrl(baseUrl, 'diagnose/');
  if (day.moduleId) return joinUrl(baseUrl, `practice/?module=${day.moduleId}`);
  return joinUrl(baseUrl, 'practice/');
}

export default function HomeToday({ questions, lessons, baseUrl }: Props) {
  const { progress, mounted: progressMounted } = useProgress();
  const { mistakes, mounted: mistakesMounted } = useMistakes();
  const { settings, mounted: settingsMounted } = useSettings();

  const mounted = progressMounted && mistakesMounted && settingsMounted;

  const derived = useMemo(() => {
    if (!progress) return null;
    const now = new Date();
    const todayKey = toDateKey(now);
    const todayAttempts = progress.activity[todayKey] ?? 0;
    const summary = overallSummary(questions, progress);
    const stats = allModuleStats(questions, progress);
    const weakest = weakestModuleStats(stats, 1)[0];
    const due = mistakes ? dueMistakes(Object.values(mistakes.items), now) : [];
    const diagnostic = progress.diagnostic;
    let planDay: PlanDay | undefined;
    if (diagnostic) {
      const elapsed = Math.max(0, daysBetween(new Date(diagnostic.completedAt), now));
      planDay = diagnostic.plan[elapsed % diagnostic.plan.length];
    }
    const nextLesson =
      lessons.find((lesson) => !progress.lessons[lesson.slug]?.completedAt) ?? lessons[0];
    const started =
      summary.attempts > 0 ||
      Object.keys(progress.lessons).length > 0 ||
      Boolean(diagnostic) ||
      progress.mockAttempts.length > 0 ||
      Object.keys(progress.attempts).length > 0;
    return {
      todayAttempts,
      summary,
      weakest,
      due,
      diagnostic,
      planDay,
      nextLesson,
      started,
      streak: currentStreak(progress, now),
      dateLabel: formatDateShort(now),
    };
  }, [lessons, mistakes, progress, questions]);

  if (!mounted || !derived) {
    return (
      <div className="home-today home-today--loading" aria-busy="true">
        <span className="skeleton-line skeleton-line--short"></span>
        <span className="skeleton-line"></span>
        <span className="skeleton-line skeleton-line--medium"></span>
      </div>
    );
  }

  if (!derived.started) {
    return (
      <div className="home-today home-today--new">
        <div className="home-today__head">
          <span className="eyebrow eyebrow--gold">Start here</span>
          <h2>今天先做这一件事</h2>
          <p>不用先刷十套卷。用 16 分钟诊断，把“感觉不会”变成“知道先补哪里”。</p>
        </div>
        <div className="home-start-actions">
          <a className="home-start-main" href={joinUrl(baseUrl, 'diagnose/')}>
            <span className="home-start-main__icon" aria-hidden="true">◎</span>
            <span>
              <strong>开始 16 分钟满分诊断</strong>
              <small>16 道题 · 8 个模块 · 自动生成 7 天修复计划</small>
            </span>
            <span className="home-start-main__arrow" aria-hidden="true">↗</span>
          </a>
          <div className="home-start-links">
            <a href={joinUrl(baseUrl, 'path/')}>
              <span>先看路线</span>
              <small>知道 5 关怎么过</small>
            </a>
            <a href={joinUrl(baseUrl, 'map/')}>
              <span>打开知识地图</span>
              <small>按模块逐项清障</small>
            </a>
          </div>
        </div>
        <div className="home-today__foot">
          <span>无需注册</span>
          <span>学习数据保存在本机</span>
          <span>{settings.scoreSystem} 分制</span>
        </div>
      </div>
    );
  }

  const dueCount = derived.due.length;
  const weakestTitle = derived.weakest ? getModule(derived.weakest.moduleId).title : '综合训练';
  const weekGoal =
    settings.goal === 'full'
      ? '实验拆解 + 限时稳定'
      : settings.goal === 'foundation'
        ? '基础清障 + 计算止损'
        : '中档固化 + 错题复盘';

  return (
    <div className="home-today home-today--returning">
      <div className="home-today__head home-today__head--returning">
        <div>
          <span className="eyebrow eyebrow--gold">Today · {derived.dateLabel}</span>
          <h2>{settings.goal === 'full' ? '今天，练稳定。' : settings.goal === 'foundation' ? '今天，先拿回会做的分。' : '今天，把中档题做稳。'}</h2>
          <p>
            当前目标：{goalLabel(settings.goal)} · {weekGoal}。已完成 {derived.todayAttempts} 次作答
            {derived.streak > 1 ? `，连续学习 ${derived.streak} 天。` : '。'}
          </p>
        </div>
        <a className="btn btn--light btn--sm home-today__report" href={joinUrl(baseUrl, 'progress/')}>
          学习报告 ↗
        </a>
      </div>

      <div className="home-task-grid">
        <a className="home-task home-task--red" href={joinUrl(baseUrl, 'review/')}>
          <span className="home-task__label">01 · 先复习</span>
          <strong>
            {dueCount > 0 ? `${dueCount} 道错题到期` : '今日复习已清空'}
          </strong>
          <p>
            {dueCount > 0
              ? '先重做，再看解析。隔天重复比连续抄答案更有用。'
              : '可以去看看全部错题，或开始一组新训练。'}
          </p>
          <span className="home-task__link">进入错题本 <i aria-hidden="true">↗</i></span>
        </a>

        <a className="home-task home-task--gold" href={planHref(baseUrl, derived.planDay, derived.weakest?.moduleId)}>
          <span className="home-task__label">02 · 今日主线</span>
          <strong>{derived.diagnostic ? derived.planDay?.title : `优先补「${weakestTitle}」`}</strong>
          <p>
            {derived.diagnostic
              ? derived.planDay?.description
              : '根据当前练习记录，先在这个模块做一组短训练。'}
          </p>
          <span className="home-task__link">
            {derived.diagnostic ? `${derived.planDay?.minutes ?? 25} 分钟任务` : '开始专项'} <i aria-hidden="true">↗</i>
          </span>
        </a>

        <a className="home-task home-task--green" href={derived.nextLesson ? joinUrl(baseUrl, `lesson/${derived.nextLesson.slug}/`) : joinUrl(baseUrl, 'lessons/')}>
          <span className="home-task__label">03 · 知识补丁</span>
          <strong>{derived.nextLesson ? derived.nextLesson.title : '全部微课已完成'}</strong>
          <p>
            {derived.nextLesson
              ? `${getModule(derived.nextLesson.moduleId).title} · ${derived.nextLesson.time} 分钟，学完立刻做一组题。`
              : '回到知识地图，检查还有哪些模块需要巩固。'}
          </p>
          <span className="home-task__link">继续微课 <i aria-hidden="true">↗</i></span>
        </a>
      </div>

      <div className="home-today__summary">
        <span>
          <strong>{Math.round(derived.summary.accuracy * 100)}%</strong> 累计正确率
        </span>
        <span>
          <strong>{derived.summary.attemptedQuestions}</strong> 道题留下记录
        </span>
        <span>
          <strong>{derived.diagnostic ? `${derived.diagnostic.percent}%` : '—'}</strong> 诊断正确率
        </span>
        <a href={joinUrl(baseUrl, 'progress/')}>查看完整报告</a>
      </div>
    </div>
  );
}
