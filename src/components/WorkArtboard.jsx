export function WorkArtboard({ image, imagePosition }) {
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
    </div>
  );
}
