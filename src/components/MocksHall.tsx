import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import MockApp from './MockApp';
import type { Paper, QuestionView } from '../data/types';
import type { PaperSetMeta } from '../lib/paperGen';
import { loadProgress } from '../lib/storage';
import type { MockAttemptRecord } from '../lib/types';

/**
 * 模考大厅：200 套智能组卷的列表 + 考场入口。
 *
 * - 列表在构建期由 paperGen 生成并随页面下发；
 * - 点击某套后按套号懒加载 /mocks/gen-XXX.json（构建期渲染好的试卷），
 *   进入与卷一、卷二完全相同的 MockApp 考场（计时 / 答题卡 / 评分点自评）；
 * - URL 用 ?set=NNN 标记当前套号，可刷新、可分享、可后退。
 */

interface TemplateOption {
  id: string;
  label: string;
}

interface Props {
  sets: PaperSetMeta[];
  templates: TemplateOption[];
  baseUrl: string;
}

interface Payload {
  paper: Paper;
  questions: QuestionView[];
}

const pad3 = (value: number) => String(value).padStart(3, '0');

function parseSetParam(search: string, max: number): number | null {
  const raw = new URLSearchParams(search).get('set');
  if (!raw) return null;
  const no = Number.parseInt(raw, 10);
  return Number.isInteger(no) && no >= 1 && no <= max ? no : null;
}

