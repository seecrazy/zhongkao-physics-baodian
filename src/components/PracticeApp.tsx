import { useEffect, useMemo, useState } from 'react';
import { MODULES, getModule } from '../data/modules';
import type { ModuleId } from '../data/modules';
import { TOPIC_BY_QUESTION, isTopicId, topicModuleId, topicsOfModule } from '../data/topics';
import type { QuestionTier, QuestionType, QuestionView } from '../data/types';
import QuestionRunner from './practice/QuestionRunner';

type ModuleFilter = ModuleId | 'all';
type TierFilter = QuestionTier | 'all';
type TypeFilter = QuestionType | 'all';
type TopicFilter = string | 'all';
type CountFilter = 5 | 10 | 20 | 'all';

interface Props {
  questions: QuestionView[];
  baseUrl: string;
}

const TIERS: Array<{ id: TierFilter; label: string }> = [
  { id: 'all', label: '全部难度' },
  { id: 'basic', label: '基础' },
  { id: 'medium', label: '中档' },
  { id: 'hard', label: '综合' },
];

const TYPES: Array<{ id: TypeFilter; label: string }> = [
  { id: 'all', label: '全部题型' },
  { id: 'choice', label: '选择题' },
  { id: 'fill', label: '填空题' },
  { id: 'solve', label: '实验与计算' },
];

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [next[index], next[target]] = [next[target], next[index]];
  }
  return next;
}

function selectPool(
  questions: QuestionView[],
  moduleFilter: ModuleFilter,
  tierFilter: TierFilter,
  typeFilter: TypeFilter,
  topicFilter: TopicFilter,
): QuestionView[] {
  return questions.filter((question) => {
    if (moduleFilter !== 'all' && question.moduleId !== moduleFilter) return false;
    if (tierFilter !== 'all' && question.tier !== tierFilter) return false;
    if (typeFilter !== 'all' && question.type !== typeFilter) return false;
    if (topicFilter !== 'all' && TOPIC_BY_QUESTION[question.id] !== topicFilter) return false;
    return true;
  });
}

function selectSession(pool: QuestionView[], count: CountFilter): QuestionView[] {
  if (count === 'all' || pool.length <= count) return shuffle(pool);
  if (pool.length > 0 && new Set(pool.map((question) => question.moduleId)).size > 3) {
    const byModule = new Map<string, QuestionView[]>();
    pool.forEach((question) => {
      const list = byModule.get(question.moduleId) ?? [];
      list.push(question);
      byModule.set(question.moduleId, list);
    });
    const groups = [...byModule.values()].map((group) => shuffle(group));
    const mixed: QuestionView[] = [];
    let round = 0;
    while (mixed.length < count && groups.some((group) => group[round])) {
      for (const group of groups) {
        if (group[round] && mixed.length < count) mixed.push(group[round]);
      }
      round += 1;
    }
    return mixed.length >= count ? mixed : shuffle(pool).slice(0, count);
  }
  return shuffle(pool).slice(0, count);
}

