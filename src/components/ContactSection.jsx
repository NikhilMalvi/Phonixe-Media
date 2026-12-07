import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { SERVICE_OPTIONS } from "../data/agencyData";
import { TiltSurface } from "./TiltSurface";

const INITIAL_FORM = {
  name: "",
  email: "",
  brief: "",
};

export function ContactSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}) {
  const formId = useId();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [confirmationSummary, setConfirmationSummary] = useState("");

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = "hello@phonixemedia.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      tempInput.remove();
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
  };

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleServiceSelect = (value) => {
    onServiceChange(value);
    if (errors.service) {
      setErrors((prev) => ({ ...prev, service: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    const nameVal = formValues.name.trim();
    const emailVal = formValues.email.trim();
    const serviceVal = selectedService.trim();
    const briefVal = formValues.brief.trim();

    if (!nameVal) {
      nextErrors.name = "Enter your full name";
    }
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = "Enter a valid work email";
    }
    if (!serviceVal) {
      nextErrors.service = "Select a primary service";
    }
    if (briefVal.length < 10) {
      nextErrors.brief = "Share a short note on your goals";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else {
        const firstBadId = nextErrors.email
          ? `${formId}-email`
          : nextErrors.service
          ? `${formId}-service`
          : `${formId}-brief`;
        document.getElementById(firstBadId)?.focus();
      }
      return;
    }

    setConfirmationSummary(
      `We received your ${serviceVal} inquiry (${emailVal}). Rudra or Nisha will respond personally within one business day.`
    );
  };

  const handleReset = () => {
    setFormValues(INITIAL_FORM);
    onServiceChange("");
    setErrors({});
    setConfirmationSummary("");
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">06 · Contact</p>
            <h2 className="section-heading" data-reveal-headline>
              Begin with a{" "}
              <span className="display-highlight">focused audit</span>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Every inquiry goes directly to co-founders Rudra and Nisha with a
            personal response inside one business day.
          </p>
        </div>

        <div className="contact-split" data-reveal>
          <div className="contact-channels">
            <TiltSurface
              as="div"
              className="channel-block premium-container premium-container--gold"
              maxTilt={3.5}
            >
              <div className="channel-card-top depth-z-1">
                <span className="meta-tag meta-tag--accent">
                  New business &amp; press
                </span>
                <Mail size={17} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="channel-title depth-z-2">Email desk</h3>
              <div className="email-row depth-z-1">
                <a
                  href="mailto:hello@phonixemedia.com"
                  className="email-address"
                >
                  hello@phonixemedia.com
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  aria-label="Copy email address hello@phonixemedia.com"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <Check size={14} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </TiltSurface>

            <TiltSurface
              as="div"
              className="channel-block premium-container premium-container--emerald"
              maxTilt={3.5}
            >
              <div className="channel-card-top depth-z-1">
                <span className="meta-tag meta-tag--emerald">
                  Direct messaging
                </span>
                <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="channel-title depth-z-2">WhatsApp studio desk</h3>
              <p className="channel-desc depth-z-1">
                For quick retainer availability checks. Typical response within
                2 business hours (Mon–Sat).
              </p>
              <a
                href="https://wa.me/919820471290?text=Hello%20Phonixe%20Media%2C%20I%20would%20like%20to%20discuss%20a%20social%20growth%20mandate."
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow depth-z-2"
              >
                <span>Open WhatsApp (+91 98204 71290)</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </TiltSurface>
          </div>

          <div className="inquiry-bezel">
            <div className="inquiry-panel premium-container premium-container--gold">
              {confirmationSummary ? (
                <div className="form-confirmation" aria-live="polite">
                  <p className="eyebrow">Inquiry received</p>
                  <h3 className="confirmation-title">
                    Your brief is with our directors
                  </h3>
                  <p className="confirmation-summary">{confirmationSummary}</p>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={handleReset}
                  >
                    Submit another brief
                  </button>
                </div>
              ) : (
                <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor={`${formId}-name`} className="field-label">
                        Full name
                      </label>
                      <input
                        ref={nameInputRef}
                        id={`${formId}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Ananya Deshmukh"
                        value={formValues.name}
                        className={errors.name ? "is-invalid" : ""}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                      />
                      <p className="field-error" aria-live="polite">
                        {errors.name || ""}
                      </p>
                    </div>

                    <div className="field">
                      <label htmlFor={`${formId}-email`} className="field-label">
                        Work email
                      </label>
                      <input
                        id={`${formId}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="ananya@company.com"
                        value={formValues.email}
                        className={errors.email ? "is-invalid" : ""}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                      />
                      <p className="field-error" aria-live="polite">
                        {errors.email || ""}
                      </p>
                    </div>

                    <div className="field field--full">
                      <label
                        htmlFor={`${formId}-service`}
                        className="field-label"
                      >
                        Service needed
                      </label>
                      <select
                        id={`${formId}-service`}
                        name="service"
                        required
                        value={selectedService}
                        className={errors.service ? "is-invalid" : ""}
                        onChange={(e) => handleServiceSelect(e.target.value)}
                      >
                        <option value="">Select a capability</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <p className="field-error" aria-live="polite">
                        {errors.service || ""}
                      </p>
                    </div>

                    <div className="field field--full">
                      <label htmlFor={`${formId}-brief`} className="field-label">
                        Project brief
                      </label>
                      <textarea
                        id={`${formId}-brief`}
                        name="brief"
                        rows={3}
                        required
                        placeholder="Share your brand, channels, and growth targets"
                        value={formValues.brief}
                        className={errors.brief ? "is-invalid" : ""}
                        onChange={(e) =>
                          handleFieldChange("brief", e.target.value)
                        }
                      />
                      <p className="field-error" aria-live="polite">
                        {errors.brief || ""}
                      </p>
                    </div>
                  </div>

                  <div className="form-footer">
                    <p className="form-note">
                      Direct confidentiality. Zero automated drip lists.
                    </p>
                    <button type="submit" className="btn btn--primary">
                      <span>Send inquiry</span>
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
