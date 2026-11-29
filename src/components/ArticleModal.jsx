import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export function ArticleModal({ article, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const [displayedArticle, setDisplayedArticle] = useState(article);

  if (article && article !== displayedArticle) {
    setDisplayedArticle(article);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (article && !dialog.open) {
      dialog.showModal();
    } else if (!article && dialog.open) {
      dialog.close();
    }
  }, [article]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="article-dialog"
      id="article-modal"
      aria-labelledby="article-modal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {displayedArticle ? (
        <article className="article-modal-panel">
          <div className="article-modal-header">
            <div className="article-modal-meta">
              <span className="mono-tag accent-gold-ink">
                {displayedArticle.category}
              </span>
              <span className="mono-tag">{displayedArticle.readTime}</span>
            </div>
            <button
              type="button"
              className="icon-btn icon-btn--bordered"
              aria-label="Close article"
              onClick={onClose}
            >
              <X size={18} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>

          <h2 className="article-modal-title" id="article-modal-title">
            {displayedArticle.title}
          </h2>
          <p className="article-modal-date">
            Published {displayedArticle.date} · Phonixe Media Editorial Desk
          </p>

          {displayedArticle.image ? (
            <div className="article-modal-media">
              <img
                src={displayedArticle.image}
                alt={displayedArticle.imageAlt}
                style={{ objectPosition: displayedArticle.imagePosition }}
                fetchPriority="low"
                width={720}
                height={405}
              />
            </div>
          ) : null}

          <div className="article-modal-content">
            {displayedArticle.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="article-modal-footer">
            <p className="article-footer-note">
              Want to apply this system to your channels?
            </p>
            <a
              href="#contact"
              className="btn-pill btn-pill--dark btn-pill--sm"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                onNavigate("contact");
              }}
            >
              Book a Strategy Call
            </a>
          </div>
        </article>
      ) : null}
    </dialog>
  );
}
