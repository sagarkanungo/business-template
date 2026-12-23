/**
 * HOME PAGE CONFIG — text and images for the home page sections.
 * icon names are listed in src/utils/icons.js
 */
const homeConfig = {
  hero: {
    eyebrow: "Valuation · Loss assessment · Planning",
    title: "Trusted expertise in",
    titleHighlight: "property valuation",
    backgroundImage: "/images/hero/Sunset Skyline with Glass Towers.png",
    description:
      "Innoventure Consulting Pvt. Ltd. provides valuation, technical due diligence, inspection, assessment and planning services for residential, commercial, industrial and agricultural assets.",
    primaryCta: { label: "Discuss Your Requirement", path: "/contact" },
    secondaryCta: { label: "Explore Our Services", path: "/services" },
  },

  // Scrolling text band under the hero
  marquee: [
    "Property valuation",
    "Technical due diligence",
    "Mortgage & LAP valuation",
    "Project appraisal",
    "Asset verification",
    "GIS mapping",
  ],

  aboutPreview: {
    eyebrow: "Our philosophy",
    title: "Trust is the value we uphold",
    image: "/images/services/property-plans.jpg",
    imageAlt: "Consultant reviewing a property plan",
    text: [
      "We believe the trust our partners place in us is the greatest value we can uphold.",
      "Our work spans property valuation, technical assessment, inspection, project appraisal and asset-related due diligence.",
    ],
    points: [
      "Valuation across residential, commercial, industrial and agricultural property",
      "Technical due diligence, inspection and field verification",
      "Reports prepared as per bank and regulatory guidelines",
    ],
    cta: { label: "About Our Company", path: "/about" },
  },

  servicesPreview: {
    eyebrow: "What we do",
    title: "Valuation and technical services",
    subtitle: "Support for property, assets, lending, construction and project decisions.",
    count: 6, // how many services to show (taken from servicesConfig.js)
  },

  clientsPreview: {
    count: 4,
  },

  whyChoose: {
    eyebrow: "Our goals",
    title: "Standards, excellence and quality",
    subtitle: "The principles that guide our valuation and assessment work.",
    items: [
      { icon: "award", title: "Enduring Standards", text: "Set standards of valuation which stand the test of time." },
      { icon: "bullseye", title: "Valuation Excellence", text: "Strive to achieve the highest level of excellence in asset valuation." },
      { icon: "handshake", title: "Partner Trust", text: "Uphold the trust placed in us by our partners and stakeholders." },
      { icon: "check", title: "Quality of Work", text: "Maintain utmost quality in our work." },
    ],
  },

  cta: {
    title: "Need a valuation or technical assessment?",
    text: "Contact Innoventure Consulting Pvt. Ltd. to discuss your requirement.",
    primaryCta: { label: "Contact Our Team", path: "/contact" },
    secondaryCta: { label: "Chat on WhatsApp", type: "whatsapp" },
  },

  contactPreview: {
    eyebrow: "Get in touch",
    title: "Discuss your requirement",
    text: "Call, email or send us an enquiry about valuation and technical assessment services.",
    cta: { label: "Contact Us", path: "/contact" },
  },
};

export default homeConfig;
