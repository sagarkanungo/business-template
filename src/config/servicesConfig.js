/**
 * SERVICES CONFIG — add, remove or reorder services here.
 * Every service card, footer list and enquiry-form option is generated from this array.
 * `id` must be unique and URL-friendly (it is used to pre-select the enquiry form).
 */
export const services = [
  {
    id: "property-valuation",
    icon: "building",
    title: "Property Valuation Services",
    description: "Residential, commercial, industrial and agricultural property valuation.",
    image: "/images/services/01_property_valuation.jpg",
  },
  {
    id: "technical-due-diligence",
    icon: "check",
    title: "Technical Due Diligence & Technical Assessment",
    description: "Technical due diligence and assessment for property and asset requirements.",
    image: "/images/services/02_technical_due_diligence.jpg",
  },
  {
    id: "property-inspection",
    icon: "house",
    title: "Property Inspection & Field Verification",
    description: "Property inspection and field verification.",
    image: "/images/services/03_property_inspection_field_verification.jpg",
  },
  {
    id: "mortgage-valuation",
    icon: "wallet",
    title: "Mortgage Valuation for Banks, HFCs & NBFCs",
    description: "Mortgage valuation services for banks, housing finance companies and NBFCs.",
    image: "/images/services/04_mortgage_valuation.jpg",
  },
  {
    id: "lap-valuation",
    icon: "house",
    title: "Loan Against Property (LAP) Valuation",
    description: "Valuation services for loan-against-property requirements.",
    image: "/images/services/05_commercial_property_assessment.jpg",
  },
  {
    id: "home-loan-support",
    icon: "pen",
    title: "Home Loan Technical & Legal Support",
    description: "Technical and legal support for home loan requirements.",
    image: "/images/services/06_client_consultation.jpg",
  },
  {
    id: "construction-stage-inspection",
    icon: "calendar",
    title: "Construction Stage Inspection & Progress Monitoring",
    description: "Construction stage inspections and progress monitoring.",
    image: "/images/services/construction-inspection.jpg",
  },
  {
    id: "project-appraisal",
    icon: "bullseye",
    title: "Project Appraisal & Technical Feasibility Assessment",
    description: "Project appraisal and technical feasibility assessment.",
    image: "/images/services/property-plans.jpg",
  },
  {
    id: "rental-assessment",
    icon: "building",
    title: "Rental Assessment & Market Rent Evaluation",
    description: "Rental assessment and market rent evaluation.",
    image: "/images/services/residential-property.jpg",
  },
  {
    id: "insurance-valuation",
    icon: "shield",
    title: "Insurance Valuation of Buildings & Assets",
    description: "Insurance valuation for buildings and assets.",
    image: "/images/services/building-exterior.jpg",
  },
  {
    id: "land-valuation",
    icon: "ruler",
    title: "Land Valuation & Highest & Best Use Analysis",
    description: "Land valuation and highest-and-best-use analysis.",
    image: "/images/services/building-exterior.jpg",
  },
  {
    id: "asset-verification",
    icon: "check",
    title: "Asset Verification & Physical Verification",
    description: "Asset and physical verification.",
    image: "/images/services/construction-inspection.jpg",
  },
  {
    id: "collateral-risk-assessment",
    icon: "shield",
    title: "Collateral Risk Assessment",
    description: "Risk assessment for collateral.",
    image: "/images/services/building-exterior.jpg",
  },
  {
    id: "property-identification",
    icon: "location",
    title: "Property Identification & Boundary Verification",
    description: "Property identification and boundary verification.",
    image: "/images/services/construction-inspection.jpg",
  },
  {
    id: "market-value-assessment",
    icon: "wallet",
    title: "Market Value, Distress Value & Realizable Value Assessment",
    description: "Assessment of market value, distress value and realizable value.",
    image: "/images/services/building-exterior.jpg",
  },
  {
    id: "valuation-reports",
    icon: "pen",
    title: "Valuation Reports as per Bank & Regulatory Guidelines",
    description: "Valuation reports prepared as per bank and regulatory guidelines.",
    image: "/images/services/property-plans.jpg",
  },
  {
    id: "gis-drone-survey",
    icon: "location",
    title: "GIS Mapping, Drone Survey & Location Analysis",
    description: "GIS mapping, drone survey and location analysis where applicable.",
    image: "/images/services/construction-inspection.jpg",
  },
  {
    id: "technical-audit",
    icon: "award",
    title: "Technical Audit & Quality Inspection",
    description: "Technical audit and quality inspection.",
    image: "/images/services/construction-inspection.jpg",
  },
];

export const servicesPage = {
  hero: {
    eyebrow: "Our services",
    title: "Valuation & Technical Services",
    subtitle: "Property valuation, technical assessment, due diligence and inspection services.",
  },
  grid: {
    eyebrow: "Services offered",
    title: "Property, asset & project assessment",
    subtitle: "Explore our valuation, inspection, due diligence, project appraisal and technical services.",
    cardCta: "Enquire about this service",
  },
  benefits: {
    eyebrow: "Our approach",
    title: "Standards that support informed decisions",
    items: [
      { icon: "check", title: "Field Verification", text: "Property inspection, field verification and boundary verification." },
      { icon: "pen", title: "Guideline-Based Reports", text: "Valuation reports as per bank and regulatory guidelines." },
      { icon: "location", title: "Location Analysis", text: "GIS mapping, drone survey and location analysis where applicable." },
      { icon: "award", title: "Quality Inspection", text: "Technical audit and quality inspection." },
    ],
  },
  cta: {
    title: "Need a property or asset valuation?",
    text: "Contact Innoventure Consulting Pvt. Ltd. to discuss your requirement.",
    primaryCta: { label: "Talk to Our Team", path: "/contact" },
    secondaryCta: { label: "Chat on WhatsApp", type: "whatsapp" },
  },
};

export default services;
