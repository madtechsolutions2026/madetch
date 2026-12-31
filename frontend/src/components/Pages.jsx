import React, { useState } from "react";
import { SHOTS, MORE, TYPES, CASE_BY_ID, CASES } from "../data/projects";
import { CHAPTERS, STEPS } from "../data/home";
import { SERVICE_PAGES } from "../data/servicePages";
import { A, Arrow, Band, Faqs, Pic, file } from "./ui";
import { Rows, Talk } from "./Home";
import { Channels } from "./Enquiry";

const Top = ({ scene, title, children }) => (
  <section className="hero page" data-scene={scene}>
    <div className="wrap"><h1>{title}</h1>{children}</div>
  </section>
);
export const Card = ({ p }) => (
  <A className="card" to={`/work/${p.id}`}>
    <img src={file(`/shots/${p.id}-s.webp`)} width="768" height="480" loading="lazy" alt={`${p.name} website`} />
    <h3>{p.name}</h3>
    <p>{p.category}<em>{p.kind}</em></p>
  </A>
);
export function Portfolio() {
  const [t, setT] = useState("All");
  const ok = (p) => t === "All" || p.type === t;
  const shots = SHOTS.filter(ok), more = MORE.filter(ok);
  return (
    <>
      <Top scene="laptop-page" title="Everything we have made digital">
        <p className="lead">{SHOTS.length + MORE.length} projects: live client websites, demo builds, our own products and concepts. Each one says which it is.</p>
        <A className="btn" to="#grid">Browse projects <Arrow /></A>
      </Top>
      <section className="plain" id="grid" data-scene="none">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Filter projects">
            {TYPES.map((k) => <button key={k} aria-pressed={k === t} onClick={() => setT(k)}>{k}</button>)}
          </div>
          {shots.length > 0 && <div className="grid">{shots.map((p) => <Card key={p.id} p={p} />)}</div>}
          {more.length > 0 && <><h2 className="mid">{shots.length ? "Apps, platforms and more websites" : "Apps and platforms"}</h2><Rows items={more} /></>}
        </div>
      </section>
      <Band pic="spiral" title="Yours goes on top" text="Tell us what you do, and see a working demo in 48 hours.">
        <A className="btn" to="/contact">Start a project <Arrow /></A>
      </Band>
      <Talk />
    </>
  );
}
export function Case({ id }) {
  const p = CASE_BY_ID[id];
  const next = CASES[(CASES.indexOf(p) + 1) % CASES.length];
  return (
    <>
      <section className="case" data-scene="none-ink">
        <div className="wrap">
          <A className="back" to="/portfolio">All projects</A>
          <h1>{p.name}</h1>
          <p className="lead">{p.summary}</p>
          {p.shot && <div className="frame"><img src={file(p.image)} width="1280" height="800" alt={`First screen of the ${p.name} website`} /></div>}
        </div>
      </section>
      <section className="plain" data-scene="none">
        <div className="wrap facts">
          <p className="lead">{p.detail}</p>
          <dl>
            <div><dt>Industry</dt><dd>{p.category}</dd></div>
            <div><dt>What we did</dt><dd>{p.scope.join(", ")}</dd></div>
            {p.kind && <div><dt>Status</dt><dd>{p.kind}</dd></div>}
          </dl>
          <div className="row">
            {p.url ? <A className="btn" to={p.url}>Visit website <Arrow out /></A>
              : <A className="btn" to={`/contact?project=${encodeURIComponent(p.name)}`}>Ask for a walkthrough <Arrow /></A>}
            <A className="btn line" to={`/work/${next.id}`}>Next: {next.name}</A>
          </div>
        </div>
      </section>
      <Talk />
    </>
  );
}
export const Services = () => (
  <>
    <Top scene="robot" title="What we make">
      <p className="lead">Design, development, automation and marketing from one team, so nothing gets lost between three suppliers.</p>
      <A className="btn" to="/contact">Start a project <Arrow /></A>
    </Top>
    <section className="plain" data-scene="none">
      <div className="wrap offers pics">
        {CHAPTERS.map((c) => (
          <article key={c.scene}><Pic n={c.pic} /><div><h2>{c.title}</h2><p>{c.text}</p><ul>{c.list.map((l) => <li key={l}>{l}</li>)}</ul><A className="link" to={c.to}>{c.more} <Arrow /></A></div></article>
        ))}
      </div>
    </section>
    <Steps />
    <Talk />
  </>
);
const Steps = () => (
  <section className="build" data-scene="shop">
    <div className="wrap"><h2>From empty plot to open for business</h2><ol>{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div>
  </section>
);
const PIC = { "/website-development-hyderabad": "launch", "/mobile-app-development-hyderabad": "app", "/custom-software-development-hyderabad": "software" };
const HEAD = { "/website-development-hyderabad": "laptop-page", "/mobile-app-development-hyderabad": "phone", "/custom-software-development-hyderabad": "robot-page" };
export function Service({ page }) {
  return (
    <>
      <Top scene={HEAD[page.path]} title={page.h1.join(" ").replace(/\.$/, "")}>
        <p className="lead">{page.intro}</p>
        <A className="btn" to="/contact">Get a free demo <Arrow /></A>
      </Top>
      <section className="plain" data-scene="none">
        <div className="wrap offers">
          {page.sections.map((s) => (
            <article key={s.h}><h2>{s.h}</h2><div>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
              {s.link && <A className="link" to={s.link[0]}>{s.link[1]} <Arrow /></A>}
            </div></article>
          ))}
        </div>
        {page.work.some((id) => CASE_BY_ID[id]?.shot) && (
          <div className="wrap"><h2 className="mid">Related work</h2><div className="grid">{page.work.filter((id) => CASE_BY_ID[id]?.shot).map((id) => <Card key={id} p={CASE_BY_ID[id]} />)}</div></div>
        )}
      </section>
      <Band pic={PIC[page.path]} title="See yours before you pay" text="We build a working piece of your project in 48 hours. You decide after that.">
        <A className="btn" to="/contact">Get a free demo <Arrow /></A>
      </Band>
      <section className="plain" data-scene="none">
        <div className="wrap split"><h2>Common questions</h2><Faqs items={page.faqs} /></div>
        <nav className="wrap others" aria-label="Other services">{SERVICE_PAGES.filter((s) => s.path !== page.path).map((s) => <A key={s.path} className="link" to={s.path}>{s.nav} in Hyderabad <Arrow /></A>)}</nav>
      </section>
      <Talk />
    </>
  );
}
export const About = () => (
  <>
    <Top scene="mark" title="A studio for mad ideas">
      <p className="lead">MadTech Solutions is a design and development studio in Hyderabad. Give us the thing you do in the real world, and we find its digital shape.</p>
      <A className="btn" to="/portfolio">See the work <Arrow /></A>
    </Top>
    <section className="studio" data-scene="pic-studio">
      <img src={file("/pictures/studio.webp")} srcSet={`${file("/pictures/studio-s.webp")} 900w, ${file("/pictures/studio.webp")} 2000w`} sizes="100vw" width="2000" height="1125" loading="lazy" alt="Block model of a design studio with desks, sticky notes and the Charminar in the window" />
    </section>
    <section className="plain" data-scene="none">
      <div className="wrap offers">
        {[
          ["A demo before a deposit", "We build something real within 48 hours and show you first. It is the fastest way to prove we understood you."],
          ["Built, never templated", "No purchased themes and no page builders. Every screen is made for your business."],
          ["You own all of it", "Source code, domain, hosting and analytics are handed over on completion, with the documentation to run it without us."],
          ["One team, the whole job", "Design, development, cloud, AI and search sit together, so nothing gets lost in a handover."],
        ].map(([t, d]) => <article key={t}><h2>{t}</h2><div><p>{d}</p></div></article>)}
      </div>
    </section>
    <Steps />
    <Talk />
  </>
);
export function Thanks() {
  let q = null;
  try { q = JSON.parse(sessionStorage.getItem("madtech_last_enquiry")); } catch { /* none */ }
  const first = q?.name?.trim().split(/\s+/)[0];
  return (
    <Top scene="mark" title={first ? `Thank you, ${first}` : "Thank you"}>
      <p className="lead">We have your enquiry{q?.email ? ` and will reply to ${q.email}` : ""} within 24 hours.</p>
      <div className="row"><A className="btn" to="/portfolio">Look around <Arrow /></A></div>
      <Channels />
    </Top>
  );
}
export const Lost = () => (
  <Top scene="mark" title="This page is not here">
    <p className="lead">The link may be old. The home page is a good place to start again.</p>
    <A className="btn" to="/">Go home <Arrow /></A>
  </Top>
);
