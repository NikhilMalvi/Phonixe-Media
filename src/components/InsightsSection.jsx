import { ArrowRight } from "lucide-react";
import { INSIGHTS } from "../data/agencyData";

export function InsightsSection({ onOpenArticle }) {
  return (
    <section
      id="insights"
      className="section-block section-block--bordered section-dark"
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="mono-eyebrow mono-eyebrow--gold">04 / INSIGHTS</p>
            <h2
              className="section-heading section-heading--light"
              data-reveal-headline
            >
              Studio Notes &amp;{" "}
              <em className="display-accent">Field Research</em>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Frameworks from active client mandates across organic short-form,
            positioning, and Meta acquisition.
          </p>
        </div>

        <div className="insights-grid" data-reveal>
          {INSIGHTS.map((article) => (
            <article key={article.id} className="insight-card">
              <div>
                <div className="insight-media">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    style={{ objectPosition: article.imagePosition }}
                    loading="lazy"
                    width={640}
                    height={360}
                  />
                </div>
                <div className="insight-meta">
                  <span className="mono-tag accent-gold-ink">
                    {article.category}
                  </span>
                  <span className="mono-tag">{article.readTime}</span>
                </div>
                <h3 className="insight-title">{article.title}</h3>
              </div>
              <div className="insight-footer">
                <span className="mono-tag">{article.date}</span>
                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() => onOpenArticle(article.id)}
                >
                  <span>Read Essay</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
