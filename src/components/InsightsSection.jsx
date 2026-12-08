import { ArrowRight } from "lucide-react";
import { INSIGHTS } from "../data/agencyData";
import { InsightDiagram } from "./InsightDiagram";
import { TiltSurface } from "./TiltSurface";

export function InsightsSection({ onOpenArticle }) {
  return (
    <section id="insights" className="section-block insights-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">04 · Insights</p>
            <h2 className="section-heading" data-reveal-headline>
              Studio notes and field research
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Frameworks from active client mandates across organic short-form,
            positioning, and Meta acquisition.
          </p>
        </div>

        <div className="insights-grid" data-reveal data-reveal-stagger>
          {INSIGHTS.map((article) => (
            <TiltSurface
              as="article"
              key={article.id}
              className="insight-card premium-container"
              maxTilt={3}
              hoverScale={1.005}
            >
              <div className="depth-z-1">
                <div className="insight-diagram-frame">
                  <InsightDiagram type={article.diagram} />
                </div>
                <div className="insight-meta">
                  <span className="meta-tag meta-tag--accent">
                    {article.category}
                  </span>
                  <span className="meta-tag">{article.readTime}</span>
                </div>
                <h3 className="insight-title">{article.title}</h3>
                <p className="insight-excerpt">{article.excerpt}</p>
              </div>
              <div className="insight-footer depth-z-2">
                <span className="meta-tag">{article.date}</span>
                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() => onOpenArticle(article.id)}
                >
                  <span>Read essay</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </TiltSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