export default function PracticeApp({ questions, baseUrl }: Props) {
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [count, setCount] = useState<CountFilter>(10);
  const [session, setSession] = useState<QuestionView[] | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const moduleParam = params.get('module');
    if (moduleParam && MODULES.some((module) => module.id === moduleParam)) {
      setModuleFilter(moduleParam as ModuleId);
    }
    const topicParam = params.get('topic');
    if (topicParam && isTopicId(topicParam)) {
      setTopicFilter(topicParam);
      // 知识点从属于模块：带 topic 进入时自动定位到所属模块。
      const owner = topicModuleId(topicParam);
      if (owner) setModuleFilter(owner);
    }
    // ?q=id1,id2：结算页变式推荐直达，校验后自动开始这一小组。
    const questionsParam = params.get('q');
    if (questionsParam) {
      const wanted = questionsParam
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean);
      const picked = wanted
        .map((id) => questions.find((question) => question.id === id))
        .filter((question): question is QuestionView => Boolean(question));
      if (picked.length > 0) setSession(picked);
    }
  }, []);

  const pool = useMemo(
    () => selectPool(questions, moduleFilter, tierFilter, typeFilter, topicFilter),
    [questions, moduleFilter, tierFilter, typeFilter, topicFilter],
  );

  const selectedModule = moduleFilter === 'all' ? null : getModule(moduleFilter);
  const sessionPreview = Math.min(pool.length, count === 'all' ? pool.length : count);

  const chooseModule = (id: ModuleFilter) => {
    setModuleFilter(id);
    // 知识点从属于模块：切换模块后不属于该模块的知识点筛选失效。
    setTopicFilter((current) => {
      if (current === 'all') return current;
      return topicModuleId(current) === id ? current : 'all';
    });
  };

  const start = () => {
    const next = selectSession(pool, count);
    if (next.length === 0) return;
    setSession(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (session) {
    return (
      <QuestionRunner
        questions={session}
        baseUrl={baseUrl}
        title={
          topicFilter !== 'all'
            ? `${topicFilter}专项训练`
            : moduleFilter === 'all'
              ? '混合专项训练'
              : `${getModule(moduleFilter).title}专项训练`
        }
        contextLabel={moduleFilter === 'all' ? 'Mixed practice' : 'Focused practice'}
        onExit={() => setSession(null)}
        showBackLink
        exitLabel="退出本组"
      />
    );
  }

  return (
    <div className="practice-builder">
      <section className="practice-config paper-card">
        <div className="practice-config__head">
          <div>
            <span className="eyebrow">Build a set</span>
            <h2>搭一组适合现在的题</h2>
            <p>先选模块和难度，再决定题量。每组都支持即时判分、错题归档和得分点对照。</p>
          </div>
          <div className="practice-count-badge">
            <strong>{sessionPreview}</strong>
            <span>题将被选中</span>
          </div>
        </div>

        <div className="practice-filter-block">
          <span className="field-label">训练模块</span>
          <div className="module-filter-grid">
            <button
              type="button"
              className={`module-filter module-filter--all${moduleFilter === 'all' ? ' is-active' : ''}`}
              onClick={() => chooseModule('all')}
              aria-pressed={moduleFilter === 'all'}
            >
              <span className="module-filter__glyph">∞</span>
              <span>
                <strong>混合训练</strong>
                <small>跨模块切换思维</small>
              </span>
              <em>{questions.length}</em>
            </button>
            {MODULES.map((module) => {
              const moduleCount = questions.filter((question) => question.moduleId === module.id).length;
              return (
                <button
                  type="button"
                  key={module.id}
                  className={`module-filter${moduleFilter === module.id ? ' is-active' : ''}`}
                  onClick={() => chooseModule(module.id)}
                  aria-pressed={moduleFilter === module.id}
                >
                  <span className="module-filter__glyph">{module.glyph}</span>
                  <span>
                    <strong>{module.title}</strong>
                    <small>{module.subtitle}</small>
                  </span>
                  <em>{moduleCount}</em>
                </button>
              );
            })}
          </div>
        </div>

        {selectedModule && (
          <div className="practice-filter-block">
            <span className="field-label">
              知识点 · {selectedModule.title}
              <small className="field-label__hint">按知识点练，补漏洞更准</small>
            </span>
            <div className="topic-chip-row" role="group" aria-label="选择知识点">
              <button
                type="button"
                className={topicFilter === 'all' ? 'is-active' : ''}
                onClick={() => setTopicFilter('all')}
                aria-pressed={topicFilter === 'all'}
              >
                全部知识点
              </button>
              {topicsOfModule(selectedModule.id).map((topic) => {
                const topicCount = questions.filter(
                  (question) =>
                    question.moduleId === selectedModule.id &&
                    TOPIC_BY_QUESTION[question.id] === topic,
                ).length;
                return (
                  <button
                    type="button"
                    key={topic}
                    className={topicFilter === topic ? 'is-active' : ''}
                    onClick={() => setTopicFilter(topic)}
                    aria-pressed={topicFilter === topic}
                    disabled={topicCount === 0}
                  >
                    {topic}
                    <em>{topicCount}</em>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="practice-filter-row">
          <div className="practice-filter-block">
            <span className="field-label">难度</span>
            <div className="segmented" role="group" aria-label="选择难度">
              {TIERS.map((tier) => (
                <button
                  type="button"
                  key={tier.id}
                  className={tierFilter === tier.id ? 'is-active' : ''}
                  onClick={() => setTierFilter(tier.id)}
                  aria-pressed={tierFilter === tier.id}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>
          <div className="practice-filter-block">
            <span className="field-label">题型</span>
            <div className="segmented" role="group" aria-label="选择题型">
              {TYPES.map((type) => (
                <button
                  type="button"
                  key={type.id}
                  className={typeFilter === type.id ? 'is-active' : ''}
                  onClick={() => setTypeFilter(type.id)}
                  aria-pressed={typeFilter === type.id}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
          <div className="practice-filter-block">
            <span className="field-label">题量</span>
            <div className="segmented" role="group" aria-label="选择题量">
              {([5, 10, 20, 'all'] as CountFilter[]).map((value) => (
                <button
                  type="button"
                  key={value}
                  className={count === value ? 'is-active' : ''}
                  onClick={() => setCount(value)}
                  aria-pressed={count === value}
                >
                  {value === 'all' ? '全部' : `${value} 题`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="practice-start-row">
          <div className="practice-start-copy">
            <strong>
              {topicFilter !== 'all'
                ? `${selectedModule?.title ?? ''} · ${topicFilter}`
                : selectedModule
                  ? selectedModule.title
                  : '混合训练'}
              {' · '}
              {pool.length} 道题可匹配
            </strong>
            <p>
              {pool.length === 0
                ? '当前组合没有题目，换一个知识点、难度或题型。'
                : `本次将抽取 ${sessionPreview} 道题，预计用时约 ${Math.max(
                    5,
                    sessionPreview * 2,
                  )} 分钟。`}
            </p>
          </div>
          <button type="button" className="btn btn--ink btn--lg" onClick={start} disabled={pool.length === 0}>
            开始本组训练
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </section>

      <aside className="practice-recommend">
        <div className="practice-recommend__head">
          <span className="eyebrow eyebrow--gold">How to train</span>
          <h3>别只刷“看起来会”的题</h3>
        </div>
        <ol className="ordered-steps">
          <li>
            <span>01</span>
            <div>
              <strong>先独立完成</strong>
              <p>不翻公式、不看提示。卡住超过 3 分钟就先标记。</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>对评分点，而不是只对答案</strong>
              <p>实验与计算题重点检查：有没有画图、写公式、带单位、写结论。</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>给错误归类</strong>
              <p>概念、计算、审题、表达、策略，五选一，才能对症复习。</p>
            </div>
          </li>
        </ol>
      </aside>
    </div>
  );
}