export default function MocksHall({ sets, templates, baseUrl }: Props) {
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState<'list' | 'exam'>('list');
  const [activeNo, setActiveNo] = useState<number | null>(null);
  const [payload, setPayload] = useState<Payload | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<Record<string, MockAttemptRecord>>({});
  const [jumpNo, setJumpNo] = useState('');

  const openSet = useCallback(
    async (no: number, push: boolean) => {
      setView('exam');
      setActiveNo(no);
      setPayload(null);
      setLoadError(null);
      if (push) {
        window.history.pushState({ set: no }, '', `${window.location.pathname}?set=${pad3(no)}`);
      }
      try {
        const response = await fetch(`${baseUrl}mocks/gen-${pad3(no)}.json`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = (await response.json()) as Payload;
        setPayload(data);
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : String(error));
      }
    },
    [baseUrl],
  );

  const closeSet = useCallback(() => {
    setView('list');
    setActiveNo(null);
    setPayload(null);
    setLoadError(null);
    window.history.pushState({}, '', window.location.pathname);
  }, []);

  const refreshAttempts = useCallback(() => {
    try {
      const progress = loadProgress();
      const map: Record<string, MockAttemptRecord> = {};
      for (const attempt of progress.mockAttempts) {
        if (attempt.paperId.startsWith('gen-')) map[attempt.paperId] = attempt;
      }
      setAttempts(map);
    } catch {
      // localStorage 不可用时仅不显示徽章
    }
  }, []);

  // 回到列表（含从考场返回、浏览器后退）时刷新已考徽章。
  useEffect(() => {
    if (view === 'list') refreshAttempts();
  }, [view, refreshAttempts]);

  // 挂载后：根据 ?set= 参数直接进入考场。
  useEffect(() => {
    const initial = parseSetParam(window.location.search, sets.length);
    if (initial !== null) void openSet(initial, false);
  }, [openSet, sets.length]);

  // 浏览器前进 / 后退时同步大厅与考场视图。
  useEffect(() => {
    const onPopState = () => {
      const no = parseSetParam(window.location.search, sets.length);
      if (no !== null) {
        void openSet(no, false);
      } else {
        setView('list');
        setActiveNo(null);
        setPayload(null);
        setLoadError(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [openSet, sets.length]);

  const visibleSets = useMemo(
    () => (filter === 'all' ? sets : sets.filter((set) => set.templateLabel === filter)),
    [sets, filter],
  );

  const randomSet = () => {
    const pick = visibleSets[Math.floor(Math.random() * visibleSets.length)];
    if (pick) void openSet(pick.setNo, true);
  };

  const jumpToSet = (event: FormEvent) => {
    event.preventDefault();
    const no = Number.parseInt(jumpNo, 10);
    if (Number.isInteger(no) && no >= 1 && no <= sets.length) {
      setJumpNo('');
      void openSet(no, true);
    }
  };

  if (view === 'exam' && activeNo !== null) {
    const meta = sets[activeNo - 1];
    return (
      <div className="mocks-exam">
        <div className="mocks-exam__bar">
          <button type="button" className="btn btn--ghost" onClick={closeSet}>
            ← 返回大厅
          </button>
          <div className="mocks-exam__title">
            <strong>
              第 {activeNo} 套 · {meta.templateLabel}
            </strong>
            <span>
              {meta.questionCount} 题 · 100 分 · 90 分钟 · 侧重 {meta.focus}
            </span>
          </div>
          <span className="tag tag--gold">智能组卷</span>
        </div>

        {loadError && (
          <div className="mocks-exam__error" role="alert">
            试卷加载失败（{loadError}）。
            <button type="button" className="btn btn--ghost" onClick={() => void openSet(activeNo, false)}>
              重试
            </button>
          </div>
        )}
        {!loadError && !payload && (
          <div className="mocks-exam__loading" role="status">
            正在展开试卷…
          </div>
        )}
        {payload && (
          <MockApp
            key={`gen-${activeNo}`}
            paper={payload.paper}
            questions={payload.questions}
            baseUrl={baseUrl}
          />
        )}
      </div>
    );
  }

  return (
    <div className="mocks-hall">
      <div className="mocks-hall__toolbar">
        <div className="mocks-hall__chips" role="group" aria-label="按卷型筛选">
          <button
            type="button"
            className={`chip ${filter === 'all' ? 'chip--active' : ''}`}
            onClick={() => setFilter('all')}
          >
            全部 {sets.length} 套
          </button>
          {templates.map((template) => (
            <button
              key={template.id}
              type="button"
              className={`chip ${filter === template.label ? 'chip--active' : ''}`}
              onClick={() => setFilter(template.label)}
            >
              {template.label}
            </button>
          ))}
        </div>
        <div className="mocks-hall__tools">
          <button type="button" className="btn btn--ghost" onClick={randomSet}>
            随机来一套
          </button>
          <form className="mocks-hall__jump" onSubmit={jumpToSet}>
            <label htmlFor="mocks-jump">跳到套号</label>
            <input
              id="mocks-jump"
              type="number"
              min={1}
              max={sets.length}
              inputMode="numeric"
              placeholder="1–200"
              value={jumpNo}
              onChange={(event) => setJumpNo(event.target.value)}
            />
            <button type="submit" className="btn btn--ink">
              开考
            </button>
          </form>
        </div>
      </div>

      <p className="mocks-hall__note">
        每套卷由 1699 道原创题库按固定种子组出：同套号永远是同一张卷，可放心重考与分享；
        选择填空交卷自动判分，实验与计算题按评分点自评，成绩计入本机进度。
      </p>

      <ol className="mocks-hall__grid">
        {visibleSets.map((set) => {
          const attempt = attempts[set.id];
          return (
            <li key={set.id}>
              <button
                type="button"
                className={`mocks-card ${attempt ? 'mocks-card--done' : ''}`}
                onClick={() => void openSet(set.setNo, true)}
              >
                <span className="mocks-card__no">{pad3(set.setNo)}</span>
                <strong className="mocks-card__label">{set.templateLabel}</strong>
                <span className="mocks-card__meta">
                  {set.questionCount} 题 · 侧重 {set.focus}
                </span>
                {attempt && (
                  <span className="mocks-card__badge">已考 {attempt.score} 分</span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      {visibleSets.length === 0 && <p className="mocks-hall__empty">该卷型暂无试卷。</p>}
    </div>
  );
}
