import React, { useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Cpu,
  Layers,
  MessageCircle,
  Plus,
  Minus,
  ShieldCheck,
  Sparkles,
  Zap,
  Globe2,
  Clock,
  Award,
} from "lucide-react";
import { COMPANY } from "../data/siteContent";
import { WORK } from "../data/workCatalog";

const SHOWCASE_MODES = [
  {
    id: "enterprise",
    label: "Enterprise",
    index: "01",
    title: "Enterprise & SAP Systems",
    subtitle: "Custom portals, billing engines, and internal workflows built for scale.",
    image: "/images/madtech-hero-ui-3d.jpg",
    alt: "Floating 3D matte-porcelain and midnight-navy software interface layers for Madtech enterprise systems",
    href: "/services",
    cta: "Explore capabilities",
  },
  {
    id: "mobility",
    label: "Mobility",
    index: "02",
    title: "Ride For You EV",
    subtitle: "Electric vehicle showroom with battery configurator and test-ride booking.",
    image: "/work/ride.jpg",
    alt: "Ride For You EV showroom platform",
    href: "/work/ride",
    cta: "View case study",
  },
  {
    id: "editorial",
    label: "Creative",
    index: "03",
    title: "Shoot @ Sight",
    subtitle: "Cinematic wedding photography & film showcase built for visual storytelling.",
    image: "/work/shoot.jpg",
    alt: "Shoot @ Sight editorial photography website",
    href: "/work/shoot",
    cta: "View case study",
  },
  {
    id: "commerce",
    label: "Commerce",
    index: "04",
    title: "Kriss Maagiic Crystals",
    subtitle: "Full-stack storefront uniting curated products, wellness & service bookings.",
    image: "/work/crystals.jpg",
    alt: "Kriss Maagiic Crystals e-commerce storefront",
    href: "/work/kmc",
    cta: "View case study",
  },
];

const CAPABILITIES = [
  {
    id: "uiux",
    title: "UI/UX & Brand Systems",
    desc: "Tactile interfaces, design tokens, and conversion-focused user journeys.",
    tag: "48h Prototype",
    deliverables: ["Design System", "Interactive Prototype", "Accessibility Audit"],
  },
  {
    id: "web",
    title: "Websites & Digital Flagships",
    desc: "Sub-second React/Vite builds engineered for SEO, speed, and clarity.",
    tag: "1–2 Weeks",
    deliverables: ["Custom Frontend", "Core Web Vitals 95+", "Technical SEO"],
  },
  {
    id: "platforms",
    title: "Enterprise, SAP & SaaS Apps",
    desc: "Transport, insurance, invoicing, and internal ops dashboards built to own.",
    tag: "2–4 Weeks",
    deliverables: ["Full-Stack API", "Role-Based Auth", "100% Source Ownership"],
  },
  {
    id: "ai",
    title: "AI Workflows & Automation",
    desc: "Smart assistants, WhatsApp lead routing, and automated reporting pipelines.",
    tag: "Custom Sprint",
    deliverables: ["LLM Integration", "Process Automation", "Live Telemetry"],
  },
];

const GAUGES = [
  {
    value: "40+",
    pct: 86,
    title: "Production Repositories",
    desc: "Shipped across Insurance, Transport, Photography, E-commerce & Enterprise SAP.",
  },
  {
    value: "48h",
    pct: 92,
    title: "Working Demo First",
    desc: "See a real interactive slice of your product before committing a deposit.",
  },
  {
    value: "100%",
    pct: 100,
    title: "Full IP Ownership",
    desc: "Source code, cloud infra, domain, and docs handed over cleanly on launch.",
  },
];

export const HOME_FAQS = [
  {
    q: "How does your 48-hour working demo work?",
    a: "Share your brief and goals. Within 48 hours we build and send a live, interactive slice tailored to your brand — never a generic template. If it excites you, we move into full sprint engineering.",
  },
  {
    q: "Do we own the source code and hosting accounts?",
    a: "Yes, 100%. Every repository, domain, analytics property, and cloud deployment is registered under your organization and handed over with documentation.",
  },
  {
    q: "What industries does Mad Tech Solutions specialize in?",
    a: "We build across Enterprise SAP & internal dashboards, Insurance & Transport portals, Mobility/EV showrooms, Creative/Photography flagships, and AI-powered SaaS tools.",
  },
  {
    q: "How fast can we kick off a new project?",
    a: "Right away. Reach out via the contact page or WhatsApp us directly and we will schedule an interrogation call within 24 hours.",
  },
];

