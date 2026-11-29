import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Lenis smooth scrolling with GSAP ScrollTrigger,
 * headline clip-path reveals, image parallax, metric counters,
 * magnetic pill buttons, and the dark Results backdrop shift.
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
        duration: 1.15,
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

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // 1. Masked Clip-Path Reveals on Display Headlines
      gsap.utils.toArray("[data-reveal-headline]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 3. Subtle Stagger Editorial Reveals
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 4. Parallax Offset on Founder Portrait Media
      gsap.utils.toArray("[data-parallax-media]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 5. Results Metric Counters (trigger once on scroll)
      gsap.utils.toArray("[data-counter-target]").forEach((el) => {
        const targetVal = Number(el.dataset.counterTarget || 0);
        const suffix = el.dataset.counterSuffix || "";
        const decimals = Number(el.dataset.counterDecimals || 0);
        const state = { val: 0 };

        gsap.to(state, {
          val: targetVal,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#results-band",
            start: "top 75%",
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
    });

    // Ensure pinSpacing from #work is respected across all downstream ScrollTriggers and after fonts settle
    ScrollTrigger.sort();
    const refreshId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    let fontCancelled = false;
    document.fonts?.ready.then(() => {
      if (!fontCancelled) ScrollTrigger.refresh();
    });

    // 6. Tactile Magnetic Micro-Shift on Pill CTAs
    const magneticCleanups = [];
    if (!prefersReduced) {
      document.querySelectorAll(".btn-magnetic").forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", {
          duration: 0.35,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(btn, "y", {
          duration: 0.35,
          ease: "power3.out",
        });

        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
          const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          xTo(relX);
          yTo(relY);
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerleave", onLeave);
        magneticCleanups.push(() => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    // Scroll Progress Indicator fallback for browsers without native CSS animation-timeline: scroll()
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
        globalProgressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
      removeScrollProgressFallback = () =>
        window.removeEventListener("scroll", updateProgress);
    }

    return () => {
      removeScrollProgressFallback?.();
      fontCancelled = true;
      window.cancelAnimationFrame(refreshId);
      magneticCleanups.forEach((fn) => fn());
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

    const offset = id === "work" ? 0 : -72;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return { scrollToSection };
}
