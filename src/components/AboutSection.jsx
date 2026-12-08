import { FOUNDERS, PRINCIPLES } from "../data/agencyData";
import { TiltSurface } from "./TiltSurface";

export function AboutSection() {
  return (
    <section id="about" className="section-block about-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="section-heading" data-reveal-headline>
              Built around craft and commercial math
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Co-founders Rudra Joshi and Nisha Joshi lead a senior ten-brand
            studio unifying short-form storytelling, executive positioning, and
            Meta acquisition under one roof.
          </p>
        </div>

        <dl className="studio-ledger" data-reveal data-reveal-stagger>
          <div className="studio-ledger-item">
            <dt className="meta-tag">Founded</dt>
            <dd>2022 · Mumbai &amp; Bengaluru</dd>
          </div>
          <div className="studio-ledger-item">
            <dt className="meta-tag">Partner cap</dt>
            <dd>Maximum 10 active retainers</dd>
          </div>
          <div className="studio-ledger-item">
            <dt className="meta-tag">Markets served</dt>
            <dd>India, UK, Singapore &amp; North America</dd>
          </div>
        </dl>

        <div className="principles-grid" data-reveal data-reveal-stagger>
          {PRINCIPLES.map((principle) => (
            <article key={principle.code} className="principle-column">
              <span className="meta-tag meta-tag--accent">
                {principle.code}
              </span>
              <h3 className="principle-title">{principle.title}</h3>
              <p className="principle-desc">{principle.description}</p>
            </article>
          ))}
        </div>

        <div className="founders-header">
          <p className="eyebrow">Leadership</p>
          <h3 className="sub-heading-lg" data-reveal-headline>
            Principal directors
          </h3>
        </div>

        <div className="founders-grid" data-reveal data-reveal-stagger>
          {FOUNDERS.map((founder) => (
            <TiltSurface
              as="article"
              key={founder.name}
              className="founder-card premium-container"
              tabIndex={0}
              maxTilt={2.5}
              hoverScale={1.004}
            >
              <div className="founder-photo-wrap">
                <img
                  src={founder.image}
                  alt={founder.imageAlt}
                  className="founder-photo"
                  width={480}
                  height={640}
                />
              </div>
              <div className="founder-info">
                <div>
                  <h4 className="founder-name">{founder.name}</h4>
                  <p className="founder-role">{founder.role}</p>
                  <p className="founder-bio">{founder.bio}</p>
                </div>
                <span className="meta-tag">Phonixe Media Leadership</span>
              </div>
            </TiltSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
