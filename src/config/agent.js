/**
 * CENTRAL AGENT CONFIGURATION
 * ---------------------------------------------------------------
 * To re-skin this site for another advisor, edit ONLY this file
 * (plus drop a photo into /public and point `photo` / `heroImage` at it).
 *
 * Any field left as "" is treated as "not provided yet":
 *   - the UI shows a visible placeholder
 *   - actions that depend on it (WhatsApp, call, email) are disabled
 *     instead of pretending to work.
 */
export const agent = {
  // ---- Identity ---------------------------------------------------------
  name: "Adil Quadri",
  initials: "AQ",
  role: "Life Insurance & Tayyab Takaful Advisor",
  roleShort: "Insurance & Takaful Advisor", // shown under the logo
  tagline: "Personalised family-protection guidance",

  // Set to a string ONLY after it is confirmed with State Life
  // (e.g. "Authorised Advisor, State Life Insurance Corporation of Pakistan").
  // While empty, the site makes no claim of authorised-agent status.
  verifiedAffiliation: "",
  affiliationLabelWhenUnverified: "Independent insurance & Takaful advisor",

  // ---- Contact (leave "" until the advisor provides them) ---------------
  whatsapp: "", // international digits only, e.g. "923001234567"
  phone: "",    // display + tel: e.g. "+92 300 1234567"
  email: "",
  officeLocation: "",
  officeHours: "",
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },

  // ---- Media ------------------------------------------------------------
  stateLifeLogo: "/state-life-logo.png", // official logo shown beside the advisor name as the insurer reference; set "" to use the shield mark instead
  photo: "",      // e.g. "/adil.jpg"  (portrait, ~4:5). Empty = placeholder
  heroImage: "/hero-family.jpg", // client-supplied family photo in /public; set "" to use the built-in illustration

  // ---- Bio (approved by the advisor; keep factual) ----------------------
  bio: [
    "Adil Quadri is being prepared as a personal advisory website focused on life insurance and Tayyab Takaful conversations for Pakistani families.",
    "The goal of every consultation is simple: help you understand your options, ask the right questions and request official product information before you decide.",
  ],
  // Optional badge on the portrait, e.g. { big: "10+", label: "years advising families" } — only after the advisor confirms it
  experienceBadge: null,
  // Three highlight cards. Leave "text" empty to show a visible placeholder.
  advisorHighlights: [
    { title: "Insurance & Takaful", text: "Life insurance and Tayyab Takaful conversations" },
    { title: "Location", text: "" },
    { title: "Languages", text: "" },
  ],
  mapsUrl: "", // Google Maps link for "Get directions"
  bioIsPlaceholder: true, // set false once the advisor approves real text

  // ---- Theme (CSS variables are generated from these) -------------------
  theme: {
    primary: "#0757A6",
    navy: "#07346B",
    softBlue: "#EFF6FC",
    gold: "#D3A34D",
    text: "#172B4D",
  },

  // ---- Services shown in "Insurance Solutions" and contact form ---------
  services: [
    { id: "family", icon: "shield", title: "Family Protection",
      text: "Think through how your household would manage everyday and long-term expenses if your income were interrupted.",
      topic: "Family protection" },
    { id: "education", icon: "cap", title: "Child Education & Marriage Planning",
      text: "Set aside contributions towards your children's future education and milestone expenses through a structured plan.",
      topic: "Child education & marriage planning" },
    { id: "savings", icon: "coins", title: "Long-Term Savings",
      text: "Explore disciplined, long-term saving options that combine protection with a regular contribution habit.",
      topic: "Long-term savings" },
    { id: "retirement", icon: "sunset", title: "Retirement Planning",
      text: "Understand which long-term plans may fit the way you want to plan for your later years.",
      topic: "Retirement planning" },
    { id: "takaful", icon: "handshake", title: "Tayyab Takaful",
      text: "Learn how Shariah-compliant family Takaful works as a cooperative, risk-sharing arrangement.",
      topic: "Tayyab Takaful" },
  ],

  // ---- Reviews: add ONLY real, permitted client reviews ------------------
  // { name: "A. Khan", city: "Karachi", text: "..." }  — section hides while empty
  testimonials: [],

  // ---- Mode & disclosures ----------------------------------------------
  demoMode: true,
  demoBadge: "Website Concept Demo — Prepared by MarsevTech",
  designer: { name: "MarsevTech", url: "" },

  siteTitle: "Adil Quadri | Life Insurance & Tayyab Takaful Advisor (Concept Demo)",
  siteDescription:
    "Concept demo of a personal insurance advisor website: explore family protection, education planning, savings and Tayyab Takaful options, and request official product information.",
  siteUrl: "", // e.g. "https://adilquadri.pk" — used for Open Graph

  // Shown as a pop-up every time the demo opens (only while demoMode is true).
  // Add ?notice=0 to the URL to skip it while testing.
  demoNotice: {
    title: "This is a demo preview",
    text: "This website is for demonstration purposes only. In the real website we will add more features and refined styling, and we can customise anything you would like — features, sections, colours, content and more.",
    button: "Got it, show me the demo",
  },

  disclosure:
    "This is an independent advisor website concept, not the official website of State Life Insurance Corporation of Pakistan. Product details and policy terms must be verified through official State Life documentation.",
  privacyNote:
    "This demo stores nothing on a server. Details you type into the forms stay in your browser and are only used to prepare a message that you choose to send yourself.",
};

/**
 * Official State Life links & facts. Every item was read from
 * statelife.com.pk on 2026-11-30. Re-verify before production.
 */
export const official = {
  name: "State Life Insurance Corporation of Pakistan",
  site: "https://www.statelife.com.pk/en",
  takafulCategory: "https://www.statelife.com.pk/en/productcategory/takaful-products",
  premiumCalculator: "https://statelife.com.pk/en/premium-calculator",
  contact: "https://www.statelife.com.pk/en/page/contacts-us",
  support: "https://statelife.com.pk/en/support",
  ourBrand: "https://www.statelife.com.pk/en/page/our-brand",
  helpline: { display: "051-111-777-542", tel: "+92051111777542" },
  established: "1972",
  productList: "https://www.statelife.com.pk/en/productlist/",
  policyLogin: "https://www.statelife.com.pk/en/login",
  epay: "https://epay.statelife.com.pk/ords/dgpay/r/digital-payments/epay-new-page",
  complaints: "https://complaints.statelife.com.pk/",
};
