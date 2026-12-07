import { useRef } from "react";

/**
 * Tactile 3D gallery plaque container with cursor-tracked perspective tilt,
 * directional specular sheen, metallic edge glint, and Z-layer depth separation.
 */
export function TiltSurface({
  as: Component = "div",
  className = "",
  maxTilt = 6,
  hoverScale = 1.014,
  children,
  ...rest
}) {
  const elRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;
    const rotY = nx * maxTilt;
    const rotX = -ny * maxTilt;

    el.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(
      2
    )}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px) scale3d(${hoverScale}, ${hoverScale}, 1)`;
    el.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--glint-angle", `${(135 + nx * 42 - ny * 26).toFixed(1)}deg`);
  };

  const handlePointerLeave = () => {
    const el = elRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)";
    el.style.setProperty("--glint-angle", "140deg");
  };

  return (
    <Component
      ref={elRef}
      className={`tilt-surface ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      <span className="tilt-surface__edge" aria-hidden="true" />
      <span className="tilt-surface__sheen" aria-hidden="true" />
      {children}
    </Component>
  );
}
