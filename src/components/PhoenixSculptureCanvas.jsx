import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PHOENIX_SHAPES } from "../data/phoenixEmblemData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Generates a soft circular radial alpha texture on an offscreen canvas
 * for the studio contact shadow and floating micro-particles.
 */
function createRadialTexture(innerColor, outerColor) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.55, outerColor);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Converts a [x, y] polygon list into an oriented Vector2 loop for Three.js Shape.
 */
function toOrientedVectors(pts, expectClockwise) {
  const vecs = pts.map(([x, y]) => new THREE.Vector2(x, y));
  if (THREE.ShapeUtils.isClockWise(vecs) !== expectClockwise) {
    vecs.reverse();
  }
  return vecs;
}

/**
 * Builds an extruded 3D Three.js Shape from traced phoenix emblem contours.
 */
function createPhoenixShape(part) {
  const shape = new THREE.Shape();
  const outer = toOrientedVectors(part.outer, false);
  shape.setFromPoints(outer);

  part.holes.forEach((holePts) => {
    const holePath = new THREE.Path();
    holePath.setFromPoints(toOrientedVectors(holePts, true));
    shape.holes.push(holePath);
  });

  return shape;
}

export function PhoenixSculptureCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Renderer & ACES Filmic Studio Tone Mapping
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. Scene, Camera & Studio RoomEnvironment Reflections
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.14, 7.8);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnvironment = new RoomEnvironment();
    const envRenderTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
    scene.environment = envRenderTarget.texture;
    if ("environmentIntensity" in scene) {
      scene.environmentIntensity = 0.92;
    }
    roomEnvironment.dispose();

    // 3. Studio Three-Point Lighting tailored for burnished gold emblem
    const keyLight = new THREE.DirectionalLight(0xfff8ec, 2.5);
    keyLight.position.set(4.5, 6.2, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const goldRimLight = new THREE.DirectionalLight(0xdfba63, 3.2);
    goldRimLight.position.set(-4.2, 2.6, -3.2);
    scene.add(goldRimLight);

    const studioFillLight = new THREE.DirectionalLight(0xf3eee4, 1.05);
    studioFillLight.position.set(-3.0, -2.6, 4.4);
    scene.add(studioFillLight);

    // 4. Sculpted Gold & Warm Bronze Contour Materials
    const burnishedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a43e,
      metalness: 0.92,
      roughness: 0.2,
    });

    const obsidianRimMat = new THREE.MeshStandardMaterial({
      color: 0x3b2c12,
      metalness: 0.72,
      roughness: 0.36,
    });

    // 5. Extruded 3D Phonixe Media Emblem Sculpture
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const disposableGeometries = [];
    const disposableTextures = [];
    const featherPieces = [];

    let wingOrder = 0;
    PHOENIX_SHAPES.forEach((part) => {
      const shape = createPhoenixShape(part);

      const goldGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.02,
        bevelThickness: 0.028,
        curveSegments: 24,
      });
      goldGeo.translate(0, 0, -0.07);
      disposableGeometries.push(goldGeo);

      const rimGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.09,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.032,
        bevelThickness: 0.014,
        curveSegments: 24,
      });
      rimGeo.translate(0, 0, -0.045);
      disposableGeometries.push(rimGeo);

      const pieceGroup = new THREE.Group();
      const goldMesh = new THREE.Mesh(goldGeo, burnishedGoldMat);
      goldMesh.castShadow = true;
      goldMesh.receiveShadow = true;
      pieceGroup.add(goldMesh);

      const rimMesh = new THREE.Mesh(rimGeo, obsidianRimMat);
      rimMesh.castShadow = true;
      pieceGroup.add(rimMesh);

      sculptureGroup.add(pieceGroup);

      if (part.role !== "body") {
        wingOrder += 1;
        featherPieces.push({
          group: pieceGroup,
          side: part.role === "left-wing" ? -1 : 1,
          order: wingOrder,
        });
      } else {
        featherPieces.push({
          group: pieceGroup,
          side: 0,
          order: 0,
        });
      }
    });

    // 6. Grounded Studio Contact Shadow Plane (Hero ground contact)
    const shadowGroup = new THREE.Group();
    shadowGroup.position.set(1.88, -1.78, 0);
    scene.add(shadowGroup);

    const contactShadowGeo = new THREE.PlaneGeometry(8, 8);
    const contactShadowMat = new THREE.ShadowMaterial({
      opacity: 0.16,
      color: 0x151513,
    });
    const contactShadowPlane = new THREE.Mesh(
      contactShadowGeo,
      contactShadowMat
    );
    contactShadowPlane.rotation.x = -Math.PI / 2;
    contactShadowPlane.receiveShadow = true;
    shadowGroup.add(contactShadowPlane);

    const aoTexture = createRadialTexture(
      "rgba(21, 21, 19, 0.28)",
      "rgba(21, 21, 19, 0.08)"
    );
    disposableTextures.push(aoTexture);
    const aoDiscGeo = new THREE.PlaneGeometry(4.2, 4.2);
    const aoDiscMat = new THREE.MeshBasicMaterial({
      map: aoTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const aoDisc = new THREE.Mesh(aoDiscGeo, aoDiscMat);
    aoDisc.rotation.x = -Math.PI / 2;
    aoDisc.position.y = 0.002;
    shadowGroup.add(aoDisc);
    disposableGeometries.push(contactShadowGeo, aoDiscGeo);

    // 7. Subtle Gold-Dust Micro-Particles
    const particleCount = 72;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 0.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const dotTexture = createRadialTexture(
      "rgba(216, 178, 88, 0.9)",
      "rgba(216, 178, 88, 0.3)"
    );
    disposableGeometries.push(particleGeo);
    disposableTextures.push(dotTexture);

    const particleMat = new THREE.PointsMaterial({
      size: 0.042,
      map: dotTexture,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 8. Responsive Scroll-Driven Motion State & Entrance Sweep
    const mobileStart = window.innerWidth < 768;
    const motion = {
      x: mobileStart ? 0 : 1.88,
      y: mobileStart ? 1.06 : 0.14,
      z: 0,
      scale: mobileStart ? 0.62 : 0.96,
      rotX: 0.12,
      rotY: -0.24,
      rotZ: 0,
      wingRelief: 0,
      canvasOpacity: 1.0,
      shadowOpacity: mobileStart ? 0.35 : 1.0,
      rimIntensity: 3.2,
      camX: 0,
      camY: 0.14,
      camZ: 7.8,
    };
    const targetMotion = { ...motion };

    // Regal Phoenix wing arrival sweep on initial Hero mount
    const introState = { offset: prefersReduced ? 0 : 1 };
    let introTween = null;
    if (!prefersReduced) {
      introTween = gsap.to(introState, {
        offset: 0,
        duration: 1.35,
        ease: "power3.out",
      });
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      if (prefersReduced) return;
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // 9. GSAP matchMedia + Hero Exit Fade Keyframes (keeps lower reading sections distraction-free)
    let keyframes = [];
    const buildKeyframes = (mobile) => {
      const proofEl = document.querySelector("#proof-band");
      const proofTop = proofEl
        ? proofEl.getBoundingClientRect().top + window.scrollY
        : window.innerHeight * 0.85;
      const vh = window.innerHeight;

      const heroPose = {
        x: mobile ? 0 : 1.88,
        y: mobile ? 1.06 : 0.14,
        scale: mobile ? 0.62 : 0.96,
        rotX: 0.12,
        rotY: -0.24,
        rotZ: 0,
        wingRelief: 0,
        canvasOpacity: 1.0,
        shadowOpacity: mobile ? 0.35 : 1.0,
        rimIntensity: 3.2,
        camX: 0,
        camZ: 7.8,
      };

      const exitPose = {
        x: mobile ? 0 : 2.15,
        y: mobile ? 1.45 : 0.45,
        scale: mobile ? 0.52 : 0.86,
        rotX: 0.2,
        rotY: -0.42,
        rotZ: 0,
        wingRelief: 0.45,
        canvasOpacity: 0,
        shadowOpacity: 0,
        rimIntensity: 3.2,
        camX: 0,
        camZ: 7.6,
      };

      keyframes = [
        { y: 0, pose: heroPose },
        { y: Math.max(240, proofTop + vh * 0.12), pose: exitPose },
      ];
    };

    const evaluateScrollPose = (scrollY, immediate = false) => {
      if (!keyframes.length) return;
      let pose;
      if (scrollY <= keyframes[0].y) {
        pose = keyframes[0].pose;
      } else if (scrollY >= keyframes[keyframes.length - 1].y) {
        pose = keyframes[keyframes.length - 1].pose;
      } else {
        for (let i = 0; i < keyframes.length - 1; i += 1) {
          const a = keyframes[i];
          const b = keyframes[i + 1];
          if (scrollY >= a.y && scrollY <= b.y) {
            const span = Math.max(1, b.y - a.y);
            const rawT = (scrollY - a.y) / span;
            const t = rawT * rawT * (3 - 2 * rawT); // smoothstep easing
            pose = {};
            Object.keys(a.pose).forEach((key) => {
              pose[key] = a.pose[key] + (b.pose[key] - a.pose[key]) * t;
            });
            break;
          }
        }
      }

      if (pose) {
        Object.assign(targetMotion, pose);
        if (immediate) {
          Object.assign(motion, pose);
        }
      }
    };

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isMobile: mobile } = context.conditions;
        buildKeyframes(mobile);
        evaluateScrollPose(window.scrollY, true);

        const onRefresh = () => {
          buildKeyframes(mobile);
          evaluateScrollPose(window.scrollY, false);
        };
        ScrollTrigger.addEventListener("refresh", onRefresh);

        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          onUpdate: () => evaluateScrollPose(window.scrollY, false),
        });

        return () => {
          ScrollTrigger.removeEventListener("refresh", onRefresh);
        };
      }
    );

    // 10. Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    // 11. Render Loop (60fps smooth interpolation)
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const smooth = prefersReduced ? 1 : 0.14;
      Object.keys(targetMotion).forEach((key) => {
        motion[key] += (targetMotion[key] - motion[key]) * smooth;
      });

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      const introOffset = introState.offset;
      const idleBreathY = prefersReduced ? 0 : Math.sin(elapsed * 0.9) * 0.05;
      const idleYaw = prefersReduced ? 0 : Math.sin(elapsed * 0.46) * 0.11;
      const tiltX = prefersReduced ? 0 : pointer.y * 0.14;
      const tiltY = prefersReduced ? 0 : pointer.x * 0.18;

      sculptureGroup.position.set(
        motion.x,
        motion.y + idleBreathY - introOffset * 0.22,
        motion.z
      );
      sculptureGroup.scale.setScalar(motion.scale * (1 - introOffset * 0.16));
      sculptureGroup.rotation.set(
        motion.rotX + tiltX,
        motion.rotY + tiltY + idleYaw - introOffset * 0.55,
        motion.rotZ
      );

      // Subtle feathered relief depth & gentle wing breathing across entrance/scroll
      const wingBreath = prefersReduced ? 0 : Math.sin(elapsed * 1.1) * 0.025;
      const relief = motion.wingRelief + introOffset * 0.4;
      for (let i = 0; i < featherPieces.length; i += 1) {
        const piece = featherPieces[i];
        if (piece.side === 0) continue;
        piece.group.position.z = relief * 0.06 * piece.order;
        piece.group.rotation.y =
          piece.side * (relief * 0.14 + wingBreath * (1 + piece.order * 0.1));
      }

      // Grounded shadow follows hero placement & fades during scroll lift
      shadowGroup.position.x = motion.x;
      contactShadowMat.opacity = 0.16 * motion.shadowOpacity;
      aoDiscMat.opacity = 0.85 * motion.shadowOpacity;

      // Dynamic gold rim light + camera sweep
      goldRimLight.intensity = motion.rimIntensity;
      camera.position.set(motion.camX, motion.camY, motion.camZ);
      camera.lookAt(motion.x * 0.18, 0, 0);

      // Slow ambient particle drift
      if (!prefersReduced) {
        particles.rotation.y = elapsed * 0.025;
        particles.position.y = Math.sin(elapsed * 0.35) * 0.12;
      }

      canvas.style.opacity = String(motion.canvasOpacity);
      if (motion.canvasOpacity < 0.01 && targetMotion.canvasOpacity === 0) {
        return;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      introTween?.kill();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      mm.revert();

      disposableGeometries.forEach((geo) => geo.dispose());
      disposableTextures.forEach((tex) => tex.dispose());
      burnishedGoldMat.dispose();
      obsidianRimMat.dispose();
      contactShadowMat.dispose();
      aoDiscMat.dispose();
      particleMat.dispose();

      envRenderTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="webgl-canvas"
      aria-hidden="true"
    />
  );
}
