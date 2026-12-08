import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASE_STUDIES, INSIGHTS, SERVICES } from "./data/agencyData";
import { useEditorialChoreography } from "./hooks/useEditorialChoreography";
import { Header } from "./components/Header";
import { HomeSection } from "./components/HomeSection";
import { WorkSection } from "./components/WorkSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProcessSection } from "./components/ProcessSection";
import { AboutSection } from "./components/AboutSection";
import { InsightsSection } from "./components/InsightsSection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { CaseStudyDrawer } from "./components/CaseStudyDrawer";
import { ArticleModal } from "./components/ArticleModal";

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState(SERVICES[0].id);
  const [selectedService, setSelectedService] = useState("");
  const [activeCaseId, setActiveCaseId] = useState(null);
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll-driven Dark -> Light illumination polarity with manual Header override
  const [theme, setTheme] = useState("dark");
  const [themeLocked, setThemeLocked] = useState(false);

  const isModalOpen =
    mobileMenuOpen || Boolean(activeCaseId) || Boolean(activeArticleId);
  const { scrollToSection } = useEditorialChoreography(isModalOpen);

  const nameInputRef = useRef(null);
  const focusTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const getNaturalScrollTheme = useCallback(() => {
    if (window.scrollY <= 60) return "dark";
    const processEl = document.getElementById("process-band");
    if (!processEl) return "dark";
    const insightsEl = document.getElementById("insights");
    const enterLightThreshold = window.innerHeight * 0.52;
    const returnDarkThreshold = window.innerHeight * 0.22;
    const processTop = processEl.getBoundingClientRect().top;
    const insightsTop = insightsEl
      ? insightsEl.getBoundingClientRect().top
      : Number.POSITIVE_INFINITY;
    const inLightBand =
      processTop <= enterLightThreshold && insightsTop > returnDarkThreshold;
    return inLightBand ? "light" : "dark";
  }, []);

  useEffect(() => {
    if (themeLocked) return undefined;

    const evaluateScrollPolarity = () => {
      setTheme(getNaturalScrollTheme());
    };

    evaluateScrollPolarity();
    window.addEventListener("scroll", evaluateScrollPolarity, { passive: true });
    window.addEventListener("scrollend", evaluateScrollPolarity, {
      passive: true,
    });
    window.addEventListener("resize", evaluateScrollPolarity, { passive: true });
    ScrollTrigger.addEventListener("refresh", evaluateScrollPolarity);
    return () => {
      window.removeEventListener("scroll", evaluateScrollPolarity);
      window.removeEventListener("scrollend", evaluateScrollPolarity);
      window.removeEventListener("resize", evaluateScrollPolarity);
      ScrollTrigger.removeEventListener("refresh", evaluateScrollPolarity);
    };
  }, [themeLocked, getNaturalScrollTheme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      const natural = getNaturalScrollTheme();
      setThemeLocked(next !== natural);
      return next;
    });
  }, [getNaturalScrollTheme]);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    };
  }, []);

  const activeCase = activeCaseId
    ? CASE_STUDIES.find((study) => study.id === activeCaseId) || null
    : null;

  const activeArticle = activeArticleId
    ? INSIGHTS.find((article) => article.id === activeArticleId) || null
    : null;

  const handleInquireService = useCallback((serviceName) => {
    setSelectedService(serviceName);
    if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    focusTimerRef.current = setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 600);
  }, []);

  const handleCloseCase = useCallback(() => setActiveCaseId(null), []);
  const handleCloseArticle = useCallback(() => setActiveArticleId(null), []);

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("main-content");
        }}
      >
        Skip to main content
      </a>

      <div
        className="scroll-progress-bar"
        id="global-scroll-progress"
        aria-hidden="true"
      />

      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={scrollToSection}
        onModalOpenChange={setMobileMenuOpen}
      />

      <main id="main-content">
        <HomeSection theme={theme} onNavigate={scrollToSection} />

        <WorkSection
          onOpenCase={setActiveCaseId}
          onNavigate={scrollToSection}
        />

        <ServicesSection
          theme={theme}
          activeServiceId={activeServiceId}
          onSelectService={setActiveServiceId}
          onInquireService={handleInquireService}
          onNavigate={scrollToSection}
        />

        <ProcessSection />

        <AboutSection />

        <InsightsSection onOpenArticle={setActiveArticleId} />

        <FaqSection onNavigate={scrollToSection} />

        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onNavigate={scrollToSection} />

      <CaseStudyDrawer
        study={activeCase}
        onClose={handleCloseCase}
        onNavigate={scrollToSection}
      />
      <ArticleModal
        article={activeArticle}
        onClose={handleCloseArticle}
        onNavigate={scrollToSection}
      />
    </>
  );
}
