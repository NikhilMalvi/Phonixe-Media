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

    // Reveal elements reliably with IntersectionObserver so anchor jumps never leave content hidden
    const revealEls = Array.from(
      document.querySelectorAll("[data-reveal], [data-reveal-headline]")
    );
    let revealObserver = null;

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
        { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
      );

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 1.05) {
          el.classList.add("is-revealed");
        } else {
          revealObserver.observe(el);
        }
      });
    }

    // Also mark any elements above current scroll position as revealed after anchor jumps
    const handleScrollVisibility = () => {
      revealEls.forEach((el) => {
        if (el.classList.contains("is-revealed")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 1.05) {
          el.classList.add("is-revealed");
          revealObserver?.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", handleScrollVisibility, { passive: true });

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
          duration: 1.2,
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

      // 2. Hero Fold 3D Depth Drift (Desktop)
      const heroStage = document.querySelector(".hero-stage-shell");
      const heroCapabilityBar = document.querySelector(".hero-capability-bar");
      if (heroStage) {
        gsap.fromTo(
          heroStage,
          { rotateX: 0, rotateY: 0, y: 0 },
          {
            rotateX: 4,
            rotateY: -5,
            y: -22,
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
      if (heroCapabilityBar) {
        gsap.to(heroCapabilityBar, {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "45% top",
            scrub: 0.75,
            refreshPriority: 3,
          },
        });
      }

      // 3. Services 3D Architecture Alignment Scrub
      const servicesLayout = document.querySelector(".services-layout");
      if (servicesLayout) {
        gsap.fromTo(
          servicesLayout,
          { "--services-scroll-rx": "4.5deg", "--services-scroll-y": "18px" },
          {
            "--services-scroll-rx": "0deg",
            "--services-scroll-y": "0px",
            ease: "none",
            scrollTrigger: {
              trigger: "#services",
              start: "top 88%",
              end: "top 34%",
              scrub: 0.65,
            },
          }
        );
      }

      // 4. Process Glowing Conduit Line & Stacked 3D Testimonial Plates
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
          { y: -18, scale: 0.91, rotateX: 8 },
          {
            y: 14,
            scale: 0.94,
            rotateX: 0,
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
          { y: -10, scale: 0.95, rotateX: 5 },
          {
            y: 7,
            scale: 0.975,
            rotateX: 0,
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

      // 5. About Directors Internal Portrait Parallax
      gsap.utils.toArray(".founder-photo").forEach((img, idx) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.07 },
          {
            yPercent: 5,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".founder-card") || "#about",
              start: "top 90%",
              end: "bottom 15%",
              scrub: 0.75 + idx * 0.1,
            },
          }
        );
      });

      // 6. FAQ 3D Retainer Cube Continuous Scroll Drive
      const faqCubeRig = document.querySelector(".retainer-cube-scroll-rig");
      if (faqCubeRig) {
        gsap.fromTo(
          faqCubeRig,
          { "--faq-scroll-deg": "-24deg" },
          {
            "--faq-scroll-deg": "204deg",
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

      // 7. Contact Inquiry Bezel Convergence
      const inquiryBezel = document.querySelector(".inquiry-bezel");
      if (inquiryBezel) {
        gsap.fromTo(
          inquiryBezel,
          { "--contact-bezel-ry": "-4deg", "--contact-bezel-y": "18px" },
          {
            "--contact-bezel-ry": "0deg",
            "--contact-bezel-y": "0px",
            ease: "none",
            scrollTrigger: {
              trigger: "#contact",
              start: "top 88%",
              end: "top 38%",
              scrub: 0.7,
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
