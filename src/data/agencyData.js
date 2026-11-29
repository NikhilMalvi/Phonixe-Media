/**
 * Phonixe Media — Editorial Copy & Agency Data
 */

export const NAV_ITEMS = [
  { id: "home", num: "00", label: "Home" },
  { id: "work", num: "01", label: "Work" },
  { id: "services", num: "02", label: "Services" },
  { id: "about", num: "03", label: "About" },
  { id: "insights", num: "04", label: "Insights" },
  { id: "contact", num: "05", label: "Contact" },
];

export const HERO_CAPABILITIES = [
  "SOCIAL MANAGEMENT",
  "CONTENT STRATEGY",
  "PERSONAL BRANDS",
  "META ADS",
];

export const PROOF_BRANDS = [
  "SORAIA",
  "NORTHGRID",
  "KORA LOOM",
  "THE VERANDA",
  "ARANYA",
  "VELO LABS",
];

export const CASE_STUDIES = [
  {
    id: "client-01",
    code: "CLIENT 01",
    client: "Soraia Botanicals",
    industry: "D2C Skincare & Lifestyle",
    serviceFocus: "Organic Reels & Retention",
    image: "/assets/hero-reel-still.jpg",
    imagePosition: "center 62%",
    imageAlt:
      "Amber glass skincare dropper bottle bathed in warm studio shadows on natural travertine stone",
    visualType: "reel-storyboard",
    visualMeta: {
      tag: "REEL SERIES · 16 EDITS/MO",
      headline: "Skin-Barrier Science",
      statA: "64% Hold",
      statB: "9.2% Save Rate",
    },
    outcomeShort: "2.4M monthly organic views · 3.8x Meta ROAS",
    period: "6-Month Retainer · Mumbai & Bengaluru",
    beforeAfter: {
      beforeLabel: "Before Phonixe",
      beforeStat: "18K",
      beforeContext:
        "Monthly organic reach driven by static catalogue product shots",
      afterLabel: "After 6 Months",
      afterStat: "2.4M",
      afterContext:
        "Monthly organic views, 3.8x blended ROAS, and 44% repeat purchase rate",
    },
    metrics: [
      { value: "2.4M", label: "Monthly Organic Views" },
      { value: "3.8x", label: "Blended Meta ROAS" },
      { value: "64%", label: "3-Second Hook Hold" },
      { value: "+192%", label: "Organic Revenue Share" },
    ],
    challenge:
      "Soraia earned strong repeat purchases through word of mouth, yet their Instagram feed read like a static storefront. Reels averaged under 1,200 views and paid acquisition leaned on heavy bundle discounting that compressed margin.",
    strategy:
      "Shift away from loud trend-chasing clips toward deliberate, high-craft formulation storytelling designed to convert cold viewers into educated repeat buyers.",
    execution: [
      "Structured a three-pillar editorial calendar around ingredient transparency, lab formulation craft, and skin-barrier education.",
      "Directed and edited 16 tactile short-form Reels monthly built on calm visual pacing and unmistakable opening visual hooks.",
      "Graduated top organic Reels directly into Meta top-of-funnel prospecting ad sets to validate message-market fit prior to scaling spend.",
    ],
    results:
      "Across two quarters, organic reach scaled from 18,000 to 2.4M monthly views without discount-heavy hooks. Winning creative cut customer acquisition cost by 29%, raising blended Meta ROAS to 3.8x.",
  },
  {
    id: "client-02",
    code: "CLIENT 02",
    client: "Aarav Malhotra",
    industry: "Tech & Fintech Founder",
    serviceFocus: "Personal Brand Authority",
    image: "/assets/work-northgrid.jpg",
    imagePosition: "center 12%",
    imageAlt:
      "Fintech executive seated in a charcoal concrete architectural studio with a broadcast microphone",
    visualType: "executive-editorial",
    visualMeta: {
      tag: "AUTHORITY SYSTEM · LINKEDIN + IG",
      headline: "Treasury Unit Economics",
      statA: "410K Reach",
      statB: "46 Demos",
    },
    outcomeShort: "410K monthly executive reach · 46 inbound enterprise demos",
    period: "9-Month Engagement · New Delhi & Singapore",
    beforeAfter: {
      beforeLabel: "Before Phonixe",
      beforeStat: "1,900",
      beforeContext:
        "LinkedIn followers with sporadic company press reposts",
      afterLabel: "After 9 Months",
      afterStat: "46 Demos",
      afterContext:
        "Qualified inbound enterprise pipeline calls citing founder essays",
    },
    metrics: [
      { value: "410K", label: "Monthly Executive Reach" },
      { value: "46", label: "Inbound Enterprise Demos" },
      { value: "28.4K", label: "Net Decision-Maker Followers" },
      { value: "5.2%", label: "Core Operator Engagement" },
    ],
    challenge:
      "Despite closing mid-market treasury mandates, the founder remained invisible online while competitors shaped industry discourse. Previous ghostwriting felt generic and detached from his technical depth.",
    strategy:
      "Build a low-friction executive interview pipeline that captures exact founder conviction and pairs long-form LinkedIn clarity with concise vertical video commentary.",
    execution: [
      "Conducted biweekly 45-minute structured interviews to extract unit-economics breakdowns, customer lessons, and regulatory perspective.",
      "Built a dual-channel authority system pairing analytical LinkedIn carousels with 60-second studio commentary clips on Instagram.",
      "Designed a quiet, instantly recognizable typographic deck format so every asset carried editorial continuity.",
    ],
    results:
      "Audience grew from 1,900 to 28,400 operators, CFOs, and investors. More decisively, 46 inbound enterprise discovery calls attributed the founder's posts as their first touchpoint.",
  },
  {
    id: "client-03",
    code: "CLIENT 03",
    client: "Kora Loom",
    industry: "Modern Apparel Brand",
    serviceFocus: "Meta Ads & Creative Scaling",
    image: "/assets/studio-analytics-craft.jpg",
    imagePosition: "center 52%",
    imageAlt:
      "Stepped honed black marble blocks alongside brushed champagne-gold optical rings and a smoked quartz prism",
    visualType: "meta-matrix",
    visualMeta: {
      tag: "PAID CREATIVE MATRIX · META",
      headline: "Linen Capsule Scaling",
      statA: "4.4x ROAS",
      statB: "-31% CPA",
    },
    outcomeShort: "4.4x blended ROAS at ₹28L/mo spend · -31% CPA",
    period: "Ongoing Retainer · Jaipur & London",
    beforeAfter: {
      beforeLabel: "Before Phonixe",
      beforeStat: "2.1x",
      beforeContext: "ROAS plateaued whenever monthly ad spend crossed ₹8L",
      afterLabel: "After 4 Months",
      afterStat: "4.4x",
      afterContext:
        "Sustained ROAS at ₹28L monthly spend with 31% lower acquisition cost",
    },
    metrics: [
      { value: "4.4x", label: "Blended Meta ROAS" },
      { value: "₹28L", label: "Monthly Managed Spend" },
      { value: "-31%", label: "Cost Per Acquisition" },
      { value: "3.5x", label: "Higher Creative Win Rate" },
    ],
    challenge:
      "Kora Loom hit creative fatigue every two weeks. Campaign bids were tweaked daily while ad assets remained limited to static studio stills that failed to stop cold traffic.",
    strategy:
      "Rebuilt media buying around structured creative diversity, testing four distinct visual theses every fortnight against clear margin guardrails.",
    execution: [
      "Consolidated fragmented ad sets into clean Advantage+ and structured creative-testing sandboxes tied to product margin tiers.",
      "Produced biweekly creative sprints spanning tactile fabric macro cuts, founder fit breakdowns, and customer wardrobe clips.",
      "Aligned post-click product pages with ad messaging, sizing clarity, and streamlined checkout.",
    ],
    results:
      "Unlocked profitable scaling from ₹8L to ₹28L in monthly Meta spend while lowering CPA by 31% and sustaining a 4.4x blended return across India and UK shipping.",
  },
  {
    id: "client-04",
    code: "CLIENT 04",
    client: "The Veranda Residences",
    industry: "Boutique Hospitality",
    serviceFocus: "Full-Funnel Content Strategy",
    image: "/assets/work-veranda.jpg",
    imagePosition: "center 55%",
    imageAlt:
      "Minimalist sandstone and teak courtyard residence pavilion illuminated over a still black slate reflecting pool at twilight",
    visualType: "architectural-dossier",
    visualMeta: {
      tag: "FULL-FUNNEL CAMPAIGN · GOA & KASAULI",
      headline: "Architectural Slow Living",
      statA: "1,280 Visits",
      statB: "-64% CPL",
    },
    outcomeShort: "1,280 qualified site visits · 64% lower CPL",
    period: "8-Month Campaign · Goa & Kasauli",
    beforeAfter: {
      beforeLabel: "Before Phonixe",
      beforeStat: "₹4,200",
      beforeContext:
        "Cost per lead driven by generic architectural 3D render carousels",
      afterLabel: "After 8 Months",
      afterStat: "₹1,510",
      afterContext:
        "Cost per qualified lead with 1,280 private site visits booked",
    },
    metrics: [
      { value: "1,280", label: "Qualified Site Visits" },
      { value: "-64%", label: "Cost Per Qualified Lead" },
      { value: "91%", label: "Phase-One Sell-Through" },
      { value: "11.2M", label: "Targeted HNI Reach" },
    ],
    challenge:
      "Discerning hospitality and private-residence buyers ignore high-pressure lead ads. The Veranda required architectural stature combined with strict lead qualification across domestic and NRI buyers.",
    strategy:
      "Replace generic property pitches with editorial short documentary films on materials, light studies, and neighborhood provenance coupled with multi-step qualification.",
    execution: [
      "Produced an architectural film series highlighting local stone craft, courtyard acoustics, and slow-living provenance.",
      "Connected organic and paid Reels into qualified inquiry flows filtering by investment window and preferred private tour dates.",
      "Deployed warm retargeting sequences offering private architectural dossiers and founder walk-throughs.",
    ],
    results:
      "Drove 1,280 verified site visits across two boutique developments, reduced cost per qualified lead by 64%, and supported 91% phase-one inventory absorption.",
  },
];

