import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw } from "lucide-react";
import { PHOENIX_SHAPES } from "../data/phoenixEmblemData";

function createStudioEnvTexture() {
  const width = 256;
  const height = 128;
  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y += 1) {
    const v = y / (height - 1);
    for (let x = 0; x < width; x += 1) {
      const u = x / (width - 1);
      const idx = (y * width + x) * 4;

      let r = 34 + v * 28;
      let g = 34 + v * 28;
      let b = 42 + v * 32;

      const frontSoftbox =
        Math.exp(-Math.pow((v - 0.66) / 0.2, 2)) *
        Math.exp(-Math.pow((u - 0.5) / 0.24, 2));

      const rightSoftbox =
        Math.exp(-Math.pow((v - 0.54) / 0.16, 2)) *
        Math.exp(-Math.pow((u - 0.22) / 0.12, 2));

      const leftEmeraldRim =
        Math.exp(-Math.pow((v - 0.55) / 0.16, 2)) *
        Math.exp(-Math.pow((u - 0.8) / 0.11, 2));

      const floorBounce =
        Math.exp(-Math.pow((v - 0.22) / 0.14, 2)) *
        Math.exp(-Math.pow((u - 0.5) / 0.34, 2));

      r += frontSoftbox * 238 + rightSoftbox * 226 + leftEmeraldRim * 82 + floorBounce * 90;
      g += frontSoftbox * 214 + rightSoftbox * 190 + leftEmeraldRim * 190 + floorBounce * 80;
      b += frontSoftbox * 168 + rightSoftbox * 124 + leftEmeraldRim * 175 + floorBounce * 58;

      data[idx] = Math.min(255, Math.round(r));
      data[idx + 1] = Math.min(255, Math.round(g));
      data[idx + 2] = Math.min(255, Math.round(b));
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createParticleTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(244, 214, 138, 0.95)");
  grad.addColorStop(0.45, "rgba(224, 184, 90, 0.35)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function toOrientedVectors(pts, expectClockwise) {
  const vecs = pts.map(([x, y]) => new THREE.Vector2(x, y));
  if (THREE.ShapeUtils.isClockWise(vecs) !== expectClockwise) {
    vecs.reverse();
  }
  return vecs;
}

function createPhoenixShape(part) {
  const shape = new THREE.Shape();
  shape.setFromPoints(toOrientedVectors(part.outer, false));

  part.holes.forEach((holePts) => {
    const holePath = new THREE.Path();
    holePath.setFromPoints(toOrientedVectors(holePts, true));
    shape.holes.push(holePath);
  });

  return shape;
}

const FINISH_PRESETS = {
  brass: {
    label: "Champagne brass",
    shortLabel: "Brass",
    coreColor: 0xf2cd72,
    coreEmissive: 0x261a04,
    coreMetalness: 0.9,
    coreRoughness: 0.17,
    crestColor: 0xffe6a6,
    crestEmissive: 0x332408,
    chassisColor: 0x2d2212,
    ringColor: 0xe6be64,
    gemColor: 0x3dd6a4,
  },
  emerald: {
    label: "Emerald jade",
    shortLabel: "Emerald",
    coreColor: 0x289a78,
    coreEmissive: 0x062119,
    coreMetalness: 0.86,
    coreRoughness: 0.18,
    crestColor: 0xe6be64,
    crestEmissive: 0x2a1d06,
    chassisColor: 0x10211c,
    ringColor: 0x3dd6a4,
    gemColor: 0xe6be64,
  },
  obsidian: {
    label: "Obsidian steel",
    shortLabel: "Obsidian",
    coreColor: 0x4b5368,
    coreEmissive: 0x0b0f18,
    coreMetalness: 0.92,
    coreRoughness: 0.18,
    crestColor: 0x6ea8fe,
    crestEmissive: 0x122038,
    chassisColor: 0x12151f,
    ringColor: 0x6ea8fe,
    gemColor: 0xe58f65,
  },
};

const DARK_BG = new THREE.Color(0x080a10);
const LIGHT_BG = new THREE.Color(0xefeae0);
const DARK_PLINTH = new THREE.Color(0x141720);
const LIGHT_PLINTH = new THREE.Color(0xe3dccb);
const DARK_RING_SEC = new THREE.Color(0x2d3548);
const LIGHT_RING_SEC = new THREE.Color(0x8a8374);

export function Phoenix3DStage({ theme = "dark" }) {
  const containerRef = useRef(null);
  const [finish, setFinish] = useState("brass");
  const [hasUserDragged, setHasUserDragged] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [fallbackTilt, setFallbackTilt] = useState({ x: 0, y: 0 });

  const themeTargetRef = useRef(theme === "light" ? 1 : 0);
  const materialsRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    yawOffset: 0,
    pitchOffset: 0,
    targetYawOffset: 0,
    targetPitchOffset: 0,
  });

  useEffect(() => {
    themeTargetRef.current = theme === "light" ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;
    const preset = FINISH_PRESETS[finish];
    mats.coreMat.color.setHex(preset.coreColor);
    mats.coreMat.emissive.setHex(preset.coreEmissive);
    mats.coreMat.metalness = preset.coreMetalness;
    mats.coreMat.roughness = preset.coreRoughness;
    mats.crestMat.color.setHex(preset.crestColor);
    mats.crestMat.emissive.setHex(preset.crestEmissive);
    mats.chassisMat.color.setHex(preset.chassisColor);
    mats.ringPrimaryMat.color.setHex(preset.ringColor);
    mats.gemMat.color.setHex(preset.gemColor);
  }, [finish]);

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
      setFallbackMode(true);
      return undefined;
    }

    const canvas = renderer.domElement;
    container.innerHTML = "";
    container.appendChild(canvas);

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(280, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    const scene = new THREE.Scene();
    const bgColor = DARK_BG.clone();
    const fogColor = DARK_BG.clone();
    scene.background = bgColor;
    const fog = new THREE.FogExp2(fogColor.getHex(), 0.058);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 60);
    camera.position.set(0, 0.44, 7.0);

    const envTexture = createStudioEnvTexture();
    scene.environment = envTexture;
    if ("environmentIntensity" in scene) {
      scene.environmentIntensity = 1.4;
    }

    const frontKey = new THREE.DirectionalLight(0xfff1d0, 2.95);
    frontKey.position.set(2.4, 4.4, 6.2);
    scene.add(frontKey);

    const leftFrontFill = new THREE.DirectionalLight(0xffe09e, 1.75);
    leftFrontFill.position.set(-3.2, 1.6, 5.2);
    scene.add(leftFrontFill);

    const emeraldRim = new THREE.DirectionalLight(0x4de8b4, 1.6);
    emeraldRim.position.set(-4.6, 2.2, -3.2);
    scene.add(emeraldRim);

    const sapphireRim = new THREE.DirectionalLight(0x6ea8fe, 1.45);
    sapphireRim.position.set(4.4, -1.0, -3.6);
    scene.add(sapphireRim);

    const ambientGlow = new THREE.HemisphereLight(0xf6e6be, 0x162229, 0.9);
    scene.add(ambientGlow);

    const initialPreset = FINISH_PRESETS.brass;
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: initialPreset.coreColor,
      emissive: initialPreset.coreEmissive,
      emissiveIntensity: 0.42,
      metalness: initialPreset.coreMetalness,
      roughness: initialPreset.coreRoughness,
      clearcoat: 0.4,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.5,
    });

    const crestMat = new THREE.MeshPhysicalMaterial({
      color: initialPreset.crestColor,
      emissive: initialPreset.crestEmissive,
      emissiveIntensity: 0.42,
      metalness: 0.96,
      roughness: 0.12,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.6,
    });

    const chassisMat = new THREE.MeshStandardMaterial({
      color: initialPreset.chassisColor,
      metalness: 0.85,
      roughness: 0.32,
      envMapIntensity: 1.0,
    });

    const ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: initialPreset.ringColor,
      metalness: 0.92,
      roughness: 0.2,
      envMapIntensity: 1.35,
    });

    const ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: DARK_RING_SEC.clone(),
      metalness: 0.82,
      roughness: 0.28,
      envMapIntensity: 1.15,
    });

    const gemMat = new THREE.MeshPhysicalMaterial({
      color: initialPreset.gemColor,
      metalness: 0.25,
      roughness: 0.1,
      clearcoat: 1.0,
      reflectivity: 0.95,
      envMapIntensity: 1.7,
    });

    const plinthMat = new THREE.MeshStandardMaterial({
      color: DARK_PLINTH.clone(),
      metalness: 0.38,
      roughness: 0.58,
      envMapIntensity: 0.9,
    });

    materialsRef.current = {
      coreMat,
      crestMat,
      chassisMat,
      ringPrimaryMat,
      gemMat,
    };

    const disposableGeometries = [];

    const sculptureRoot = new THREE.Group();
    sculptureRoot.position.y = 0.24;
    scene.add(sculptureRoot);

    const phoenixGroup = new THREE.Group();
    sculptureRoot.add(phoenixGroup);

    const wingPieces = [];
    let leftIdx = 0;
    let rightIdx = 0;

    PHOENIX_SHAPES.forEach((part) => {
      const shape = createPhoenixShape(part);

      const chassisGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.036,
        bevelThickness: 0.022,
        curveSegments: 24,
      });
      chassisGeo.translate(0, 0, -0.09);

      const coreGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelSegments: 5,
        steps: 1,
        bevelSize: 0.022,
        bevelThickness: 0.052,
        curveSegments: 28,
      });
      coreGeo.translate(0, 0, -0.06);

      const crestGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.04,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.008,
        bevelThickness: 0.034,
        curveSegments: 24,
      });
      crestGeo.translate(0, 0, 0.09);

      disposableGeometries.push(chassisGeo, coreGeo, crestGeo);

      const pieceGroup = new THREE.Group();
      pieceGroup.add(new THREE.Mesh(chassisGeo, chassisMat));
      pieceGroup.add(new THREE.Mesh(coreGeo, coreMat));
      pieceGroup.add(new THREE.Mesh(crestGeo, crestMat));

      if (part.role === "left-wing") {
        leftIdx += 1;
        pieceGroup.position.z = -0.045 * leftIdx;
        pieceGroup.rotation.y = -0.09 * leftIdx;
        wingPieces.push({ group: pieceGroup, side: -1, order: leftIdx });
      } else if (part.role === "right-wing") {
        rightIdx += 1;
        pieceGroup.position.z = -0.045 * rightIdx;
        pieceGroup.rotation.y = 0.09 * rightIdx;
        wingPieces.push({ group: pieceGroup, side: 1, order: rightIdx });
      } else {
        pieceGroup.position.z = 0.06;
      }

      phoenixGroup.add(pieceGroup);
    });

    const outerRingGeo = new THREE.TorusGeometry(2.08, 0.018, 20, 128);
    const outerRing = new THREE.Mesh(outerRingGeo, ringPrimaryMat);
    outerRing.rotation.set(Math.PI * 0.38, -0.28, 0);
    sculptureRoot.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.78, 0.014, 16, 112);
    const innerRing = new THREE.Mesh(innerRingGeo, ringSecondaryMat);
    innerRing.rotation.set(-Math.PI * 0.32, 0.42, 0);
    sculptureRoot.add(innerRing);

    const gemGeo = new THREE.OctahedronGeometry(0.11, 0);
    const tickGeo = new THREE.BoxGeometry(0.025, 0.075, 0.025);
    disposableGeometries.push(outerRingGeo, innerRingGeo, gemGeo, tickGeo);

    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * Math.PI * 2;
      if (i % 4 === 0) {
        const gem = new THREE.Mesh(gemGeo, gemMat);
        gem.position.set(Math.cos(angle) * 2.08, Math.sin(angle) * 2.08, 0);
        gem.rotation.set(angle, angle * 0.5, 0);
        outerRing.add(gem);
      } else {
        const tick = new THREE.Mesh(tickGeo, ringPrimaryMat);
        tick.position.set(Math.cos(angle) * 2.08, Math.sin(angle) * 2.08, 0);
        tick.rotation.z = angle + Math.PI / 2;
        outerRing.add(tick);
      }
    }

    const plinthGroup = new THREE.Group();
    plinthGroup.position.y = -1.66;
    scene.add(plinthGroup);

    const plinthBaseGeo = new THREE.CylinderGeometry(1.42, 1.56, 0.24, 64);
    const plinthCollarGeo = new THREE.TorusGeometry(1.42, 0.016, 14, 96);
    const plinthCapGeo = new THREE.CylinderGeometry(1.16, 1.24, 0.1, 64);

    disposableGeometries.push(plinthBaseGeo, plinthCollarGeo, plinthCapGeo);

    plinthGroup.add(new THREE.Mesh(plinthBaseGeo, plinthMat));

    const plinthCollar = new THREE.Mesh(plinthCollarGeo, ringPrimaryMat);
    plinthCollar.rotation.x = Math.PI / 2;
    plinthCollar.position.y = 0.12;
    plinthGroup.add(plinthCollar);

    const plinthCap = new THREE.Mesh(plinthCapGeo, plinthMat);
    plinthCap.position.y = 0.17;
    plinthGroup.add(plinthCap);

    // Cross-fading Dark & Light Floor Grids
    const darkGrid = new THREE.GridHelper(18, 28, 0x2f3b52, 0x161a26);
    darkGrid.position.y = -1.8;
    darkGrid.material.transparent = true;
    darkGrid.material.opacity = 1;
    scene.add(darkGrid);

    const lightGrid = new THREE.GridHelper(18, 28, 0xbab19b, 0xdad2bf);
    lightGrid.position.y = -1.799;
    lightGrid.material.transparent = true;
    lightGrid.material.opacity = 0;
    scene.add(lightGrid);

    const particleCount = 56;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 6.4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.6;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    disposableGeometries.push(particleGeo);

    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      map: particleTex,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const hoverTarget = { x: 0, y: 0 };
    const hoverCurrent = { x: 0, y: 0 };

    const handlePointerDown = (e) => {
      dragStateRef.current.active = true;
      dragStateRef.current.startX = e.clientX;
      dragStateRef.current.startY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      hoverTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      hoverTarget.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragStateRef.current.active) {
        const dx = e.clientX - dragStateRef.current.startX;
        const dy = e.clientY - dragStateRef.current.startY;
        dragStateRef.current.startX = e.clientX;
        dragStateRef.current.startY = e.clientY;
        dragStateRef.current.targetYawOffset += dx * 0.008;
        dragStateRef.current.targetPitchOffset = Math.max(
          -0.45,
          Math.min(0.45, dragStateRef.current.targetPitchOffset + dy * 0.005)
        );
        if (Math.abs(dragStateRef.current.targetYawOffset) > 0.04) {
          setHasUserDragged(true);
        }
      }
    };

    const handlePointerUp = () => {
      dragStateRef.current.active = false;
    };

    const handlePointerLeave = () => {
      dragStateRef.current.active = false;
      hoverTarget.x = 0;
      hoverTarget.y = 0;
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    const handleContextLost = (e) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    const handleResize = () => {
      const w = Math.max(280, container.clientWidth);
      const h = Math.max(280, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    let rafId = 0;
    let themeBlend = themeTargetRef.current;
    let scrollFactor = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      // Smooth Scroll-Driven 3D Parallax & Wing Expansion
      const targetScroll = prefersReduced
        ? 0
        : Math.min(
            1.2,
            Math.max(0, window.scrollY / Math.max(520, window.innerHeight * 0.85))
          );
      scrollFactor += (targetScroll - scrollFactor) * 0.08;

      // Smooth Dark <-> Light 3D Atmosphere Interpolation
      const targetBlend = themeTargetRef.current;
      themeBlend += (targetBlend - themeBlend) * (prefersReduced ? 1 : 0.08);

      bgColor.copy(DARK_BG).lerp(LIGHT_BG, themeBlend);
      fog.color.copy(bgColor);
      plinthMat.color.copy(DARK_PLINTH).lerp(LIGHT_PLINTH, themeBlend);
      ringSecondaryMat.color
        .copy(DARK_RING_SEC)
        .lerp(LIGHT_RING_SEC, themeBlend);
      darkGrid.material.opacity = 1 - themeBlend;
      lightGrid.material.opacity = themeBlend;
      darkGrid.position.z = scrollFactor * 0.85;
      lightGrid.position.z = scrollFactor * 0.85;
      particleMat.opacity = 0.5 * (1 - themeBlend * 0.65);
      ambientGlow.intensity = 0.9 + themeBlend * 0.5;

      hoverCurrent.x += (hoverTarget.x - hoverCurrent.x) * 0.07;
      hoverCurrent.y += (hoverTarget.y - hoverCurrent.y) * 0.07;

      const ds = dragStateRef.current;
      ds.yawOffset += (ds.targetYawOffset - ds.yawOffset) * 0.09;
      ds.pitchOffset += (ds.targetPitchOffset - ds.pitchOffset) * 0.09;

      const idleFloat = prefersReduced ? 0 : Math.sin(elapsed * 0.9) * 0.055;
      const idleYaw = prefersReduced ? 0 : Math.sin(elapsed * 0.5) * 0.14;

      camera.position.set(
        scrollFactor * 0.42,
        0.44 - scrollFactor * 0.26,
        7.0 - scrollFactor * 0.82
      );

      phoenixGroup.position.y = idleFloat + scrollFactor * 0.16;
      phoenixGroup.rotation.set(
        0.08 + hoverCurrent.y * 0.12 + ds.pitchOffset + scrollFactor * 0.14,
        -0.18 + hoverCurrent.x * 0.22 + idleYaw + ds.yawOffset + scrollFactor * 0.62,
        scrollFactor * -0.05
      );

      if (!prefersReduced) {
        const wingWave = Math.sin(elapsed * 1.15) * 0.022;
        for (let i = 0; i < wingPieces.length; i += 1) {
          const wp = wingPieces[i];
          wp.group.rotation.y =
            wp.side *
            (0.09 * wp.order +
              scrollFactor * 0.13 * wp.order +
              wingWave * (1 + wp.order * 0.15));
        }

        outerRing.rotation.x = Math.PI * 0.38 - scrollFactor * 0.3;
        outerRing.rotation.z = elapsed * 0.14 + scrollFactor * 1.05;
        innerRing.rotation.z = -elapsed * 0.18 - scrollFactor * 1.38;
        particles.rotation.y = elapsed * 0.03 + scrollFactor * 0.4;
      }

      camera.lookAt(0, -0.08 + scrollFactor * 0.06, 0);
      renderer.render(scene, camera);
    };
    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("webglcontextlost", handleContextLost);

      disposableGeometries.forEach((g) => g.dispose());
      envTexture.dispose();
      particleTex?.dispose();
      coreMat.dispose();
      crestMat.dispose();
      chassisMat.dispose();
      ringPrimaryMat.dispose();
      ringSecondaryMat.dispose();
      gemMat.dispose();
      plinthMat.dispose();
      particleMat.dispose();
      darkGrid.dispose();
      lightGrid.dispose();
      renderer.dispose();
    };
  }, []);

  const handleResetAngle = () => {
    dragStateRef.current.targetYawOffset = 0;
    dragStateRef.current.targetPitchOffset = 0;
    setHasUserDragged(false);
  };

  const handleFallbackMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setFallbackTilt({ x: -ny * 8, y: nx * 10 });
  };

  return (
    <div className="hero-stage-shell">
      {fallbackMode ? (
        <div
          className="hero-stage-fallback"
          onPointerMove={handleFallbackMove}
          onPointerLeave={() => setFallbackTilt({ x: 0, y: 0 })}
        >
          <div className="fallback-plinth-grid" aria-hidden="true" />
          <div
            className="fallback-ring fallback-ring--outer"
            aria-hidden="true"
          />
          <div className="fallback-ring" aria-hidden="true" />
          <img
            src="/assets/phonixe-icon.png"
            alt="Phonixe Media 3D emblem"
            className="fallback-emblem"
            style={{
              transform: `rotateX(${fallbackTilt.x}deg) rotateY(${fallbackTilt.y}deg) translateZ(36px)`,
            }}
          />
        </div>
      ) : (
        <div
          ref={containerRef}
          className="hero-stage-canvas"
          role="img"
          aria-label="Interactive 3D sculpted gold Phoenix emblem on a studio pedestal"
        />
      )}

      <div className="hero-stage-hud">
        <span className="hero-stage-badge">
          <span className="hero-stage-badge-full">
            {fallbackMode ? "Studio emblem" : "Interactive 3D · Drag to orbit"}
          </span>
          <span className="hero-stage-badge-compact">
            {fallbackMode ? "3D Crest" : "Drag"}
          </span>
        </span>

        {!fallbackMode ? (
          <div className="hero-stage-controls" role="group" aria-label="Sculpture finish">
            {Object.entries(FINISH_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                className={`stage-mode-btn${finish === key ? " is-active" : ""}`}
                onClick={() => setFinish(key)}
              >
                <span className="stage-mode-full">{preset.label}</span>
                <span className="stage-mode-compact">{preset.shortLabel}</span>
              </button>
            ))}
            {hasUserDragged ? (
              <button
                type="button"
                className="stage-mode-btn"
                aria-label="Reset 3D camera angle"
                onClick={handleResetAngle}
              >
                <RotateCcw size={13} strokeWidth={1.5} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
