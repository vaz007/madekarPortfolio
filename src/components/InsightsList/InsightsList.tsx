import { copy } from '@/content/copy';
import { copyReview } from '@/content/firm';
import { isReview } from '@/lib/mode';
import { isPlaceholder, isVisible } from '@/lib/visible';

export function InsightsList() {
  const text = copy.insights;
  const review = isReview();
  // A placeholder article is a draft: shown to reviewers only.
  const articles = isVisible(copyReview, review)
    ? text.articles.filter((article) => review || !(isPlaceholder(article.title) || isPlaceholder(article.source)))
    : [];

  return (
    <>
      {articles.length > 0 ? (
        <ul>
          {articles.map((article) => (
            <li key={article.kind} className="s2 top border-b border-line py-9">
              <p className="text-[14px] text-muted">{article.kind}</p>
              <div className="flex flex-col gap-3">
                <h2 className="text-[clamp(26px,2.6vw,36px)] leading-[1.18]">{article.title}</h2>
                <p className="text-graphite">{article.source}</p>
                <p className="text-[14px] text-muted">{text.byline}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-9 max-w-[620px] text-[15px] text-muted">{text.note}</p>
    </>
  );
}
