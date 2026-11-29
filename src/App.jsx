import { useCallback, useEffect, useRef, useState } from "react";
import { CASE_STUDIES, INSIGHTS, SERVICES } from "./data/agencyData";
import { useEditorialChoreography } from "./hooks/useEditorialChoreography";
import { PhoenixSculptureCanvas } from "./components/PhoenixSculptureCanvas";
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

  const isModalOpen =
    mobileMenuOpen || Boolean(activeCaseId) || Boolean(activeArticleId);
  const { scrollToSection } = useEditorialChoreography(isModalOpen);

  const nameInputRef = useRef(null);
  const focusTimerRef = useRef(null);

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

      {/* Global Top Scroll Progress Indicator (Modern Web Guidance scroll-progress-indicator) */}
      <div
        className="scroll-progress-bar"
        id="global-scroll-progress"
        aria-hidden="true"
      />

      {/* Fixed Studio Cyclorama Spotlight + Three.js Hero Emblem + Film Grain */}
      <div className="studio-backdrop" aria-hidden="true" />
      <PhoenixSculptureCanvas />
      <div className="studio-grain" aria-hidden="true" />

      <Header
        onNavigate={scrollToSection}
        onModalOpenChange={setMobileMenuOpen}
      />

      <main id="main-content">
        <HomeSection onNavigate={scrollToSection} />

        <WorkSection
          onOpenCase={setActiveCaseId}
          onNavigate={scrollToSection}
        />

        <ServicesSection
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
