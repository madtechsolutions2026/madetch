/* One place for every page's title, description and structured data.
   Used by the browser (App.jsx) and by scripts/prerender.mjs at build time. */
import { COMPANY } from "./siteContent";
import { LEGAL_BY_PATH } from "./legalContent";
import { SERVICE_PAGES, SERVICE_BY_PATH } from "./servicePages";
import { SHOWCASE } from "../components/ProfessionalStudio";
import { HOME_FAQS } from "../components/NeumorphHome";

export const SITE = COMPANY.site;
const BRAND = "MadTech Solutions";
const PAGES = {
  "/": {
    title: "MadTech Solutions | Websites, Apps & Software, Hyderabad",
    description:
      "MadTech Solutions is a Hyderabad studio for UI/UX design, websites, mobile apps and business software. See a working demo in 48 hours, before you pay a deposit.",
  },
  "/services": {
    title: "Web, App & Software Development Services | MadTech Solutions",
    description:
      "UI/UX design, website and mobile app development, business software, integrations and automation from one team in Hyderabad.",
  },
  "/portfolio": {
    title: "Our Work: Websites, Apps & E-commerce | MadTech Solutions",
    description:
      "Projects by MadTech Solutions: e-commerce, photography, electric mobility, accounting and mobile products designed and built in Hyderabad.",
  },
  "/about": {
    title: "About MadTech Solutions | Design & Development, Hyderabad",
    description:
      "MadTech Solutions is a design and development studio based in Hyderabad, working across UI/UX, websites, mobile applications and business software.",
  },
  "/contact": {
    title: "Contact MadTech Solutions | Hyderabad",
    description:
      "Tell MadTech Solutions what you need built. Send an enquiry, email, call or WhatsApp +91 70956 82464 to discuss your website, app or software.",
  },
  "/squadride": {
    title: "SquadRide: Group Ride Coordination App | MadTech Solutions",
    description:
      "SquadRide keeps a group of riders together on the road, with shared trips and live squad status. A product by MadTech Solutions.",
  },
  "/thank-you": {
    title: `Thank you | ${BRAND}`,
    description: "Your enquiry has been received.",
    noindex: true,
  },
};
SERVICE_PAGES.forEach((p) => {
  PAGES[p.path] = { title: p.metaTitle, description: p.description };
});
SHOWCASE.forEach((p) => {
  PAGES[`/work/${p.id}`] = {
    title: `${p.name}: ${p.category} | ${BRAND}`,
    description: p.detail,
    image: p.image,
  };
});
Object.values(LEGAL_BY_PATH).forEach((d) => {
  PAGES[d.path] = { title: `${d.title} | ${BRAND}`, description: d.summary };
});

export const ALL_PATHS = Object.keys(PAGES);
export const NOT_FOUND = {
  title: `Page not found | ${BRAND}`,
  description: "This page does not exist.",
  noindex: true,
};
export function getSeo(path) {
  const page = PAGES[path] || NOT_FOUND;
  return {
    ...page,
    canonical: PAGES[path] ? SITE + path : null,
    image: SITE + (page.image || "/og-image.png"),
  };
}

const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
const crumbs = (...items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE + path,
  })),
});
export function getSchema(path) {
  if (path === "/") return [faqSchema(HOME_FAQS)];
  const service = SERVICE_BY_PATH[path];
  if (service)
    return [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.h1.join(" ").replace(/\.$/, ""),
        serviceType: service.serviceType,
        description: service.description,
        url: SITE + path,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: [
          { "@type": "City", name: "Hyderabad" },
          { "@type": "State", name: "Telangana" },
          { "@type": "Country", name: "India" },
        ],
      },
      crumbs(["Services", "/services"], [service.nav, path]),
      faqSchema(service.faqs),
    ];
  const project = SHOWCASE.find((p) => path === `/work/${p.id}`);
  if (project) return [crumbs(["Work", "/portfolio"], [project.name, path])];
  return [];
}