export const SERVICES = [
  {
    id: "social-media-management",
    code: "01",
    name: "Social Media Management",
    image: "/assets/hero-reel-still.jpg",
    imagePosition: "center 62%",
    imageAlt:
      "Amber skincare formulation vessel composed under sculpted natural daylight for short-form social production",
    tagline: "End-to-end calendar, community, publishing & analytics",
    snapshotDesc:
      "End-to-end editorial calendar, community stewardship, publishing & attribution analytics",
    description:
      "We operate as your brand's embedded editorial desk. From visual direction and monthly production planning to daily community stewardship and weekly reporting, every channel is managed with consistency and commercial discipline.",
    idealFit:
      "Consumer D2C, lifestyle, and hospitality brands seeking an authoritative, hands-off organic engine.",
    cadence: "Monthly Retainer · Dedicated Strategist + Creative Producer",
    deliverables: [
      "Monthly editorial calendar mapped to launches, cultural moments, and commercial priorities",
      "Complete short-form Reel production, carousel art direction, and copywriting",
      "Active community management, DM triage, and high-intent comment engagement",
      "Biweekly performance audits tracking saves, shares, reach quality, and profile conversions",
    ],
  },
  {
    id: "content-strategy",
    code: "02",
    name: "Content Strategy",
    image: "/assets/work-veranda.jpg",
    imagePosition: "center 55%",
    imageAlt:
      "Architectural sandstone and Burma teak pavilion twilight composition illustrating narrative art direction",
    tagline: "Positioning, content pillars, short-form scripts & hooks",
    snapshotDesc:
      "Market positioning, repeatable content pillars, short-form scripts & retention hooks",
    description:
      "Posting more rarely fixes weak positioning. We establish the narrative architecture behind your brand, clarifying what you stand for, why buyers care, and how every script and visual frame moves prospects closer to conviction.",
    idealFit:
      "Brands with in-house shoots or editors that need sharper creative direction, scripts, and conversion retention.",
    cadence: "Sprint or Ongoing · Strategic Blueprint + Scripting System",
    deliverables: [
      "Audience research, category audit, and sharp brand voice & positioning playbook",
      "Four repeatable content pillars calibrated for discovery, trust, and conversion",
      "Hook matrices, narrative storyboards, and word-for-word short-form video scripts",
      "Production shot lists and retention diagnostics to improve 3-second hold rates",
    ],
  },
  {
    id: "personal-branding",
    code: "03",
    name: "Personal Branding",
    image: "/assets/work-northgrid.jpg",
    imagePosition: "center 12%",
    imageAlt:
      "Executive founder recording conversational commentary with a broadcast microphone inside a quiet concrete studio",
    tagline: "Founder positioning, LinkedIn/Instagram authority systems",
    snapshotDesc:
      "Founder positioning, interview-led LinkedIn & Instagram authority systems",
    description:
      "Buyers trust decisive founders long before they trust corporate logos. Through a low-friction interview workflow, we turn your lived expertise into an authoritative presence on LinkedIn and Instagram without sounding rehearsed.",
    idealFit:
      "Founders, managing partners, and B2B executives building inbound deal flow, talent gravity, and category trust.",
    cadence: "Executive Retainer · 90 Minutes of Founder Time Per Month",
    deliverables: [
      "Founder narrative positioning, category thesis, and profile conversion architecture",
      "Biweekly 45-minute structured interviews with zero blank-page writing required from you",
      "Long-form LinkedIn essays, editorial carousels, and clean vertical founder video clips",
      "Inbound pipeline tracking and strategic network engagement with industry peers",
    ],
  },
  {
    id: "meta-ads",
    code: "04",
    name: "Meta Ads",
    image: "/assets/studio-analytics-craft.jpg",
    imagePosition: "center 52%",
    imageAlt:
      "Stepped matte-black marble blocks beside brushed champagne-gold optical rings and a smoked quartz prism",
    tagline: "Creative testing, media buying, funnel retargeting & ROAS tracking",
    snapshotDesc:
      "Biweekly creative testing, media buying, funnel retargeting & ROAS architecture",
    description:
      "Modern Meta performance is won in the creative studio, not just inside Ads Manager. We unite disciplined media buying with rapid creative iteration so profitable spend scales cleanly without burning margin.",
    idealFit:
      "Scaling e-commerce and high-ticket service brands spending ₹3L–₹50L+/mo seeking creative velocity and honest MER.",
    cadence: "Performance Retainer · Biweekly Creative Batches + Daily Optimization",
    deliverables: [
      "Structured testing and scaling campaign architecture across prospecting and retargeting",
      "Biweekly modular ad creative sprints spanning static editorial, UGC, and founder-led video",
      "Pixel, Conversions API, and UTM attribution hygiene for honest unit-economics reporting",
      "Landing-page messaging diagnostics to lift post-click conversion and blended MER",
    ],
  },
];

