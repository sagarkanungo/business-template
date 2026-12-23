/**
 * SITE CONFIG — the main file to edit for every new client.
 * Business identity, contact details, colours, navigation, social links and SEO.
 * Image paths start with "/" and point to the /public folder.
 */
const siteConfig = {
  // ---------- Identity ----------
  businessName: "Innoventure Consulting Pvt. Ltd.",
  brandLabel: "Innoventure",
  tagline: "Valuation, loss assessment & planning",
  shortDescription:
    "Property valuation, technical due diligence, inspection, assessment and planning services for residential, commercial, industrial and agricultural assets.",
  logo: "/logo/d2b7aee0-ef1a-482f-8d83-ca3ccaa10b80.png", // set to "" to show the business name only
  url: "https://www.example.com",

  // ---------- Contact ----------
  phone: "+91 8962355772",
  whatsapp: "+91 8962355772", // digits only, with country code, no "+"
  whatsappMessage: "Hello Innoventure Consulting Pvt. Ltd., I would like to enquire about your services.",
  contactPerson: "Er. Sachin Dewani",
  email: "consultinginnoventure@gmail.com",
  alternatePhone: "+91 8871137323",
  address: "310, 3rd Floor, Vibrant Business Tower, Geeta Bhavan Square, AB Road, Indore",

  hours: [],

  // OpenStreetMap embed centered on the office coordinates.
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=75.87895%2C22.71647%2C75.89095%2C22.72447&layer=mapnik&marker=22.720471216255227%2C75.88495247997258",

  // ---------- Social links (icon: instagram | facebook | linkedin | youtube | twitter | pinterest | tiktok) ----------
  social: [],

  // ---------- Theme colours (applied as CSS variables at start-up) ----------
  // Optional extra keys: text, muted, light, border, surface
  colors: {
    primary: "#293F70",
    secondary: "#405782",
    accent: "#967116",
    text: "#1C2738",
    muted: "#596579",
    light: "#F4F6FA",
    border: "#DDE3EC",
    surface: "#FFFFFF",
  },

  // ---------- Navigation ----------
  navLinks: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Our Clients", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ],
  headerCta: { label: "Request a Valuation", path: "/contact" },

  // ---------- Footer ----------
  footer: {
    aboutText:
      "Property valuation and technical assessment services guided by trust, enduring standards and quality of work.",
    servicesLimit: 5, // how many services to list in the footer
  },

  // ---------- SEO (one entry per page) ----------
  seo: {
    home: {
      title: "Property Valuation & Technical Assessment",
      description:
        "Innoventure Consulting Pvt. Ltd. provides property valuation, technical due diligence, inspections, assessments and planning services.",
    },
    about: {
      title: "About Innoventure Consulting",
      description:
        "Learn about Innoventure Consulting Pvt. Ltd., our philosophy, mission and vision for asset valuation.",
    },
    services: {
      title: "Property Valuation & Technical Services",
      description:
        "Property valuation, due diligence, inspection, mortgage and LAP valuation, project appraisal, asset verification, GIS mapping and technical audit services.",
    },
    gallery: {
      title: "Our Clients",
      description: "Organizations listed as trusted by Innoventure Consulting Pvt. Ltd.",
    },
    contact: {
      title: "Contact Us",
      description: "Contact Innoventure Consulting Pvt. Ltd. about property valuation and technical assessment services.",
    },
    notFound: {
      title: "Page Not Found",
      description: "The page you are looking for could not be found.",
    },
  },
};

export default siteConfig;
