import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Lenis smooth scrolling, IntersectionObserver-safe editorial
 * reveals, metric counters, and scroll progress indicator.
 */
export function useEditorialChoreography(isModalOpen) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis = null;
    let tickHandler = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);
      tickHandler = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    }

    // Reveal elements reliably across scroll, Lenis, resize, and GSAP pin refreshes
    const revealEls = Array.from(
      document.querySelectorAll("[data-reveal], [data-reveal-headline]")
    );
    let revealObserver = null;

    const handleScrollVisibility = () => {
      const threshold = window.innerHeight * 1.35;
      revealEls.forEach((el) => {
        if (el.classList.contains("is-revealed")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          el.classList.add("is-revealed");
          revealObserver?.unobserve(el);
        }
      });
    };

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "240px 0px 240px 0px", threshold: 0 }
      );

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 1.35) {
          el.classList.add("is-revealed");
        } else {
          revealObserver.observe(el);
        }
      });
    }

    window.addEventListener("scroll", handleScrollVisibility, { passive: true });
    window.addEventListener("scrollend", handleScrollVisibility, {
      passive: true,
    });
    window.addEventListener("resize", handleScrollVisibility, { passive: true });
    ScrollTrigger.addEventListener("refresh", handleScrollVisibility);
    lenis?.on("scroll", handleScrollVisibility);

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // 1. Metric Counters
      gsap.utils.toArray("[data-counter-target]").forEach((el) => {
        const targetVal = Number(el.dataset.counterTarget || 0);
        const suffix = el.dataset.counterSuffix || "";
        const decimals = Number(el.dataset.counterDecimals || 0);
        const state = { val: 0 };

        gsap.to(state, {
          val: targetVal,
          duration: 1.0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#results-band",
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            if (decimals > 0) {
              el.textContent = `${state.val.toFixed(decimals)}${suffix}`;
            } else {
              const rounded = Math.round(state.val);
              el.textContent = `${
                targetVal >= 1000 ? rounded.toLocaleString("en-US") : rounded
              }${suffix}`;
            }
          },
        });
      });

      // 2. Hero Stage Gentle Vertical Drift
      const heroStage = document.querySelector(".hero-stage-shell");
      if (heroStage) {
        gsap.fromTo(
          heroStage,
          { y: 0 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: "#home",
              start: "top top",
              end: "45% top",
              scrub: 0.75,
              refreshPriority: 3,
            },
          }
        );
      }

      // 3. Process Conduit Rail & Calm Stacked Testimonial Plates
      const processConduit = document.getElementById("process-conduit-fill");
      if (processConduit) {
        gsap.fromTo(
          processConduit,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-row-grid",
              start: "top 78%",
              end: "bottom 42%",
              scrub: 0.65,
            },
          }
        );
      }

      const backPlate = document.querySelector(".testimonials-stack-layer--back");
      const midPlate = document.querySelector(".testimonials-stack-layer--mid");
      if (backPlate && midPlate) {
        gsap.fromTo(
          backPlate,
          { y: 4, scale: 0.96 },
          {
            y: 12,
            scale: 0.965,
            ease: "none",
            scrollTrigger: {
              trigger: ".testimonials-deck-wrap",
              start: "top 90%",
              end: "bottom 25%",
              scrub: 0.75,
            },
          }
        );
        gsap.fromTo(
          midPlate,
          { y: 2, scale: 0.98 },
          {
            y: 6,
            scale: 0.982,
            ease: "none",
            scrollTrigger: {
              trigger: ".testimonials-deck-wrap",
              start: "top 90%",
              end: "bottom 25%",
              scrub: 0.75,
            },
          }
        );
      }

      // 4. FAQ 3D Retainer Cube Continuous Scroll Drive
      const faqCubeRig = document.querySelector(".retainer-cube-scroll-rig");
      if (faqCubeRig) {
        gsap.fromTo(
          faqCubeRig,
          { "--faq-scroll-deg": "-18deg" },
          {
            "--faq-scroll-deg": "198deg",
            ease: "none",
            scrollTrigger: {
              trigger: "#faq",
              start: "top 82%",
              end: "bottom 22%",
              scrub: 0.6,
            },
          }
        );
      }
    });

    ScrollTrigger.sort();
    const refreshId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    let fontCancelled = false;
    document.fonts?.ready.then(() => {
      if (!fontCancelled) ScrollTrigger.refresh();
    });

    let removeScrollProgressFallback = null;
    const globalProgressEl = document.getElementById("global-scroll-progress");
    if (
      globalProgressEl &&
      !prefersReduced &&
      typeof CSS !== "undefined" &&
      !CSS.supports("animation-timeline", "scroll()")
    ) {
      const updateProgress = () => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? window.scrollY / scrollable : 0;
        globalProgressEl.style.transform = `scaleX(${Math.min(
          1,
          Math.max(0, pct)
        )})`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
      removeScrollProgressFallback = () =>
        window.removeEventListener("scroll", updateProgress);
    }

    return () => {
      removeScrollProgressFallback?.();
      window.removeEventListener("scroll", handleScrollVisibility);
      window.removeEventListener("scrollend", handleScrollVisibility);
      window.removeEventListener("resize", handleScrollVisibility);
      ScrollTrigger.removeEventListener("refresh", handleScrollVisibility);
      revealObserver?.disconnect();
      fontCancelled = true;
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
      if (tickHandler) gsap.ticker.remove(tickHandler);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isModalOpen]);

  const scrollToSection = useCallback((hrefOrId) => {
    const id = hrefOrId.startsWith("#") ? hrefOrId.slice(1) : hrefOrId;
    const target = document.getElementById(id);
    if (!target) return;

    // Immediately reveal elements inside target section when navigating directly
    target
      .querySelectorAll("[data-reveal], [data-reveal-headline]")
      .forEach((el) => el.classList.add("is-revealed"));

    const offset = id === "work" ? 0 : -72;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return { scrollToSection };
}