export const RESULTS_METRICS = [
  {
    figure: "48M+",
    target: 48,
    suffix: "M+",
    decimals: 0,
    label: "Organic Views",
    context: "Across founder narratives, product films, and editorial Reels",
  },
  {
    figure: "4.2x",
    target: 4.2,
    suffix: "x",
    decimals: 1,
    label: "Blended Meta ROAS",
    context: "Sustained across disciplined acquisition funnels for D2C partners",
  },
  {
    figure: "12,400+",
    target: 12400,
    suffix: "+",
    decimals: 0,
    label: "Qualified Leads",
    context: "Captured through paired creative testing and structured funnel alignment",
  },
  {
    figure: "92%",
    target: 92,
    suffix: "%",
    decimals: 0,
    label: "Client Retention",
    context: "Multi-quarter retainers anchored in transparent weekly reporting",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Phonixe Media replaced three disconnected freelancers with one unified growth system. Within four months our Reels shifted from passive impressions to our highest-margin acquisition channel.",
    author: "Meera Kapoor",
    role: "Founder, Soraia Botanicals",
    scope: "Social Growth & Meta Ads",
  },
  {
    quote:
      "Rudra and Nisha take ninety minutes of raw conversation every month and translate it into writing and video that genuinely sounds like me, and directly drives enterprise conversations.",
    author: "Aarav Malhotra",
    role: "Chief Executive, Northgrid Treasury",
    scope: "Executive Personal Branding",
  },
  {
    quote:
      "Most agencies chase creative vanity awards or fiddle endlessly with bid caps. Phonixe understands unit economics first, then crafts visuals disciplined enough to convert cold traffic.",
    author: "Kabir Singhania",
    role: "Co-Founder, Kora Loom",
    scope: "Meta Ads & Creative Testing",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Audit & Positioning",
    detail:
      "We dissect existing channels, customer interviews, ad account history, and category whitespace before writing a single post.",
  },
  {
    step: "02",
    title: "Strategy & Systems",
    detail:
      "We codify your editorial pillars, visual language, script frameworks, and funnel architecture into a repeatable weekly cadence.",
  },
  {
    step: "03",
    title: "Production & Distribution",
    detail:
      "Scripts, art direction, short-form edits, and founder perspectives ship on schedule with tight quality control on every frame.",
  },
  {
    step: "04",
    title: "Paid Scale & Optimization",
    detail:
      "Winning organic narratives graduate into structured Meta testing sprints, compounding reach and lowering acquisition cost week over week.",
  },
];

