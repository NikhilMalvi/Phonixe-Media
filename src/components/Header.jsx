import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/agencyData";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Header({ onNavigate, onModalOpenChange }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sectionElements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean);
    if (!sectionElements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
    onModalOpenChange?.(mobileOpen);
  }, [mobileOpen, onModalOpenChange]);

  const handleLinkClick = (event, targetId) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(targetId);
  };

  return (
    <>
      <header
        className={`site-header${isScrolled ? " is-scrolled" : ""}`}
        id="site-header"
      >
        <div className="container header-inner">
          <a
            href="#home"
            className="brand-logo"
            aria-label="Phonixe Media home"
            onClick={(e) => handleLinkClick(e, "home")}
          >
            <img
              src="/assets/phonixe-logo.png"
              alt="Phonixe Media"
              width={176}
              height={42}
              className="brand-logo-img brand-logo-img--light"
            />
          </a>

          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${
                      activeNav === item.id ? " is-active" : ""
                    }`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              href="#contact"
              className="btn-pill btn-pill--dark btn-pill--sm btn-magnetic header-cta"
              onClick={(e) => handleLinkClick(e, "contact")}
            >
              <span>Book a Strategy Call</span>
              <span className="pill-arrow-dot" aria-hidden="true">
                <ArrowRight size={12} strokeWidth={1.5} />
              </span>
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        className="mobile-drawer"
        id="mobile-drawer"
        aria-label="Mobile Navigation"
        onClose={() => setMobileOpen(false)}
      >
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-top">
            <a
              href="#home"
              className="brand-logo"
              onClick={(e) => handleLinkClick(e, "home")}
            >
              <img
                src="/assets/phonixe-logo.png"
                alt="Phonixe Media"
                width={156}
                height={38}
                className="brand-logo-img brand-logo-img--light"
              />
            </a>
            <button
              type="button"
              className="icon-btn icon-btn--bordered"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={20} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-nav" aria-label="Mobile Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-nav-link"
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <span className="mono-tag">{item.num}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn-pill btn-pill--dark btn-pill--full"
              onClick={(e) => handleLinkClick(e, "contact")}
            >
              <span>Book a Strategy Call</span>
              <span className="pill-dot" aria-hidden="true" />
            </a>
            <div className="mobile-drawer-meta">
              <a href="mailto:hello@phonixemedia.com">hello@phonixemedia.com</a>
              <span>Mumbai · Bengaluru · Global</span>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
