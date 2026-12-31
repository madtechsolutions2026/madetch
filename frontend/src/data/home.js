export const HERO = [
  { scene: "hero-scooter", label: "A scooter showroom", id: "ride" },
  { scene: "hero-camera", label: "A photo studio", id: "shoot" },
  { scene: "hero-watch", label: "A watch brand", id: "kala" },
  { scene: "hero-crystal", label: "A crystal store", id: "kmc" },
  { scene: "hero-house", label: "An interior designer", id: "interior" },
];
export const CHAPTERS = [
  { scene: "laptop", pic: "website", title: "Websites people remember", text: "Your story, your products and a clear next step, designed for your business from a blank page. In 3D when it helps you sell.", list: ["Business and portfolio websites", "3D and animated experiences", "Redesigns of slow or dated sites"], to: "/website-development-hyderabad", more: "Website development" },
  { scene: "bag", pic: "store", flip: true, title: "Stores that make buying easy", text: "A catalogue that is quick to search, a cart that makes sense and payments that work on every phone.", list: ["Online stores and payments", "Product builders and configurators", "WhatsApp ordering"], to: "/website-development-hyderabad", more: "Online stores" },
  { scene: "phone", pic: "app", title: "Apps your customers keep", text: "From the first sketch to the app in their hand, with the backend and admin panel your team works from.", list: ["Android and iOS apps", "Booking, ordering and membership", "Backend and admin panels"], to: "/mobile-app-development-hyderabad", more: "Mobile app development" },
  { scene: "robot", pic: "software", flip: true, title: "Software that does the boring work", text: "Billing, stock, leads and follow-ups that run by themselves, with AI where it really saves time.", list: ["Billing, inventory and ERP", "AI assistants and automation", "SAP and API integrations"], to: "/custom-software-development-hyderabad", more: "Custom software" },
  { scene: "megaphone", pic: "marketing", title: "Marketing that brings people in", text: "A good website needs visitors. We run the ads, the posts and the search work that send them.", list: ["Google and Meta ads", "Social media content", "Search engine optimisation"], to: "/contact", more: "Talk about marketing" },
];
/* Pictures in public/pictures. ground = the flat colour behind the object, so the page can continue it. */
export const PICS = {
  website: { ground: "#febe22", alt: "Laptop built from small blocks" },
  store: { ground: "#fd95c0", alt: "Orange shopping bag and a yellow parcel built from small blocks" },
  app: { ground: "#b59dfd", alt: "Phone full of app tiles, built from small blocks" },
  software: { ground: "#7cdafb", alt: "Smiling robot holding a bar chart" },
  marketing: { ground: "#fefefe", alt: "Orange and white megaphone built from small blocks" },
  "3d": { ground: "#0f36fd", light: true, alt: "White cube breaking into coloured cubes that float upward" },
  launch: { ground: "#133dfe", light: true, w: 1080, h: 960, alt: "Scooter bursting out of a laptop screen" },
  spiral: { ground: "#0c0f18", light: true, w: 780, h: 1480, alt: "Website screens winding upward in a spiral" },
};
export const TILES = [
  { pic: "website", name: "Website", to: "/website-development-hyderabad" },
  { pic: "store", name: "Online store", to: "/website-development-hyderabad" },
  { pic: "app", name: "Mobile app", to: "/mobile-app-development-hyderabad" },
  { pic: "software", name: "Software and AI", to: "/custom-software-development-hyderabad" },
  { pic: "marketing", name: "Marketing", to: "/contact" },
  { pic: "3d", name: "3D experience", to: "/portfolio" },
];
export const STEPS = [
  ["Discover", "We learn what you sell, who buys it and what is not working. Then we agree the scope."],
  ["Demo in 48 hours", "You see a working piece of your own project on a real device, before you pay a deposit."],
  ["Design and build", "You follow progress on a live link and tell us what to change along the way."],
  ["Launch and hand over", "The code, domain, hosting and accounts are yours, with support after launch."],
];
export const HOME_FAQS = [
  { q: "Is the 48-hour demo really free?", a: "Yes, and there is no obligation attached to it. If you do not like what you see, you keep the feedback and we part on good terms." },
  { q: "What does a project cost?", a: "It depends on what is being built, so we do not publish a price list. Tell us the scope and you get one fixed quote before any work starts." },
  { q: "How fast can you deliver?", a: "The demo lands within 48 hours of the brief. Most websites take one to three weeks after that, depending on pages, products and integrations." },
  { q: "Who owns the code and the accounts?", a: "You do. On final payment the work is yours, and we hand over the repository, hosting, domain and analytics." },
  { q: "Can you work with our existing site or app?", a: "Often, yes. We check what exists first and tell you honestly whether to improve it or rebuild it." },
  { q: "Do you look after the site once it is live?", a: "Every project includes a support window after launch. Monthly care is available if you want it, and never required." },
];