export const PRINCIPLES = [
  {
    code: "01",
    title: "Strategy before aesthetics",
    description:
      "Visual craft only compounds when anchored to sharp market positioning. Every color, hook, and edit serves a defined buyer objection or commercial objective.",
  },
  {
    code: "02",
    title: "Revenue over vanity metrics",
    description:
      "Viral views without buyer intent are expensive noise. We measure success by qualified pipeline, repeat reach among target buyers, blended MER, and contribution margin.",
  },
  {
    code: "03",
    title: "Founder-led accountability",
    description:
      "We intentionally cap our active client roster so every partner works directly with senior directors, never handed off to junior account coordinators after signing.",
  },
];

export const FOUNDERS = [
  {
    name: "Rudra Joshi",
    role: "Co-Founder · Growth Strategy, Systems & Performance",
    image: "/assets/founder-rudra.jpg",
    imageAlt: "Studio portrait of Rudra Joshi, Co-Founder at Phonixe Media",
    bio: "Leads growth architecture, Meta media buying, and unit-economics attribution. Prior to founding Phonixe Media, Rudra advised consumer D2C and B2B founders on paid acquisition efficiency and full-funnel retention across Indian and UK markets.",
  },
  {
    name: "Nisha Joshi",
    role: "Co-Founder · Brand Direction, Content & Client Leadership",
    image: "/assets/founder-nisha.jpg",
    imageAlt: "Studio portrait of Nisha Joshi, Co-Founder at Phonixe Media",
    bio: "Directs brand positioning, editorial creative systems, and client delivery. Nisha shapes each partner's visual identity and founder narrative so organic storytelling carries unmistakable editorial weight across every touchpoint.",
  },
];

