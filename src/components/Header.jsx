import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS } from "../data/agencyData";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Header({
  theme = "dark",
  onToggleTheme,
  onNavigate,
  onModalOpenChange,
}) {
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

  const isLight = theme === "light";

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
              width={160}
              height={36}
              className="brand-logo-img"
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
            <button
              type="button"
              className="theme-toggle-btn"
              aria-label={
                isLight ? "Switch to Obsidian dark mode" : "Switch to Daylight light mode"
              }
              aria-pressed={isLight}
              onClick={onToggleTheme}
            >
              {isLight ? (
                <Moon size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span className="theme-toggle-label">
                {isLight ? "Obsidian" : "Daylight"}
              </span>
            </button>

            <a
              href="#contact"
              className="btn btn--primary btn--sm header-cta"
              onClick={(e) => handleLinkClick(e, "contact")}
            >
              <span>Book a strategy call</span>
              <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        className="mobile-drawer surface-stone"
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
                width={150}
                height={34}
                className="brand-logo-img"
              />
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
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
                <span className="meta-tag">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn btn--primary btn--full"
              onClick={(e) => handleLinkClick(e, "contact")}
            >
              <span>Book a strategy call</span>
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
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
