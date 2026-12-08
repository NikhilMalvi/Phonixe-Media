/**
 * Minimal architectural SVG diagrams tailored to each insight essay,
 * adapting seamlessly between Dark Obsidian and Gallery Daylight polarity.
 */
export function InsightDiagram({ type }) {
  if (type === "retention") {
    return (
      <svg
        viewBox="0 0 360 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="retentionAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="20" y1="88" x2="340" y2="88" stroke="var(--hairline-strong)" />
        <line x1="20" y1="54" x2="340" y2="54" stroke="var(--hairline)" strokeDasharray="3 4" />
        <line x1="20" y1="20" x2="340" y2="20" stroke="var(--hairline)" strokeDasharray="3 4" />
        <path
          d="M24 22 C88 22, 148 28, 206 34 C264 40, 304 42, 336 44 L336 88 L24 88 Z"
          fill="url(#retentionAreaFill)"
        />
        <path
          d="M24 22 C75 24, 95 72, 160 78 C220 83, 280 86, 336 87"
          stroke="var(--ink-muted)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M24 22 C88 22, 148 28, 206 34 C264 40, 304 42, 336 44"
          stroke="var(--accent)"
          strokeWidth="2.2"
        />
        <circle cx="132" cy="26" r="4" fill="var(--accent)" />
        <text x="24" y="14" fill="var(--ink-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          0.0s hook
        </text>
        <text x="142" y="24" fill="var(--accent)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          64% 3s hold
        </text>
        <text x="232" y="75" fill="var(--ink-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Fast-cut baseline
        </text>
      </svg>
    );
  }

  if (type === "matrix") {
    return (
      <svg
        viewBox="0 0 360 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        <rect x="18" y="34" width="128" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <rect x="152" y="34" width="128" height="30" rx="4" fill="var(--bg-raised)" stroke="var(--hairline-strong)" />
        <rect x="286" y="34" width="56" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--hairline)" />
        <text x="30" y="53" fill="var(--accent)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          40% Discovery
        </text>
        <text x="164" y="53" fill="var(--ink-primary)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          40% Conviction
        </text>
        <text x="302" y="53" fill="var(--ink-secondary)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          20%
        </text>
        <text x="18" y="88" fill="var(--ink-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Cold attention · Craft clarity · Buyer proof
        </text>
      </svg>
    );
  }

  if (type === "pipeline") {
    return (
      <svg
        viewBox="0 0 360 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        <rect x="12" y="30" width="98" height="48" rx="4" fill="var(--bg-raised)" stroke="var(--accent)" />
        <rect x="129" y="30" width="102" height="48" rx="4" fill="var(--bg-raised)" stroke="var(--hairline-strong)" />
        <rect x="250" y="30" width="98" height="48" rx="4" fill="var(--bg-raised)" stroke="var(--hairline-strong)" />
        <path d="M110 54 H129 M231 54 H250" stroke="var(--hairline-strong)" strokeWidth="1.5" />
        <text x="61" y="50" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          90m/mo
        </text>
        <text x="61" y="65" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="Instrument Sans, sans-serif">
          Interviews
        </text>
        <text x="180" y="50" textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Essays + Clips
        </text>
        <text x="180" y="65" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="Instrument Sans, sans-serif">
          LI + IG system
        </text>
        <text x="299" y="50" textAnchor="middle" fill="var(--ink-primary)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          46 Demos
        </text>
        <text x="299" y="65" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="Instrument Sans, sans-serif">
          Inbound flow
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
    >
      <rect x="16" y="20" width="74" height="68" rx="4" fill="var(--bg-raised)" stroke="var(--hairline-strong)" />
      <rect x="100" y="32" width="74" height="56" rx="4" fill="var(--bg-raised)" stroke="var(--hairline-strong)" />
      <rect x="184" y="42" width="74" height="46" rx="4" fill="var(--bg-raised)" stroke="var(--hairline-strong)" />
      <rect x="268" y="26" width="76" height="62" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="26" y="40" fill="var(--ink-primary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Founder
      </text>
      <text x="110" y="52" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Editorial
      </text>
      <text x="194" y="62" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Compare
      </text>
      <text x="278" y="48" fill="var(--accent)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        4.4x ROAS
      </text>
      <text x="278" y="64" fill="var(--ink-primary)" fontSize="9.5" fontFamily="Instrument Sans, sans-serif">
        Scaled winner
      </text>
    </svg>
  );
}
