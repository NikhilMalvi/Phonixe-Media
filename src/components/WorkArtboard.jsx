export function WorkArtboard({ image, imagePosition, visualMeta }) {
  return (
    <div className="artboard-photo-card" aria-hidden="true">
      <img
        src={image}
        alt=""
        style={{ objectPosition: imagePosition }}
        loading="lazy"
        width={640}
        height={480}
      />
      <div className="artboard-photo-overlay depth-z-2">
        <span className="meta-tag">{visualMeta.tag}</span>
        <span className="meta-tag artboard-photo-stat">
          {visualMeta.statA} · {visualMeta.statB}
        </span>
      </div>
    </div>
  );
}
