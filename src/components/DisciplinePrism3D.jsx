import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const DISCIPLINE_THEMES = {
  "social-media-management": {
    color: 0xe6be64,
    rimColor: 0x3dd6a4,
    label: "Gold engine",
    fallbackBg: "linear-gradient(135deg, #e6be64 0%, #8c6419 100%)",
  },
  "content-strategy": {
    color: 0x3dd6a4,
    rimColor: 0x6ea8fe,
    label: "Emerald blueprint",
    fallbackBg: "linear-gradient(135deg, #3dd6a4 0%, #15664b 100%)",
  },
  "personal-branding": {
    color: 0x6ea8fe,
    rimColor: 0xe6be64,
    label: "Sapphire thesis",
    fallbackBg: "linear-gradient(135deg, #6ea8fe 0%, #24488a 100%)",
  },
  "meta-ads": {
    color: 0xe58f65,
    rimColor: 0xe6be64,
    label: "Copper velocity",
    fallbackBg: "linear-gradient(135deg, #e58f65 0%, #8f3e1d 100%)",
  },
};

const DARK_BG = new THREE.Color(0x080a10);
const LIGHT_BG = new THREE.Color(0xefeae0);
const DARK_WIRE = new THREE.Color(0xf5f2eb);
const LIGHT_WIRE = new THREE.Color(0x11131a);

/**
 * Interactive 3D faceted discipline sculpture inside Services that dynamically
 * morphs color, lighting, rotational target, and Dark <-> Light studio atmosphere.
 */
export function DisciplinePrism3D({ theme = "dark", serviceId }) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);
  const themeTargetRef = useRef(theme === "light" ? 1 : 0);
  const stateRef = useRef({
    coreMat: null,
    ringMat: null,
    keyLight: null,
    targetAngle: 0,
  });

  const disciplineTheme =
    DISCIPLINE_THEMES[serviceId] ||
    DISCIPLINE_THEMES["social-media-management"];

  useEffect(() => {
    themeTargetRef.current = theme === "light" ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const s = stateRef.current;
    if (!s.coreMat || !s.ringMat || !s.keyLight) return;
    s.coreMat.color.setHex(disciplineTheme.color);
    s.ringMat.color.setHex(disciplineTheme.rimColor);
    s.keyLight.color.setHex(disciplineTheme.color);
    s.targetAngle += Math.PI * 0.5;
  }, [disciplineTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "default",
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const canvas = renderer.domElement;
    container.innerHTML = "";
    container.appendChild(canvas);

    const width = Math.max(160, container.clientWidth);
    const height = Math.max(160, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const bgColor = DARK_BG.clone();
    scene.background = bgColor;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0, 0.15, 4.4);

    const ambient = new THREE.HemisphereLight(0xf5f2eb, 0x131724, 1.0);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(disciplineTheme.color, 3.2);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.0);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    const coreGeo = new THREE.IcosahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: disciplineTheme.color,
      metalness: 0.78,
      roughness: 0.16,
      clearcoat: 0.7,
      clearcoatRoughness: 0.1,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.16, 0);
    const wireMat = new THREE.MeshBasicMaterial({
      color: DARK_WIRE.clone(),
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireMesh);

    const ringGeo = new THREE.TorusGeometry(1.42, 0.02, 16, 84);
    const ringMat = new THREE.MeshStandardMaterial({
      color: disciplineTheme.rimColor,
      metalness: 0.9,
      roughness: 0.18,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.set(Math.PI * 0.36, 0.4, 0);
    scene.add(ringMesh);

    stateRef.current.coreMat = coreMat;
    stateRef.current.ringMat = ringMat;
    stateRef.current.keyLight = keyLight;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const handleMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const handleLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener("pointermove", handleMove);
    container.addEventListener("pointerleave", handleLeave);

    const handleContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(160, container.clientWidth);
      const h = Math.max(160, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    let rafId = 0;
    let currentAngle = 0;
    let themeBlend = themeTargetRef.current;
    let scrollSpin = 0.5;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const targetBlend = themeTargetRef.current;
      themeBlend += (targetBlend - themeBlend) * (prefersReduced ? 1 : 0.08);
      bgColor.copy(DARK_BG).lerp(LIGHT_BG, themeBlend);
      wireMat.color.copy(DARK_WIRE).lerp(LIGHT_WIRE, themeBlend);
      wireMat.opacity = 0.16 + themeBlend * 0.06;
      ambient.intensity = 1.0 + themeBlend * 0.5;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const targetScroll = prefersReduced
        ? 0.5
        : Math.min(1.3, Math.max(-0.3, (vh - rect.top) / (vh + rect.height)));
      scrollSpin += (targetScroll - scrollSpin) * 0.08;

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      currentAngle += (stateRef.current.targetAngle - currentAngle) * 0.08;

      const spin = prefersReduced ? 0 : t * 0.45;
      const clampedMid = Math.max(0, Math.min(1, scrollSpin));
      camera.position.z = 4.4 - Math.sin(clampedMid * Math.PI) * 0.34;

      coreMesh.rotation.set(
        0.3 +
          pointer.y * 0.35 +
          (scrollSpin - 0.5) * 0.78 +
          (prefersReduced ? 0 : Math.sin(t * 0.6) * 0.12),
        spin + currentAngle + pointer.x * 0.45 + scrollSpin * 1.9,
        0.15 + (scrollSpin - 0.5) * 0.24
      );
      wireMesh.scale.setScalar(1 + Math.sin(clampedMid * Math.PI) * 0.065);
      wireMesh.rotation.set(
        -coreMesh.rotation.x * 0.55,
        -spin * 0.65 - scrollSpin * 1.15,
        0
      );
      ringMesh.rotation.set(
        Math.PI * 0.36 + (scrollSpin - 0.5) * 0.5,
        0.4 + pointer.x * 0.22,
        prefersReduced ? 0 : t * 0.32 + scrollSpin * 1.25
      );

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
      canvas.removeEventListener("webglcontextlost", handleContextLost);

      coreGeo.dispose();
      wireGeo.dispose();
      ringGeo.dispose();
      coreMat.dispose();
      wireMat.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="prism-stage-box">
      {fallback ? (
        <div className="prism-stage-fallback">
          <div
            className="prism-fallback-gem"
            style={{ background: disciplineTheme.fallbackBg }}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div
          ref={containerRef}
          className="prism-stage-canvas"
          role="img"
          aria-label={`Interactive 3D geometric prism representing ${disciplineTheme.label}`}
        />
      )}
      <span className="prism-stage-label">{disciplineTheme.label} · 3D</span>
    </div>
  );
}
