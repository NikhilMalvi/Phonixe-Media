import { FOUNDERS, PRINCIPLES } from "../data/agencyData";
import { TiltSurface } from "./TiltSurface";

export function AboutSection() {
  return (
    <section id="about" className="section-block about-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">03 · About</p>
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
          <TiltSurface
            as="div"
            className="studio-ledger-card premium-container"
            maxTilt={3}
            hoverScale={1.005}
          >
            <dt className="meta-tag depth-z-1">Founded</dt>
            <dd className="depth-z-2">2022 · Mumbai &amp; Bengaluru</dd>
          </TiltSurface>
          <TiltSurface
            as="div"
            className="studio-ledger-card premium-container"
            maxTilt={3}
            hoverScale={1.005}
          >
            <dt className="meta-tag depth-z-1">Partner cap</dt>
            <dd className="depth-z-2">Maximum 10 active retainers</dd>
          </TiltSurface>
          <TiltSurface
            as="div"
            className="studio-ledger-card premium-container"
            maxTilt={3}
            hoverScale={1.005}
          >
            <dt className="meta-tag depth-z-1">Markets served</dt>
            <dd className="depth-z-2">India, UK, Singapore &amp; North America</dd>
          </TiltSurface>
        </dl>

        <div className="principles-grid" data-reveal data-reveal-stagger>
          {PRINCIPLES.map((principle) => (
            <TiltSurface
              as="article"
              key={principle.code}
              className="principle-card premium-container"
              maxTilt={3}
              hoverScale={1.005}
            >
              <span className="meta-tag meta-tag--accent depth-z-1">
                {principle.code}
              </span>
              <h3 className="principle-title depth-z-2">{principle.title}</h3>
              <p className="principle-desc depth-z-1">
                {principle.description}
              </p>
            </TiltSurface>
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
