import { ArrowUp } from "lucide-react";
import { NAV_ITEMS } from "../data/agencyData";

export function Footer({ onNavigate }) {
  const handleLink = (event, targetId) => {
    event.preventDefault();
    onNavigate(targetId);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <a
            href="#home"
            className="brand-logo"
            aria-label="Phonixe Media home"
            onClick={(e) => handleLink(e, "home")}
          >
            <img
              src="/assets/phonixe-logo.png"
              alt="Phonixe Media"
              width={160}
              height={36}
              className="brand-logo-img"
            />
          </a>
          <p className="footer-tagline">
            Results-driven social media strategy, founder positioning, and Meta
            acquisition for ambitious brands
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <p className="meta-tag footer-heading">Navigation</p>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLink(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="meta-tag footer-heading">Direct channels</p>
            <ul className="footer-links">
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLink(e, "contact")}
                >
                  Book strategy call
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919820471290?text=Hello%20Phonixe%20Media%2C%20I%20would%20like%20to%20discuss%20a%20mandate."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp (+91 98204 71290)
                </a>
              </li>
              <li>
                <a href="mailto:hello@phonixemedia.com">
                  hello@phonixemedia.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="meta-tag footer-heading">Socials</p>
            <ul className="footer-links">
              <li>
                <a
                  href="https://instagram.com/phonixemedia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram · @phonixemedia
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/phonixemedia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn · Phonixe Media
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer-watermark" aria-hidden="true">
          PHONIXE MEDIA
        </p>

        <div className="footer-bottom">
          <p>© 2026 Phonixe Media. All rights reserved.</p>
          <a
            href="#home"
            className="back-to-top"
            onClick={(e) => handleLink(e, "home")}
          >
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