export default function NeumorphHome({ onNavigate }) {
  const [activeMode, setActiveMode] = useState(0);
  const [selectedCaps, setSelectedCaps] = useState(["uiux", "web"]);
  const [weeks, setWeeks] = useState(3);
  const [fastDemo, setFastDemo] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  const tabRefs = useRef([]);
  const sliderId = useId();
  const currentMode = SHOWCASE_MODES[activeMode];

  const featuredProjects = WORK.filter((w) => w.featured && w.image).slice(0, 4);

  function handleTabKeyDown(e, idx) {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % SHOWCASE_MODES.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + SHOWCASE_MODES.length) % SHOWCASE_MODES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SHOWCASE_MODES.length - 1;
    else return;

    e.preventDefault();
    setActiveMode(next);
    tabRefs.current[next]?.focus();
  }

  function toggleCap(id) {
    setSelectedCaps((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id],
    );
  }

  const activeDeliverables = CAPABILITIES.filter((c) =>
    selectedCaps.includes(c.id),
  ).flatMap((c) => c.deliverables);

  const sliderPct = ((weeks - 1) / 7) * 100;

  return (
    <div className="neu-home">
      {/* ---------------- SECTION 1: HERO (Image 2 + Logo Palette) ---------------- */}
      <section className="neu-hero neu-shell">
        <div className="neu-hero-grid">
          <div>
            <div className="neu-pill-badge">
              <span className="neu-pulse-dot" aria-hidden="true" />
              Mad Tech Solutions · Hyderabad
            </div>

            <h1 className="neu-hero-title">
              Software Built{" "}
              <span className="neu-accent-text">To Scale.</span>
            </h1>

            <p className="neu-hero-sub">
              Tactile web flagships, enterprise SAP &amp; SaaS systems, and AI
              automation — proven with a live working demo in 48 hours before
              you pay a deposit.
            </p>

            <div className="neu-hero-actions">
              <a
                href="/contact"
                className="neu-btn neu-btn-primary"
                onClick={(e) => onNavigate(e, "/contact")}
              >
                Start a Project
                <span className="neu-icon-orb" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>

              <a
                href="https://wa.me/918919583106"
                target="_blank"
                rel="noopener noreferrer"
                className="neu-btn"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Studio
              </a>
            </div>

            <div className="neu-hero-tiles">
              <div className="neu-mini-tile">
                <span className="neu-mini-tile-icon" aria-hidden="true">
                  <Zap size={17} />
                </span>
                <strong>48h Demo</strong>
                <span>Live slice first</span>
              </div>
              <div className="neu-mini-tile">
                <span className="neu-mini-tile-icon" aria-hidden="true">
                  <Layers size={17} />
                </span>
                <strong>40+ Systems</strong>
                <span>Shipped in prod</span>
              </div>
              <div className="neu-mini-tile">
                <span className="neu-mini-tile-icon" aria-hidden="true">
                  <Cpu size={17} />
                </span>
                <strong>Full-Stack</strong>
                <span>UI, API, Cloud &amp; AI</span>
              </div>
              <div className="neu-mini-tile">
                <span className="neu-mini-tile-icon" aria-hidden="true">
                  <ShieldCheck size={17} />
                </span>
                <strong>100% Yours</strong>
                <span>Full code ownership</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Showcase Card */}
          <div className="neu-card neu-showcase-card">
            <div
              role="tabpanel"
              id={`panel-${currentMode.id}`}
              aria-labelledby={`tab-${currentMode.id}`}
            >
              <div className="neu-showcase-stage">
                <img
                  src={currentMode.image}
                  alt={currentMode.alt}
                  width="1200"
                  height="900"
                />
                <div className="neu-stage-index" aria-hidden="true">
                  {currentMode.index} <span>/ 04</span>
                </div>
              </div>

              <div className="neu-showcase-meta" style={{ marginTop: 18 }}>
                <div>
                  <h2>{currentMode.title}</h2>
                  <p>{currentMode.subtitle}</p>
                </div>
                <a
                  href={currentMode.href}
                  className="neu-btn"
                  onClick={(e) => onNavigate(e, currentMode.href)}
                >
                  {currentMode.cta}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              className="neu-tablist"
              role="tablist"
              aria-label="Madtech showcase domains"
            >
              {SHOWCASE_MODES.map((mode, idx) => (
                <button
                  key={mode.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${mode.id}`}
                  aria-selected={activeMode === idx}
                  tabIndex={activeMode === idx ? 0 : -1}
                  className="neu-tab"
                  onClick={() => setActiveMode(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Proof Strip (Image 2 Inspired) */}
        <div className="neu-proof-strip">
          <div className="neu-proof-item">
            <span className="neu-icon-orb" aria-hidden="true">
              <Clock size={18} />
            </span>
            <div>
              <strong>Demo in 48 Hours</strong>
              <span>Zero upfront commitment</span>
            </div>
          </div>
          <div className="neu-proof-item">
            <span className="neu-icon-orb" aria-hidden="true">
              <Globe2 size={18} />
            </span>
            <div>
              <strong>Global Delivery</strong>
              <span>India, Australia &amp; Worldwide</span>
            </div>
          </div>
          <div className="neu-proof-item">
            <span className="neu-icon-orb" aria-hidden="true">
              <Award size={18} />
            </span>
            <div>
              <strong>Zero Templates</strong>
              <span>Built from first principles</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 2: TACTILE CAPABILITIES & SCOPE LAB (Image 1 Controls) ---------------- */}
      <section className="neu-section neu-shell">
        <div className="neu-section-head">
          <div>
            <div className="neu-pill-badge">
              <Sparkles size={14} aria-hidden="true" />
              Interactive Scope Lab
            </div>
            <h2>
              Configure what we
              <br />
              engineer for you.
            </h2>
          </div>
          <p>
            Select the capabilities your product needs, tune your target sprint
            window, and lock in your 48-hour live prototype.
          </p>
        </div>

        <div className="neu-lab-grid">
          <div className="neu-card neu-cap-list">
            {CAPABILITIES.map((cap) => {
              const pressed = selectedCaps.includes(cap.id);
              return (
                <button
                  key={cap.id}
                  type="button"
                  className="neu-cap-option"
                  aria-pressed={pressed}
                  onClick={() => toggleCap(cap.id)}
                >
                  <div className="neu-cap-option-left">
                    <span className="neu-cap-check" aria-hidden="true">
                      <Check size={16} />
                    </span>
                    <div>
                      <strong>{cap.title}</strong>
                      <span>{cap.desc}</span>
                    </div>
                  </div>
                  <span className="neu-cap-tag">{cap.tag}</span>
                </button>
              );
            })}
          </div>

          <div className="neu-card neu-estimator">
            <div>
              <div className="neu-estimator-head">
                <h3>Sprint Blueprint</h3>
                <div className="neu-switch-wrap">
                  <span>48h Demo</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={fastDemo}
                    aria-label="Include 48-hour working demo before deposit"
                    className="neu-switch"
                    onClick={() => setFastDemo((v) => !v)}
                  >
                    <span className="neu-switch-thumb" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="neu-slider-block" style={{ marginTop: 22 }}>
                <div className="neu-slider-label">
                  <label htmlFor={sliderId}>Target Delivery Window</label>
                  <output htmlFor={sliderId}>
                    {weeks} {weeks === 1 ? "Week" : "Weeks"}
                  </output>
                </div>
                <input
                  id={sliderId}
                  type="range"
                  min="1"
                  max="8"
                  value={weeks}
                  onChange={(e) => setWeeks(Number(e.target.value))}
                  className="neu-range"
                  style={{ "--slider-pct": `${sliderPct}%` }}
                />
              </div>

              <div style={{ marginTop: 22 }}>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--neu-muted)",
                    marginBottom: 12,
                  }}
                >
                  Included Deliverables ({activeDeliverables.length})
                </p>
                <div className="neu-deliverables">
                  {fastDemo && (
                    <span className="neu-chip">48h Live Prototype</span>
                  )}
                  {activeDeliverables.slice(0, 6).map((item) => (
                    <span key={item} className="neu-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="neu-hero-actions" style={{ marginTop: 12 }}>
              <a
                href="/contact"
                className="neu-btn neu-btn-primary"
                onClick={(e) => onNavigate(e, "/contact")}
              >
                Request This Blueprint
                <span className="neu-icon-orb" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <a
                href="/portfolio"
                className="neu-btn"
                onClick={(e) => onNavigate(e, "/portfolio")}
              >
                See All Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 3: MIDNIGHT NAVY CONTRAST BAND (Image 3 & 4) ---------------- */}
      <section className="neu-navy-band">
        <div className="neu-shell">
          <div className="neu-section-head">
            <div>
              <div className="neu-pill-badge">
                <span className="neu-pulse-dot" aria-hidden="true" />
                Proven In Production
              </div>
              <h2>
                Built to perform.
                <br />
                Measured in outcomes.
              </h2>
            </div>
            <p>
              From enterprise SAP dashboards and transport insurance portals to
              cinematic brand flagships — every system is engineered for speed.
            </p>
          </div>

          {/* Radial Neumorphic Gauges */}
          <div className="neu-gauges-grid">
            {GAUGES.map((g) => {
              const r = 38;
              const circ = 2 * Math.PI * r;
              const offset = circ - (g.pct / 100) * circ;
              return (
                <div key={g.title} className="neu-gauge-card">
                  <div className="neu-gauge-ring">
                    <svg viewBox="0 0 92 92" aria-hidden="true">
                      <defs>
                        <linearGradient
                          id={`grad-${g.value}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#2557A7" />
                          <stop offset="100%" stopColor="#5B8DEF" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="46"
                        cy="46"
                        r={r}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="46"
                        cy="46"
                        r={r}
                        fill="none"
                        stroke={`url(#grad-${g.value})`}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circ}
                        strokeDashoffset={offset}
                      />
                    </svg>
                    <span className="neu-gauge-val">{g.value}</span>
                  </div>
                  <div className="neu-gauge-info">
                    <strong>{g.title}</strong>
                    <span>{g.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Featured Work Grid */}
          <div className="neu-work-grid">
            {featuredProjects.map((proj) => (
              <article key={proj.id} className="neu-work-card">
                <div className="neu-work-thumb">
                  <img
                    src={proj.image}
                    alt={`${proj.name} project preview`}
                    loading="lazy"
                    width="800"
                    height="500"
                  />
                </div>
                <div className="neu-work-body">
                  <div>
                    <span className="neu-work-cat">{proj.category}</span>
                    <h3>{proj.name}</h3>
                    <p>{proj.description}</p>
                  </div>
                  <a
                    href={proj.url || `/work/${proj.id}`}
                    target={proj.url ? "_blank" : undefined}
                    rel={proj.url ? "noopener noreferrer" : undefined}
                    aria-label={`Open ${proj.name}`}
                    className="neu-dark-btn"
                    onClick={
                      proj.url
                        ? undefined
                        : (e) => onNavigate(e, `/work/${proj.id}`)
                    }
                  >
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 4: FAQ & CONVERSION ---------------- */}
      <section className="neu-section neu-shell">
        <div className="neu-bottom-grid">
          <div>
            <div className="neu-pill-badge" style={{ marginBottom: 14 }}>
              Common Questions
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "var(--neu-navy)",
                marginBottom: 24,
              }}
            >
              Clarity before commitment.
            </h2>

            <div className="neu-faq-list">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="neu-faq-item">
                    <button
                      type="button"
                      className="neu-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="neu-icon-orb" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    {isOpen && <div className="neu-faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="neu-card neu-cta-panel">
            <div className="neu-pill-badge" style={{ alignSelf: "flex-start" }}>
              <span className="neu-pulse-dot" aria-hidden="true" />
              Ready To Build
            </div>
            <h3>Let’s ship your next flagship system.</h3>
            <p>
              Tell us what you are building — from a high-converting web
              presence to an enterprise portal or AI workflow. We will come back
              with a live working demo in 48 hours.
            </p>

            <div className="neu-contact-pills">
              <a
                href="https://wa.me/918919583106"
                target="_blank"
                rel="noopener noreferrer"
                className="neu-contact-row"
              >
                <span>WhatsApp Business · +91 891 958 3106</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href={`mailto:${COMPANY.email}`} className="neu-contact-row">
                <span>Email · {COMPANY.email}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="neu-hero-actions" style={{ marginTop: 4 }}>
              <a
                href="/contact"
                className="neu-btn neu-btn-primary"
                onClick={(e) => onNavigate(e, "/contact")}
              >
                Discuss Your Project
                <span className="neu-icon-orb" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
