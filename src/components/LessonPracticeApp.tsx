import { useEffect } from 'react';
import type { QuestionView } from '../data/types';
import { markLessonComplete, recordLessonVisit } from '../lib/storage';
import QuestionRunner from './practice/QuestionRunner';

interface Props {
  questions: QuestionView[];
  baseUrl: string;
  slug: string;
  title: string;
}

export default function LessonPracticeApp({ questions, baseUrl, slug, title }: Props) {
  useEffect(() => {
    recordLessonVisit(slug);
  }, [slug]);

  return (
    <div className="lesson-practice-wrap">
      <div className="lesson-practice-note">
        <span className="eyebrow">Lesson checkpoint</span>
        <p>学完上面的方法，用这组题做一次当场检验。做完最后一题即记录本节完成。</p>
      </div>
      <QuestionRunner
        questions={questions}
        baseUrl={baseUrl}
        title={`${title} · 当堂检验`}
        contextLabel="Lesson practice"
        completeLabel="完成本节练习"
        onComplete={() => markLessonComplete(slug)}
        onExit={() => window.history.back()}
        exitLabel="返回微课"
        showBackLink={false}
      />
    </div>
  );
}
