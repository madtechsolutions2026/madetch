/* Service landing pages. Each one is a real page at `path`, prerendered at
   build time (see scripts/prerender.mjs). Only claims already made elsewhere
   on this site belong here. */
export const SERVICE_PAGES = [
  {
    path: "/website-development-hyderabad",
    nav: "Website development",
    metaTitle: "Website Development in Hyderabad | MadTech Solutions",
    description:
      "Business websites and online stores designed and built in Hyderabad. See a working demo of your site within 48 hours, before you pay a deposit.",
    serviceType: "Website development",
    kicker: "WEBSITE DEVELOPMENT",
    h1: ["Website development", "in Hyderabad."],
    intro:
      "MadTech Solutions designs and builds websites for businesses in Hyderabad, across Telangana and beyond. You see a working demo within 48 hours of your brief, before you pay a deposit.",
    sections: [
      {
        h: "What we build",
        ul: [
          "Business websites that explain what you do and bring in enquiries",
          "Online stores with a product catalogue and online payments",
          "Photography and creative portfolios",
          "Showroom and catalogue sites with enquiry or test-ride booking",
          "Redesigns of websites that are slow, dated or hard to update",
        ],
      },
      {
        h: "What is part of every build",
        ul: [
          "A design made for your business, not a purchased theme",
          "Pages that work properly on phones",
          "Page titles, descriptions and structured data so search engines can read the site",
          "Enquiry forms and WhatsApp contact where they help",
          "The source code, domain and hosting accounts, handed over to you",
        ],
      },
      {
        h: "When a new website is worth it",
        p: [
          "A website earns its place when customers already search for what you sell, or when your team keeps answering the same questions on the phone. Clear product pages, prices or a price range, photos of real work and one obvious way to contact you usually matter more than animation.",
          "If your current site only needs repairs, we will say so. Sometimes improving what exists is the better choice.",
        ],
      },
    ],
    work: ["kmc", "shoot", "ride", "shaik"],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "It depends on what is being built, so we do not publish a price list. Tell us the scope and you get one fixed quote before any work starts.",
      },
      {
        q: "How long does a website take?",
        a: "A demo lands within 48 hours of the brief. Most websites take one to three weeks after that, depending on the number of pages, products and integrations.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We review the structure, design and functionality first, then agree with you on what to improve and what to keep.",
      },
      {
        q: "Do I own the website?",
        a: "Yes. On final payment the code is yours, and we hand over the repository, hosting, domain and analytics accounts.",
      },
    ],
  },
  {
    path: "/mobile-app-development-hyderabad",
    nav: "Mobile app development",
    metaTitle: "Mobile App Development in Hyderabad | MadTech Solutions",
    description:
      "Mobile app design and development in Hyderabad, from user flows and prototypes to the working app, its backend and an admin panel to run it.",
    serviceType: "Mobile app development",
    kicker: "MOBILE APP DEVELOPMENT",
    h1: ["Mobile app development", "in Hyderabad."],
    intro:
      "We design and build mobile apps along with the parts users never see: the backend, the database and the admin panel your team works from every day.",
    sections: [
      {
        h: "What we can take on",
        ul: [
          "User flows, wireframes and a prototype you can tap through",
          "Customer apps for booking, ordering or membership",
          "Field and staff apps connected to your existing system",
          "Backend, database and admin panel",
          "Privacy policy pages and other material app stores ask for",
        ],
      },
      {
        h: "App or website first?",
        p: [
          "Many businesses do not need an app on day one. If customers use you once or twice a year, a fast mobile website is cheaper to build and easier for them to open.",
          "An app makes sense when people come back often, when you need live location, the camera or notifications, or when staff work in the field all day. We will tell you which one fits before you spend on it.",
        ],
      },
      {
        h: "Our own product",
        p: [
          "SquadRide is a group ride coordination app we design and build ourselves. It handles shared trips, live positions and lost signal, so we deal with the same problems our clients do.",
        ],
        link: ["/squadride", "See SquadRide"],
      },
    ],
    work: ["kinnred"],
    faqs: [
      {
        q: "How much does a mobile app cost?",
        a: "The number of screens, user types and integrations decides it. Share the idea and you get a fixed quote against an agreed scope before work starts.",
      },
      {
        q: "Can you design the app without building it?",
        a: "Yes. User flows, wireframes, interface design and interactive prototypes can be scoped as a separate project.",
      },
      {
        q: "Will I need a backend for my app?",
        a: "If users sign in, or data is shared between people or devices, yes. We plan the backend and admin panel together with the app.",
      },
    ],
  },
  {
    path: "/custom-software-development-hyderabad",
    nav: "Custom software",
    metaTitle: "Custom Software Development Hyderabad | MadTech Solutions",
    description:
      "Custom business software built in Hyderabad: billing, inventory, quotations, lead tracking, dashboards and automation that fit how your team works.",
    serviceType: "Custom software development",
    kicker: "CUSTOM BUSINESS SOFTWARE",
    h1: ["Custom software", "for your business."],
    intro:
      "When the work runs on Excel sheets, notebooks and WhatsApp messages, details get lost. We build software around the way your team already works.",
    sections: [
      {
        h: "Problems we build for",
        ul: [
          "Quotations and invoices typed by hand every time",
          "Stock that nobody can check without calling someone",
          "Enquiries arriving on WhatsApp, phone and email with no follow-up list",
          "Reports that take hours to put together each month",
          "Two systems that need the same data entered twice",
        ],
      },
      {
        h: "What we build",
        ul: [
          "Billing, quotation and inventory systems",
          "Lead tracking and customer management",
          "Dashboards and internal portals with separate access for each role",
          "API integrations and automated workflows, including SAP projects",
          "Practical AI features where they save real time",
        ],
      },
      {
        h: "Start with one process",
        p: [
          "Replacing everything at once is risky and slow. Pick the one task that wastes the most time each week, build that properly, and let the team use it. The next part is easier to plan once people are using the first.",
          "Ready-made software is often the right answer for standard accounting or payroll. Custom software is worth it when your process is the thing that does not fit.",
        ],
      },
    ],
    work: ["ride"],
    faqs: [
      {
        q: "Is custom software better than a ready-made product?",
        a: "Not always. If a standard product fits how you work, use it. Custom software pays off when you are working around the tool every day.",
      },
      {
        q: "Can you connect to the software we already use?",
        a: "Usually, if it offers an API or an export. We check this before quoting.",
      },
      {
        q: "Who owns the software?",
        a: "You do. On final payment the intellectual property in the delivered work is yours, with the source code and documentation.",
      },
    ],
  },
];
export const SERVICE_BY_PATH = Object.fromEntries(
  SERVICE_PAGES.map((p) => [p.path, p]),
);
