export interface AnimalCategory {
  id: string;
  name: string;
  summary: string;
  href: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface ExpertisePillar {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  secondaryImageSrc: string;
  operatingNote: string;
  sections: { heading: string; description: string }[];
  notice: string;
}

export interface MarketSegment {
  name: string;
  summary: string;
  focus: string;
  imageSrc: string;
  imageAlt: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  body: string[];
  isPlaceholder: boolean;
}

export const animalCategories: AnimalCategory[] = [
  {
    id: "large-animals",
    name: "Livestock Care Solutions",
    summary:
      "Healthcare and nutritional products for cattle, buffaloes, sheep, goats and other farm animals, supporting dairy farming, breeding, reproductive health and general livestock management.",
    href: "/products?category=Livestock+Care+Solutions",
    tag: "Cattle & Buffaloes",
    imageSrc: "/assets/cow.jpg",
    imageAlt: "Dairy cattle in pasture supporting livestock care and dairy farming (illustrative visual)",
  },
  {
    id: "small-animals",
    name: "Animal Nutrition & Feed Supplements",
    summary:
      "Nutritional concentrates, mineral mixtures, vitamin supplements, feed additives, probiotics, prebiotics, toxin binders and specialised nutritional products to support animal growth, health and productivity.",
    href: "/products?category=Animal+Nutrition+%26+Feed+Supplements",
    tag: "Sheep, Goats & Farm Animals",
    imageSrc: "/assets/sheep.jpg",
    imageAlt: "Healthy sheep grazing in open field representing sheep and goat nutrition (illustrative visual)",
  },
  {
    id: "poultry-healthcare",
    name: "Poultry Health & Nutrition",
    summary:
      "Veterinary medicines, feed supplements, nutritional additives, probiotics, toxin binders and specialised poultry-care products for commercial poultry operations.",
    href: "/products?category=Poultry+Health+%26+Nutrition",
    tag: "Commercial Poultry",
    imageSrc: "/assets/poultry.jpg",
    imageAlt: "Healthy poultry inside a clean poultry farm (illustrative visual)",
  },
  {
    id: "companion-animal-healthcare",
    name: "Pet Healthcare & Wellness",
    summary:
      "A selected range of medicines, nutritional supplements, grooming essentials, healthcare materials and wellness products for dogs, cats and other companion animals.",
    href: "/products?category=Pet+Healthcare+%26+Wellness",
    tag: "Dogs, Cats & Pets",
    imageSrc: "/assets/pets.jpg",
    imageAlt: "Healthy companion animals representing pet healthcare and wellness (illustrative visual)",
  },
];

export const whatWeOffer = [
  {
    title: "Veterinary Medicines & Healthcare",
    description:
      "A comprehensive range of veterinary medicines, therapeutic products, vaccines and healthcare preparations for animal health management, subject to applicable product approvals and availability.",
  },
  {
    title: "Animal Nutrition & Feed Supplements",
    description:
      "Nutritional concentrates, mineral mixtures, vitamin supplements, feed additives, probiotics, prebiotics, toxin binders and specialised nutritional products to support animal growth, health and productivity.",
  },
  {
    title: "Livestock Care Solutions",
    description:
      "Healthcare and nutritional products for cattle, buffaloes, sheep, goats and other farm animals, supporting dairy farming, breeding, reproductive health and general livestock management.",
  },
  {
    title: "Poultry Health & Nutrition",
    description:
      "Veterinary medicines, feed supplements, nutritional additives, probiotics, toxin binders and specialised poultry-care products for commercial poultry operations.",
  },
  {
    title: "Pet Healthcare & Wellness",
    description:
      "A selected range of medicines, nutritional supplements, grooming essentials, healthcare materials and wellness products for dogs, cats and other companion animals.",
  },
  {
    title: "Veterinary & Animal Husbandry Materials",
    description:
      "Essential veterinary instruments, healthcare accessories, farm-care materials, animal husbandry supplies and other related products.",
  },
] as const;

export const businessAudience = [
  "Individual farmers and livestock owners",
  "Dairy farms and commercial livestock enterprises",
  "Poultry farms and goat/sheep farming units",
  "Pet owners and pet-care establishments",
  "Veterinary doctors and animal healthcare professionals",
  "Veterinary pharmacies, retailers and distributors",
  "Institutional buyers and bulk purchasers",
] as const;

export const coreValues: CoreValue[] = [
  {
    title: "Quality",
    description: "Every product specification, pack detail, and quality procedure is backed by verified documentation.",
  },
  {
    title: "Integrity",
    description: "Transparent communication with farmers, veterinarians, distributors, partners, and regulators without overstated claims.",
  },
  {
    title: "Responsibility",
    description: "Committed to applicable licences, proper storage requirements, clear labeling, and responsible veterinary practices.",
  },
  {
    title: "Scientific Nutrition",
    description: "Promoting balanced animal nutrition through quality feed supplements, concentrates, and additives.",
  },
  {
    title: "Accessibility",
    description: "Establishing a dependable retail and wholesale platform for easy product availability.",
  },
  {
    title: "Animal Well-being",
    description: "Understanding that healthy animals contribute to healthy farms, sustainable livelihoods, and a stronger agricultural economy.",
  },
];

export const companyVisionMission = {
  vision:
    "To become a trusted and preferred veterinary healthcare and animal nutrition partner by making quality products, professional support and innovative animal-care solutions accessible to every farmer, livestock owner and pet parent.",
  mission:
    "To provide quality veterinary medicines, healthcare products and nutritional solutions while supporting farmers, promoting scientific animal nutrition, and building a dependable retail and wholesale network.",
  missionPoints: [
    "To provide quality veterinary medicines, healthcare products and nutritional solutions.",
    "To support farmers in improving livestock health, productivity, fertility and overall farm profitability.",
    "To promote scientific and balanced animal nutrition through quality feed supplements, concentrates and additives.",
    "To offer comprehensive healthcare and wellness solutions for pets and companion animals.",
    "To establish a dependable retail and wholesale network for easy product accessibility.",
    "To build long-term relationships with farmers, veterinarians, manufacturers, distributors and animal-care professionals.",
  ],
  commitment:
    "At Vet Health Pharma Pvt. Ltd., we understand that healthy animals contribute to healthy farms, sustainable livelihoods and a stronger agricultural economy. We are committed to supporting the animal husbandry community through accessible veterinary healthcare, scientific nutrition, responsible product selection and customer-focused services.",
  closingTagline: "Vet Health Pharma – Your Trusted Partner in Animal Health, Nutrition & Care.",
  milestonesNote:
    "Verified company milestones, founding timeline, and key achievements will be published here once approved.",
  leadershipNote:
    "Approved leadership and management team photographs and profiles will be added when ready.",
};

export const expertisePillars: ExpertisePillar[] = [
  {
    slug: "manufacturing",
    href: "/expertise/manufacturing",
    eyebrow: "Operations",
    title: "Manufacturing & Operations",
    summary:
      "A clear, transparent overview of how VetHealth Pharma plans and manages production, packaging, warehousing, and distribution workflows.",
    imageSrc: "/assets/facility.jpg",
    imageAlt: "Pharmaceutical stainless steel production facility (illustrative visual)",
    secondaryImageSrc: "/assets/partnership.jpg",
    operatingNote:
      "Exact operating model details (in-house vs. contracted manufacturing partners) are being finalized and will be disclosed transparently without implying unowned facilities.",
    sections: [
      {
        heading: "Manufacturing Approach",
        description: "Documentation describing the approved operating model—whether owned production or licensed manufacturing partnerships.",
      },
      {
        heading: "Production Processes",
        description: "Overview of applicable formulation, blending, filling, and process controls once confirmed.",
      },
      {
        heading: "Raw Material Handling",
        description: "Approach to vendor qualification, material receiving, storage segregation, and verification.",
      },
      {
        heading: "Packaging & Labelling",
        description: "Packaging integrity standards, batch coding, labelling review, and clear product identification.",
      },
      {
        heading: "Storage & Warehousing",
        description: "Temperature-appropriate storage considerations, inventory rotation, and dispatch readiness.",
      },
      {
        heading: "Supply Chain & Distribution",
        description: "Coordination with logistics and authorized distribution partners to support reliable availability.",
      },
    ],
    notice: "Operational photographs shown are illustrative; approved facility or partner specifics will be added after official confirmation.",
  },
  {
    slug: "quality-assurance",
    href: "/expertise/quality-assurance",
    eyebrow: "Quality",
    title: "Quality Assurance",
    summary:
      "Product credibility begins with documented quality control, traceability, proper storage, and disciplined feedback handling.",
    imageSrc: "/assets/lab.jpg",
    imageAlt: "Quality assurance laboratory scientist using microscope (illustrative visual)",
    secondaryImageSrc: "/assets/research.jpg",
    operatingNote:
      "No certification badges or regulatory seals are displayed on this website until valid, verifiable documentation is supplied.",
    sections: [
      {
        heading: "Quality Philosophy",
        description: "Commitment to documented quality processes and accurate product information across the lifecycle.",
      },
      {
        heading: "Raw Material Verification",
        description: "Framework for incoming material inspection and approved-supplier documentation checks.",
      },
      {
        heading: "In-Process & Finished Product Testing",
        description: "Overview of quality verification checkpoints and batch release criteria applicable to the portfolio.",
      },
      {
        heading: "Packaging Quality",
        description: "Inspection of container closure, label accuracy, legibility, and transit protection.",
      },
      {
        heading: "Documentation & Traceability",
        description: "Maintaining batch records, product information sheets, and traceable distribution documentation.",
      },
      {
        heading: "Complaint Handling & Compliance",
        description: "Structured process for reviewing product feedback, safety notices, and verified regulatory requirements.",
      },
    ],
    notice: "Applicable certifications and licences will be listed here with valid reference details once verified.",
  },
  {
    slug: "research-development",
    href: "/expertise/research-development",
    eyebrow: "Innovation",
    title: "Research & Development",
    summary:
      "How VetHealth Pharma evaluates veterinary needs, product improvements, and collaborative development priorities.",
    imageSrc: "/assets/research.jpg",
    imageAlt: "Veterinary formulation research glassware and laboratory equipment (illustrative visual)",
    secondaryImageSrc: "/assets/lab.jpg",
    operatingNote:
      "If R&D activities are conducted through external development partners, this page will accurately describe those collaborations rather than claiming an in-house R&D facility.",
    sections: [
      {
        heading: "R&D Philosophy",
        description: "Focusing on practical, evidence-informed veterinary healthcare needs and responsible product stewardship.",
      },
      {
        heading: "Product Formulation Approach",
        description: "How dosage forms, stability, usability, and species requirements are evaluated with technical partners.",
      },
      {
        heading: "Scientific Evaluation",
        description: "Emphasis on approved technical documentation and regulatory alignment before product introduction.",
      },
      {
        heading: "Product Improvement",
        description: "Gathering field feedback from veterinarians and distributors to refine packaging and clarity.",
      },
      {
        heading: "Research Focus Areas",
        description: "Priority segments aligned with livestock, poultry, and companion animal care requirements.",
      },
      {
        heading: "Future Development Priorities",
        description: "Upcoming portfolio and process priorities to be shared as programs are officially confirmed.",
      },
    ],
    notice: "Technical case notes and confirmed R&D capabilities will be published following scientific and management review.",
  },
];

export const marketSegments: MarketSegment[] = [
  {
    name: "Individual Farmers & Livestock Owners",
    summary: "Accessible veterinary healthcare, nutritional supplements, and product information support for everyday farm and animal care needs.",
    focus: "Farmers & livestock owners",
    imageSrc: "/assets/cow.jpg",
    imageAlt: "Dairy cattle in pasture (illustrative visual)",
  },
  {
    name: "Dairy Farms & Commercial Livestock Enterprises",
    summary: "Healthcare and nutritional products for cattle, buffaloes, dairy farming, breeding, reproductive health, and general livestock management.",
    focus: "Cattle, buffaloes & dairy",
    imageSrc: "/assets/vet.jpg",
    imageAlt: "Veterinarian caring for an animal (illustrative visual)",
  },
  {
    name: "Poultry Farms & Goat/Sheep Units",
    summary: "Veterinary medicines, feed supplements, nutritional additives, probiotics, toxin binders, and specialised care products for commercial poultry, sheep, and goat units.",
    focus: "Poultry, sheep & goats",
    imageSrc: "/assets/poultry.jpg",
    imageAlt: "Poultry flock inside modern barn (illustrative visual)",
  },
  {
    name: "Pet Owners & Pet-Care Establishments",
    summary: "A selected range of medicines, nutritional supplements, grooming essentials, healthcare materials, and wellness products for dogs, cats, and other companion animals.",
    focus: "Dogs, cats & companion animals",
    imageSrc: "/assets/pets.jpg",
    imageAlt: "Healthy companion animals (illustrative visual)",
  },
  {
    name: "Veterinary Doctors & Animal-Care Professionals",
    summary: "Providing veterinarians and animal healthcare professionals with accessible product overviews, veterinary instruments, and product information support.",
    focus: "Clinical professionals",
    imageSrc: "/assets/sheep.jpg",
    imageAlt: "Sheep grazing outdoors (illustrative visual)",
  },
  {
    name: "Retailers, Distributors & Institutional Buyers",
    summary: "Integrated retail, wholesale, distribution, and bulk supply supporting veterinary pharmacies, retailers, distributors, and institutional buyers.",
    focus: "Wholesale, retail & bulk supply",
    imageSrc: "/assets/partnership.jpg",
    imageAlt: "Business partnership discussion (illustrative visual)",
  },
];

export const partnershipBenefits = [
  "Integrated retail, wholesale, distribution, product development, and future manufacturing model.",
  "Comprehensive access to veterinary medicines, vaccines (subject to applicable licences), nutrition, and husbandry materials.",
  "Dedicated business, distributor, and institutional bulk enquiry handling.",
  "Long-term relationships with farmers, veterinarians, manufacturers, distributors, and animal-care professionals.",
];

export const newsArticles: NewsArticle[] = [
  {
    slug: "welcoming-partners-to-vethealth-pharma",
    title: "The Importance of Liver Health in Livestock",
    category: "Industry Insights",
    date: "Article date pending",
    author: "VetHealth Pharma Editorial",
    excerpt:
      "Why foundational metabolic and liver support plays an essential role in dairy and livestock productivity.",
    imageSrc: "/assets/cow.jpg",
    imageAlt: "Healthy dairy cows in open pasture (illustrative visual)",
    body: [
      "This preview article demonstrates the News & Insights publishing template for VetHealth Pharma.",
      "Once approved educational and veterinary content is finalized, this page will carry verified articles reviewed by qualified professionals.",
      "Visitors should always consult approved product leaflets and qualified veterinarians for clinical and dosage guidance.",
    ],
    isPlaceholder: true,
  },
  {
    slug: "good-poultry-management-practices",
    title: "Good Poultry Management Practices for Modern Farms",
    category: "Industry Insights",
    date: "Article date pending",
    author: "VetHealth Pharma Editorial",
    excerpt:
      "Structured farm-level biosecurity, hygiene, and nutrition habits that support healthier poultry flocks.",
    imageSrc: "/assets/poultry.jpg",
    imageAlt: "Healthy poultry inside a clean farm (illustrative visual)",
    body: [
      "This preview entry illustrates how poultry healthcare insights will appear on VetHealth Pharma’s News & Insights hub.",
      "Finalized editorial articles will replace placeholder text following review and approval.",
    ],
    isPlaceholder: true,
  },
  {
    slug: "building-responsible-veterinary-partnerships",
    title: "Building Responsible Veterinary Healthcare Partnerships",
    category: "Company News",
    date: "Article date pending",
    author: "VetHealth Pharma Editorial",
    excerpt:
      "An introduction to the transparent, long-term relationships we aim to build with distributors and veterinarians.",
    imageSrc: "/assets/partnership.jpg",
    imageAlt: "Business partnership collaboration (illustrative visual)",
    body: [
      "Prospective distributors, clinics, and institutional customers can submit enquiries via our dedicated Partnerships page to share business type, region, and category interests.",
      "No unverified company milestones, regulatory approvals, or medical claims are included in this preview entry.",
    ],
    isPlaceholder: true,
  },
];

export const catalogueInfo = {
  title: "VetHealth Pharma Product Catalogue",
  version: "Draft v0.1 (Preview)",
  publicationDate: "Pending official publication",
  note: "The downloadable PDF product catalogue will be linked here once the final approved product list, packaging images, and regulatory details are ready.",
};

export const legalDrafts = {
  privacy: {
    title: "Privacy Policy",
    eyebrow: "Legal",
    updated: "Draft — pending legal review",
    sections: [
      {
        heading: "1. Overview",
        text: "This Privacy Policy template outlines how VetHealth Pharma plans to collect, use, and protect personal information submitted through website enquiry forms once live backend processing is enabled.",
      },
      {
        heading: "2. Information Collected",
        text: "Enquiry forms may request contact details such as your name, company name, email address, phone number, region, and message content. The current website preview does not transmit or store form submissions.",
      },
      {
        heading: "3. Use of Information",
        text: "Submitted information will be used solely to respond to product, distributor, partnership, or general enquiries and to meet applicable legal or regulatory obligations.",
      },
      {
        heading: "4. Cookies & Privacy Controls",
        text: "Final cookie disclosure, analytics consent controls, data retention timelines, and privacy contact details must be reviewed and approved by legal counsel prior to public launch.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    eyebrow: "Legal",
    updated: "Draft — pending legal review",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        text: "By accessing this website, visitors agree to review and comply with the final approved Terms & Conditions governing use of VetHealth Pharma digital content and resources.",
      },
      {
        heading: "2. Informational Purpose",
        text: "Content presented on this website is intended for corporate overview and general enquiry purposes only. It does not constitute veterinary medical advice, diagnosis, or treatment instructions.",
      },
      {
        heading: "3. Intellectual Property",
        text: "All approved trademarks, brand assets, photography, product imagery, and written materials remain the property of VetHealth Pharma or their respective licensors.",
      },
      {
        heading: "4. Updates & Governing Law",
        text: "Official legal entity name, registered jurisdiction, dispute resolution terms, and effective dates will be inserted following legal approval.",
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    eyebrow: "Legal",
    updated: "Draft — pending legal review",
    sections: [
      {
        heading: "Veterinary & Regulatory Information",
        text: "Product composition, indications, dosage, administration, storage, warnings, and regulatory claims must always be verified against official approved product documentation and packaging labels.",
      },
      {
        heading: "Placeholder Content Notice",
        text: "During the website staging phase, certain visuals, product entries, dates, and draft sections are clearly marked as illustrative placeholders pending approved corporate materials.",
      },
      {
        heading: "External Links",
        text: "Any external links provided for convenience do not constitute endorsement of third-party websites or their content.",
      },
    ],
  },
} as const;
