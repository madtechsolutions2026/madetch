import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICE_PAGES } from "../data/servicePages";
import {
  ProfessionalCTA,
  ProfessionalWorkCard,
  caseStudies,
} from "./ProfessionalStudio";

export default function ServicePage({ page, onNavigate }) {
  const link = (to) => ({ href: to, onClick: (e) => onNavigate(e, to) });
  return (
    <>
      <section className="f-wrap f-page-heading">
        <p className="f-kicker">
          <span />
          {page.kicker}
        </p>
        <h1>
          {page.h1[0]}
          <br />
          <span>{page.h1[1]}</span>
        </h1>
        <p>{page.intro}</p>
      </section>
      <div className="f-wrap sv-body">
        {page.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            <div>
              {s.p?.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {s.ul && (
                <ul>
                  {s.ul.map((t) => (
                    <li key={t}>
                      <Check size={17} aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              {s.link && (
                <a className="f-text-link" {...link(s.link[0])}>
                  {s.link[1]} <ArrowUpRight size={17} />
                </a>
              )}
            </div>
          </section>
        ))}
      </div>
      <section className="f-wrap f-section">
        <h2 className="sv-title">Related work</h2>
        <div className="f-project-grid">
          {page.work.map((id, i) => (
            <ProfessionalWorkCard
              key={id}
              project={caseStudies[id]}
              index={i}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
      <div className="f-wrap sv-body">
        <section>
          <h2>Common questions</h2>
          <div>
            {page.faqs.map(({ q, a }) => (
              <div className="sv-faq" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Other services</h2>
          <div>
            <ServiceLinks onNavigate={onNavigate} except={page.path} />
          </div>
        </section>
      </div>
      <ProfessionalCTA onNavigate={onNavigate} />
    </>
  );
}
export function ServiceLinks({ onNavigate, except }) {
  return (
    <ul className="sv-links">
      {SERVICE_PAGES.filter((p) => p.path !== except).map((p) => (
        <li key={p.path}>
          <a href={p.path} onClick={(e) => onNavigate(e, p.path)}>
            {p.nav} in Hyderabad <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