export const INSIGHT_CATEGORIES = [
  "All",
  "Instagram Marketing",
  "Content Strategy",
  "Personal Branding",
  "Meta Ads",
];

export const INSIGHTS = [
  {
    id: "insight-instagram",
    category: "Instagram Marketing",
    date: "November 2026",
    readTime: "4 min read",
    image: "/assets/hero-reel-still.jpg",
    imagePosition: "center 62%",
    imageAlt:
      "Amber skincare bottle still life illuminated by slatted daylight for silent-scroll short-form retention",
    title:
      "Why Silent-Scroll Pacing Outperforms Fast-Cut Reels for Premium Brands",
    excerpt:
      "High-ticket consumers rarely respond to frantic captions and loud transitions. How deliberate visual framing builds stronger 3-second retention and higher save ratios.",
    body: [
      "Most brand accounts copy the editing tempo of creator entertainment channels: rapid jump cuts every 0.8 seconds, oversized subtitles, and borrowed trending audio. For low-ticket impulse items, this occasionally produces views. For considered consumer and luxury categories, it quietly erodes perceived brand value.",
      "Across 48 million views managed for boutique skincare, apparel, and architectural hospitality partners, we observe a consistent pattern: calm, high-contrast opening frames held for 1.8 to 2.4 seconds retain discerning buyers significantly longer than chaotic motion.",
      "When designing an Instagram Reel for a premium buyer, focus on three structural levers: first, an uncluttered visual hook where the product or human subject occupies clear negative space; second, plain-spoken opening context in clean typography explaining the tension or craft; and third, send-worthy utility that makes the piece worth bookmarking or forwarding to a partner.",
      "Shares and saves per thousand impressions remain the clearest leading indicator of organic distribution health. Optimize for intentional saves, and reach compounds among buyers who actually convert.",
    ],
  },
  {
    id: "insight-content-strategy",
    category: "Content Strategy",
    date: "October 2026",
    readTime: "5 min read",
    image: "/assets/work-veranda.jpg",
    imagePosition: "center 55%",
    imageAlt:
      "Serene sandstone hospitality pavilion reflecting across dark slate water at golden dusk",
    title: "The Three-Pillar Content Matrix That Eliminates Random Posting",
    excerpt:
      "Replace reactive weekly brainstorming with a commercial content architecture divided cleanly across Discovery, Conviction, and Proof.",
    body: [
      "Brand calendars fail when every piece of content tries to perform the same job, usually shouting a product benefit to people who do not yet recognize the problem.",
      "At Phonixe Media, every monthly editorial system is structured around three disciplined pillars: Discovery (category observation and tension that earns cold attention), Conviction (behind-the-craft detail, founder perspective, and formulation or engineering transparency), and Proof (real customer transformations, unit metrics, and tactile product demonstrations).",
      "A healthy weekly ratio assigns 40% to Discovery, 40% to Conviction, and 20% to Proof. Without Discovery, follower growth stalls. Without Conviction, traffic bounces. Without Proof, attention never converts into revenue.",
      "Before scripting any piece, ask a single editorial question: which buyer objection does this asset resolve? If the answer is unclear, cut it from the production sheet.",
    ],
  },
  {
    id: "insight-personal-branding",
    category: "Personal Branding",
    date: "September 2026",
    readTime: "4 min read",
    image: "/assets/work-northgrid.jpg",
    imagePosition: "center 12%",
    imageAlt:
      "Executive founder speaking calmly into a condenser microphone inside a moody studio",
    title: "Founder Authority Without Performative Thought Leadership",
    excerpt:
      "How busy executives publish sharp, credible LinkedIn and Instagram essays in 90 minutes a month without sounding like an algorithm template.",
    body: [
      "Audiences have developed instant immunity to templated LinkedIn hooks and manufactured vulnerability. Decision-makers read closely, and they immediately spot content written by someone who has never held operational responsibility.",
      "Authentic executive positioning relies on specificity: real tradeoffs you navigated last Tuesday, pricing mistakes you corrected, hiring criteria you refined, or patterns observed across fifty customer calls.",
      "Rather than asking founders to stare at a blank document, our editorial team conducts two focused 45-minute interviews every month. We ask probing operational questions, extract your exact phrasing, and structure those insights into disciplined essays, visual frameworks, and concise vertical videos.",
      "The goal is never celebrity. It is shortening the trust cycle so prospective clients, talent, and investors arrive on the first call already convinced of how you think.",
    ],
  },
  {
    id: "insight-meta-ads",
    category: "Meta Ads",
    date: "August 2026",
    readTime: "6 min read",
    image: "/assets/studio-analytics-craft.jpg",
    imagePosition: "center 52%",
    imageAlt:
      "Honed black Belgian marble steps beside brushed champagne-gold optical filter rings and a quartz prism",
    title: "Creative Diversity as Targeting: Structuring Meta Accounts for Scale",
    excerpt:
      "Broad targeting works only when your ad formats speak to distinct buyer motivations. Inside our biweekly creative testing cadence.",
    body: [
      "Over-segmented ad sets and micro-interest stacks no longer create edge inside Meta's auction. Algorithmic delivery finds buyers efficiently, provided your creative library gives the system distinct angles to match against distinct buyer segments.",
      "When an ad account stalls at a spend ceiling, the constraint is almost always creative sameness: five color variations of the same studio static image do not count as five distinct ads.",
      "In every biweekly sprint, we ship four intentionally different creative archetypes: a founder problem-breakdown video, an editorial product-in-context still with clean typographic proof, a comparison carousel addressing switching friction, and a candid customer narrative clip.",
      "By evaluating thumbstop rate, hold rate, and post-click conversion together rather than chasing cheap CPMs in isolation, we scale winning concepts smoothly without exhausting margin.",
    ],
  },
];

export const SERVICE_OPTIONS = [
  "Social Media Management",
  "Content Strategy",
  "Personal Branding",
  "Meta Ads",
  "Full-Funnel Growth Retainer",
];

export const FAQ_ITEMS = [
  {
    question: "How quickly do we move from signing to live publishing and ads?",
    answer:
      "The first fourteen days focus on auditing performance and defining your creative thesis. Initial Reels, authority posts, and Meta testing batches launch between Days 16 and 28.",
  },
  {
    question: "How much monthly founder time is required for Personal Branding?",
    answer:
      "Two focused 45-minute interviews per month (90 minutes total). We handle scripting, editing, design, and publishing while keeping your exact voice.",
  },
  {
    question: "Do we keep 100% ownership of our ad accounts, footage, and scripts?",
    answer:
      "Yes. All Meta Business Manager assets, pixel history, raw shoot footage, project files, and strategy playbooks sit inside your own workspaces with zero lock-in.",
  },
  {
    question: "How do you measure success beyond views and follower count?",
    answer:
      "We track 3-second hook hold, save ratios, qualified inbound inquiries, cost per site visit or demo, and blended Marketing Efficiency Ratio alongside paid Meta ROAS.",
  },
];
