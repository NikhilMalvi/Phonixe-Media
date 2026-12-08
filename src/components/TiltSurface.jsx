/**
 * Restrained architectural surface wrapper. Preserves clean component
 * semantics without cursor-tracking glare or hover card wobbling.
 */
export function TiltSurface({
  as: Component = "div",
  className = "",
  maxTilt: _maxTilt,
  hoverScale: _hoverScale,
  children,
  ...rest
}) {
  return (
    <Component className={`tilt-surface ${className}`.trim()} {...rest}>
      {children}
    </Component>
  );
}
