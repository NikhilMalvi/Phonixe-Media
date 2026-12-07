import { FOUNDERS, PRINCIPLES } from "../data/agencyData";
import { TiltSurface } from "./TiltSurface";

const PRINCIPLE_TONES = ["gold", "emerald", "sapphire"];

export function AboutSection() {
  return (
    <section id="about" className="section-block about-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">03 · About</p>
            <h2 className="section-heading" data-reveal-headline>
              Built around craft and{" "}
              <span className="display-highlight">commercial math</span>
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
            className="studio-ledger-card premium-container premium-container--gold"
            maxTilt={3.5}
          >
            <dt className="meta-tag depth-z-1">Founded</dt>
            <dd className="depth-z-2">2022 · Mumbai &amp; Bengaluru</dd>
          </TiltSurface>
          <TiltSurface
            as="div"
            className="studio-ledger-card premium-container premium-container--emerald"
            maxTilt={3.5}
          >
            <dt className="meta-tag depth-z-1">Partner cap</dt>
            <dd className="depth-z-2">Maximum 10 active retainers</dd>
          </TiltSurface>
          <TiltSurface
            as="div"
            className="studio-ledger-card premium-container premium-container--sapphire"
            maxTilt={3.5}
          >
            <dt className="meta-tag depth-z-1">Markets served</dt>
            <dd className="depth-z-2">India, UK, Singapore &amp; North America</dd>
          </TiltSurface>
        </dl>

        <div className="principles-grid" data-reveal data-reveal-stagger>
          {PRINCIPLES.map((principle, idx) => {
            const tone = PRINCIPLE_TONES[idx % PRINCIPLE_TONES.length];
            return (
              <TiltSurface
                as="article"
                key={principle.code}
                className={`principle-card premium-container premium-container--${tone}`}
                maxTilt={4}
              >
                <span className={`meta-tag meta-tag--${tone} depth-z-1`}>
                  {principle.code}
                </span>
                <h3 className="principle-title depth-z-2">{principle.title}</h3>
                <p className="principle-desc depth-z-1">
                  {principle.description}
                </p>
              </TiltSurface>
            );
          })}
        </div>

        <div className="founders-header">
          <p className="eyebrow">Leadership</p>
          <h3 className="sub-heading-lg" data-reveal-headline>
            Principal directors
          </h3>
        </div>

        <div className="founders-grid" data-reveal data-reveal-stagger>
          {FOUNDERS.map((founder, idx) => (
            <TiltSurface
              as="article"
              key={founder.name}
              className={`founder-card premium-container premium-container--${
                idx === 0 ? "gold" : "copper"
              }`}
              tabIndex={0}
              maxTilt={3.8}
            >
              <div className="founder-photo-wrap depth-z-1">
                <img
                  src={founder.image}
                  alt={founder.imageAlt}
                  className="founder-photo"
                  width={480}
                  height={640}
                  loading="lazy"
                />
              </div>
              <div className="founder-info depth-z-2">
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
