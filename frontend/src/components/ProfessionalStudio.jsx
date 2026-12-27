import React, { lazy, Suspense, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Plus,
  Minus,
  Check,
  Layers,
  Code2,
  Smartphone,
  Workflow,
  Globe,
  Search,
  Play,
  Pause,
} from "lucide-react";
import { COMPANY } from "../data/siteContent";
import { LEGAL_DOCS } from "../data/legalContent";
import { SERVICE_PAGES } from "../data/servicePages";
const DigitalMatter = lazy(() => import("./DigitalMatter"));

export const SHOWCASE = [
  {
    id: "shoot",
    name: "Shoot @ Sight",
    category: "Photography & film",
    type: "Websites",
    image: "/work/shoot.jpg",
    url: "https://www.shootatsightweddings.com/",
    color: "#e9e5dd",
    summary: "An image-led home for wedding photography and cinematic films.",
    scope: ["Website design", "Portfolio experience", "Development"],
    detail:
      "A photography portfolio built around the work. Collections, films and contact information give couples a clear way to explore the studio and make an enquiry.",
  },
  {
    id: "kmc",
    name: "Kriss Maagiic Crystals",
    category: "Commerce & discovery",
    type: "Commerce",
    image: "/work/crystals.jpg",
    url: "https://www.krissmaagiiccrystals.com/",
    color: "#e9e4f0",
    summary:
      "A digital storefront for crystals, services and personal discovery.",
    scope: ["E-commerce", "UI/UX design", "Development"],
    detail:
      "A shopping experience that brings product discovery, collections and service bookings together in one digital storefront.",
  },
  {
    id: "ride",
    name: "Ride For You EV",
    category: "Electric mobility",
    type: "Websites",
    image: "/work/ride.jpg",
    url: "https://rideforyouev.com/",
    color: "#dfeae7",
    summary: "From comparing electric scooters to booking a test ride.",
    scope: ["Product catalogue", "Website design", "Development"],
    detail:
      "A vehicle catalogue with battery configurations, visible pricing, showroom information and a clear route to a test-ride enquiry.",
  },
  {
    id: "kinnred",
    name: "Kindred",
    category: "Social & mobile",
    type: "Mobile",
    color: "#f4e8e3",
    summary:
      "A mobile experience for discovery, conversations and shared plans.",
    scope: ["Product design", "Mobile application", "Backend integration"],
    detail:
      "A social mobile product bringing profile discovery, Pings, Plans and Circles into a connected experience. A private product walkthrough is available on request.",
  },
  {
    id: "shaik",
    name: "Shaik & Reddy Associates",
    category: "Professional services",
    type: "Websites",
    image: "/work/shaik.jpg",
    url: "https://shaikandreddyassociates.com/",
    color: "#e3e9ed",
    summary:
      "Clear service information for an accounting and taxation practice.",
    scope: ["Business website", "Service structure", "Development"],
    detail:
      "A business website presenting accounting, taxation, bookkeeping and compliance services, with dedicated information about the practice and how to get in touch.",
  },
  {
    id: "botq",
    name: "BotQ",
    category: "Project showcase",
    type: "Platforms",
    color: "#101b34",
    summary: "A closer look, in a personal walkthrough.",
    scope: ["Private project showcase"],
    detail:
      "BotQ is part of our project collection. Contact us for project details and a private walkthrough.",
  },
  {
    id: "bamboo",
    name: "Bamboo",
    category: "Commerce concept",
    type: "Commerce",
    image: "/work/bamboo.webp",
    color: "#e7ebdf",
    summary: "A considered shopping experience for a sample sustainable brand.",
    scope: ["Commerce concept", "Shopping experience", "Development"],
    detail:
      "A commerce concept exploring catalogue navigation, filtering, saved items and checkout. Bamboo is presented as a sample brand and demonstration project.",
  },
];
export const caseStudies = Object.fromEntries(SHOWCASE.map((p) => [p.id, p]));
const ease = [0.22, 1, 0.36, 1];
function Enter({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.75, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
function Link({
  to = "/contact",
  onNavigate,
  children,
  className = "",
  ...props
}) {
  return (
    <a
      href={to}
      className={className}
      onClick={onNavigate ? (e) => onNavigate(e, to) : undefined}
      {...props}
    >
      {children}
    </a>
  );
}
function Button({
  children = "Let’s talk",
  to = "/contact",
  onNavigate,
  secondary = false,
}) {
  return (
    <Link
      to={to}
      onNavigate={onNavigate}
      className={`f-button ${secondary ? "secondary" : ""}`}
    >
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
function Kicker({ children }) {
  return (
    <p className="f-kicker">
      <span />
      {children}
    </p>
  );
}
function Tilt({ children, className = "", style = {} }) {
  const reduced = useReducedMotion(),
    x = useMotionValue(0),
    y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
      stiffness: 100,
      damping: 20,
    }),
    ry = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
      stiffness: 100,
      damping: 20,
    });
  return (
    <motion.div
      className={className}
      style={{
        ...style,
        rotateX: reduced ? 0 : rx,
        rotateY: reduced ? 0 : ry,
        transformPerspective: 1200,
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
function ProjectVisual({ p }) {
  if (p.id === "kinnred")
    return (
      <div className="f-kindred">
        <span className="f-kindred-word">
          kindred<span>✳</span>
        </span>
        <div className="f-phone">
          <div className="f-phone-top">
            <span>9:41</span>
            <span>● ▰</span>
          </div>
          <strong>
            Your people.
            <br />
            Closer.
          </strong>
          <div className="f-profile-mini">
            {["ananya", "arjun", "meera", "rohan"].map((n, i) => (
              <img
                key={n}
                src={`/work/kindred-${n}.jpg`}
                alt=""
                loading="lazy"
              />
            ))}
          </div>
          <div className="f-phone-nav">
            <span>●</span>◇<span>♧</span>○
          </div>
        </div>
        <span className="f-product-label">Mobile product presentation</span>
      </div>
    );
  if (p.id === "botq")
    return (
      <div className="f-botq">
        <div className="f-q-orbit" />
        <span>
          Bot<span className="f-q-letter">Q</span>
          <i>↗</i>
        </span>
        <small>PROJECT SHOWCASE / MADTECH</small>
      </div>
    );
  return (
    <div className={`f-browser ${p.id === "bamboo" ? "f-bamboo" : ""}`}>
      <div className="f-browser-bar">
        <i />
        <i />
        <i />
        <span>
          {p.url
            ? new URL(p.url).hostname.replace("www.", "")
            : "BAMBOO / COMMERCE CONCEPT"}
        </span>
      </div>
      <img
        src={p.image}
        alt={`${p.name} ${p.id === "bamboo" ? "concept imagery" : "website screenshot"}`}
        width="1440"
        height="1000"
        loading="lazy"
      />
    </div>
  );
}
export function ProfessionalWorkCard({ project, index = 0, onNavigate }) {
  const p = SHOWCASE.find((x) => x.id === project.id) || project;
  return (
    <Enter
      className={`f-project f-project-${p.id}`}
      delay={Math.min(index * 0.04, 0.15)}
    >
      <Link
        className="f-project-link"
        to={`/work/${p.id}`}
        onNavigate={onNavigate}
        aria-label={`Explore ${p.name}`}
      >
        <Tilt className="f-project-visual" style={{ background: p.color }}>
          <ProjectVisual p={p} />
          <span className="f-project-open">
            <ArrowUpRight size={23} />
          </span>
        </Tilt>
        <div className="f-project-caption">
          <div>
            <h3>{p.name}</h3>
            <p>{p.category}</p>
          </div>
          <ArrowUpRight size={20} />
        </div>
      </Link>
    </Enter>
  );
}

export function ProfessionalHome({ onNavigate }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <section className={`f-hero f-wrap ${paused ? "f-paused" : ""}`}>
        <div className="f-hero-heading">
          <Enter>
            <Kicker>DESIGN. DEVELOPMENT. POSSIBILITIES.</Kicker>
            <h1>
              Make anything
              <br />
              <span>digital.</span>
              <i aria-hidden="true">✳</i>
            </h1>
          </Enter>
          <Enter className="f-hero-aside" delay={0.15}>
            <p>
              A business. An idea. A better way of doing things. We design and
              build the digital experience that brings it to life.
            </p>
            <div>
              <Button onNavigate={onNavigate}>Bring us your idea</Button>
              <Link
                to="/portfolio"
                onNavigate={onNavigate}
                className="f-text-link"
              >
                Explore our work <ArrowDown size={17} />
              </Link>
            </div>
          </Enter>
        </div>
        <Enter className={`f-world ${paused ? "f-paused" : ""}`} delay={0.15}>
          <div className="f-world-grid" />
          <Suspense
            fallback={
              <img
                className="f-matter-poster"
                src="/images/fresh-matter.jpg"
                alt="Blue and silver building blocks becoming digital forms"
              />
            }
          >
            <DigitalMatter
              key={paused ? "paused" : "playing"}
              paused={paused}
              className="f-digital-matter"
            />
          </Suspense>
          <div className="f-world-label">
            <span className="f-live-dot" />
            FROM POSSIBILITY TO PRODUCT
          </div>
          <motion.div
            className="f-floating f-floating-web"
            animate={paused ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Globe size={20} />
            <div>
              <strong>Web experiences</strong>
              <span>Built around your business.</span>
            </div>
          </motion.div>
          <motion.div
            className="f-floating f-floating-app"
            animate={paused ? {} : { y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Smartphone size={20} />
            <div>
              <strong>Ideas, in your hands.</strong>
              <span>Mobile products & platforms</span>
            </div>
          </motion.div>
          <div className="f-world-bottom">
            <span>THINK IT. DESIGN IT. BUILD IT.</span>
            <button
              onClick={() => setPaused(!paused)}
              aria-label={
                paused ? "Play hero animation" : "Pause hero animation"
              }
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <span>INTERACTIVE 3D / MOVE TO EXPLORE</span>
          </div>
        </Enter>
        <div className="f-trust-line">
          <span>
            Different businesses.
            <br />
            <strong>One digital partner.</strong>
          </span>
          <div>
            {[
              "Shoot @ Sight",
              "Kriss Maagiic",
              "Ride For You",
              "Kindred",
              "Shaik & Reddy",
              "BotQ",
              "Bamboo",
            ].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="f-section f-wrap" id="selected-work">
        <Enter className="f-section-head">
          <div>
            <Kicker>SELECTED WORK / 01—07</Kicker>
            <h2>
              A few things we’ve
              <br />
              made digital.
            </h2>
          </div>
          <div>
            <p>
              Different industries, ambitions and audiences. Explore the work
              that brings our approach to life.
            </p>
            <Link
              to="/portfolio"
              onNavigate={onNavigate}
              className="f-text-link"
            >
              All projects <ArrowUpRight size={17} />
            </Link>
          </div>
        </Enter>
        <div className="f-project-grid">
          {SHOWCASE.slice(0, 4).map((p, i) => (
            <ProfessionalWorkCard
              key={p.id}
              project={p}
              index={i}
              onNavigate={onNavigate}
            />
          ))}
        </div>
        <div className="f-project-grid f-project-secondary">
          {SHOWCASE.slice(4).map((p, i) => (
            <ProfessionalWorkCard
              key={p.id}
              project={p}
              index={i}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
      <ProfessionalServices compact onNavigate={onNavigate} />
      <section className="f-section f-wrap f-craft">
        <Enter className="f-craft-image">
          <img
            src="/images/fresh-design.jpg"
            alt="Illustrative designer shaping a website through paper wireframes and interface design"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <span className="f-image-note">
            GOOD PRODUCTS START WITH UNDERSTANDING.
          </span>
        </Enter>
        <Enter className="f-craft-copy">
          <Kicker>UI/UX, WITH A PURPOSE</Kicker>
          <h2>
            Beautiful is a start.
            <br />
            Useful is the point.
          </h2>
          <p>
            Before we choose a colour or write a line of code, we work out who
            it’s for, what they need, and what should happen next.
          </p>
          <div className="f-craft-points">
            {[
              [
                "01",
                "Clarity before decoration",
                "Clear structure, familiar navigation and content that answers real questions.",
              ],
              [
                "02",
                "Designed as one experience",
                "Responsive interfaces, consistent interactions and a considered visual system.",
              ],
              [
                "03",
                "Built to be used",
                "Working software reviewed against the brief, across the screens that matter.",
              ],
            ].map(([n, t, b]) => (
              <div key={n}>
                <span>{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/services" onNavigate={onNavigate} className="f-text-link">
            Our design & development approach <ArrowUpRight size={18} />
          </Link>
        </Enter>
      </section>
      <ProfessionalProcess />
      <section className="f-section f-wrap f-about-strip">
        <Enter>
          <Kicker>THE STUDIO BEHIND THE SCREEN</Kicker>
          <h2>
            Small enough to care.
            <br />
            Curious enough to
            <br />
            build what’s next.
          </h2>
          <Link to="/about" onNavigate={onNavigate} className="f-text-link">
            Meet MadTech <ArrowUpRight size={18} />
          </Link>
        </Enter>
        <Enter>
          <p>
            We’re MadTech Solutions, a design and development studio based in
            Hyderabad. We work with businesses to turn their ideas, services and
            everyday operations into useful digital experiences.
          </p>
          <img
            src="/images/fresh-engineering.jpg"
            alt="Illustrative developer working on code and an application interface"
            width="1536"
            height="1024"
            loading="lazy"
          />
        </Enter>
      </section>
      <ProfessionalFAQ />
      <ProfessionalCTA onNavigate={onNavigate} />
    </>
  );
}

const capabilities = [
  {
    name: "Design the experience.",
    icon: Layers,
    label: "UI/UX & PRODUCT DESIGN",
    copy: "Understand the people. Connect the steps. Design an interface that feels clear from the first interaction.",
    items: [
      "User flows & information architecture",
      "Wireframes & interactive prototypes",
      "Interface design & design systems",
    ],
    image: "design",
  },
  {
    name: "Build the product.",
    icon: Code2,
    label: "WEB & MOBILE DEVELOPMENT",
    copy: "From a brand website to a mobile application. Bring the design to life with the features and integrations your business needs.",
    items: [
      "Business websites & e-commerce",
      "Web apps, dashboards & portals",
      "Mobile apps & backend systems",
    ],
    image: "engineering",
  },
  {
    name: "Connect the business.",
    icon: Workflow,
    label: "AUTOMATION & INTEGRATIONS",
    copy: "Make the work behind your business digital too. Connect tools, simplify repetitive tasks and create more useful workflows.",
    items: [
      "Business software & internal tools",
      "API integrations & custom workflows",
      "Practical AI features & automation",
    ],
    image: "matter",
  },
];
export function ProfessionalServices({ onNavigate }) {
  const [active, setActive] = useState(0),
    c = capabilities[active];
  return (
    <section className="f-capabilities">
      <div className="f-wrap f-section">
        <Enter className="f-section-head">
          <div>
            <Kicker>WHAT WE DO</Kicker>
            <h2>
              From your first “what if”
              <br />
              to the thing that works.
            </h2>
          </div>
          <p>
            One connected team for the design, technology and thinking your
            project needs.
          </p>
        </Enter>
        <div className="f-capability-layout">
          <div>
            <div
              className="f-capability-tabs"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Our capabilities"
            >
              {capabilities.map((item, i) => (
                <button
                  key={item.name}
                  role="tab"
                  tabIndex={active === i ? 0 : -1}
                  id={`capability-${i}`}
                  aria-controls="capability-panel"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      const n = (active + (e.key === "ArrowDown" ? 1 : 2)) % 3;
                      setActive(n);
                      document.getElementById(`capability-${n}`)?.focus();
                    }
                  }}
                >
                  <span>0{i + 1}</span>
                  <h3>{item.name}</h3>
                  <ArrowUpRight size={25} />
                </button>
              ))}
            </div>
            <div
              id="capability-panel"
              role="tabpanel"
              aria-labelledby={`capability-${active}`}
              className="f-capability-copy"
            >
              <p>{c.copy}</p>
              <ul>
                {c.items.map((t) => (
                  <li key={t}>
                    <Check size={15} />
                    {t}
                  </li>
                ))}
              </ul>
              <Button onNavigate={onNavigate}>Discuss your project</Button>
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.figure
              key={active}
              className="f-capability-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src={`/images/fresh-${c.image}.jpg`}
                alt={`Illustrative ${c.label.toLowerCase()} scene`}
                width="1536"
                height="1024"
                loading="lazy"
              />
              <figcaption>
                <span>{c.label}</span>
                <ArrowUpRight size={17} />
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
export function ProfessionalProcess() {
  return (
    <section className="f-process">
      <div className="f-wrap f-section">
        <Enter className="f-section-head">
          <div>
            <Kicker>HOW WE GET THERE</Kicker>
            <h2>
              Clear steps.
              <br />
              Shared direction.
            </h2>
          </div>
          <p>
            You know what we’re working on, what needs your input, and what
            comes next.
          </p>
        </Enter>
        <div className="f-process-grid">
          {[
            [
              "Discover",
              "We understand the business, the people and the problem. Then we agree on the scope.",
            ],
            [
              "Design",
              "We explore the structure, create the visual direction and review the experience together.",
            ],
            [
              "Develop",
              "We build the working product, connect the systems and review real progress.",
            ],
            [
              "Deliver",
              "We check the agreed scope, prepare the launch and hand over the project.",
            ],
          ].map(([a, b], i) => (
            <Enter key={a} delay={i * 0.08}>
              <span className="f-step-number">
                0{i + 1}
                <ArrowRight size={18} />
              </span>
              <h3>{a}</h3>
              <p>{b}</p>
            </Enter>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProfessionalCTA({ onNavigate }) {
  return (
    <section className="f-cta">
      <div className="f-wrap">
        <Enter>
          <Kicker>GOT SOMETHING IN MIND?</Kicker>
          <h2>
            Let’s make
            <br />
            it <span>digital.</span>
            <ArrowUpRight />
          </h2>
          <div className="f-cta-bottom">
            <p>
              A new idea, an existing business,
              <br />
              or a process that could work better.
            </p>
            <Button onNavigate={onNavigate}>Start a conversation</Button>
          </div>
        </Enter>
      </div>
    </section>
  );
}
export function ProfessionalFAQ() {
  const [open, setOpen] = useState(null);
  const qs = [
    [
      "Where do we start?",
      "Tell us what you want to build or improve. We’ll discuss your audience, the current situation and what a useful outcome looks like, then propose a scope and estimate.",
    ],
    [
      "Can you redesign an existing website or app?",
      "Yes. We can review the structure, interface and functionality, then agree on what to improve and what to retain.",
    ],
    [
      "Do you offer UI/UX design separately?",
      "Yes. User flows, wireframes, interface design and interactive prototypes can be scoped as a separate design engagement.",
    ],
    [
      "What about hosting and support?",
      "Hosting, handover and any ongoing support are discussed as part of the project scope. You’ll know what is included before work starts.",
    ],
  ];
  return (
    <section className="f-wrap f-section f-faq">
      <Enter>
        <Kicker>A FEW PRACTICAL THINGS</Kicker>
        <h2>
          Before we
          <br />
          begin.
        </h2>
      </Enter>
      <div>
        {qs.map(([q, a], i) => (
          <div className="f-question" key={q}>
            <button
              aria-expanded={open === i}
              aria-controls={`answer-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {q}
              {open === i ? <Minus size={19} /> : <Plus size={19} />}
            </button>
            {open === i && <p id={`answer-${i}`}>{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
export function ProfessionalPortfolio({ onNavigate }) {
  const [filter, setFilter] = useState("All work"),
    [search, setSearch] = useState("");
  const projects = SHOWCASE.filter(
    (p) =>
      (filter === "All work" || p.type === filter) &&
      `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <section className="f-wrap f-page-heading">
        <Kicker>OUR WORK</Kicker>
        <h1>
          Different ideas.
          <br />
          <span>Made real.</span>
        </h1>
        <p>
          Websites, commerce, mobile products and digital platforms. A
          collection of work across different businesses and ambitions.
        </p>
      </section>
      <section className="f-wrap f-portfolio">
        <div className="f-portfolio-tools">
          <div role="group" aria-label="Filter projects">
            {["All work", "Websites", "Commerce", "Mobile", "Platforms"].map(
              (c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  aria-pressed={c === filter}
                  className={c === filter ? "active" : ""}
                >
                  {c}
                </button>
              ),
            )}
          </div>
          <label>
            <Search size={18} />
            <input
              aria-label="Search projects"
              placeholder="Find a project"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
        <p className="f-result-count" role="status">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
        <div className="f-project-grid">
          {projects.map((p, i) => (
            <ProfessionalWorkCard
              key={p.id}
              project={p}
              index={i}
              onNavigate={onNavigate}
            />
          ))}
        </div>
        {!projects.length && (
          <div className="f-empty">
            <h2>No matching projects.</h2>
            <button
              className="f-text-link"
              onClick={() => {
                setSearch("");
                setFilter("All work");
              }}
            >
              Reset filters <ArrowRight size={18} />
            </button>
          </div>
        )}
      </section>
      <ProfessionalCTA onNavigate={onNavigate} />
    </>
  );
}
export function ProfessionalAbout({ onNavigate }) {
  return (
    <>
      <section className="f-wrap f-page-heading">
        <Kicker>ABOUT MADTECH SOLUTIONS</Kicker>
        <h1>
          Curiosity meets
          <br />
          <span>craft.</span>
        </h1>
        <div className="f-about-intro">
          <p>
            We believe almost every idea has a digital possibility. Our job is
            to find the useful one—and build it with care.
          </p>
          <p>
            Based in Hyderabad, we work across UI/UX, websites, mobile
            applications and business software. The project might change. Our
            approach stays clear: understand it, design it, make it work.
          </p>
        </div>
      </section>
      <div className="f-wrap f-about-image">
        <img
          src="/images/fresh-engineering.jpg"
          alt="Illustrative software development workspace"
          width="1536"
          height="1024"
        />
      </div>
      <ProfessionalProcess />
      <ProfessionalCTA onNavigate={onNavigate} />
    </>
  );
}
export function ProfessionalCaseStudy({ id, onNavigate }) {
  const p = caseStudies[id];
  return (
    <>
      <section className="f-wrap f-case-heading">
        <Link to="/portfolio" onNavigate={onNavigate} className="f-text-link">
          ← Back to work
        </Link>
        <Kicker>{p.category.toUpperCase()}</Kicker>
        <h1>{p.name}</h1>
        <p>{p.summary}</p>
        <div className="f-case-meta">
          <span>{p.scope.join(" / ")}</span>
          {p.url ? (
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="f-text-link"
            >
              Visit live website <ArrowUpRight size={17} />
            </a>
          ) : (
            <Link
              to={`/contact?project=${encodeURIComponent(p.name)}`}
              onNavigate={onNavigate}
              className="f-text-link"
            >
              Request a walkthrough <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
      </section>
      <div className="f-wrap f-case-art" style={{ background: p.color }}>
        <ProjectVisual p={p} />
      </div>
      <section className="f-wrap f-section f-case-detail">
        <Kicker>THE PROJECT</Kicker>
        <div>
          <h2>{p.summary}</h2>
          <p>{p.detail}</p>
        </div>
      </section>
      <ProfessionalCTA onNavigate={onNavigate} />
    </>
  );
}
export function ProfessionalFooter({ onNavigate }) {
  return (
    <footer className="s-footer">
      <div className="f-wrap">
        <div className="f-footer-top">
          <Link to="/" onNavigate={onNavigate} className="brand">
            <img
              src="/logo-transparent.png"
              alt="MadTech Solutions"
              width="150"
              height="75"
            />
          </Link>
          <p>
            Make anything digital.
            <br />
            <span>Design & development / Hyderabad, India</span>
          </p>
          <a className="f-text-link" href={`mailto:${COMPANY.email}`}>
            Let’s talk <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="f-footer-links">
          <div>
            {[
              ["/portfolio", "Work"],
              ["/services", "Services"],
              ...SERVICE_PAGES.map((p) => [p.path, p.nav]),
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <Link key={to} to={to} onNavigate={onNavigate}>
                {label}
              </Link>
            ))}
          </div>
          <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
        <div className="f-footer-bottom">
          <span>© {new Date().getFullYear()} MadTech Solutions</span>
          <div>
            {LEGAL_DOCS.map((d) => (
              <Link key={d.path} to={d.path} onNavigate={onNavigate}>
                {d.title}
              </Link>
            ))}
          </div>
          <span>THINK. MAKE. REPEAT. ↗</span>
        </div>
      </div>
    </footer>
  );
}
