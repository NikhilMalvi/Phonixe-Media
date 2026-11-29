import { FOUNDERS } from "../data/agencyData";

export function AboutSection() {
  return (
    <section id="about" className="section-block section-block--bordered">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="mono-eyebrow">03 / ABOUT</p>
            <h2 className="section-heading" data-reveal-headline>
              Built around craft and{" "}
              <em className="display-accent">commercial math</em>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Co-founders Rudra Joshi and Nisha Joshi lead a senior ten-brand
            studio unifying short-form storytelling, executive positioning, and
            Meta acquisition under one roof.
          </p>
        </div>

        <dl className="studio-ledger studio-ledger--horizontal" data-reveal>
          <div className="studio-ledger-row">
            <dt className="mono-tag">FOUNDED</dt>
            <dd>2022 · Mumbai &amp; Bengaluru</dd>
          </div>
          <div className="studio-ledger-row">
            <dt className="mono-tag">PARTNER CAP</dt>
            <dd>Maximum 10 active retainers</dd>
          </div>
          <div className="studio-ledger-row">
            <dt className="mono-tag">MARKETS SERVED</dt>
            <dd>India, UK, Singapore &amp; North America</dd>
          </div>
        </dl>

        <div className="founders-header">
          <p className="mono-eyebrow">LEADERSHIP</p>
          <h3 className="sub-heading-lg" data-reveal-headline>
            Principal Directors
          </h3>
        </div>

        <div className="founders-grid" data-reveal>
          {FOUNDERS.map((founder) => (
            <article key={founder.name} className="founder-card" tabIndex={0}>
              <div className="founder-photo-wrap">
                <img
                  src={founder.image}
                  alt={founder.imageAlt}
                  className="founder-photo"
                  data-parallax-media
                  width={480}
                  height={640}
                  loading="lazy"
                />
              </div>
              <div className="founder-info">
                <div>
                  <h4 className="founder-name">{founder.name}</h4>
                  <p className="founder-role">{founder.role}</p>
                  <p className="founder-bio">{founder.bio}</p>
                </div>
                <span className="mono-tag">PHONIXE MEDIA LEADERSHIP</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
