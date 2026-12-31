import React, { useEffect, useRef, useState } from "react";
import { SHOTS, MORE, CASE_BY_ID } from "../data/projects";
import { CHAPTERS, HERO, HOME_FAQS, PICS, STEPS, TILES } from "../data/home";
import { A, Arrow, Faqs, Pic, file, wa } from "./ui";
import { Channels, Enquiry } from "./Enquiry";

function Hero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef(null);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      const r = ref.current?.getBoundingClientRect();
      if (r && r.bottom > innerHeight * 0.55 && !document.hidden) setI((v) => (v + 1) % HERO.length);
    }, 5200);
    return () => clearInterval(t);
  }, [auto]);
  const p = CASE_BY_ID[HERO[i].id];
  return (
    <section className="hero" ref={ref} data-scene={HERO[i].scene}>
      <div className="wrap">
        <h1>Make anything digital.</h1>
        <p className="lead">We are MadTech, a Hyderabad studio that turns shops, showrooms, factories and wild ideas into 3D websites, apps and software.</p>
        <div className="row">
          <A className="btn" to="/contact">Start a project <Arrow /></A>
          <A className="btn line" to="#work">See the work</A>
        </div>
      </div>
      <div className="wrap picks">
        <div role="group" aria-label="Choose what the blocks build">
          {HERO.map((h, k) => (
            <button key={h.scene} aria-pressed={k === i} className={auto && k === i ? "run" : ""} onClick={() => { setI(k); setAuto(false); }}>{h.label}</button>
          ))}
        </div>
        <A className="made" to={`/work/${p.id}`}>See {p.name} <Arrow /></A>
      </div>
    </section>
  );
}
function NameSign({ onWords }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const id = setTimeout(() => onWords(t), 260);
    return () => clearTimeout(id);
  }, [t, onWords]);
  const n = t.trim();
  return (
    <section className="sign" data-scene="name">
      <div className="wrap">
        <h2>Now try it with your name</h2>
        <label className="big" htmlFor="biz">
          <span>Your business name</span>
          <input id="biz" maxLength={26} autoComplete="organization" spellCheck="false" placeholder="Type it here" value={t} onChange={(e) => setT(e.target.value)} />
        </label>
        <A className="btn" to={wa(n ? `Hi MadTech, I'd like a free demo for ${n}.` : "Hi MadTech, I'd like a free demo for my business.")}>
          {n ? `Get a free demo for ${n}` : "Get a free demo"} <Arrow out />
        </A>
        <p>You see a working demo in 48 hours, before you pay a deposit.</p>
      </div>
    </section>
  );
}
function Tower({ front }) {
  const p = SHOTS[front] || SHOTS[0];
  return (
    <section className="tower" id="work" data-scene="work" style={{ "--n": SHOTS.length }}>
      <div className="pin">
        <div className="wrap">
          <h2>{SHOTS.length} projects, one tower</h2>
          <div className="cap" key={p.id}>
            <p>{p.category}</p>
            <h3>{p.name}</h3>
            <p className="say">{p.summary}</p>
            <div className="row">
              <A className="btn" to={`/work/${p.id}`}>Open project <Arrow /></A>
              <a className="skip" href="#list">Skip to the list</a>
            </div>
          </div>
          <div className="bar" aria-hidden="true"><i style={{ width: `${((front + 1) / SHOTS.length) * 100}%` }} /></div>
        </div>
      </div>
    </section>
  );
}
export default function Home({ front, onWords }) {
  return (
    <>
      <Hero />
      <NameSign onWords={onWords} />
      {CHAPTERS.map((c) => (
        <section key={c.scene} className={`chapter ${c.flip ? "flip" : ""}`} data-scene={c.scene}>
          <div className="wrap">
            <h2>{c.title}</h2>
            <p className="lead">{c.text}</p>
            <ul>{c.list.map((l) => <li key={l}>{l}</li>)}</ul>
            <A className="btn" to={c.to}>{c.more} <Arrow /></A>
          </div>
        </section>
      ))}
      <Tower front={front} />
      <section className="plain" id="list" data-scene="none-ink">
        <div className="wrap">
          <h2>Also built here</h2>
          <Rows items={MORE} />
          <A className="btn" to="/portfolio">All {SHOTS.length + MORE.length} projects <Arrow /></A>
        </div>
      </section>
      <section className="tiles" data-scene="none">
        <h2>What do you need made?</h2>
        <div>
          {TILES.map((t) => (
            <A key={t.pic} to={t.to} className={PICS[t.pic].light ? "light" : ""} style={{ "--c": PICS[t.pic].ground }}>
              <Pic n={t.pic} />
              <h3>{t.name} <Arrow /></h3>
            </A>
          ))}
        </div>
      </section>
      <section className="build" data-scene="shop">
        <div className="wrap">
          <h2>From empty plot to open for business</h2>
          <ol>
            {STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="line-up" data-scene="pic-row">
        <div className="wrap">
          <h2>Whatever you do, we can build it</h2>
          <A className="btn" to="/contact">Start a project <Arrow /></A>
        </div>
        <img src={file("/pictures/row.webp")} srcSet={`${file("/pictures/row-s.webp")} 1000w, ${file("/pictures/row.webp")} 1920w`} sizes="(max-width: 900px) 170vw, 100vw" width="1920" height="560" loading="lazy" alt="Scooter, camera, watch, crystal, house and robot standing in a row, all built from small blocks" />
      </section>
      <section className="plain" data-scene="none">
        <div className="wrap split">
          <h2>Good questions</h2>
          <Faqs items={HOME_FAQS} />
        </div>
      </section>
      <Talk />
    </>
  );
}
export const Rows = ({ items }) => (
  <ul className="rows">
    {items.map((m) => {
      const to = m.url || m.to || (m.page ? `/work/${m.id}` : null);
      const inner = <><b>{m.name}</b><span>{m.summary}</span><em>{m.category}</em>{to ? <Arrow out={!!m.url} /> : <i />}</>;
      return <li key={m.id}>{to ? <A to={to}>{inner}</A> : <div>{inner}</div>}</li>;
    })}
  </ul>
);
export const Talk = ({ h1 }) => {
  const H = h1 ? "h1" : "h2";
  return (
    <section className="talk" data-scene="bubble" id="talk">
      <div className="wrap split">
        <div>
          <H>Tell us your mad idea</H>
          <p className="lead">Two lines are enough. We reply with questions, then a demo.</p>
          <Channels />
        </div>
        <Enquiry />
      </div>
    </section>
  );
};
