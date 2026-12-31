import React, { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { COMPANY } from "./data/siteContent";
import { LEGAL_BY_PATH, LEGAL_DOCS } from "./data/legalContent";
import { SERVICE_BY_PATH } from "./data/servicePages";
import { SHOTS, CASE_BY_ID } from "./data/projects";
import { getSeo } from "./data/seo";
import useScrollReveal from "./hooks/useScrollReveal";
import LegalPage from "./components/LegalPage";
import SquadRideLanding from "./components/SquadRideLanding";
import Home, { Talk } from "./components/Home";
import { About, Case, Lost, Portfolio, Service, Services, Thanks } from "./components/Pages";
import { A, Logo, Nav } from "./components/ui";
import { watchGround } from "./world/scenes";

const normalize = (p) => p.replace(/\/+$/, "").toLowerCase() || "/";
/* `vite build --mode preview` makes a copy that runs from any folder, with no real URLs. */
const PREVIEW = import.meta.env.MODE === "preview";
const here = () => normalize(PREVIEW ? window.history.state?.to || "/" : window.location.pathname);
const LINKS = [["/portfolio", "Work"], ["/services", "Services"], ["/about", "About"], ["/contact", "Contact"]];

function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  return (
    <header className={`top ${open ? "open" : ""}`}>
      <A to="/" aria-label="MadTech Solutions home"><Logo /></A>
      <nav id="menu" aria-label="Main">
        {LINKS.map(([to, l]) => <A key={to} to={to} onClick={() => setOpen(false)} aria-current={route === to ? "page" : undefined}>{l}</A>)}
      </nav>
      <A className="btn small" to="/contact">Start a project</A>
      <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  );
}
const Footer = () => (
  <footer className="foot">
    <div className="wrap">
      <Logo />
      <p>Make anything digital.</p>
      <nav aria-label="Footer">{LINKS.map(([to, l]) => <A key={to} to={to}>{l}</A>)}<A to="/squadride">SquadRide</A></nav>
      <p><a href={COMPANY.phoneHref}>{COMPANY.phone}</a><br /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
      <small>© {new Date().getFullYear()} MadTech Solutions, Hyderabad {LEGAL_DOCS.map((d) => <A key={d.path} to={d.path}>{d.title}</A>)}</small>
    </div>
  </footer>
);
/* `initialPath` is only passed when the page is rendered at build time. */
export default function App({ initialPath }) {
  const [route, setRoute] = useState(() => initialPath ? normalize(initialPath) : here());
  const [front, setFront] = useState(0);
  const canvas = useRef(null), world = useRef(null), main = useRef(null), goRef = useRef(null);
  const legal = LEGAL_BY_PATH[route];
  useScrollReveal([route]);
  const go = useCallback((e, to) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0)) return;
    e?.preventDefault();
    const url = new URL(to, "https://x/");
    window.history.pushState({ to: url.pathname }, "", PREVIEW ? undefined : to);
    const swap = () => {
      flushSync(() => setRoute(normalize(url.pathname)));
      window.scrollTo({ top: 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
    };
    if (document.startViewTransition) document.startViewTransition(swap);
    else swap();
  }, []);
  goRef.current = go;
  useEffect(() => {
    const pop = () => setRoute(here());
    addEventListener("popstate", pop);
    return () => removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    const seo = getSeo(route);
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
    const c = document.querySelector('link[rel="canonical"]');
    if (c && seo.canonical) c.href = seo.canonical;
  }, [route]);
  useEffect(() => {
    let gone = false;
    import("./world/world").then((m) => m.createWorld(canvas.current, {
      projects: SHOTS,
      onFront: setFront,
      onCard: (i, isFront) => {
        if (isFront) return goRef.current(null, `/work/${SHOTS[i].id}`);
        const t = document.getElementById("work");
        const y = t.offsetTop + (i / (SHOTS.length - 1)) * (t.offsetHeight - innerHeight);
        scrollTo({ top: y, behavior: "smooth" });
      },
    })).then((w) => (gone ? w?.destroy() : (world.current = w))).catch(() => {});
    return () => { gone = true; world.current?.destroy(); world.current = null; };
  }, []);
  useEffect(watchGround, [route]);
  const words = useCallback((t) => world.current?.words(t), []);
  const cid = route.startsWith("/work/") && CASE_BY_ID[route.slice(6)] ? route.slice(6) : null;
  const page =
    route === "/" ? <Home front={front} onWords={words} />
    : route === "/portfolio" ? <Portfolio />
    : route === "/services" ? <Services />
    : route === "/about" ? <About />
    : route === "/contact" ? <Talk h1 />
    : route === "/thank-you" ? <Thanks />
    : cid ? <Case id={cid} key={cid} />
    : SERVICE_BY_PATH[route] ? <Service page={SERVICE_BY_PATH[route]} key={route} />
    : legal ? <div className="doc" data-scene="none"><LegalPage doc={legal} onNavigate={go} /></div>
    : route === "/squadride" ? <div className="doc" data-scene="none"><SquadRideLanding onNavigate={go} /></div>
    : <Lost />;
  return (
    <Nav.Provider value={go}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="ground" aria-hidden="true" />
      <canvas ref={canvas} className="world" aria-hidden="true" />
      <Header route={route} />
      <main id="main" ref={main} tabIndex={-1}>{page}</main>
      <Footer />
    </Nav.Provider>
  );
}
