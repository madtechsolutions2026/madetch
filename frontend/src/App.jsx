import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Search,
  Check,
  Globe2,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  LayoutGrid,
  List,
} from "lucide-react";
import { COMPANY } from "./data/siteContent";
import { LEGAL_BY_PATH } from "./data/legalContent";
import LegalPage from "./components/LegalPage";
import SquadRideLanding from "./components/SquadRideLanding";
import useScrollReveal from "./hooks/useScrollReveal";
import { WORK } from "./data/workCatalog";

import {
  ProfessionalPortfolio,
  ProfessionalWorkCard,
  ProfessionalServices,
  ProfessionalProcess,
  ProfessionalCTA,
  ProfessionalAbout,
  ProfessionalCaseStudy,
  ProfessionalFooter,
  caseStudies,
} from "./components/ProfessionalStudio";
import NeumorphHome from "./components/NeumorphHome";
import ServicePage, { ServiceLinks } from "./components/ServicePage";
import { SERVICE_BY_PATH } from "./data/servicePages";
import { getSeo } from "./data/seo";

const ease = [0.22, 1, 0.36, 1];
const normalize = (p) => p.replace(/\/+$/, "").toLowerCase() || "/";
function Reveal({ children, className = "", delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease, delay }}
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
          ["/portfolio", "Work"],
          ["/services", "Services"],
          ["/about", "About"],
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
        Discuss a project <ArrowUpRight size={18} />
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
function Home({ onNavigate }) {
  return <NeumorphHome onNavigate={onNavigate} />;
}
function WorkCard(props) {
  return <ProfessionalWorkCard {...props} />;
}
function CTA({ onNavigate }) {
  return <ProfessionalCTA onNavigate={onNavigate} />;
}
function Portfolio({ onNavigate }) {
  return <ProfessionalPortfolio onNavigate={onNavigate} />;
}
function Contact({ onNavigate }) {
  const [service, setService] = useState("Website"),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const project =
    typeof window === "undefined"
      ? ""
      : new URLSearchParams(window.location.search).get("project") || "";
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
        import.meta.env.VITE_CONTACT_API_URL || "/api/contact";
      let r = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!r.ok) {
        r = await fetch(`https://formsubmit.co/ajax/${COMPANY.email}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...payload,
            _subject: `New Project Enquiry from ${payload.name} (${service})`,
            _replyto: payload.email,
            _template: "table",
          }),
        });
      }

      if (!r.ok) throw new Error();
      try {
        sessionStorage.setItem(
          "madtech_last_enquiry",
          JSON.stringify({
            name: String(payload.name || ""),
            email: String(payload.email || ""),
            service,
          }),
        );
      } catch {}
      setStatus("success");
      e.target.reset();
      if (onNavigate) onNavigate(null, "/thank-you");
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
          <Label>CONTACT MADTECH SOLUTIONS</Label>
          <h1>
            Tell us what
            <br />
            you need.
          </h1>
          <p>
            Share your requirements, timeline and any useful references. We’ll
            follow up to discuss the project.
          </p>
          <img
            className="p-scene p-contact-scene"
            src="/images/fresh-matter.jpg"
            alt="Concept sculpture of physical building blocks becoming digital forms"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <div className="contact-details">
            <a href={`mailto:${COMPANY.email}`}>
              <Mail size={19} />
              <span>
                WRITE TO US<strong>{COMPANY.email}</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href="https://wa.me/918919583106"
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
                LOCATION<strong>Hyderabad, India</strong>
              </span>
              <Globe2 size={18} />
            </div>
          </div>
          <div className="contact-stamp">
            <span className="available-dot" /> HYDERABAD, TELANGANA, INDIA
          </div>
        </Reveal>
        <Reveal className="contact-form-card" delay={0.15}>
          <div className="form-card-heading">
            <span>Project enquiry</span>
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
                  placeholder="Your full name"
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
              <legend>What do you need help with?</legend>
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
                placeholder="What are you building or improving? Include the scope, timeline and any reference links."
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
              {busy ? "Sending…" : "Send enquiry"}
              <span>
                <Send size={18} />
              </span>
            </button>
            {status === "success" && (
              <p className="form-status success" role="status">
                <CheckCircle2 size={18} />
                Your enquiry has been sent. We’ll reply using the contact
                details you provided.
              </p>
            )}
            {status === "error" && (
              <p className="form-status" role="alert">
                We couldn’t send this right now. Please{" "}
                <a href={`mailto:${COMPANY.email}`}>email us</a> or{" "}
                <a href="https://wa.me/918919583106">message us on WhatsApp</a>.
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
              "Discuss the requirements.",
              "A conversation about your goals, audience, and the details that matter.",
            ],
            [
              "Review the scope and estimate.",
              "The right approach, a realistic scope, and a written estimate.",
            ],
            [
              "Design, develop and review.",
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
function ThankYou({ onNavigate }) {
  let enquiry = null;
  try {
    const raw = sessionStorage.getItem("madtech_last_enquiry");
    if (raw) enquiry = JSON.parse(raw);
  } catch {}
  const firstName = enquiry?.name ? enquiry.name.trim().split(/\s+/)[0] : "";

  return (
    <>
      <section className="s-section contact-page">
        <Reveal className="contact-heading">
          <Label>ENQUIRY RECEIVED</Label>
          <h1>
            Thank you{firstName ? `, ${firstName}` : ""}.
            <br />
            <em>We’ve got it.</em>
          </h1>
          <p>
            {enquiry?.service
              ? `Your ${enquiry.service.toLowerCase()} enquiry has been received. `
              : "Your project enquiry has been received. "}
            {enquiry?.email
              ? `We’ll reply to ${enquiry.email} within 24 hours with next steps.`
              : "We’ll follow up using the contact details you provided within 24 hours."}
          </p>
          <div className="hero-actions" style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.875rem" }}>
            <LinkButton href="/" onNavigate={onNavigate}>
              Back to home
            </LinkButton>
            <LinkButton href="/portfolio" onNavigate={onNavigate} pale>
              Explore our work
            </LinkButton>
          </div>
        </Reveal>
        <Reveal className="contact-form-card" delay={0.12}>
          <div className="form-card-heading">
            <span>Direct channels</span>
            <CheckCircle2 size={22} />
          </div>
          <p style={{ marginBottom: "1.25rem", opacity: 0.82 }}>
            Need to share urgent files or jump on a quick call right away? Reach us directly below.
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
              href="https://wa.me/918919583106"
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
                LOCATION<strong>Hyderabad, India</strong>
              </span>
              <Globe2 size={18} />
            </div>
          </div>
          <div className="contact-stamp">
            <span className="available-dot" /> HYDERABAD, TELANGANA, INDIA
          </div>
        </Reveal>
      </section>
      <section className="s-section contact-next">
        <Reveal>
          <Label>WHAT HAPPENS NEXT?</Label>
        </Reveal>
        <div>
          {[
            [
              "Discuss the requirements.",
              "A conversation about your goals, audience, and the details that matter.",
            ],
            [
              "Review the scope and estimate.",
              "The right approach, a realistic scope, and a written estimate.",
            ],
            [
              "Design, develop and review.",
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
  return <ProfessionalFooter onNavigate={onNavigate} />;
}
/* `initialPath` is only passed when the page is rendered at build time. */
export default function App({ initialPath }) {
  const [route, setRoute] = useState(() =>
    normalize(initialPath || window.location.pathname),
  );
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
    document.body.classList.toggle(
      "studio-theme",
      !product && !legal?.path.startsWith("/squadride"),
    );
    document.body.classList.toggle(
      "sr-page",
      product || Boolean(legal?.path.startsWith("/squadride")),
    );
    const seo = getSeo(route);
    document.title = seo.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", seo.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && seo.canonical) canonical.href = seo.canonical;
    return () => {
      document.body.classList.remove("studio-theme", "sr-page");
    };
  }, [route, legacy, product, legal]);
  const caseId =
    route.startsWith("/work/") && caseStudies[route.slice(6)]
      ? route.slice(6)
      : null;
  const known = ["/", "/portfolio", "/contact", "/thank-you", "/services", "/about"].includes(
    route,
  );
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className={legacy ? "legacy-site" : "studio"}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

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
                  <Contact onNavigate={navigate} />
                ) : route === "/thank-you" ? (
                  <ThankYou onNavigate={navigate} />
                ) : route === "/about" ? (
                  <ProfessionalAbout onNavigate={navigate} />
                ) : caseId ? (
                  <ProfessionalCaseStudy id={caseId} onNavigate={navigate} />
                ) : SERVICE_BY_PATH[route] ? (
                  <ServicePage
                    page={SERVICE_BY_PATH[route]}
                    onNavigate={navigate}
                  />
                ) : route === "/services" ? (
                  <>
                    <section className="p-wrap p-page-heading">
                      <p className="p-eyebrow">OUR SERVICES</p>
                      <h1>
                        UI/UX design and
                        <br />
                        software development.
                      </h1>
                      <p>
                        From planning the user journey to building the working
                        product. Choose the support your project needs.
                      </p>
                    </section>
                    <ProfessionalServices onNavigate={navigate} />
                    <div className="f-wrap sv-body">
                      <section>
                        <h2>Services in detail</h2>
                        <div>
                          <ServiceLinks onNavigate={navigate} />
                        </div>
                      </section>
                    </div>
                    <ProfessionalProcess />
                    <ProfessionalCTA onNavigate={navigate} />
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
