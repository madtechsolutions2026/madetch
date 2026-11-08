import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Menu,
  X,
  Plus,
  Minus,
  Search,
  Check,
  Sparkles,
  Layers3,
  Code2,
  Smartphone,
  Workflow,
  Globe2,
  MousePointer2,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  LayoutGrid,
  List,
  Aperture,
} from "lucide-react";
import { COMPANY } from "./data/siteContent";
import { LEGAL_BY_PATH, LEGAL_DOCS } from "./data/legalContent";
import LegalPage from "./components/LegalPage";
import SquadRideLanding from "./components/SquadRideLanding";
import useScrollReveal from "./hooks/useScrollReveal";
import { WORK } from "./data/workCatalog";

const ease = [0.22, 1, 0.36, 1];
const services = [
  {
    title: "UI/UX & digital design",
    icon: Layers3,
    label: "01 / FEEL",
    text: "Thoughtful journeys. Distinctive interfaces. We turn complex ideas into experiences people instinctively understand.",
    tags: [
      "User journeys",
      "Wireframes & prototypes",
      "Design systems",
      "Interaction design",
    ],
  },
  {
    title: "Websites & web apps",
    icon: Code2,
    label: "02 / EXPERIENCE",
    text: "From an unforgettable first impression to the workflows behind your business. Designed with intent. Built with care.",
    tags: [
      "Brand websites",
      "E-commerce",
      "Dashboards & portals",
      "React & Next.js",
    ],
  },
  {
    title: "Mobile experiences",
    icon: Smartphone,
    label: "03 / CONNECT",
    text: "Your idea, in their hands. Mobile products with considered onboarding, clear navigation, and a consistent visual language.",
    tags: [
      "React Native",
      "Android & iOS",
      "Product design",
      "App integrations",
    ],
  },
  {
    title: "AI & business automation",
    icon: Workflow,
    label: "04 / EVOLVE",
    text: "Connect your tools, simplify repetitive work, and make your next ambitious idea practical.",
    tags: [
      "AI integrations",
      "Custom workflows",
      "APIs & integrations",
      "Cloud deployment",
    ],
  },
];
const normalize = (p) => p.replace(/\/+$/, "").toLowerCase() || "/";
function Reveal({ children, className = "", delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
function Label({ children, light = false }) {
  return (
    <div className={`eyebrow ${light ? "light" : ""}`}>
      <span className="tiny-cross">+</span>
      {children}
    </div>
  );
}
function LinkButton({ children, href = "/contact", onNavigate, pale = false }) {
  return (
    <a
      className={`s-button ${pale ? "pale" : ""}`}
      href={href}
      onClick={href.startsWith("/") ? (e) => onNavigate(e, href) : undefined}
    >
      {children}
      <span>
        <ArrowUpRight size={19} />
      </span>
    </a>
  );
}
function Brand({ onNavigate }) {
  return (
    <a
      className="brand"
      href="/"
      aria-label="MadTech Solutions home"
      onClick={(e) => onNavigate(e, "/")}
    >
      <img
        src="/logo-transparent.png"
        alt="Mad Tech Solutions — Make Anything Digital"
      />
    </a>
  );
}
function Navigation({ route, onNavigate }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="s-nav">
      <Brand onNavigate={onNavigate} />
      <nav
        aria-label="Main navigation"
        className={open ? "nav-links opened" : "nav-links"}
      >
        {[
          ["/", "Home"],
          ["/portfolio", "Portfolio"],
          ["/services", "Expertise"],
          ["/contact", "Contact"],
        ].map(([url, name]) => (
          <a
            key={url}
            href={url}
            aria-current={route === url ? "page" : undefined}
            onClick={(e) => {
              setOpen(false);
              onNavigate(e, url);
            }}
          >
            {name}
            {route === url && (
              <motion.span layoutId="nav-dot" className="nav-dot" />
            )}
          </a>
        ))}
      </nav>
      <a
        className="nav-cta"
        href="/contact"
        onClick={(e) => onNavigate(e, "/contact")}
      >
        Let’s make it happen <ArrowUpRight size={18} />
      </a>
      <button
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function DesignStage() {
  const [mode, setMode] = useState(0);
  const reduce = useReducedMotion();
  const scenes = [
    {
      name: "Design",
      label: "Beautiful by design.",
      text: "Thoughtful UI/UX. Every interaction considered.",
      icon: Layers3,
    },
    {
      name: "Build",
      label: "Brilliant under the surface.",
      text: "Interfaces, code, and a little creative engineering.",
      icon: Code2,
    },
    {
      name: "Launch",
      label: "Ready for your next chapter.",
      text: "From an ambitious idea to a real digital experience.",
      icon: Sparkles,
    },
  ];
  const Icon = scenes[mode].icon;
  return (
    <div className={`hero-art-stage art-mode-${mode}`}>
      <div className="hero-art-backdrop" aria-hidden="true" />
      <span className="art-section-label">IMAGINATION, ENGINEERED.</span>
      <motion.div
        className="hero-art-image-wrap"
        initial={{ opacity: 0, y: 35, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.3, ease, delay: 0.2 }}
      >
        <motion.img
          className="hero-generated-image"
          src="/images/hero-design-development-v2.webp"
          alt="Sculptural UI/UX design canvas, software code panel and mobile interface with cobalt, lilac, coral and mint accents"
          width="1254"
          height="1254"
          fetchPriority="high"
          animate={reduce ? {} : { y: [0, -9, 0], rotate: [-1, 0, -1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.div
        className="art-label art-label-design"
        animate={reduce ? {} : { y: [0, 7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>
          <Layers3 size={18} />
        </span>
        <div>
          Thoughtful UI/UX<small>Made to feel effortless.</small>
        </div>
      </motion.div>
      <motion.div
        className="art-label art-label-code"
        animate={reduce ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>
          <Code2 size={18} />
        </span>
        <div>
          Creative engineering<small>Beauty meets the build.</small>
        </div>
      </motion.div>
      <div className="art-detail-panel">
        <div
          className="art-process-tabs"
          role="group"
          aria-label="Explore our process"
        >
          {scenes.map((scene, i) => (
            <button
              key={scene.name}
              className={mode === i ? "active" : ""}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              {scene.name}
              {mode === i && <motion.span layoutId="art-process-active" />}
            </button>
          ))}
        </div>
        <div className="art-detail" aria-live="polite" aria-atomic="true">
          <span className="art-detail-icon">
            <Icon size={18} />
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <strong>{scenes[mode].label}</strong>
              <p>{scenes[mode].text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div
        className="hero-palette"
        aria-label="Brand colours: cobalt, lilac, coral and mint"
      >
        <i />
        <i />
        <i />
        <i />
        <span>A LITTLE COLOUR. A LOT OF CHARACTER.</span>
      </div>
    </div>
  );
}

function Hero({ onNavigate }) {
  return (
    <section className="s-hero">
      <div className="hero-content">
        <Reveal>
          <Label>INDEPENDENT DIGITAL DESIGN & DEVELOPMENT STUDIO</Label>
        </Reveal>
        <h1>
          {["A little mad.", "A lot of"].map((v, i) => (
            <motion.span
              className="hero-line"
              key={v}
              initial={{ y: 70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease, delay: 0.12 + i * 0.12 }}
            >
              {v}
            </motion.span>
          ))}
          <motion.em
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease, delay: 0.38 }}
          >
            possibility.
          </motion.em>
        </h1>
        <Reveal delay={0.4}>
          <div
            className="hero-disciplines"
            aria-label="Our creative disciplines"
          >
            <span>UI/UX design</span>
            <span>Development</span>
            <span>Creative technology</span>
          </div>
          <p className="hero-description">
            We bring bold ideas to life through thoughtful design, remarkable
            websites, and digital products made for people.
          </p>
          <div className="hero-actions">
            <LinkButton href="/portfolio" onNavigate={onNavigate}>
              Explore our work
            </LinkButton>
            <a
              className="text-link"
              href="/portfolio"
              onClick={(e) => onNavigate(e, "/portfolio")}
            >
              A closer look <ArrowRight size={17} />
            </a>
          </div>
        </Reveal>
        <Reveal className="hero-footnote" delay={0.6}>
          <span className="available-dot" />
          YOUR AMBITION. OUR NEXT OBSESSION.
          <a href="#intro" aria-label="Explore the studio">
            <ArrowDown size={19} />
          </a>
        </Reveal>
      </div>
      <DesignStage />
    </section>
  );
}
function Marquee() {
  return (
    <div
      className="s-marquee"
      aria-label="Design, development, UI/UX, mobile, automation"
    >
      <div className="marquee-track">
        {[0, 1].map((n) => (
          <span key={n} aria-hidden={n === 1}>
            {[
              "DESIGN WITH PURPOSE",
              "BUILD WITH PRECISION",
              "MAKE ANYTHING DIGITAL",
              "UI/UX THAT CONNECTS",
            ].map((s) => (
              <React.Fragment key={s}>
                <span>{s}</span>
                <span className="marquee-star">✳</span>
              </React.Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
function Intro() {
  return (
    <section id="intro" className="s-section intro-section">
      <Reveal>
        <Label>01 / THE WAY WE SEE IT</Label>
      </Reveal>
      <Reveal className="intro-grid">
        <h2>
          Not just another
          <br />
          digital thing.
          <br />
          <em>Your next big thing.</em>
        </h2>
        <div>
          <span className="intro-symbol" aria-hidden="true">
            ✳
          </span>
          <p>
            A website should feel like you. An app should make someone’s day
            easier. A digital experience should leave a lasting impression.
          </p>
          <p>
            We’re MadTech Solutions, a design and technology studio in
            Hyderabad. We connect the imagination of a creative partner with the
            care of an engineering team.
          </p>
          <a className="text-link" href="#expertise">
            Meet your unfair advantage <ArrowDown size={17} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
function WorkCard({ project, index = 0 }) {
  return (
    <Reveal delay={(index % 2) * 0.1} className="work-card">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`work-visual ${project.theme}`}
        aria-label={`Visit ${project.name}`}
      >
        <div className="work-meta">
          <span>{project.access || project.label}</span>
          <span className="work-visit">
            <ArrowUpRight size={22} />
          </span>
        </div>
        <div className="project-browser">
          <div className="project-browser-top">
            <span>● ● ●</span>
            <span>{new URL(project.url).hostname.replace("www.", "")}</span>
            <span>↗</span>
          </div>
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} website preview`}
              loading="lazy"
            />
          ) : (
            <div className="project-typography">
              <small>{project.category}</small>
              <strong>{project.name}</strong>
              <Aperture size={72} />
              <span>{project.description}</span>
            </div>
          )}
        </div>
        <div className="work-visual-caption">{project.display}</div>
      </a>
      <div className="work-caption">
        <div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
        <span>{project.category}</span>
      </div>
    </Reveal>
  );
}
function SelectedWork({ onNavigate }) {
  return (
    <section className="s-section selected-work">
      <Reveal className="section-heading">
        <div>
          <Label>02 / SELECTED WORK</Label>
          <h2>
            Different ambitions.
            <br />
            <em>Same obsession.</em>
          </h2>
        </div>
        <div>
          <p>
            Real businesses. Individual stories.
            <br />
            Take a look at what we’re building.
          </p>
          <a
            className="text-link"
            href="/portfolio"
            onClick={(e) => onNavigate(e, "/portfolio")}
          >
            The complete collection <ArrowUpRight size={18} />
          </a>
        </div>
      </Reveal>
      <div className="work-grid">
        {WORK.filter((p) => p.featured)
          .slice(0, 4)
          .map((p, i) => (
            <WorkCard key={p.id} project={p} index={i} />
          ))}
      </div>
    </section>
  );
}
function Expertise({ full = false }) {
  const [active, setActive] = useState(0);
  return (
    <section
      className={`s-section expertise-section ${full ? "full-expertise" : ""}`}
      id="expertise"
    >
      <Reveal className="section-heading">
        <div>
          <Label>03 / WHAT WE BRING</Label>
          <h2>
            Good design.
            <br />
            Serious <em>capability.</em>
          </h2>
        </div>
        <p>
          One connected team.
          <br />
          From the first sketch to what’s next.
        </p>
      </Reveal>
      <div className="expertise-grid">
        <Reveal className="expertise-art">
          <span className="art-label">THE SWEET SPOT</span>
          <div className="venn">
            <motion.div
              animate={{ rotate: active * 45 }}
              transition={{ duration: 1, ease }}
            >
              <span />
              <span />
              <span />
            </motion.div>
            <strong>
              Ideas.
              <br />
              Design.
              <br />
              <em>Technology.</em>
            </strong>
          </div>
          <span className="art-bottom">
            BETTER, TOGETHER. <Plus size={18} />
          </span>
        </Reveal>
        <div className="service-list">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className={active === i ? "service active" : "service"}>
                <button
                  onClick={() => setActive(active === i ? -1 : i)}
                  aria-expanded={active === i}
                  aria-controls={`service-${i}`}
                >
                  <span className="service-index">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <span>
                    {active === i ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active === i && (
                    <motion.div
                      id={`service-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      <div className="service-content">
                        <p>{s.text}</p>
                        <div className="tags">
                          {s.tags.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function UxSection({ onNavigate }) {
  const [screen, setScreen] = useState(0);
  return (
    <section className="s-section ux-section">
      <Reveal className="ux-copy">
        <Label>DESIGN IS HOW IT FEELS</Label>
        <h2>
          Looks that stop you.
          <br />
          Experiences that
          <br />
          <em>move you.</em>
        </h2>
        <p>
          Great UI catches the eye. Great UX knows what happens next. We design
          both: the visual details that make your brand unmistakable, and the
          journeys that make it easy to choose you.
        </p>
        <div className="ux-points">
          <span>
            <Check size={16} /> Clear user journeys
          </span>
          <span>
            <Check size={16} /> Interactive prototypes
          </span>
          <span>
            <Check size={16} /> Consistent design systems
          </span>
        </div>
        <LinkButton onNavigate={onNavigate} pale>
          Let’s design something better
        </LinkButton>
      </Reveal>
      <Reveal className="ux-playground">
        <div className="ux-playground-top">
          <span>SMALL DETAILS. BIG DIFFERENCE.</span>
          <span>↗</span>
        </div>
        <motion.div
          className="phone-preview"
          whileHover={{ rotate: 3, y: -6 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <div className="phone-notch" />
          <div className="phone-status">
            9:41 <span>••• ▰</span>
          </div>
          <div className="phone-greeting">
            A little space
            <br />
            for <em>good things.</em>
          </div>
          <div className="phone-widget">
            <span>YOUR NEXT ADVENTURE</span>
            <div className="phone-landscape">
              <div />
              <div />
              <div />
            </div>
            <strong>
              {
                ["Go somewhere new.", "Find your people.", "Make it happen."][
                  screen
                ]
              }
            </strong>
            <span className="phone-widget-foot">
              Made for the moments that matter. <ArrowUpRight size={15} />
            </span>
          </div>
          <div className="phone-bottom">
            {[Globe2, Layers3, Sparkles].map((Icon, i) => (
              <button
                key={i}
                aria-label={
                  [
                    "Explore design concept",
                    "Connections design concept",
                    "Ideas design concept",
                  ][i]
                }
                aria-pressed={screen === i}
                onClick={() => setScreen(i)}
                className={screen === i ? "active" : ""}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </motion.div>
        <div className="design-chip chip-a">
          <Layers3 size={17} /> UI / UX
        </div>
        <div className="design-chip chip-b">
          <span className="swatch" />
          <span className="swatch" />
          <span className="swatch" /> A visual language, all yours.
        </div>
        <div className="ux-caption">
          AN INTERACTIVE DESIGN EXPLORATION
          <br />
          <span>Try the navigation. Feel the difference.</span>
        </div>
      </Reveal>
    </section>
  );
}
function Process() {
  const steps = [
    [
      "Discover",
      "First, we get curious.",
      "Your audience, your ambition, and the problem worth solving. We start by listening.",
    ],
    [
      "Design",
      "Make the idea tangible.",
      "User flows, visual direction, and an interactive prototype. You see where we’re going.",
    ],
    [
      "Develop",
      "Care in every detail.",
      "Responsive interfaces, connected systems, and regular reviews. Built together, step by step.",
    ],
    [
      "Launch & evolve",
      "The beginning of what’s next.",
      "Testing, launch, handover, and an agreed support plan. Ready for the real world.",
    ],
  ];
  return (
    <section className="s-section process-section">
      <Reveal className="section-heading">
        <div>
          <Label>04 / FROM WHAT IF TO WHAT’S NEXT</Label>
          <h2>
            Big ideas.
            <br />
            <em>Clear steps.</em>
          </h2>
        </div>
        <p>
          No disappearing acts. No mystery.
          <br />
          Just a considered process, together.
        </p>
      </Reveal>
      <div className="process-grid">
        {steps.map(([name, title, text], i) => (
          <Reveal className="process-step" key={name} delay={i * 0.12}>
            <span className="process-number">
              0{i + 1}
              <ArrowUpRight size={19} />
            </span>
            <div className="process-line" />
            <h3>{name}</h3>
            <strong>{title}</strong>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
const faqs = [
  [
    "What can you help us build?",
    "We design UI/UX, brand websites, online stores, dashboards, mobile apps, and AI integrations. Bring the idea or the business problem; we’ll work out the right scope together.",
  ],
  [
    "Can you redesign our existing website?",
    "Yes. We can rethink the visual direction, simplify user journeys, and rebuild the experience around your brand. We first review what should stay, what needs to change, and how the existing site is hosted.",
  ],
  [
    "How much does a project cost?",
    "The price depends on the pages, features, content, and integrations. Share a short brief and we’ll provide a written scope and estimate before work begins.",
  ],
  [
    "Do we own the finished work?",
    "Ownership, source-code handover, third-party licences, and ongoing hosting are clearly covered in the project agreement. We’ll walk through these with you before starting.",
  ],
];
function FAQ() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="s-section faq-section">
      <Reveal>
        <Label>A FEW GOOD QUESTIONS</Label>
        <h2>
          Before we
          <br />
          <em>make a start.</em>
        </h2>
      </Reveal>
      <div>
        {faqs.map(([q, a], i) => (
          <Reveal className="faq-item" key={q}>
            <button
              aria-expanded={open === i}
              aria-controls={`answer-${i}`}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              {q}
              {open === i ? <Minus size={19} /> : <Plus size={19} />}
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  id={`answer-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function CTA({ onNavigate }) {
  return (
    <section className="s-cta">
      <Reveal>
        <Label light>YOUR NEXT CHAPTER STARTS WITH A CONVERSATION</Label>
        <h2>
          Have a <em>mad idea?</em>
          <br />
          Let’s make it matter.
        </h2>
        <LinkButton onNavigate={onNavigate} pale>
          Tell us what you’re thinking
        </LinkButton>
      </Reveal>
      <motion.span
        aria-hidden="true"
        className="cta-asterisk"
        whileInView={{ rotate: 90 }}
        transition={{ duration: 2, ease }}
      >
        ✳
      </motion.span>
      <div className="cta-bottom">
        <span>DESIGN × TECHNOLOGY × A LITTLE MADNESS</span>
        <span>BUILT IN HYDERABAD. OPEN TO THE WORLD.</span>
      </div>
    </section>
  );
}
function Home({ onNavigate }) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Marquee />
      <Intro />
      <SelectedWork onNavigate={onNavigate} />
      <Expertise />
      <UxSection onNavigate={onNavigate} />
      <Process />
      <FAQ />
      <CTA onNavigate={onNavigate} />
    </>
  );
}
function Portfolio({ onNavigate }) {
  const [category, setCategory] = useState("All work"),
    [search, setSearch] = useState(""),
    [layout, setLayout] = useState("grid");
  const cats = [
    "All work",
    "Websites",
    "UI/UX",
    "Commerce",
    "Platforms",
    "Mobile",
    "AI & Tools",
  ];
  const projects = WORK.filter(
    (p) =>
      (category === "All work" || p.filters.includes(category)) &&
      `${p.name} ${p.description} ${p.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <section className="s-section page-intro">
        <Reveal>
          <Label>THE MADTECH COLLECTION</Label>
          <h1>
            Made with intent.
            <br />
            <em>Built to stand out.</em>
          </h1>
          <div className="page-intro-bottom">
            <p>
              Different industries. Different challenges. A shared belief
              <br className="desktop-break" /> that good digital experiences
              make a difference.
            </p>
            <span className="index-counter">
              {String(WORK.length).padStart(2, "0")}
              <small>PROJECTS & EXPLORATIONS</small>
            </span>
          </div>
        </Reveal>
      </section>
      <section className="s-section portfolio-section">
        <Reveal className="portfolio-tools">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter projects"
          >
            {cats.map((c) => (
              <button
                key={c}
                aria-pressed={c === category}
                className={c === category ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
                {c === category && <motion.span layoutId="filter-active" />}
              </button>
            ))}
          </div>
          <div className="portfolio-search">
            <Search size={17} />
            <input
              aria-label="Search projects"
              placeholder="Find a project"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              aria-label={
                layout === "grid" ? "Show project list" : "Show project grid"
              }
              onClick={() => setLayout(layout === "grid" ? "list" : "grid")}
            >
              {layout === "grid" ? (
                <List size={19} />
              ) : (
                <LayoutGrid size={19} />
              )}
            </button>
          </div>
        </Reveal>
        <p className="result-count" role="status">
          {projects.length} {projects.length === 1 ? "project" : "projects"} /{" "}
          {category}
          {search && ` / “${search}”`}
        </p>
        <div
          className={
            layout === "grid" ? "work-grid portfolio-grid" : "portfolio-list"
          }
        >
          {projects.map((p, i) =>
            p.url && layout === "grid" ? (
              <WorkCard key={p.id} project={p} index={i} />
            ) : (
              <Reveal className="archive-row" key={p.id}>
                <span className="archive-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                </div>
                <span className="archive-category">{p.category}</span>
                {p.url ? (
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={p.url}
                    aria-label={`Visit ${p.name}`}
                    className="archive-link"
                  >
                    View project <ArrowUpRight size={19} />
                  </a>
                ) : (
                  <a
                    href={`/contact?project=${encodeURIComponent(p.name)}`}
                    onClick={(e) =>
                      onNavigate(
                        e,
                        `/contact?project=${encodeURIComponent(p.name)}`,
                      )
                    }
                    className="archive-link"
                  >
                    Request a walkthrough <ArrowUpRight size={19} />
                  </a>
                )}
              </Reveal>
            ),
          )}
        </div>
        {projects.length === 0 && (
          <div className="empty-results">
            <Search size={30} />
            <h3>No projects found.</h3>
            <p>Try another name or explore a different category.</p>
            <button
              className="text-link"
              onClick={() => {
                setCategory("All work");
                setSearch("");
              }}
            >
              Reset filters <ArrowRight size={17} />
            </button>
          </div>
        )}
        <p className="portfolio-note">
          A collection of client websites, products, internal tools, and design
          explorations. Projects without a public link are available to discuss
          in a walkthrough.
        </p>
      </section>
      <CTA onNavigate={onNavigate} />
    </>
  );
}
function Contact() {
  const [service, setService] = useState("Website"),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const project =
    new URLSearchParams(window.location.search).get("project") || "";
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("");
    const f = new FormData(e.currentTarget);
    const payload = {
      name: f.get("name"),
      email: f.get("email"),
      phone: f.get("phone"),
      service,
      message: f.get("message"),
    };
    try {
      const endpoint =
        import.meta.env.VITE_CONTACT_API_URL ||
        "https://formspree.io/f/xyyqpewy";
      const r = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!r.ok) throw new Error();
      setStatus("success");
      e.target.reset();
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <section className="s-section contact-page">
        <Reveal className="contact-heading">
          <Label>LET’S START SOMETHING GOOD</Label>
          <h1>
            Your idea.
            <br />
            Our <em>next obsession.</em>
          </h1>
          <p>
            A thought, a brief, or just a “what if”.
            <br />
            We’d love to hear it.
          </p>
          <div className="contact-details">
            <a href={`mailto:${COMPANY.email}`}>
              <Mail size={19} />
              <span>
                WRITE TO US<strong>{COMPANY.email}</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href="https://wa.me/917095682464"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={19} />
              <span>
                CALL OR WHATSAPP<strong>{COMPANY.phone}</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>
            <div>
              <MapPin size={19} />
              <span>
                OUR CORNER OF THE WORLD<strong>Hyderabad, India</strong>
              </span>
              <Globe2 size={18} />
            </div>
          </div>
          <div className="contact-stamp">
            <span className="available-dot" /> GOOD CONVERSATIONS MAKE GREAT
            THINGS.
          </div>
        </Reveal>
        <Reveal className="contact-form-card" delay={0.15}>
          <div className="form-card-heading">
            <span>01 / A LITTLE ABOUT YOUR IDEA</span>
            <ArrowUpRight size={22} />
          </div>
          <form onSubmit={submit}>
            <div className="form-two">
              <label>
                Your name <span>*</span>
                <input
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="How should we call you?"
                  maxLength={120}
                />
              </label>
              <label>
                Email address <span>*</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  maxLength={200}
                />
              </label>
            </div>
            <label>
              Phone / WhatsApp <small>OPTIONAL</small>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="A number to reach you"
                maxLength={30}
              />
            </label>
            <fieldset>
              <legend>What are you thinking?</legend>
              <div className="service-options">
                {[
                  "Website",
                  "UI/UX design",
                  "Mobile app",
                  "AI & automation",
                  "Something else",
                ].map((v) => (
                  <button
                    type="button"
                    key={v}
                    aria-pressed={service === v}
                    onClick={() => setService(v)}
                    className={service === v ? "active" : ""}
                  >
                    {v}
                    {service === v && <Check size={14} />}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              Tell us a little more <span>*</span>
              <textarea
                name="message"
                required
                rows={4}
                minLength={10}
                maxLength={5000}
                placeholder="The idea, the challenge, the dream. We’re all ears."
                defaultValue={
                  project ? `I'd like a walkthrough of ${project}. ` : ""
                }
              />
            </label>
            <p className="form-privacy">
              We’ll use these details to respond to your enquiry.{" "}
              <a href="/privacy-policy">Privacy policy</a>
            </p>
            <button
              className="s-button submit-button"
              disabled={busy}
              type="submit"
            >
              {busy ? "Sending your idea…" : "Let’s make a start"}
              <span>
                <Send size={18} />
              </span>
            </button>
            {status === "success" && (
              <p className="form-status success" role="status">
                <CheckCircle2 size={18} />
                Your message is on its way. Thank you for sharing your idea.
              </p>
            )}
            {status === "error" && (
              <p className="form-status" role="alert">
                We couldn’t send this right now. Please{" "}
                <a href={`mailto:${COMPANY.email}`}>email us</a> or{" "}
                <a href="https://wa.me/917095682464">message us on WhatsApp</a>.
              </p>
            )}
          </form>
        </Reveal>
      </section>
      <section className="s-section contact-next">
        <Reveal>
          <Label>WHAT HAPPENS NEXT?</Label>
        </Reveal>
        <div>
          {[
            [
              "We get to know the idea.",
              "A conversation about your goals, audience, and the details that matter.",
            ],
            [
              "We shape a clear direction.",
              "The right approach, a realistic scope, and a written estimate.",
            ],
            [
              "We make something worth making.",
              "Design, development, and thoughtful collaboration from start to finish.",
            ],
          ].map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.1}>
              <span>0{i + 1}</span>
              <h3>{a}</h3>
              <p>{b}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
function Footer({ onNavigate }) {
  return (
    <motion.footer
      className="s-footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="footer-top">
        <div>
          <Brand onNavigate={onNavigate} />
          <p>
            A little imagination.
            <br />A lot of care. Make anything digital.
          </p>
        </div>
        <div className="footer-links">
          <span>TAKE A LOOK</span>
          {[
            ["/", "Home"],
            ["/portfolio", "Portfolio"],
            ["/services", "Expertise & UI/UX"],
            ["/contact", "Let’s talk"],
            ["/squadride", "SquadRide"],
          ].map(([p, n]) => (
            <a key={p} href={p} onClick={(e) => onNavigate(e, p)}>
              {n}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
        <div className="footer-connect">
          <span>GOOD THINGS START WITH HELLO</span>
          <a href={`mailto:${COMPANY.email}`}>
            Say hello <ArrowUpRight size={27} />
          </a>
          <p>
            {COMPANY.email}
            <br />
            Hyderabad, India · Working everywhere.
          </p>
          <a className="footer-phone" href={COMPANY.phoneHref}>
            {COMPANY.phone}
          </a>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        make anything<span> digital.</span>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MadTech Solutions</span>
        <div>
          {LEGAL_DOCS.map((doc) => (
            <a
              key={doc.path}
              href={doc.path}
              onClick={(e) => onNavigate(e, doc.path)}
            >
              {doc.title}
            </a>
          ))}
        </div>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            });
          }}
        >
          BACK TO TOP ↑
        </a>
      </div>
    </motion.footer>
  );
}
export default function App() {
  const [route, setRoute] = useState(() => normalize(window.location.pathname));
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const mainRef = useRef(null);
  const legal = LEGAL_BY_PATH[route];
  const product = route === "/squadride";
  const legacy = Boolean(legal || product);
  useScrollReveal([route]);
  function navigate(e, to) {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0))
      return;
    if (e) e.preventDefault();
    window.history.pushState({}, "", to);
    setRoute(normalize(new URL(to, window.location.origin).pathname));
    window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(() =>
      mainRef.current?.focus({ preventScroll: true }),
    );
  }
  useEffect(() => {
    const pop = () => {
      setRoute(normalize(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("studio-theme", !legacy);
    document.body.classList.toggle(
      "sr-page",
      product || Boolean(legal?.path.startsWith("/squadride")),
    );
    const title =
      route === "/portfolio"
        ? "Our work"
        : route === "/contact"
          ? "Let’s talk"
          : route === "/services"
            ? "Design, UI/UX & development"
            : "Make anything digital";
    if (!legacy) document.title = `${title} — MadTech Solutions`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical)
      canonical.href = `https://www.madtechsolutions.tech${route === "/" ? "/" : route}`;
    return () => {
      document.body.classList.remove("studio-theme", "sr-page");
    };
  }, [route, legacy, product, legal]);
  const known = ["/", "/portfolio", "/contact", "/services"].includes(route);
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className={legacy ? "legacy-site" : "studio"}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {!legacy && (
          <motion.div className="scroll-progress" style={{ scaleX }} />
        )}
        <Navigation route={route} onNavigate={navigate} />
        {legacy ? (
          legal ? (
            <LegalPage doc={legal} onNavigate={navigate} />
          ) : (
            <SquadRideLanding
              onNavigate={navigate}
              onCursorEnter={() => {}}
              onCursorLeave={() => {}}
            />
          )
        ) : (
          <main id="main-content" ref={mainRef} tabIndex={-1}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={route}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {route === "/portfolio" ? (
                  <Portfolio onNavigate={navigate} />
                ) : route === "/contact" ? (
                  <Contact />
                ) : route === "/services" ? (
                  <>
                    <section className="s-section page-intro">
                      <Reveal>
                        <Label>DESIGN THINKING. ENGINEERING CARE.</Label>
                        <h1>
                          From the first spark
                          <br />
                          to <em>what comes next.</em>
                        </h1>
                        <p>
                          UI/UX, websites, apps, and intelligent integrations.
                          <br />
                          Considered as one connected experience.
                        </p>
                      </Reveal>
                    </section>
                    <Expertise full />
                    <UxSection onNavigate={navigate} />
                    <Process />
                    <CTA onNavigate={navigate} />
                  </>
                ) : known ? (
                  <Home onNavigate={navigate} />
                ) : (
                  <section className="s-section page-intro">
                    <Label>404 / A LITTLE OFF COURSE</Label>
                    <h1>
                      Let’s find
                      <br />
                      <em>your way back.</em>
                    </h1>
                    <LinkButton href="/" onNavigate={navigate}>
                      Back to home
                    </LinkButton>
                  </section>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        )}
        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
