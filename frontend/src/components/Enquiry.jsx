import React, { useContext, useState } from "react";
import { COMPANY } from "../data/siteContent";
import { A, Arrow, Icon, Nav, WA } from "./ui";
const KINDS = ["Website", "Online store", "Mobile app", "Software and AI", "Marketing", "Something else"];
const post = (url, body) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
export function Enquiry() {
  const go = useContext(Nav);
  const [service, setService] = useState("Website");
  const [state, setState] = useState("");
  const project = typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("project") || "";
  async function submit(e) {
    e.preventDefault();
    if (state === "busy") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const body = { name: f.get("name"), email: f.get("email"), phone: f.get("phone"), service, message: f.get("message") };
    setState("busy");
    try {
      let r = await post(import.meta.env.VITE_CONTACT_API_URL || "/api/contact", body);
      if (!r.ok)
        r = await post(`https://formsubmit.co/ajax/${COMPANY.email}`, { ...body, _subject: `New Project Enquiry from ${body.name} (${service})`, _replyto: body.email, _template: "table" });
      if (!r.ok) throw new Error();
      try { sessionStorage.setItem("madtech_last_enquiry", JSON.stringify({ name: String(body.name), email: String(body.email), service })); } catch { /* private mode */ }
      form.reset();
      setState("");
      go(null, "/thank-you");
    } catch {
      setState("error");
    }
  }
  return (
    <form className="form solid" onSubmit={submit}>
      <fieldset>
        <legend>What would you like made?</legend>
        <div className="chips">
          {KINDS.map((k) => (
            <button type="button" key={k} aria-pressed={service === k} onClick={() => setService(k)}>{k}</button>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <label htmlFor="q-name">Your name<input id="q-name" name="name" autoComplete="name" required maxLength={120} /></label>
        <label htmlFor="q-phone">Phone or WhatsApp<input id="q-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} /></label>
      </div>
      <label htmlFor="q-email">Email<input id="q-email" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label htmlFor="q-msg">Tell us about it
        <textarea id="q-msg" name="message" rows={4} required minLength={10} maxLength={5000} defaultValue={project ? `I'd like a walkthrough of ${project}. ` : ""} placeholder="What you sell, who it is for, and any links you like" />
      </label>
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending" : "Send enquiry"} <Arrow /></button>
      {state === "error" && <p role="alert" className="err">That did not send. Please <a href={WA} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> or write to {COMPANY.email}.</p>}
      <small>We use these details only to reply. <A to="/privacy-policy">Privacy policy</A></small>
    </form>
  );
}
export const Channels = () => (
  <ul className="channels">
    <li><A to={WA}><Icon n="wa" /><span>WhatsApp or call<b>{COMPANY.phone}</b></span></A></li>
    <li><A to={`mailto:${COMPANY.email}`}><Icon n="mail" /><span>Email<b>{COMPANY.email}</b></span></A></li>
    <li><span><Icon n="pin" /><span>Studio<b>Hyderabad, India</b></span></span></li>
  </ul>
);
