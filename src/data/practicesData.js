
const commonHighlights = [
  {
    title: "25+ Years",
    subtitle: "Legal Experience",
    icon: "award",
  },
  {
    title: "Trusted",
    subtitle: "Legal Representation",
    icon: "users",
  },
  {
    title: "Strategic",
    subtitle: "Legal Approach",
    icon: "scale",
  },
  {
    title: "Confidential",
    subtitle: "Ethical Service",
    icon: "shield",
  },
];

const practicesData = {
  // 1. Constitutional Law
  "constitutional-law": {
    id: 1,
    title: "Constitutional Law",
    category: "Legal Practice Area",
    shortDescription:
      "Advice and representation on constitutional rights, governance and public law matters.",

    heroImage: "/images/practices/constitutional-hero.png",
    overviewImage: "/images/practices/constitutional.png",

    overviewTitle: "Constitutional Law Expertise",
    overview:
      "We provide legal advice and representation in matters involving constitutional rights, governance, public law and constitutional remedies. Our approach focuses on understanding complex constitutional questions and developing legally sound arguments.",

    highlights: commonHighlights,

    services: [
      {
        title: "Fundamental Rights",
        description:
          "Advice and representation concerning constitutional rights and freedoms.",
        icon: "scale",
      },
      {
        title: "Writ Petitions",
        description:
          "Assistance in constitutional writ proceedings before competent courts.",
        icon: "file",
      },
      {
        title: "Judicial Review",
        description:
          "Challenges involving governmental and administrative decisions.",
        icon: "landmark",
      },
      {
        title: "Public Law Matters",
        description:
          "Legal guidance concerning public authorities and governance.",
        icon: "book",
      },
      {
        title: "Constitutional Remedies",
        description:
          "Advice on available constitutional remedies and legal proceedings.",
        icon: "shield",
      },
      {
        title: "Governance Matters",
        description:
          "Legal assistance concerning constitutional governance issues.",
        icon: "users",
      },
    ],

    approach: [
      {
        title: "Understand",
        subtitle: "Constitutional Issue",
        icon: "search",
      },
      {
        title: "Research",
        subtitle: "Legal Provisions",
        icon: "file",
      },
      {
        title: "Develop",
        subtitle: "Legal Strategy",
        icon: "target",
      },
      {
        title: "Represent",
        subtitle: "Before Courts",
        icon: "users",
      },
      {
        title: "Pursue",
        subtitle: "Legal Remedies",
        icon: "gavel",
      },
    ],

    ctaTitle: "Need Assistance with a Constitutional Matter?",
    ctaDescription:
      "Discuss your constitutional legal concerns with our legal team.",
  },

  // 2. Civil Law
  "civil-law": {
    id: 2,
    title: "Civil Law",
    category: "Legal Practice Area",
    shortDescription:
      "Dispute resolution, property matters, contracts and other civil litigation.",

    heroImage: "/images/practices/civil-hero.png",
    overviewImage: "/images/practices/civil.png",

    overviewTitle: "Civil Law Expertise",
    overview:
      "Our civil law practice covers disputes relating to property, contracts, recovery of money, injunctions and other civil claims. We assist clients with legal proceedings, documentation and appropriate remedies before judicial forums.",

    highlights: commonHighlights,

    services: [
      {
        title: "Property Disputes",
        description:
          "Representation in ownership, possession and property related disputes.",
        icon: "house",
      },
      {
        title: "Contractual Disputes",
        description:
          "Legal remedies concerning breach of contractual obligations.",
        icon: "file",
      },
      {
        title: "Recovery of Money",
        description:
          "Legal assistance in recovery of outstanding dues and financial claims.",
        icon: "coins",
      },
      {
        title: "Injunctions",
        description:
          "Legal assistance in matters requiring preventive and interim relief.",
        icon: "scale",
      },
      {
        title: "Civil Appeals",
        description:
          "Representation in civil appeals and related proceedings.",
        icon: "landmark",
      },
      {
        title: "Other Civil Claims",
        description:
          "Legal representation in a wide range of civil disputes.",
        icon: "shield",
      },
    ],

    approach: [
      {
        title: "Understand",
        subtitle: "Your Matter",
        icon: "search",
      },
      {
        title: "Legal Research",
        subtitle: "& Analysis",
        icon: "file",
      },
      {
        title: "Build a",
        subtitle: "Strong Case",
        icon: "target",
      },
      {
        title: "Represent",
        subtitle: "Before Courts",
        icon: "users",
      },
      {
        title: "Seek",
        subtitle: "Resolution",
        icon: "gavel",
      },
    ],

    ctaTitle: "Need Legal Assistance in a Civil Dispute?",
    ctaDescription:
      "Get professional legal guidance for your civil dispute.",
  },

  // 3. Criminal Law
  "criminal-law": {
    id: 3,
    title: "Criminal Law",
    category: "Legal Practice Area",
    shortDescription:
      "Defence and representation in criminal proceedings at all stages.",

    heroImage: "/images/practices/criminal-hero.png",
    overviewImage: "/images/practices/criminal.png",

    overviewTitle: "Criminal Law Expertise",
    overview:
      "We provide legal defence and representation in criminal proceedings at different stages, including investigation, bail, trial and appeals. Each matter is assessed carefully to develop an appropriate legal strategy.",

    highlights: commonHighlights,

    services: [
      {
        title: "Bail Applications",
        description:
          "Representation in regular and anticipatory bail proceedings.",
        icon: "scale",
      },
      {
        title: "Criminal Defence",
        description:
          "Legal defence in criminal cases and court proceedings.",
        icon: "shield",
      },
      {
        title: "Criminal Trials",
        description:
          "Representation during criminal trials before competent courts.",
        icon: "gavel",
      },
      {
        title: "Criminal Appeals",
        description:
          "Assistance in appeals and challenges to criminal judgments.",
        icon: "landmark",
      },
      {
        title: "Criminal Complaints",
        description:
          "Legal assistance in criminal complaints and related proceedings.",
        icon: "file",
      },
      {
        title: "Investigation Matters",
        description:
          "Legal representation during relevant investigation proceedings.",
        icon: "search",
      },
    ],

    approach: [
      {
        title: "Review",
        subtitle: "Case Details",
        icon: "search",
      },
      {
        title: "Examine",
        subtitle: "Evidence",
        icon: "file",
      },
      {
        title: "Prepare",
        subtitle: "Legal Defence",
        icon: "shield",
      },
      {
        title: "Represent",
        subtitle: "Before Courts",
        icon: "users",
      },
      {
        title: "Pursue",
        subtitle: "Legal Remedies",
        icon: "gavel",
      },
    ],

    ctaTitle: "Require Assistance with a Criminal Matter?",
    ctaDescription:
      "Discuss your legal concerns with our experienced legal team.",
  },

  // 4. Corporate & Commercial Law
  "corporate-commercial-law": {
    id: 4,
    title: "Corporate & Commercial Law",
    category: "Legal Practice Area",
    shortDescription:
      "Advisory on business setup, contracts, compliance and commercial transactions.",

    heroImage: "/images/practices/corporate-hero.png",
    overviewImage: "/images/practices/corporate.png",

    overviewTitle: "Corporate & Commercial Law Expertise",
    overview:
      "Our corporate and commercial law practice provides legal assistance in business setup, commercial contracts, compliance and business transactions. We help clients understand their legal obligations and address commercial challenges.",

    highlights: commonHighlights,

    services: [
      {
        title: "Business Setup",
        description:
          "Legal guidance concerning business establishment and structuring.",
        icon: "briefcase",
      },
      {
        title: "Commercial Contracts",
        description:
          "Drafting, review and legal assistance concerning business agreements.",
        icon: "file",
      },
      {
        title: "Corporate Advisory",
        description:
          "Legal advice on corporate and commercial matters.",
        icon: "users",
      },
      {
        title: "Compliance Matters",
        description:
          "Assistance concerning applicable corporate and statutory obligations.",
        icon: "shield",
      },
      {
        title: "Commercial Transactions",
        description:
          "Legal support for commercial and business transactions.",
        icon: "coins",
      },
      {
        title: "Business Disputes",
        description:
          "Representation in commercial and corporate disputes.",
        icon: "scale",
      },
    ],

    approach: [
      {
        title: "Understand",
        subtitle: "Business Needs",
        icon: "search",
      },
      {
        title: "Review",
        subtitle: "Legal Position",
        icon: "file",
      },
      {
        title: "Develop",
        subtitle: "Legal Strategy",
        icon: "target",
      },
      {
        title: "Advise",
        subtitle: "On Legal Matters",
        icon: "users",
      },
      {
        title: "Resolve",
        subtitle: "Business Issues",
        icon: "gavel",
      },
    ],

    ctaTitle: "Looking for Corporate Legal Assistance?",
    ctaDescription:
      "Discuss your business and commercial legal requirements with us.",
  },

  // 5. Real Estate & Property Law
  "real-estate-property-law": {
    id: 5,
    title: "Real Estate & Property Law",
    category: "Legal Practice Area",
    shortDescription:
      "Advisory and dispute resolution on property transactions, title and related matters.",

    heroImage: "/images/practices/property-hero.png",
    overviewImage: "/images/practices/property.png",

    overviewTitle: "Real Estate & Property Law Expertise",
    overview:
      "Our practice covers legal advisory and dispute resolution concerning property transactions, title, ownership, possession and related matters. We assist clients in understanding property rights and addressing legal issues connected with real estate.",

    highlights: commonHighlights,

    services: [
      {
        title: "Property Transactions",
        description:
          "Legal assistance in property sale, purchase and transfer matters.",
        icon: "house",
      },
      {
        title: "Title Verification",
        description:
          "Legal examination of title documents and property records.",
        icon: "search",
      },
      {
        title: "Property Disputes",
        description:
          "Representation in ownership and possession disputes.",
        icon: "scale",
      },
      {
        title: "Land Matters",
        description:
          "Legal assistance concerning land and related disputes.",
        icon: "landmark",
      },
      {
        title: "Property Documentation",
        description:
          "Legal review and assistance concerning property documents.",
        icon: "file",
      },
      {
        title: "Real Estate Advisory",
        description:
          "Guidance on legal aspects of real estate transactions.",
        icon: "briefcase",
      },
    ],

    approach: [
      {
        title: "Review",
        subtitle: "Property Records",
        icon: "search",
      },
      {
        title: "Verify",
        subtitle: "Legal Documents",
        icon: "file",
      },
      {
        title: "Assess",
        subtitle: "Property Rights",
        icon: "scale",
      },
      {
        title: "Prepare",
        subtitle: "Legal Strategy",
        icon: "target",
      },
      {
        title: "Represent",
        subtitle: "Your Interests",
        icon: "gavel",
      },
    ],

    ctaTitle: "Facing a Property Related Legal Issue?",
    ctaDescription:
      "Get professional legal guidance on your property matters.",
  },

  // 6. Family Law
  "family-law": {
    id: 6,
    title: "Family Law",
    category: "Legal Practice Area",
    shortDescription:
      "Guidance on matrimonial matters, divorce, child custody, succession and inheritance.",

    heroImage: "/images/practices/family-hero.png",
    overviewImage: "/images/practices/family.png",

    overviewTitle: "Family Law Expertise",
    overview:
      "We provide legal guidance in matrimonial matters, divorce proceedings, child custody, succession and inheritance. Our approach to family matters is professional, confidential and focused on understanding each client's circumstances.",

    highlights: commonHighlights,

    services: [
      {
        title: "Divorce Proceedings",
        description:
          "Legal representation in matrimonial and divorce matters.",
        icon: "users",
      },
      {
        title: "Child Custody",
        description:
          "Assistance in child custody and visitation related proceedings.",
        icon: "shield",
      },
      {
        title: "Maintenance Matters",
        description:
          "Representation in maintenance and financial support proceedings.",
        icon: "coins",
      },
      {
        title: "Succession Matters",
        description:
          "Legal guidance concerning succession and inheritance.",
        icon: "file",
      },
      {
        title: "Matrimonial Disputes",
        description:
          "Legal assistance in family and matrimonial disputes.",
        icon: "scale",
      },
      {
        title: "Inheritance Disputes",
        description:
          "Representation in disputes concerning inheritance and family property.",
        icon: "house",
      },
    ],

    approach: [
      {
        title: "Listen",
        subtitle: "Your Concerns",
        icon: "users",
      },
      {
        title: "Understand",
        subtitle: "Family Issues",
        icon: "search",
      },
      {
        title: "Evaluate",
        subtitle: "Legal Options",
        icon: "file",
      },
      {
        title: "Represent",
        subtitle: "Your Interests",
        icon: "scale",
      },
      {
        title: "Seek",
        subtitle: "Resolution",
        icon: "target",
      },
    ],

    ctaTitle: "Need Guidance on a Family Legal Matter?",
    ctaDescription:
      "Discuss your family legal concerns in a confidential setting.",
  },

  // 7. Dispute Resolution
  "dispute-resolution": {
    id: 7,
    title: "Dispute Resolution",
    category: "Legal Practice Area",
    shortDescription:
      "Professional assistance in resolving disputes through appropriate legal processes.",

    heroImage: "/images/practices/dispute-hero.png",
    overviewImage: "/images/practices/dispute.png",

    overviewTitle: "Dispute Resolution Expertise",
    overview:
      "Our dispute resolution practice focuses on identifying practical and legally appropriate ways to address disputes. We assist clients through negotiation, mediation, arbitration and litigation, depending on the nature of the matter.",

    highlights: commonHighlights,

    services: [
      {
        title: "Negotiation",
        description:
          "Legal assistance in negotiation and settlement discussions.",
        icon: "users",
      },
      {
        title: "Mediation",
        description:
          "Support in mediation and alternative dispute resolution processes.",
        icon: "message",
      },
      {
        title: "Arbitration",
        description:
          "Representation in arbitration proceedings and related matters.",
        icon: "scale",
      },
      {
        title: "Commercial Disputes",
        description:
          "Legal assistance in business and commercial disputes.",
        icon: "briefcase",
      },
      {
        title: "Settlement Advisory",
        description:
          "Advice concerning settlement options and legal implications.",
        icon: "file",
      },
      {
        title: "Litigation",
        description:
          "Representation before appropriate courts and judicial forums.",
        icon: "gavel",
      },
    ],

    approach: [
      {
        title: "Identify",
        subtitle: "The Dispute",
        icon: "search",
      },
      {
        title: "Evaluate",
        subtitle: "Legal Options",
        icon: "file",
      },
      {
        title: "Explore",
        subtitle: "Settlement",
        icon: "message",
      },
      {
        title: "Represent",
        subtitle: "Your Interests",
        icon: "users",
      },
      {
        title: "Seek",
        subtitle: "Resolution",
        icon: "target",
      },
    ],

    ctaTitle: "Looking for Effective Dispute Resolution?",
    ctaDescription:
      "Explore appropriate legal solutions for your dispute with our team.",
  },

  // 8. Regulatory & Compliance
  "regulatory-compliance": {
    id: 8,
    title: "Regulatory & Compliance",
    category: "Legal Practice Area",
    shortDescription:
      "Legal guidance concerning regulatory obligations, statutory requirements and compliance matters.",

    heroImage: "/images/practices/regulatory-hero.png",
    overviewImage: "/images/practices/regulatory.png",

    overviewTitle: "Regulatory & Compliance Expertise",
    overview:
      "Our regulatory and compliance practice assists clients in understanding applicable laws, statutory requirements and regulatory obligations. We provide legal support in compliance reviews, regulatory proceedings and matters involving administrative authorities.",

    highlights: commonHighlights,

    services: [
      {
        title: "Regulatory Advisory",
        description:
          "Legal guidance concerning applicable regulatory frameworks.",
        icon: "landmark",
      },
      {
        title: "Statutory Compliance",
        description:
          "Assistance in understanding and addressing statutory obligations.",
        icon: "file",
      },
      {
        title: "Regulatory Proceedings",
        description:
          "Representation in proceedings before relevant authorities.",
        icon: "scale",
      },
      {
        title: "Legal Risk Review",
        description:
          "Identification and assessment of legal and regulatory concerns.",
        icon: "shield",
      },
      {
        title: "Administrative Matters",
        description:
          "Legal assistance in matters involving administrative authorities.",
        icon: "briefcase",
      },
      {
        title: "Compliance Advisory",
        description:
          "Guidance on applicable legal and compliance requirements.",
        icon: "search",
      },
    ],

    approach: [
      {
        title: "Understand",
        subtitle: "Requirements",
        icon: "search",
      },
      {
        title: "Review",
        subtitle: "Applicable Laws",
        icon: "file",
      },
      {
        title: "Identify",
        subtitle: "Legal Risks",
        icon: "shield",
      },
      {
        title: "Develop",
        subtitle: "Compliance Plan",
        icon: "target",
      },
      {
        title: "Provide",
        subtitle: "Legal Guidance",
        icon: "users",
      },
    ],

    ctaTitle: "Need Regulatory or Compliance Guidance?",
    ctaDescription:
      "Discuss your regulatory and statutory legal requirements with us.",
  },

  // 9. Supreme Court Litigation & SLPs
  "supreme-court-litigation-slps": {
    id: 9,
    title: "Supreme Court Litigation & SLPs",
    category: "Legal Practice Area",
    shortDescription:
      "Focused representation in Supreme Court litigation, substantial questions of law and Special Leave Petitions.",

    heroImage: "/images/practices/supreme-court-hero.png",
    overviewImage: "/images/practices/supreme-court.png",

    overviewTitle: "Supreme Court Litigation & Special Leave Petitions",
    overview:
      "Hari Om Legal conducts litigation before the Hon’ble Supreme Court of India, including matters involving substantial questions of law, constitutional issues, and challenges to judgments and orders of courts and tribunals. Our work includes assessing merits, identifying questions of law, analysing impugned judgments and orders, formulating legally sustainable grounds, compiling records and preparing appropriate applications for interim relief.",

    highlights: commonHighlights,

    services: [
      {
        title: "Special Leave Petitions",
        description:
          "Preparation, drafting and filing of Special Leave Petitions.",
        icon: "file",
      },
      {
        title: "Civil Appeals",
        description:
          "Representation in civil appellate proceedings before the Supreme Court.",
        icon: "scale",
      },
      {
        title: "Criminal Appeals",
        description:
          "Legal assistance in criminal appellate matters.",
        icon: "gavel",
      },
      {
        title: "Constitutional Issues",
        description:
          "Assistance in matters involving substantial constitutional questions.",
        icon: "landmark",
      },
      {
        title: "Interim Relief Applications",
        description:
          "Preparation of appropriate applications seeking interim relief.",
        icon: "shield",
      },
      {
        title: "Appellate Case Preparation",
        description:
          "Analysis of judgments, records, grounds and procedural requirements.",
        icon: "search",
      },
    ],

    approach: [
      {
        title: "Examine",
        subtitle: "Case Record",
        icon: "search",
      },
      {
        title: "Identify",
        subtitle: "Questions of Law",
        icon: "file",
      },
      {
        title: "Prepare",
        subtitle: "Petition & Grounds",
        icon: "target",
      },
      {
        title: "Represent",
        subtitle: "Before Court",
        icon: "users",
      },
      {
        title: "Pursue",
        subtitle: "Legal Remedies",
        icon: "gavel",
      },
    ],

    ctaTitle: "Need Assistance with a Supreme Court Matter?",
    ctaDescription:
      "Discuss your appellate matter and potential legal remedies with our legal team.",
  },
};

export default practicesData;
