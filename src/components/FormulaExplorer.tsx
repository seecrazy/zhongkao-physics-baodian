import { useMemo, useState } from 'react';
import { MathHtml } from './question/QuestionParts';

export interface FormulaView {
  id: string;
  category: string;
  title: string;
  formulaHtml: string;
  plainHtml: string;
  conditionHtml: string;
  cautionHtml?: string;
}

interface Category {
  id: string;
  title: string;
  glyph: string;
}

interface Props {
  formulas: FormulaView[];
  categories: Category[];
}

export default function FormulaExplorer({ formulas, categories }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [cautionOnly, setCautionOnly] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return formulas.filter((formula) => {
      if (category !== 'all' && formula.category !== category) return false;
      if (cautionOnly && !formula.cautionHtml) return false;
      if (!normalizedQuery) return true;
      const haystack = [formula.title, formula.plainHtml, formula.conditionHtml, formula.cautionHtml, formula.formulaHtml]
        .filter(Boolean)
        .join(' ')
        .replace(/<[^>]+>/g, ' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [cautionOnly, category, formulas, normalizedQuery]);

  const grouped = useMemo(() => {
    return categories
      .map((item) => ({
        ...item,
        items: filtered.filter((formula) => formula.category === item.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [categories, filtered]);

  return (
    <div className="formula-explorer">
      <div className="formula-toolbar paper-card">
        <label className="formula-search">
          <span className="sr-only">搜索公式</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m16 16 4.5 4.5"></path>
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索公式、结论或使用条件，例如：判别式"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="清除搜索">
              ×
            </button>
          )}
        </label>
        <button
          type="button"
          className={`formula-caution-toggle${cautionOnly ? ' is-active' : ''}`}
          onClick={() => setCautionOnly((value) => !value)}
          aria-pressed={cautionOnly}
        >
          只看有易错提醒的公式
          <span>{cautionOnly ? '已开启' : '未开启'}</span>
        </button>
      </div>

      <div className="formula-category-bar" role="group" aria-label="公式分类">
        <button
          type="button"
          className={category === 'all' ? 'is-active' : ''}
          onClick={() => setCategory('all')}
        >
          全部 <span>{formulas.length}</span>
        </button>
        {categories.map((item) => (
          <button
            type="button"
            key={item.id}
            className={category === item.id ? 'is-active' : ''}
            onClick={() => setCategory(item.id)}
          >
            <i aria-hidden="true">{item.glyph}</i>
            {item.title}
            <span>{formulas.filter((formula) => formula.category === item.id).length}</span>
          </button>
        ))}
      </div>

      <div className="formula-result-copy">
        <span>
          共找到 <strong>{filtered.length}</strong> 条公式
        </span>
        <span>先确认适用条件，再代入计算。</span>
      </div>

      {grouped.length === 0 ? (
        <div className="empty-state">
          <strong>没有匹配的公式</strong>
          <p>换一个关键词，或者关闭“只看易错”筛选。</p>
          <button
            type="button"
            className="btn btn--ink"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setCautionOnly(false);
            }}
          >
            重置筛选
          </button>
        </div>
      ) : (
        <div className="formula-groups">
          {grouped.map((group) => (
            <section className="formula-group" key={group.id}>
              <header className="formula-group__head">
                <span className="formula-group__glyph" aria-hidden="true">{group.glyph}</span>
                <div>
                  <span>Formula set</span>
                  <h2>{group.title}</h2>
                </div>
                <em>{group.items.length} 条</em>
              </header>
              <div className="formula-card-grid">
                {group.items.map((formula) => (
                  <article className="formula-card paper-card" key={formula.id}>
                    <div className="formula-card__head">
                      <h3>{formula.title}</h3>
                      <span className="tag">{categories.find((item) => item.id === formula.category)?.title}</span>
                    </div>
                    <MathHtml html={formula.formulaHtml} className="formula-card__formula" />
                    <MathHtml html={formula.plainHtml} className="formula-card__plain" />
                    <div className="formula-card__condition">
                      <span>适用条件</span>
                      <MathHtml html={formula.conditionHtml} />
                    </div>
                    {formula.cautionHtml && (
                      <div className="formula-card__caution">
                        <span>易错提醒</span>
                        <MathHtml html={formula.cautionHtml} />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
