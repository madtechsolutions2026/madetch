import React, { createContext, useContext } from "react";
import { PICS } from "../data/home";
export const Nav = createContext(() => {});
export const WA = "https://wa.me/917095682464";
export const wa = (t) => `${WA}?text=${encodeURIComponent(t)}`;
/* Files in public/, wherever the site is hosted. */
export const file = (p) => import.meta.env.BASE_URL + p.replace(/^\//, "");
/* Link that changes page without a reload; outside links open normally. */
export function A({ to, children, onClick, ...p }) {
  const go = useContext(Nav);
  const out = /^(https?:|mailto:|tel:)/.test(to);
  return (
    <a href={to} {...(out && to.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => { onClick?.(e); if (!out && !to.startsWith("#")) go(e, to); }} {...p}>
      {children}
    </a>
  );
}
export const Arrow = ({ out }) => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
    <path d={out ? "M5 15 15 5M7 5h8v8" : "M3 10h13M11 5l5 5-5 5"} />
  </svg>
);
export const Logo = () => (
  <svg className="logo" viewBox="74 54 630 188" role="img" aria-label="MadTech Solutions">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0a9dff" /><stop offset="1" stopColor="#0b35d8" /></linearGradient>
    </defs>
    <path fill="currentColor" d="M76 57 191.500 164 307 57V238.500H274V137.500L191 214 109 137.500V238.500H76Z" />
    <path className="logo-a" d="M310 238.500 427 56 543 238.500H499L426 122 350.500 238.500Z" />
    <path fill="currentColor" d="M486 62H614C665 62 701 104 701 151 701 200 665 240 614 240H543L524 209H614C648 209 667.500 184 667.500 152 667.500 120 645 95.500 610 95.500H505Z" />
  </svg>
);
export const Icon = ({ n }) => {
  const d = {
    wa: "M4 20l1.300-4A8 8 0 1 1 8.300 18.800ZM9 8.500c0 3.500 3 6.500 6.500 6.500l1-2-2.300-1-1 1c-1-.4-2-1.400-2.400-2.400l1-1-1-2.300Z",
    mail: "M3 5h18v14H3ZM3 6l9 7 9-7", phone: "M6 3h4l1.500 5-2.500 2a13 13 0 0 0 5 5l2-2.500 5 1.500v4c0 1-1 2-2 2A17 17 0 0 1 4 5c0-1 1-2 2-2Z",
    pin: "M12 21s7-6.500 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12ZM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  }[n];
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
};
export const Pic = ({ n }) => {
  const { w = 800, h = 800, alt } = PICS[n];
  return <img src={file(`/pictures/${n}.webp`)} width={w} height={h} loading="lazy" alt={alt} />;
};
/* Full-width colour band that continues the flat background of its picture. */
export const Band = ({ pic, title, text, children }) => (
  <section className={`band ${PICS[pic].light ? "light" : ""}`} data-scene={`pic-${pic}`} style={{ "--c": PICS[pic].ground }}>
    <div className="wrap">
      <div><h2>{title}</h2><p className="lead">{text}</p>{children}</div>
      <Pic n={pic} />
    </div>
  </section>
);
export const Faqs = ({ items }) => (
  <div className="faqs">
    {items.map(({ q, a }, i) => (
      <details key={q} name="faq" open={i === 0}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </div>
);
