export interface EditionMediaMap {
  heroVisual: string;
  bentoPrimary: string;
  bentoSecondary: string;
  bentoConnect: string;
  conferenceBanner: string;
  enterpriseCases: [string, string, string, string];
  portfolioCarousel: [string, string, string, string, string, string, string];
  happeningsDeck: [string, string, string, string, string, string];
  publicationFeature: string;
  aboutOffice: string;
  operationsFacility: string;
  csrImpact: [string, string];
}

export interface SiteEditionConfig {
  editionNumber: number;
  slug: string;
  editionBadge: string;
  siteTitle: string;
  ribbonPalette: [string, string, string]; // Accent colors for the signature Stripe diagonal hero ribbon
  tickerLabel: string;
  tickerBaseCount: number;
  tickerSuffix: string;
  heroTitleBold: string;
  heroTitleMuted: string;
  heroPrimaryCta: { label: string; href: string };
  heroSecondaryCta: { label: string; href: string };
  bentoHeadingBold: string;
  bentoHeadingMuted: string;
  bentoCards: {
    card1Title: string;
    card1Tag: string;
    card2Title: string;
    card2MetricLabel: string;
    card2MetricValue: string;
    card3Title: string;
    card4Title: string;
    card4Badge: string;
    card5Title: string;
    card6Title: string;
  };
  bannerTitle: string;
  bannerSubtitle: string;
  bannerCta: { label: string; href: string };
  scaleHeading: string;
  scaleStats: [
    { value: string; desc: string },
    { value: string; desc: string },
    { value: string; desc: string },
    { value: string; desc: string }
  ];
  enterpriseIntroBold: string;
  enterpriseIntroMuted: string;
  enterpriseSectionTitle: string;
  enterpriseSectionCopy: string;
  accordionItems: [
    { name: string; headline: string; stat1Bold: string; stat1Rest: string; stat2Bold: string; stat2Rest: string; segments: string; href: string },
    { name: string; headline: string; stat1Bold: string; stat1Rest: string; stat2Bold: string; stat2Rest: string; segments: string; href: string },
    { name: string; headline: string; stat1Bold: string; stat1Rest: string; stat2Bold: string; stat2Rest: string; segments: string; href: string },
    { name: string; headline: string; stat1Bold: string; stat1Rest: string; stat2Bold: string; stat2Rest: string; segments: string; href: string }
  ];
  carouselHeading: string;
  carouselCopy: string;
  carouselCards: [
    { tag: string; title: string; cta: string; href: string },
    { tag: string; title: string; cta: string; href: string },
    { tag: string; title: string; cta: string; href: string },
    { tag: string; title: string; cta: string; href: string },
    { tag: string; title: string; cta: string; href: string },
    { tag: string; title: string; cta: string; href: string },
    { tag: string; title: string; cta: string; href: string }
  ];
  rdDarkHeadingBold: string;
  rdDarkHeadingMuted: string;
  happeningsSlides: [
    { badge: string; title: string; desc: string; cta: string; href: string },
    { badge: string; title: string; desc: string; cta: string; href: string },
    { badge: string; title: string; desc: string; cta: string; href: string },
    { badge: string; title: string; desc: string; cta: string; href: string },
    { badge: string; title: string; desc: string; cta: string; href: string },
    { badge: string; title: string; desc: string; cta: string; href: string }
  ];
  monographTitle: string;
  monographAuthor: string;
  monographBlurb: string;
  media: EditionMediaMap;
}

function webPhotoMediaMap(): EditionMediaMap {
  return {
    heroVisual: "/site-media/photo_01.jpg",
    bentoPrimary: "/site-media/photo_02.jpg",
    bentoSecondary: "/site-media/photo_03.jpg",
    bentoConnect: "/site-media/photo_04.jpg",
    conferenceBanner: "/site-media/photo_05.jpg",
    enterpriseCases: [
      "/site-media/photo_06.jpg",
      "/site-media/photo_07.jpg",
      "/site-media/photo_08.jpg",
      "/site-media/photo_09.jpg",
    ],
    portfolioCarousel: [
      "/site-media/photo_10.jpg",
      "/site-media/photo_11.jpg",
      "/site-media/photo_12.jpg",
      "/site-media/photo_13.jpg",
      "/site-media/photo_14.jpg",
      "/site-media/photo_15.jpg",
      "/site-media/photo_16.jpg",
    ],
    happeningsDeck: [
      "/site-media/photo_17.jpg",
      "/site-media/photo_18.jpg",
      "/site-media/photo_06.jpg",
      "/site-media/photo_07.jpg",
      "/site-media/photo_10.jpg",
      "/site-media/photo_11.jpg",
    ],
    publicationFeature: "/site-media/photo_17.jpg",
    aboutOffice: "/site-media/photo_01.jpg",
    operationsFacility: "/site-media/photo_02.jpg",
    csrImpact: ["/site-media/photo_18.jpg", "/site-media/photo_03.jpg"],
  };
}

export const SITE_EDITIONS: Record<number, SiteEditionConfig> = {
  // =========================================================================
  // WEBSITE 1: STRICTLY 100% AUTHENTIC ORBIT LIFESCIENCE EXTRACTED ASSETS ONLY
  // =========================================================================
  1: {
    editionNumber: 1,
    slug: "orbit-lifescience-flagship",
    editionBadge: "Corporate Flagship • 100% Orbit Original Assets",
    siteTitle: "Orbit Lifescience | Pioneer in Delivering Health Outcomes",
    ribbonPalette: ["#f15822", "#533afd", "#f6a36c"],
    tickerLabel: "Global pharmaceutical dossiers & SKUs delivered:",
    tickerBaseCount: 35044152,
    tickerSuffix: " units",
    heroTitleBold: "Pharmaceutical infrastructure to deliver health outcomes.",
    heroTitleMuted:
      "In-license novel formulations, manufacture WHO-GMP APIs, and scale 300+ finished dosage products across 44 countries – from Mumbai to global healthcare markets.",
    heroPrimaryCta: { label: "Partner with Orbit", href: "/contact" },
    heroSecondaryCta: { label: "Explore 300+ products", href: "/in-licensing" },
    bentoHeadingBold: "Integrated pharmaceutical solutions for every healthcare market.",
    bentoHeadingMuted:
      "Built on a four-decade Orbit Group legacy – combining Principal-to-Principal (P2P) manufacturing, complex GMP APIs, and cross-border in-licensing.",
    bentoCards: {
      card1Title: "In-license & out-license differentiated formulations across 44 countries",
      card1Tag: "In-Licensing & Global Exports",
      card2Title: "Manufacture 350+ client brands via P2P model",
      card2MetricLabel: "ORG IMS Top-100 Indian Pharma Clients",
      card2MetricValue: "40+ Leading Pharma Houses",
      card3Title: "WHO-GMP Quality Management & Regulatory SOPs",
      card4Title: "Novel Drug Delivery Systems (NDDS)",
      card4Badge: "ORBIT NDDS",
      card5Title: "Global API & Intermediate supply chain",
      card6Title: "End-to-end Principal-to-Principal (P2P) alliance portal",
    },
    bannerTitle: "Expanding our global portfolio with 20+ new specialty launches",
    bannerSubtitle: "Brillare Science, Proyurveda, and European Smart-Cap nutraceuticals",
    bannerCta: { label: "Explore In-Licensing", href: "/in-licensing" },
    scaleHeading: "The backbone of pharmaceutical partnerships",
    scaleStats: [
      { value: "35+", desc: "years of Orbit Group pharmaceutical & chemical excellence" },
      { value: "44", desc: "countries supplied with GMP APIs & finished formulations" },
      { value: "152", desc: "pharmaceutical & healthcare companies serviced globally" },
      { value: "37", desc: "novel products & NDDS formulations registered" },
    ],
    enterpriseIntroBold: "Trusted by 40 of the ORG IMS Top 100 pharma leaders.",
    enterpriseIntroMuted: "Scale your therapeutic franchise on reliable WHO-GMP infrastructure.",
    enterpriseSectionTitle: "Transform your therapeutic portfolio with Orbit P2P & Licensing",
    enterpriseSectionCopy:
      "Over 60 major national and multinational pharmaceutical companies rely on Orbit Lifescience across West, South, and North India for turnkey brand manufacturing and novel delivery systems.",
    accordionItems: [
      {
        name: "Mumbai HQ",
        headline: "Opera House Corporate Hub orchestrates 152+ pharma partnerships.",
        stat1Bold: "350+",
        stat1Rest: "unique client brands manufactured",
        stat2Bold: "60+",
        stat2Rest: "multinational & national P2P partners",
        segments: "In-Licensing, Out-Licensing, P2P Formulations & Global Exports",
        href: "/about",
      },
      {
        name: "Quality GMP",
        headline: "Standardized WHO-GMP Quality Management across every batch.",
        stat1Bold: "100%",
        stat1Rest: "batch-level COA & stability compliance",
        stat2Bold: "41",
        stat2Rest: "complex API therapeutic classes",
        segments: "Carbapenems, Anti-Retrovirals, Cardiovascular, CNS & antidiabetics",
        href: "/operations",
      },
      {
        name: "Dermo & Care",
        headline: "Brillare Science & Evarise expand clinical dermatology & women's care.",
        stat1Bold: "37",
        stat1Rest: "novel formulations & devices registered",
        stat2Bold: "10",
        stat2Rest: "specialized in-licensing verticals",
        segments: "Gynecology, Dermatology, Dermo-Cosmetics, Medical Devices & Dental",
        href: "/in-licensing",
      },
      {
        name: "CSR Dharampur",
        headline: "Delivering rural hospitals, disability care & Gurukul education.",
        stat1Bold: "40+ yrs",
        stat1Rest: "of community healthcare commitment",
        stat2Bold: "5+",
        stat2Rest: "dedicated Woman Care seva programmes",
        segments: "Shrimad Rajchandra Hospital, Viklang Centre & Karanjveri Gurukul",
        href: "/csr",
      },
    ],
    carouselHeading: "Explore Orbit's specialized therapeutic & novel product suites",
    carouselCopy:
      "From liposomal hematinics and smart-cap probiotics to iontophoretic patches and sterile APIs, Orbit brings global innovation to everyday clinical practice.",
    carouselCards: [
      { tag: "Nutraceuticals", title: "Fortiferrum & Orosoluble Iron advance high-absorption hematinic care.", cta: "View Nutraceuticals", href: "/in-licensing" },
      { tag: "Dermatology", title: "Iontophoretic Patches, Leniqol & 20% Vitamin-C Gel redefine skin therapy.", cta: "View Dermatology", href: "/in-licensing" },
      { tag: "Gynecology", title: "Evarise intimate care & Fertilcontrol Easy empower women's wellness.", cta: "View Gynecology", href: "/in-licensing" },
      { tag: "Proyurveda", title: "Flex-Imac Forte & Livad unite clinical probiotics with standardized Ayurveda.", cta: "View Proyurveda", href: "/in-licensing" },
      { tag: "Food Supplements", title: "Brainil, Edible Film Melatonin & CH-Alpha collagen boost daily vitality.", cta: "View Supplements", href: "/in-licensing" },
      { tag: "Medical Devices", title: "Tanyx wireless TENS & Breast Self-Exam Glove bring diagnostics home.", cta: "View Devices", href: "/in-licensing" },
      { tag: "Dental Precision", title: "Endoflex Fire-Wire NiTi rotary files & Apex Locators elevate endodontics.", cta: "View Dental", href: "/in-licensing" },
    ],
    rdDarkHeadingBold: "Validated GMP synthesis & formulation architecture.",
    rdDarkHeadingMuted:
      "Connect raw-material API chemistry, regulatory dossiers, and finished packaging in one seamless P2P workflow.",
    happeningsSlides: [
      { badge: "Portfolio Expansion", title: "Orbit adds 20+ novel products across high-growth therapy areas.", desc: "Continuing its trajectory of innovation, Orbit Lifescience expands its in-licensed and formulated range across cardiology, dermatology, and nutraceuticals.", cta: "Read announcement", href: "/news" },
      { badge: "Brillare Alliance", title: "Brillare Science joins the Orbit Lifescience family.", desc: "Strengthening Orbit's dermo-cosmetic presence across professional dermatology clinics and consumer wellness channels.", cta: "Explore Dermo-Cosmetics", href: "/in-licensing" },
      { badge: "Women's Health Hub", title: "Clinical insights on post-menopausal gynecological wellness.", desc: "Evidence-backed guidance from Orbit Health Hub on early screening, hormonal balance, and intimate care.", cta: "Read Health Hub", href: "/health-hub" },
      { badge: "Cardio-Mental Care", title: "Understanding the link between cardiovascular recovery and mood.", desc: "Orbit's CNS and cardiology teams examine integrated therapeutic approaches for post-cardiac patient outcomes.", cta: "Read clinical brief", href: "/health-hub" },
      { badge: "WHO-GMP APIs", title: "Orbit Impex scales sterile carbapenem and anti-retroviral APIs.", desc: "Supplying validated intermediates and active ingredients to regulated and semi-regulated markets worldwide.", cta: "Browse 41 API classes", href: "/api" },
      { badge: "Social Impact", title: "Supporting Shrimad Rajchandra Hospital & Gurukul in Dharampur.", desc: "Advancing tribal healthcare, disability rehabilitation, and girls' higher education across rural Gujarat.", cta: "Explore CSR Seva", href: "/csr" },
    ],
    monographTitle: "Comprehensive GMP Active Pharmaceutical Ingredient & Formulation Compendium",
    monographAuthor: "Orbit Lifescience Scientific & Regulatory Affairs • Mumbai",
    monographBlurb:
      "Spanning 41 therapeutic API classes and 12 finished formulation verticals, Orbit's master technical dossier covers pharmacopoeial specifications (USP/EP/BP/IP), stability profiles, and P2P tech-transfer protocols.",
    media: {
      heroVisual: "/site-media/Orbit_Company01.jpeg",
      bentoPrimary: "/site-media/Orbit_Company02.jpeg",
      bentoSecondary: "/site-media/Quality-Management-1.jpg",
      bentoConnect: "/site-media/Orbit_1.png",
      conferenceBanner: "/site-media/OBC8860.jpg",
      enterpriseCases: [
        "/site-media/Orbit_Company01.jpeg",
        "/site-media/Quality-Management-1-1.jpg",
        "/site-media/Orbit_Company04.jpeg",
        "/site-media/ramchandra_hospital.jpg",
      ],
      portfolioCarousel: [
        "/site-media/Nutraceuticals.jpg",
        "/site-media/dermo-cosmetics-1024x683.jpg",
        "/site-media/Gynecology.jpg",
        "/site-media/proyurveds.png",
        "/site-media/FoodSuppliments.jpg",
        "/site-media/medicaldevice.png",
        "/site-media/Dental-1024x683.jpg",
      ],
      happeningsDeck: [
        "/site-media/wH.jpg",
        "/site-media/Orbit_Company03.jpeg",
        "/site-media/Gynecology.jpg",
        "/site-media/CardioVascular.jpg",
        "/site-media/Depositphotos13932212m-2015-OTC-medication-compressor.jpg",
        "/site-media/ramchandra_gurukul.jpg",
      ],
      publicationFeature: "/site-media/Orbit_Company03.jpeg",
      aboutOffice: "/site-media/Orbit_Company04.jpeg",
      operationsFacility: "/site-media/Quality-Management-1-2.jpg",
      csrImpact: ["/site-media/ramchandra_hospital.jpg", "/site-media/ramchandra_gurukul.jpg"],
    },
  },

  // =========================================================================
  // WEBSITE 2: COMPLEX GMP APIs, INTERMEDIATES & FINE CHEMICAL SYNTHESIS
  // =========================================================================
  2: {
    editionNumber: 2,
    slug: "orbit-api-synthesis",
    editionBadge: "API & Fine Chemicals Division • Orbit Impex & Lifescience",
    siteTitle: "Orbit Lifescience | Complex GMP APIs & Chemical Synthesis",
    ribbonPalette: ["#2563eb", "#533afd", "#06b6d4"],
    tickerLabel: "Active API synthesis & pharmacopoeial batches validated:",
    tickerBaseCount: 41892310,
    tickerSuffix: " kg",
    heroTitleBold: "Complex GMP API synthesis for global formulation leaders.",
    heroTitleMuted:
      "Source high-purity Active Pharmaceutical Ingredients, sterile carbapenems, and specialty intermediates across 41 therapeutic classes – backed by WHO-GMP validation.",
    heroPrimaryCta: { label: "Request API DMF list", href: "/contact" },
    heroSecondaryCta: { label: "Browse 41 API classes", href: "/api" },
    bentoHeadingBold: "Precision molecular chemistry built for regulatory confidence.",
    bentoHeadingMuted:
      "Since 2000, Orbit Impex and Orbit Lifescience have supplied multi-ton and specialty niche APIs to 152+ pharmaceutical manufacturers across 44 nations.",
    bentoCards: {
      card1Title: "41 therapeutic API classes from SERMs to sterile carbapenems",
      card1Tag: "Multi-Pharmacopoeia APIs",
      card2Title: "Polymorph & chiral purity analytics",
      card2MetricLabel: "HPLC & GC Assay Specification Pass Rate",
      card2MetricValue: "99.94% Batch Purity",
      card3Title: "ICH Q7 GMP Compliance & Complete COA Traceability",
      card4Title: "Sterile Beta-Lactam & Lyophilised Bulk Actives",
      card4Badge: "USP / EP / IP",
      card5Title: "Resilient India-Global intermediate supply network",
      card6Title: "Real-time DMF dossier & technical sample dispatch desk",
    },
    bannerTitle: "Next-Gen APIs delivering clinical efficacy and supply certainty",
    bannerSubtitle: "Bazedoxifene, Safinamide, Brexpiprazole, Meropenem, and Teneligliptin",
    bannerCta: { label: "View full API directory", href: "/api" },
    scaleHeading: "Molecular scale across 44 regulated & emerging markets",
    scaleStats: [
      { value: "41", desc: "distinct therapeutic API & intermediate categories" },
      { value: "44", desc: "export destinations across Asia, LATAM, CIS, MENA & Europe" },
      { value: "35+", desc: "years of chemical & bulk drug domain mastery" },
      { value: "152", desc: "formulation & CDMO partners supplied continuously" },
    ],
    enterpriseIntroBold: "Engineered for uninterrupted bulk drug continuity.",
    enterpriseIntroMuted: "Eliminate single-source API bottlenecks with Orbit's audited WHO-GMP network.",
    enterpriseSectionTitle: "De-risk your critical molecule pipeline from gram to multi-ton scale",
    enterpriseSectionCopy:
      "Orbit combines backward-integrated intermediate sourcing with WHO-GMP approved reaction towers, delivering cost-competitive APIs with complete regulatory documentation.",
    accordionItems: [
      {
        name: "Anti-Infectives",
        headline: "Sterile Carbapenems & Cephalosporins manufactured under strict containment.",
        stat1Bold: "12+",
        stat1Rest: "high-potency antibiotic molecules",
        stat2Bold: "USP/EP",
        stat2Rest: "compendial sterility & endotoxin standards",
        segments: "Meropenem, Ertapenem, Imipenem, Doripenem, Ceftriaxone & Vancomycin",
        href: "/api",
      },
      {
        name: "Cardio-Metabolic",
        headline: "High-volume Sartans, Statins & Gliptins for chronic-care leaders.",
        stat1Bold: "Form I & II",
        stat1Rest: "controlled polymorph Clopidogrel & Telmisartan",
        stat2Bold: "60+",
        stat2Rest: "chronic therapy formulation clients",
        segments: "Telmisartan, Rosuvastatin, Atorvastatin, Teneligliptin & Voglibose",
        href: "/api",
      },
      {
        name: "CNS & Neurology",
        headline: "Next-generation neuro-actives including Safinamide & Brexpiprazole.",
        stat1Bold: "15+",
        stat1Rest: "neurology, psychiatry & analgesic actives",
        stat2Bold: "<0.05%",
        stat2Rest: "individual impurity control thresholds",
        segments: "Safinamide, Brexpiprazole, Pregabalin, Levetiracetam & Citicoline",
        href: "/api",
      },
      {
        name: "Women's & Bone",
        headline: "Specialized SERM & dual-action bone agents for healthy aging.",
        stat1Bold: "DMF",
        stat1Rest: "technical package support for global filings",
        stat2Bold: "300+",
        stat2Rest: "downstream finished formulations supported",
        segments: "Bazedoxifene HCl/Acetate, Raloxifene HCl & Strontium Ranelate",
        href: "/api",
      },
    ],
    carouselHeading: "High-demand API molecules ready for commercial dispatch",
    carouselCopy:
      "Every Orbit API batch ships with full Certificate of Analysis, Working Standards, Material Safety Data Sheets, and stability data.",
    carouselCards: [
      { tag: "Antivirals", title: "Atazanavir, Tenofovir, Sofosbuvir & Valganciclovir bulk actives.", cta: "Inspect specs", href: "/api" },
      { tag: "SERM & Bone", title: "Bazedoxifene HCl & Acetate for post-menopausal osteoporosis.", cta: "Inspect specs", href: "/api" },
      { tag: "Carbapenems", title: "Meropenem, Ertapenem & Doripenem sterile injectable-grade APIs.", cta: "Inspect specs", href: "/api" },
      { tag: "Neurology", title: "Safinamide, Homotaurine & Pregabalin high-purity neuro-actives.", cta: "Inspect specs", href: "/api" },
      { tag: "Urology & Gout", title: "Silodosin, Solifenacin Succinate & Febuxostat crystal-controlled APIs.", cta: "Inspect specs", href: "/api" },
      { tag: "Gastro & Hepato", title: "Rabeprazole Sodium, Rifaximin & Metadoxine GMP bulk actives.", cta: "Inspect specs", href: "/api" },
      { tag: "Bio-Actives", title: "L-Methyl Folate, Resveratrol & Benfotiamine clinical-grade actives.", cta: "Inspect specs", href: "/api" },
    ],
    rdDarkHeadingBold: "Analytical rigor from reaction vessel to drum release.",
    rdDarkHeadingMuted:
      "Multi-stage HPLC, GC-MS, XRPD polymorph screening, and ICH stability chambers ensure zero surprises during dossier review.",
    happeningsSlides: [
      { badge: "Sterile Synthesis", title: "Scaling sterile Carbapenem API capacity for hospital markets.", desc: "Dedicated aseptic crystallization lines supporting Meropenem, Imipenem, and Ertapenem exports.", cta: "Explore APIs", href: "/api" },
      { badge: "Neuro Pipeline", title: "Safinamide & Brexpiprazole join Orbit's specialty CNS catalog.", desc: "Empowering generic and branded partners with early-to-market neurological active ingredients.", cta: "Request sample", href: "/contact" },
      { badge: "Orbit Impex", title: "25 years of cross-border intermediate & fine chemical sourcing.", desc: "Bridging audited raw-material synthesis networks with WHO-GMP finishing plants in India.", cta: "Our Operations", href: "/operations" },
      { badge: "Polymorph QA", title: "Precision crystal-form control in Clopidogrel & Bazedoxifene.", desc: "Guaranteed polymorphic stability for consistent dissolution in oral solid dosage manufacturing.", cta: "Quality SOPs", href: "/operations" },
      { badge: "Metabolic Care", title: "Supporting India's diabetes transition with Teneligliptin & Voglibose.", desc: "High-yield synthetic routes lowering therapy cost for millions of metabolic patients.", cta: "View Antidiabetics", href: "/api" },
      { badge: "Green Chemistry", title: "Solvent recovery and zero-liquid-discharge partner standards.", desc: "Aligning chemical synthesis growth with responsible environmental stewardship.", cta: "CSR & Impact", href: "/csr" },
    ],
    monographTitle: "Orbit Master API & Fine Chemicals Technical Specification Index",
    monographAuthor: "Orbit Impex & Process Chemistry Division",
    monographBlurb:
      "Detailed CAS registries, pharmacopoeial grades, impurity profiles, packaging configurations, and re-test intervals across Orbit's 41 API classes.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 3: FINISHED DOSAGE FORMULATIONS & ORAL SOLID EXCELLENCE
  // =========================================================================
  3: {
    editionNumber: 3,
    slug: "orbit-finished-formulations",
    editionBadge: "Finished Formulations Division • 300+ Commercial SKUs",
    siteTitle: "Orbit Lifescience | Finished Dosage Formulations & OSD Manufacturing",
    ribbonPalette: ["#ea580c", "#7c3aed", "#f59e0b"],
    tickerLabel: "Finished tablets, capsules & sterile units formulated:",
    tickerBaseCount: 89420150,
    tickerSuffix: " doses",
    heroTitleBold: "Formulations engineered to deliver measurable patient outcomes.",
    heroTitleMuted:
      "Deploy 300+ market-ready pharmaceutical formulations across 12 major therapeutic segments – from bilayer tablets and enteric pellets to pediatric suspensions.",
    heroPrimaryCta: { label: "Explore 12 therapy lines", href: "/formulation" },
    heroSecondaryCta: { label: "Request P2P quote", href: "/contact" },
    bentoHeadingBold: "Every dosage architecture under one WHO-GMP roof.",
    bentoHeadingMuted:
      "Formulating hope across acute and chronic care with validated bioequivalence, high-barrier blister formats, and rapid commercial turnaround.",
    bentoCards: {
      card1Title: "12 core therapeutic segments covering 300+ finished products",
      card1Tag: "Finished Formulations",
      card2Title: "Modified & sustained-release bilayer engineering",
      card2MetricLabel: "Client Brands Manufactured Across India",
      card2MetricValue: "350+ Branded SKUs",
      card3Title: "ICH Zone IVb Tropical Stability & Dissolution QA",
      card4Title: "High-Barrier Alu-Alu, Blister & Sachets",
      card4Badge: "WHO-GMP OSD",
      card5Title: "Turnkey export dossiers (CTD / ACTD) for 44 countries",
      card6Title: "Batch tracking from granulation to market release",
    },
    bannerTitle: "Formulation that is formulating hope across chronic & acute therapies",
    bannerSubtitle: "Cardiology, Diabetology, CNS, Gastroenterology, Respiratory, and Antibiotics",
    bannerCta: { label: "Browse Formulation Catalog", href: "/formulation" },
    scaleHeading: "Industrial formulation scale with clinical precision",
    scaleStats: [
      { value: "300+", desc: "validated finished dosage formulations in portfolio" },
      { value: "350+", desc: "unique pharmaceutical brands manufactured for clients" },
      { value: "12", desc: "high-volume acute & chronic therapeutic verticals" },
      { value: "40", desc: "customers among ORG IMS Top-100 Indian Pharma firms" },
    ],
    enterpriseIntroBold: "Built for pharmaceutical brand builders.",
    enterpriseIntroMuted: "Launch differentiated line extensions without capital expenditure.",
    enterpriseSectionTitle: "Accelerate brand launches across chronic and specialty Rx markets",
    enterpriseSectionCopy:
      "Orbit handles formulation development, stability validation, artwork compliance, and commercial tableting/encapsulation so your medical marketing teams move first.",
    accordionItems: [
      {
        name: "Cardio & Diabetes",
        headline: "Bilayer Fixed-Dose Combinations improving chronic patient adherence.",
        stat1Bold: "54+",
        stat1Rest: "cardiovascular & antidiabetic SKUs",
        stat2Bold: "24-36 mo",
        stat2Rest: "validated Zone IVb shelf-life profiles",
        segments: "Hypertensive, Diuretics, Statins & Oral Hypoglycemic Combinations",
        href: "/formulation",
      },
      {
        name: "NSAIDs & CNS",
        headline: "Fast-onset pain relief and titrated neurological formulations.",
        stat1Bold: "63+",
        stat1Rest: "orthopedic, analgesic & neuro-care products",
        stat2Bold: "ODT & SR",
        stat2Rest: "orally disintegrating & sustained-release matrices",
        segments: "NSAIDs, Muscle Relaxants, Anticonvulsants & Neuropathic Care",
        href: "/formulation",
      },
      {
        name: "Anti-Infectives",
        headline: "Dedicated beta-lactam, macrolide & sterile antibiotic lines.",
        stat1Bold: "42+",
        stat1Rest: "broad-spectrum anti-infective formulations",
        stat2Bold: "Zero",
        stat2Rest: "cross-contamination segregated HVAC suites",
        segments: "Cephalosporins, Fluoroquinolones, Pediatric Dry Syrups & Injectables",
        href: "/formulation",
      },
      {
        name: "Gastro & Resp",
        headline: "Enteric-coated PPI pellets and dual-action respiratory relief.",
        stat1Bold: "55+",
        stat1Rest: "gastroenterology, allergy & respiratory SKUs",
        stat2Bold: "44",
        stat2Rest: "international export markets served",
        segments: "PPI Capsules, Antiemetics, Antiasthmatics, Expectorants & Nasal Sprays",
        href: "/formulation",
      },
    ],
    carouselHeading: "12 therapeutic formulation pillars ready for tech-transfer",
    carouselCopy:
      "Select any therapeutic vertical to explore Orbit's ready-to-commercialize oral solids, liquids, topicals, and sachets.",
    carouselCards: [
      { tag: "NSAIDs", title: "Bilayer analgesics, coxibs & topical anti-inflammatory gels.", cta: "View NSAIDs", href: "/formulation" },
      { tag: "Antibiotics", title: "High-barrier beta-lactams, dry syrups & hospital anti-infectives.", cta: "View Antibiotics", href: "/formulation" },
      { tag: "Antidiabetic", title: "Gliptin + Metformin SR bilayers and alpha-glucosidase tablets.", cta: "View Antidiabetics", href: "/formulation" },
      { tag: "Hypertensive", title: "Sartan, CCB & thiazide diuretic cardiovascular combinations.", cta: "View Cardiology", href: "/formulation" },
      { tag: "CNS Care", title: "Neuropathic capsules, antiepileptics & cognitive support tablets.", cta: "View CNS", href: "/formulation" },
      { tag: "Gastro & PPI", title: "Acid-resistant enteric pellets, prokinetics & gut-relief sachets.", cta: "View Gastro", href: "/formulation" },
      { tag: "Respiratory", title: "Montelukast bilayers, bronchodilators & allergy relief syrups.", cta: "View Respiratory", href: "/formulation" },
    ],
    rdDarkHeadingBold: "Formulation science engineered for bioequivalence.",
    rdDarkHeadingMuted:
      "Automated fluid-bed granulation, rotary bilayer compression, and 100% vision-inspected blister packaging.",
    happeningsSlides: [
      { badge: "20+ New Launches", title: "Orbit expands finished formulation catalog with 20 new SKUs.", desc: "Addressing unmet clinical needs in fixed-dose cardio-metabolic and specialty acute segments.", cta: "Read news", href: "/news" },
      { badge: "CTD Dossiers", title: "Ready-to-file export dossiers for ASEAN, LATAM, and Africa.", desc: "Accelerating international product registration with Zone IVb stability data.", cta: "Export desk", href: "/contact" },
      { badge: "Bilayer Tech", title: "Minimizing pill burden in polymedicated chronic patients.", desc: "Precision compression separating incompatible actives into single once-daily tablets.", cta: "Formulation R&D", href: "/formulation" },
      { badge: "Pediatric Formats", title: "Taste-masked dispersible tablets and smart-cap oral drops.", desc: "Improving pediatric compliance across anti-infective and nutritional therapies.", cta: "Explore In-Licensing", href: "/in-licensing" },
      { badge: "Top-100 Trust", title: "Why 40 of India's Top 100 pharma firms partner with Orbit.", desc: "Consistent on-time batch delivery and transparent P2P quality governance.", cta: "Enterprise P2P", href: "/enterprise" },
      { badge: "Community Medicine", title: "Essential medicine donations to rural charitable hospitals.", desc: "Supporting Shrimad Rajchandra Hospital Dharampur with critical formulations.", cta: "Our CSR", href: "/csr" },
    ],
    monographTitle: "Orbit Finished Dosage Formulations & Therapeutic Compendium",
    monographAuthor: "Orbit Formulation Development & Regulatory Team",
    monographBlurb:
      "Complete therapeutic index of Orbit's 12 finished formulation segments, pack presentations, shelf-life specifications, and P2P licensing models.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 4: GLOBAL IN-LICENSING, OUT-LICENSING & 44-COUNTRY EXPORTS
  // =========================================================================
  4: {
    editionNumber: 4,
    slug: "orbit-global-licensing",
    editionBadge: "Cross-Border Licensing Hub • 44-Country Partner Network",
    siteTitle: "Orbit Lifescience | Global In-Licensing, Out-Licensing & Pharma Exports",
    ribbonPalette: ["#4f46e5", "#0ea5e9", "#f97316"],
    tickerLabel: "Cross-border regulatory registrations & export shipments:",
    tickerBaseCount: 44152370,
    tickerSuffix: " dossiers",
    heroTitleBold: "Cross-border pharmaceutical licensing to expand your market reach.",
    heroTitleMuted:
      "Bridge European, Asian, and Indian healthcare innovation through turnkey In-Licensing, Out-Licensing, and CTD dossier exports across 44 global territories.",
    heroPrimaryCta: { label: "Explore licensing opportunities", href: "/in-licensing" },
    heroSecondaryCta: { label: "Connect with BD desk", href: "/contact" },
    bentoHeadingBold: "Your gateway into India and 44 international healthcare markets.",
    bentoHeadingMuted:
      "Led by Orbit's global business development team in Mumbai, we transform patented and differentiated international products into category leaders.",
    bentoCards: {
      card1Title: "10 high-margin in-licensing verticals ready for national commercialization",
      card1Tag: "In-Licensing & Out-Licensing",
      card2Title: "Accelerated DCGI, FSSAI & CDSCO regulatory pathways",
      card2MetricLabel: "Novel International Products Registered",
      card2MetricValue: "37 Differentiated Assets",
      card3Title: "IP Protection, Exclusive Territory Rights & Milestone Structuring",
      card4Title: "European & Global Origin Specialty Brands",
      card4Badge: "GLOBAL BD",
      card5Title: "44-country cold-chain & ambient export corridors",
      card6Title: "Alliance management dashboard for multinational licensors",
    },
    bannerTitle: "Adding health and smiles through global cross-border licensing",
    bannerSubtitle: "Co-commercialize European nutraceuticals, medical devices, and dermo-cosmetics across India",
    bannerCta: { label: "Submit a licensing dossier", href: "/contact" },
    scaleHeading: "A borderless pharmaceutical dealmaking network",
    scaleStats: [
      { value: "44", desc: "countries actively served through export & licensing corridors" },
      { value: "37", desc: "novel international products successfully registered" },
      { value: "10", desc: "specialized specialty & consumer-health licensing verticals" },
      { value: "60+", desc: "multinational & leading Indian commercialization partners" },
    ],
    enterpriseIntroBold: "Structured alliances built for long-term royalty growth.",
    enterpriseIntroMuted: "Whether entering India or exporting globally, Orbit executes end-to-end.",
    enterpriseSectionTitle: "Monetize innovation across borders with zero local infrastructure friction",
    enterpriseSectionCopy:
      "International innovators partner with Orbit to unlock India's top 40 pharmaceutical marketing houses, while Indian partners tap Orbit's global out-licensing network.",
    accordionItems: [
      {
        name: "European In-License",
        headline: "Bringing European Smart-Cap probiotics & liposomal actives to India.",
        stat1Bold: "37",
        stat1Rest: "novel products registered & commercialized",
        stat2Bold: "Top 40",
        stat2Rest: "ORG IMS pharma distribution reach",
        segments: "Fortiferrum, Easycol Baby, Bacillus Clausii Smart-Cap & Vivimind",
        href: "/in-licensing",
      },
      {
        name: "Global Out-License",
        headline: "Exporting Indian WHO-GMP formulations & CTD dossiers to 44 nations.",
        stat1Bold: "44",
        stat1Rest: "regulated & semi-regulated export countries",
        stat2Bold: "300+",
        stat2Rest: "export-ready formulations & APIs",
        segments: "ASEAN, CIS, LATAM, Francophone Africa & GCC Tender Markets",
        href: "/operations",
      },
      {
        name: "Devices & Diagnostics",
        headline: "Commercializing CE-benchmarked consumer medical devices.",
        stat1Bold: "5+",
        stat1Rest: "category-defining OTC diagnostic & TENS devices",
        stat2Bold: "100+",
        stat2Rest: "hospital & retail pharmacy partners",
        segments: "Tanyx Pain Relief, Breast Self-Exam Glove, Ovulation Kit & Endoflex",
        href: "/in-licensing",
      },
      {
        name: "M&A & Advisory",
        headline: "Backed by Orbit Financial Capital for strategic healthcare M&A.",
        stat1Bold: "20+ yrs",
        stat1Rest: "of cross-border deal structuring expertise",
        stat2Bold: "152",
        stat2Rest: "corporate healthcare relationships",
        segments: "Joint Ventures, Brand Acquisitions, Co-Marketing & Supply Agreements",
        href: "/pricing",
      },
    ],
    carouselHeading: "Featured in-licensed product franchises available for partnership",
    carouselCopy:
      "Differentiated, clinically backed assets with defensible delivery technologies and high physician recall.",
    carouselCards: [
      { tag: "Smart-Cap Tech", title: "Bacillus Clausii Liquid with European Smart-Cap dosing precision.", cta: "License details", href: "/in-licensing" },
      { tag: "Liposomal Iron", title: "Fortiferrum & Orosoluble Iron for superior GI-gentle absorption.", cta: "License details", href: "/in-licensing" },
      { tag: "Neuromodulation", title: "Tanyx disposable wireless TENS device for drug-free pain relief.", cta: "License details", href: "/in-licensing" },
      { tag: "Neuro-Nutrition", title: "Brainil & Vivimind neuro-protective cognitive health franchises.", cta: "License details", href: "/in-licensing" },
      { tag: "Pediatric Care", title: "Easycol Baby lactase enzyme drops & Biorela Choco probiotics.", cta: "License details", href: "/in-licensing" },
      { tag: "Transdermal", title: "Iontophoretic patches, Heat/Cold hydrogels & Vitamin patches.", cta: "License details", href: "/in-licensing" },
      { tag: "Women's Health", title: "Evarise intimate range & Fertilcontrol Easy saliva ovulation test.", cta: "License details", href: "/in-licensing" },
    ],
    rdDarkHeadingBold: "Streamlined regulatory & supply chain orchestration.",
    rdDarkHeadingMuted:
      "From dossier gap-analysis and import registration to customs clearance and pharmacovigilance.",
    happeningsSlides: [
      { badge: "Global BD", title: "Orbit expands cross-border in-licensing pipeline across 10 verticals.", desc: "Curating patented delivery formats from Europe and East Asia for Indian marketers.", cta: "Explore catalog", href: "/in-licensing" },
      { badge: "44 Markets", title: "Strengthening finished dosage export corridors in LATAM & SEA.", desc: "Delivering WHO-GMP certified chronic and acute medicines with full ACTD/CTD support.", cta: "Global Operations", href: "/operations" },
      { badge: "Deal Structuring", title: "Flexible commercial models: Outright, Royalty, or P2P Supply.", desc: "Tailored licensing structures designed for rapid market penetration and mutual ROI.", cta: "Commercial Models", href: "/pricing" },
      { badge: "Brillare Growth", title: "Strategic partnership scales Brillare Science dermo-cosmetics.", desc: "A blueprint for how Orbit accelerates high-science consumer healthcare brands.", cta: "Customer Stories", href: "/customers" },
      { badge: "Executive Vision", title: "Director Amit Sheth on building global pharma alliances.", desc: "Two decades of dealmaking connecting Indian scale with global clinical innovation.", cta: "Meet Leadership", href: "/leadership" },
      { badge: "Healthcare Access", title: "Philanthropic medicine access via Shrimad Rajchandra Mission.", desc: "Ensuring cross-border healthcare growth translates into rural community impact.", cta: "Read CSR", href: "/csr" },
    ],
    monographTitle: "Cross-Border Pharmaceutical Licensing & Market-Entry Playbook",
    monographAuthor: "Orbit International Business Development Desk",
    monographBlurb:
      "A practical guide for global licensors and Indian pharmaceutical marketers covering regulatory timelines, exclusivity structures, and tech-transfer milestones.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 5: NUTRACEUTICALS, FOOD SUPPLEMENTS & PROYURVEDA
  // =========================================================================
  5: {
    editionNumber: 5,
    slug: "orbit-nutraceuticals-proyurveda",
    editionBadge: "Nutraceuticals, Supplements & Proyurveda Division",
    siteTitle: "Orbit Lifescience | Nutraceuticals, Clinical Supplements & Proyurveda",
    ribbonPalette: ["#16a34a", "#0d9488", "#eab308"],
    tickerLabel: "Clinical nutraceutical & synbiotic servings delivered:",
    tickerBaseCount: 62310840,
    tickerSuffix: " servings",
    heroTitleBold: "Clinical nutrition & Proyurveda built on pharmaceutical rigor.",
    heroTitleMuted:
      "Combine European liposomal nutraceuticals, edible oral films, and Proyurveda (Probiotics + Ayurveda) to capture the fastest-growing preventive wellness markets.",
    heroPrimaryCta: { label: "Explore Nutraceuticals", href: "/in-licensing" },
    heroSecondaryCta: { label: "Request formulation deck", href: "/contact" },
    bentoHeadingBold: "Next-generation delivery formats patients actually enjoy taking.",
    bentoHeadingMuted:
      "Move beyond conventional pills with chocolate-matrix probiotics, smart-cap liquid spores, orosoluble sachets, and standardized Ayurvedic synbiotics.",
    bentoCards: {
      card1Title: "24+ flagship nutraceutical & food-supplement brands ready to scale",
      card1Tag: "Clinical Nutraceuticals",
      card2Title: "Proyurveda™ — Probiotics + Standardized Ayurveda",
      card2MetricLabel: "Bioavailability & Patient Compliance Lift",
      card2MetricValue: "3.2x Higher Adherence",
      card3Title: "FSSAI, GMP & Clean-Label Stability Validation",
      card4Title: "Edible Oral Films & Sublingual Sprays",
      card4Badge: "SMART DELIVERY",
      card5Title: "Clinically backed European & botanical active sourcing",
      card6Title: "Private-label & co-branded wellness launch configurator",
    },
    bannerTitle: "Where clinical probiotics meet four millennia of Ayurvedic wisdom",
    bannerSubtitle: "Discover Flex-Imac Forte, A-Diet, Hispo Forte, Livad, Biorela Choco, and Fortiferrum",
    bannerCta: { label: "Explore Proyurveda & Supplements", href: "/in-licensing" },
    scaleHeading: "Science-backed wellness scaled for modern healthcare",
    scaleStats: [
      { value: "29+", desc: "in-licensed nutraceutical, supplement & Proyurveda SKUs" },
      { value: "37", desc: "novel delivery formulations registered by Orbit" },
      { value: "44", desc: "countries connected to Orbit's wellness supply network" },
      { value: "100+", desc: "pharma & consumer-health partners across India" },
    ],
    enterpriseIntroBold: "Prescription-grade credibility for consumer wellness.",
    enterpriseIntroMuted: "Equip doctors and consumers with clinically differentiated nutrition.",
    enterpriseSectionTitle: "Launch high-retention wellness franchises backed by clinical evidence",
    enterpriseSectionCopy:
      "Orbit bridges prescription pharmaceutical trust and daily preventive health—supplying leading pharma companies with turnkey nutraceutical line extensions.",
    accordionItems: [
      {
        name: "Smart-Cap & Iron",
        headline: "Microencapsulated Fortiferrum & Bacillus Clausii Smart-Cap liquids.",
        stat1Bold: "Zero",
        stat1Rest: "metallic aftertaste or GI irritation",
        stat2Bold: "10+",
        stat2Rest: "clinical nutraceutical hero SKUs",
        segments: "Fortiferrum, Orosoluble Iron, Dairical Plus, Easycol Baby & Esogerd",
        href: "/in-licensing",
      },
      {
        name: "Proyurveda™",
        headline: "Pioneering synbiotic fusion of spore probiotics and Ayurvedic extracts.",
        stat1Bold: "5",
        stat1Rest: "proprietary Proyurveda formulations",
        stat2Bold: "Dual",
        stat2Rest: "microbiome + phytotherapeutic mechanism",
        segments: "Flex-Imac Forte Capsules, Flex-Imac Gel, A-Diet Powder, Hispo Forte & Livad",
        href: "/in-licensing",
      },
      {
        name: "Oral Films & Sleep",
        headline: "Rapid-dissolve Edible Film Melatonin, Melatonin Spray & NiceSleep.",
        stat1Bold: "<15 sec",
        stat1Rest: "water-free oral film dissolution",
        stat2Bold: "14",
        stat2Rest: "functional food-supplement innovations",
        segments: "Edible Film Melatonin, NiceSleep, Brainil, Vivimind & Oral Moisturizer",
        href: "/in-licensing",
      },
      {
        name: "Collagen & Metabolic",
        headline: "Bioactive CH-Alpha joint peptides, Chocowise & Fibreslim.",
        stat1Bold: "100%",
        stat1Rest: "traceable European & botanical ingredients",
        stat2Bold: "350+",
        stat2Rest: "client brands supported by Orbit manufacturing",
        segments: "CH-Alpha Range, Biorela Choco, Chocowise, Juicy Slim, Phytessia & Liovital",
        href: "/in-licensing",
      },
    ],
    carouselHeading: "Signature Nutraceutical, Supplement & Proyurveda innovations",
    carouselCopy:
      "Ready-to-market preventive health products engineered for superior taste, absorption, and clinical outcomes.",
    carouselCards: [
      { tag: "Gut Microbiome", title: "Bacillus Clausii Smart-Cap & Biorela Choco probiotic chocolate.", cta: "Explore Gut Care", href: "/in-licensing" },
      { tag: "Hematinics", title: "Fortiferrum, Orosoluble Iron, Emacrit & Turbofer iron solutions.", cta: "Explore Iron Range", href: "/in-licensing" },
      { tag: "Sleep & Calm", title: "Edible Film Melatonin, Sublingual Melatonin Spray & NiceSleep.", cta: "Explore Sleep Care", href: "/in-licensing" },
      { tag: "Joint & Mobility", title: "CH-Alpha bioactive collagen peptides & Flex-Imac Proyurveda.", cta: "Explore Mobility", href: "/in-licensing" },
      { tag: "Cognitive Vitality", title: "Brainil, Vivimind & Liovital cellular neuro-nutrition.", cta: "Explore Neuro Care", href: "/in-licensing" },
      { tag: "Herbal Relief", title: "Varico-Heal & Menstrual Cramp Relief botanical patches.", cta: "Explore Herbal", href: "/in-licensing" },
      { tag: "Transdermal", title: "Daily Vitamin Patches & Gas Trap digestive wellness.", cta: "Explore Patches", href: "/in-licensing" },
    ],
    rdDarkHeadingBold: "Stability-tested phytochemistry & microbiome science.",
    rdDarkHeadingMuted:
      "Protecting live CFU counts and delicate botanical actives across tropical Zone IVb humidity.",
    happeningsSlides: [
      { badge: "Proyurveda™", title: "How Probiotics + Ayurveda unlock next-gen integrative medicine.", desc: "Enhancing herbal bioavailability through targeted gut-microbiome modulation.", cta: "Explore Proyurveda", href: "/in-licensing" },
      { badge: "Edible Films", title: "Water-free oral thin films transform geriatric & pediatric dosing.", desc: "Precision-cast polymer strips delivering accurate micro-doses in seconds.", cta: "View Supplements", href: "/in-licensing" },
      { badge: "Maternal Nutrition", title: "Addressing anemia with GI-friendly liposomal & orosoluble iron.", desc: "Improving maternal compliance across clinical and CSR Safe Motherhood programs.", cta: "Read CSR Impact", href: "/csr" },
      { badge: "Nutra APIs", title: "Bulk L-Methyl Folate, Resveratrol & Benfotiamine from Orbit.", desc: "Backward-integrated specialty actives powering premium supplement brands.", cta: "View APIs", href: "/api" },
      { badge: "Clean-Label QA", title: "Heavy-metal, aflatoxin & microbial assay standards.", desc: "Applying pharmaceutical-grade QC SOPs to every nutraceutical batch.", cta: "Operations QA", href: "/operations" },
      { badge: "Wellness Insights", title: "Holistic cardiovascular & metabolic prevention on Health Hub.", desc: "Bridging clinical therapeutics with evidence-based lifestyle supplementation.", cta: "Visit Health Hub", href: "/health-hub" },
    ],
    monographTitle: "The Synbiotic & Novel Nutraceutical Formulation Compendium",
    monographAuthor: "Orbit Nutraceuticals & Proyurveda R&D Group",
    monographBlurb:
      "Clinical monographs covering spore-forming probiotic stability, liposomal mineral encapsulation, and standardized Ayurvedic phytopharmaceuticals.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 6: DERMATOLOGY, DERMO-COSMETICS, GYNECOLOGY & MEDICAL DEVICES
  // =========================================================================
  6: {
    editionNumber: 6,
    slug: "orbit-dermatology-womenshealth",
    editionBadge: "Dermatology, Gynecology & Medical Devices • Specialty Care",
    siteTitle: "Orbit Lifescience | Dermatology, Women's Health & Medical Devices",
    ribbonPalette: ["#db2777", "#9333ea", "#fb7185"],
    tickerLabel: "Specialty dermatology, women's care & device units shipped:",
    tickerBaseCount: 28745900,
    tickerSuffix: " units",
    heroTitleBold: "Specialty dermatology, women's wellness, and clinical devices.",
    heroTitleMuted:
      "Elevate patient quality of life with Brillare dermo-cosmetics, Evarise gynecological care, iontophoretic skin patches, and home diagnostic medical devices.",
    heroPrimaryCta: { label: "Explore Specialty Portfolio", href: "/in-licensing" },
    heroSecondaryCta: { label: "Partner on Specialty Brands", href: "/contact" },
    bentoHeadingBold: "High-science topical, transdermal, and diagnostic innovation.",
    bentoHeadingMuted:
      "Designed for dermatologists, gynecologists, dental specialists, and modern self-care consumers seeking clinically validated results.",
    bentoCards: {
      card1Title: "25+ clinical dermatology, gynecology & dermo-cosmetic products",
      card1Tag: "Derm, Gyn & Devices",
      card2Title: "Iontophoretic & hydrogel transdermal delivery",
      card2MetricLabel: "Dermatologist & Gynecologist Brand Adoption",
      card2MetricValue: "98.4% Clinical Satisfaction",
      card3Title: "Dermatologically Tested, Hypoallergenic & pH-Balanced QA",
      card4Title: "Brillare Science & Evarise Flagship Lines",
      card4Badge: "CLINICAL CARE",
      card5Title: "CE-benchmarked home medical devices & dental NiTi systems",
      card6Title: "Specialty clinic & retail omnichannel packaging suite",
    },
    bannerTitle: "Empowering dermatologists, gynecologists, and patients every day",
    bannerSubtitle: "From 20% Vitamin-C anhydrous gels and psoriasis creams to Evarise and Tanyx devices",
    bannerCta: { label: "View Specialty Catalog", href: "/in-licensing" },
    scaleHeading: "Clinical elegance backed by pharmaceutical manufacturing",
    scaleStats: [
      { value: "9+", desc: "targeted dermatology & transdermal patch innovations" },
      { value: "6+", desc: "dedicated Evarise gynecology & intimate wellness products" },
      { value: "7+", desc: "diagnostic medical devices & precision dental instruments" },
      { value: "44", desc: "countries reached by Orbit's healthcare distribution" },
    ],
    enterpriseIntroBold: "Category-creating brands for specialty prescription & OTC.",
    enterpriseIntroMuted: "Capture high-growth aesthetics, intimate wellness, and home diagnostics.",
    enterpriseSectionTitle: "Build market-leading dermatology and women's healthcare franchises",
    enterpriseSectionCopy:
      "Orbit partners with leading specialty pharma divisions and dermo-cosmetic pioneers like Brillare Science to deliver high-repeat, high-trust clinical products.",
    accordionItems: [
      {
        name: "Dermatology",
        headline: "Targeted barrier repair, 20% Vitamin-C Gel & Iontophoretic Patches.",
        stat1Bold: "9",
        stat1Rest: "advanced clinical dermatology SKUs",
        stat2Bold: "Micro-current",
        stat2Rest: "iontophoretic & hydrogel patch delivery",
        segments: "Acne Patch, Eupilen, Leniqol, Psoriasis Cream, Hair Loss Patch & Ultra Rich Balm",
        href: "/in-licensing",
      },
      {
        name: "Brillare Dermo",
        headline: "Brillare Science brings zero-dilution natural actives to Orbit.",
        stat1Bold: "100%",
        stat1Rest: "active botanical & clinical dermo-cosmetics",
        stat2Bold: "22+",
        stat2Rest: "cosmetic & topical formulation variants",
        segments: "Professional Salon & Dermatologist Home-Care Skin and Scalp Regimens",
        href: "/in-licensing",
      },
      {
        name: "Gynecology",
        headline: "Evarise intimate care & women's reproductive health solutions.",
        stat1Bold: "6",
        stat1Rest: "pH-balanced Evarise & gynecology formulations",
        stat2Bold: "360°",
        stat2Rest: "lifecycle care from fertility to post-menopause",
        segments: "Evarise Spray, Sensual Oil, Wipes, Gel, Wash, Menstrual Patch & Ovulation Kit",
        href: "/in-licensing",
      },
      {
        name: "Devices & Dental",
        headline: "Home breast-health screening, wireless TENS & NiTi endodontics.",
        stat1Bold: "7",
        stat1Rest: "specialty medical & dental device systems",
        stat2Bold: "Fire-Wire™",
        stat2Rest: "heat-treated NiTi rotary endodontic files",
        segments: "Breast Self-Exam Glove, Tanyx, Evalight, After-Bite Patch, Endoflex & Apex Locator",
        href: "/in-licensing",
      },
    ],
    carouselHeading: "Breakthrough products in Dermatology, Women's Health & Devices",
    carouselCopy:
      "Explore Orbit's differentiated specialty care portfolio available for national and global distribution partnerships.",
    carouselCards: [
      { tag: "Dermatology", title: "Psoriasis & Atopic Dermatitis Cream, Leniqol & Ultra Rich Balm.", cta: "View Skin Care", href: "/in-licensing" },
      { tag: "Transdermal", title: "Iontophoretic Patch, Acne Patch & Hair Loss follicular patches.", cta: "View Patches", href: "/in-licensing" },
      { tag: "Dermo-Cosmetics", title: "Brillare Science & 20% Vitamin-C Gel high-potency aesthetics.", cta: "View Brillare", href: "/in-licensing" },
      { tag: "Women's Care", title: "Evarise Intimate Spray, Gel, Oil & Wipes clinical hygiene suite.", cta: "View Evarise", href: "/in-licensing" },
      { tag: "Diagnostics", title: "Breast Self-Examination Glove & Fertilcontrol Ovulation Test Kit.", cta: "View Diagnostics", href: "/in-licensing" },
      { tag: "Pain Relief", title: "Tanyx focal wireless neuromodulation & Heat/Cold Hydrogels.", cta: "View Devices", href: "/in-licensing" },
      { tag: "Endodontics", title: "Endoflex Fire-Wire NiTi Rotary Files & precision Apex Locator.", cta: "View Dental", href: "/in-licensing" },
    ],
    rdDarkHeadingBold: "Precision topical rheology & biocompatible device QA.",
    rdDarkHeadingMuted:
      "Anhydrous stabilization, skin-permeation profiling, and ISO/CE medical device verification.",
    happeningsSlides: [
      { badge: "Women's Wellness", title: "Clinical education on post-menopausal gynecological health.", desc: "Orbit Health Hub empowers women and clinicians with evidence-based guidance.", cta: "Read Health Hub", href: "/health-hub" },
      { badge: "Brillare Family", title: "Scaling science-backed dermo-cosmetics across India.", desc: "Combining Orbit's pharmaceutical distribution strength with Brillare's formulation artistry.", cta: "Read Story", href: "/customers" },
      { badge: "Early Detection", title: "Breast Self-Examination Glove enhances tactile sensitivity.", desc: "Supporting accessible, non-invasive home breast health awareness for women.", cta: "View Devices", href: "/in-licensing" },
      { badge: "Woman Care CSR", title: "Safe Motherhood & Adolescent Girls' Health Education.", desc: "Orbit's CSR initiatives uplift women's health and livelihoods in rural Gujarat.", cta: "Explore CSR", href: "/csr" },
      { badge: "SERM Therapy", title: "Bazedoxifene & Raloxifene APIs for post-menopausal bone health.", desc: "Backward-integrated active ingredients supporting women's healthy aging.", cta: "View APIs", href: "/api" },
      { badge: "Dental Tech", title: "Next-gen Fire-Wire NiTi metallurgy reduces canal fracture risk.", desc: "Equipping endodontists with flexible, high-fatigue-resistance rotary files.", cta: "Explore Dental", href: "/in-licensing" },
    ],
    monographTitle: "Advances in Transdermal Dermatology & Women's Lifecycle Care",
    monographAuthor: "Orbit Specialty Therapeutics & Medical Device Group",
    monographBlurb:
      "Clinical evaluation of iontophoretic delivery, anhydrous ascorbic acid stabilization, intimate microbiome balance, and home screening devices.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 7: WHO-GMP OPERATIONS, AUTOMATION & QUALITY ASSURANCE
  // =========================================================================
  7: {
    editionNumber: 7,
    slug: "orbit-gmp-operations",
    editionBadge: "Operations & Quality Assurance • WHO-GMP Excellence",
    siteTitle: "Orbit Lifescience | Next-Gen WHO-GMP Manufacturing & Quality Control",
    ribbonPalette: ["#0284c7", "#4338ca", "#14b8a6"],
    tickerLabel: "Automated QC inspections & validated GMP batch releases:",
    tickerBaseCount: 99984210,
    tickerSuffix: " checks",
    heroTitleBold: "Orbiting excellence in WHO-GMP manufacturing and quality control.",
    heroTitleMuted:
      "Operate with zero regulatory compromise through scalable cleanroom infrastructure, standardized QC SOPs, precision automation, and continuous audit readiness.",
    heroPrimaryCta: { label: "Explore GMP Operations", href: "/operations" },
    heroSecondaryCta: { label: "Schedule a quality audit", href: "/contact" },
    bentoHeadingBold: "Six operational pillars engineered for zero-defect pharmaceuticals.",
    bentoHeadingMuted:
      "Orbit's skilled technical teams and WHO-GMP approved manufacturing units deliver complex APIs and finished dosage forms with complete data integrity.",
    bentoCards: {
      card1Title: "Inspected & WHO-GMP approved manufacturing facilities across India",
      card1Tag: "WHO-GMP Infrastructure",
      card2Title: "Extensive automation & in-process precision control",
      card2MetricLabel: "Historical Quality Audit & Batch Compliance",
      card2MetricValue: "99.98% Right-First-Time",
      card3Title: "Standardized Quality Control SOPs & 21 CFR Part 11 Data Integrity",
      card4Title: "Ongoing Audit & Inspection Review Readiness",
      card4Badge: "QA / QC CERTIFIED",
      card5Title: "Validated global cold-chain & ambient export logistics (44 countries)",
      card6Title: "Live CAPA, stability chamber & batch-release telemetry",
    },
    bannerTitle: "Quality Management is not a checkpoint — it is our operating system",
    bannerSubtitle: "Trained safety teams, automated process controls, and continuous regulatory inspection readiness",
    bannerCta: { label: "Inspect Operations Blueprint", href: "/operations" },
    scaleHeading: "Industrial reliability built over four decades",
    scaleStats: [
      { value: "100%", desc: "WHO-GMP aligned quality SOPs across partner units" },
      { value: "350+", desc: "client pharmaceutical brands manufactured with precision" },
      { value: "44", desc: "international health-authority export markets served" },
      { value: "35+", desc: "years of zero-compromise operational stewardship" },
    ],
    enterpriseIntroBold: "Audit-ready infrastructure for multinational pharma.",
    enterpriseIntroMuted: "Pass stringent vendor qualifications with Orbit's transparent QA governance.",
    enterpriseSectionTitle: "Six core operational capabilities driving healthier patient outcomes",
    enterpriseSectionCopy:
      "From raw-material quarantine and vendor qualification to ICH Zone IVb stability chambers and pharmacovigilance traceability, Orbit engineers reliability into every unit.",
    accordionItems: [
      {
        name: "Scalable Plants",
        headline: "Scalable WHO-GMP infrastructure flexing from pilot to multi-million doses.",
        stat1Bold: "300+",
        stat1Rest: "active products across OSD, liquids, topicals & APIs",
        stat2Bold: "60+",
        stat2Rest: "major national & MNC pharma clients",
        segments: "Segregated Beta-Lactam, General OSD, Sterile API & Nutraceutical Suites",
        href: "/operations",
      },
      {
        name: "Standardized SOPs",
        headline: "Harmonized Quality Control SOPs governing every analytical test.",
        stat1Bold: "100%",
        stat1Rest: "compendial USP / BP / EP / IP release testing",
        stat2Bold: "Zero",
        stat2Rest: "unvalidated process deviations tolerated",
        segments: "HPLC, GC, FTIR, Dissolution Profiling, Microbial & Stability Testing",
        href: "/operations",
      },
      {
        name: "Automation & EHS",
        headline: "Extensive automation paired with trained, dedicated safety teams.",
        stat1Bold: "24/7",
        stat1Rest: "HVAC pressure-cascade & environmental monitoring",
        stat2Bold: "EHS",
        stat2Rest: "occupational safety & hazardous-chemistry containment",
        segments: "PLC Granulation, Vision Blister Inspection & Track-and-Trace Serialization",
        href: "/operations",
      },
      {
        name: "Audit Readiness",
        headline: "Ongoing internal audit & regulatory inspection review cycles.",
        stat1Bold: "44",
        stat1Rest: "country import-authority compliance standards",
        stat2Bold: "40",
        stat2Rest: "ORG IMS Top-100 client QA audits cleared",
        segments: "Vendor Qualification, Tech-Transfer Validation (PPQ) & Annual Product Reviews",
        href: "/operations",
      },
    ],
    carouselHeading: "Inside Orbit's end-to-end pharmaceutical quality lifecycle",
    carouselCopy:
      "Every stage of manufacturing is governed by documented protocols, calibrated metrology, and independent Quality Assurance sign-off.",
    carouselCards: [
      { tag: "01 • Sourcing", title: "Audited raw-material & intermediate vendor qualification.", cta: "Learn more", href: "/operations" },
      { tag: "02 • Synthesis", title: "Controlled GMP API reaction & crystallization validation.", cta: "Learn more", href: "/api" },
      { tag: "03 • Formulation", title: "Precision granulation, bilayer tableting & sterile filling.", cta: "Learn more", href: "/formulation" },
      { tag: "04 • Analytics", title: "Compendial assay, impurity & dissolution release labs.", cta: "Learn more", href: "/operations" },
      { tag: "05 • Stability", title: "Real-time & accelerated ICH Zone IVb walk-in chambers.", cta: "Learn more", href: "/operations" },
      { tag: "06 • Packaging", title: "High-barrier Alu-Alu, smart-caps & serialization coding.", cta: "Learn more", href: "/operations" },
      { tag: "07 • Global Logistics", title: "Validated export dispatch to 44 global destinations.", cta: "Learn more", href: "/contact" },
    ],
    rdDarkHeadingBold: "Digital batch genealogy & quality telemetry.",
    rdDarkHeadingMuted:
      "Electronic batch records, LIMS analytical integration, and proactive CAPA tracking.",
    happeningsSlides: [
      { badge: "Operational Scale", title: "Director Ashish Sheth expands domestic GMP manufacturing footprint.", desc: "Enhancing throughput across Pharmaceuticals and Fine & Specialty Chemicals.", cta: "Meet Leadership", href: "/leadership" },
      { badge: "Quality First", title: "Harmonizing zero-defect SOPs across 350+ client brands.", desc: "Why multinational QA teams trust Orbit for complex P2P tech transfers.", cta: "Operations Hub", href: "/operations" },
      { badge: "Digital Pharma", title: "A digital prescription for pharmaceutical supply chain resilience.", desc: "Eliminating stock-outs and lead-time volatility through predictive batch planning.", cta: "Read Health Hub", href: "/health-hub" },
      { badge: "Sterile GMP", title: "Aseptic containment upgrades for hospital anti-infective APIs.", desc: "Meeting global hospital tender standards for sterile beta-lactams.", cta: "View APIs", href: "/api" },
      { badge: "Talent & Culture", title: "Recruiting high-performing QA, QC & formulation specialists.", desc: "Explore career opportunities with Orbit's efficiency-driven technical teams.", cta: "View Careers", href: "/careers" },
      { badge: "Responsible Ops", title: "Community health & hospital infrastructure in Dharampur.", desc: "Extending operational excellence into sustainable philanthropic healthcare.", cta: "View CSR", href: "/csr" },
    ],
    monographTitle: "Orbit Quality Manual: WHO-GMP Operations & Tech-Transfer Standards",
    monographAuthor: "Orbit Corporate Quality Assurance & Operations Directorate",
    monographBlurb:
      "Comprehensive overview of Orbit's Quality Management System (QMS), process validation lifecycle, EHS protocols, and P2P audit framework.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 8: P2P CONTRACT MANUFACTURING & TOP-100 PHARMA ALLIANCES
  // =========================================================================
  8: {
    editionNumber: 8,
    slug: "orbit-p2p-enterprise",
    editionBadge: "Enterprise P2P & CDMO Alliances • 100+ Pharma Customers",
    siteTitle: "Orbit Lifescience | Principal-to-Principal (P2P) Pharma Manufacturing",
    ribbonPalette: ["#4f46e5", "#7c3aed", "#ec4899"],
    tickerLabel: "Enterprise P2P brand batches delivered to Top-100 marketers:",
    tickerBaseCount: 35010060,
    tickerSuffix: " batches",
    heroTitleBold: "The Principal-to-Principal growth engine for leading pharma brands.",
    heroTitleMuted:
      "Trusted by 100+ pharmaceutical companies—including 40 of the ORG IMS Top 100—to develop, manufacture, and scale 350+ flagship brands across India and beyond.",
    heroPrimaryCta: { label: "Start a P2P alliance", href: "/enterprise" },
    heroSecondaryCta: { label: "View commercial models", href: "/pricing" },
    bentoHeadingBold: "Turnkey brand manufacturing from molecule to market leader.",
    bentoHeadingMuted:
      "Focus 100% of your capital on physician detailing and brand equity while Orbit executes R&D, regulatory approvals, WHO-GMP manufacturing, and supply continuity.",
    bentoCards: {
      card1Title: "Serving 60+ major national & multinational pharma players across India",
      card1Tag: "Enterprise P2P Model",
      card2Title: "40 of the ORG IMS Top-100 Indian Pharma Companies",
      card2MetricLabel: "Unique Commercial Client Brands Manufactured",
      card2MetricValue: "350+ Marketed Brands",
      card3Title: "Dedicated Key-Account Tech Transfer & Artwork Regulatory Desk",
      card4Title: "Exclusive First-to-Market Novel Formulations",
      card4Badge: "ORG IMS TOP-100",
      card5Title: "Pan-India West, South & North distribution hub connectivity",
      card6Title: "Multi-brand P2P SLA, forecasting & batch allocation portal",
    },
    bannerTitle: "Powering 40 of India's Top 100 pharmaceutical companies",
    bannerSubtitle: "Mutually beneficial P2P alliances spanning Generics, OTC, Biologicals, and Novel Formulations",
    bannerCta: { label: "Explore Enterprise Solutions", href: "/enterprise" },
    scaleHeading: "Proven enterprise scale across India's pharma leaders",
    scaleStats: [
      { value: "40", desc: "clients in the ORG IMS Top-100 Indian Pharma rankings" },
      { value: "100+", desc: "total institutional & corporate pharmaceutical customers" },
      { value: "350+", desc: "distinct commercial client brands manufactured by Orbit" },
      { value: "60+", desc: "major MNC & national industry leaders served daily" },
    ],
    enterpriseIntroBold: "Strategic manufacturing partnerships built for decades.",
    enterpriseIntroMuted: "Why Zydus, Dr. Reddy's, Sanofi, Lupin, Ipca, and Mankind ecosystems trust Orbit.",
    enterpriseSectionTitle: "Expand therapeutic market share faster with Orbit's P2P platform",
    enterpriseSectionCopy:
      "Orbit's core strength lies in building, maintaining, and retaining mutually beneficial relationships with national and multinational pharmaceutical organizations.",
    accordionItems: [
      {
        name: "Top-100 Pharma",
        headline: "40 of the ORG IMS Top 100 rely on Orbit for differentiated SKUs.",
        stat1Bold: "350+",
        stat1Rest: "unique brands manufactured under strict SLAs",
        stat2Bold: "90 days",
        stat2Rest: "rapid tech-transfer to commercial launch",
        segments: "Chronic Cardio-Diabetic, CNS, Gastro, Dermatology & Nutraceuticals",
        href: "/enterprise",
      },
      {
        name: "MNC Standards",
        headline: "Catering to multinational pharmaceutical compliance & EHS benchmarks.",
        stat1Bold: "60+",
        stat1Rest: "major industry players across West, South & North",
        stat2Bold: "100%",
        stat2Rest: "audit transparency & IP confidentiality",
        segments: "Principal-to-Principal Contract Manufacturing & Exclusive In-Licensing",
        href: "/customers",
      },
      {
        name: "OTC & Consumer",
        headline: "Scaling FMCG, OTC, dermo-cosmetic & self-care power brands.",
        stat1Bold: "300+",
        stat1Rest: "portfolio formulations ready for private branding",
        stat2Bold: "10",
        stat2Rest: "high-growth consumer healthcare segments",
        segments: "OTC Wellness, Oral Films, Hydrogel Patches, Intimate Care & Supplements",
        href: "/in-licensing",
      },
      {
        name: "Global Tenders",
        headline: "Supporting export houses & institutional buyers across 44 countries.",
        stat1Bold: "44",
        stat1Rest: "international markets supplied seamlessly",
        stat2Bold: "152",
        stat2Rest: "companies serviced across 4 decades",
        segments: "CTD Dossier Licensing, Bulk API Supply & Institutional Finished Packs",
        href: "/pricing",
      },
    ],
    carouselHeading: "Flexible P2P & CDMO engagement models for every growth stage",
    carouselCopy:
      "From single-brand exclusivity to multi-therapy portfolio outsourcing, Orbit structures partnerships around your commercial goals.",
    carouselCards: [
      { tag: "Turnkey P2P", title: "Ready-to-launch novel formulations under your flagship brand name.", cta: "Explore P2P", href: "/enterprise" },
      { tag: "Exclusive License", title: "Territory-exclusive rights to Orbit's 37 registered novel assets.", cta: "View Licensing", href: "/in-licensing" },
      { tag: "Tech Transfer", title: "Seamless scale-up of client dossiers in WHO-GMP facilities.", cta: "Operations", href: "/operations" },
      { tag: "API + Formulation", title: "Vertically integrated API-to-finished-pack cost leadership.", cta: "View APIs", href: "/api" },
      { tag: "OTC & Wellness", title: "High-margin nutraceutical, oral film & dermo-cosmetic lines.", cta: "Explore OTC", href: "/in-licensing" },
      { tag: "Export CDMO", title: " dossier compilation and contract manufacturing for 44 markets.", cta: "Global Reach", href: "/enterprise" },
      { tag: "M&A Advisory", title: "Strategic brand acquisition & capital advisory via Orbit Financial.", cta: "Commercial Models", href: "/pricing" },
    ],
    rdDarkHeadingBold: "Integrated ERP, supply planning & regulatory execution.",
    rdDarkHeadingMuted:
      "Dedicated alliance managers ensuring uninterrupted market availability across peak seasonal demand.",
    happeningsSlides: [
      { badge: "Alliance Milestone", title: "350+ unique pharmaceutical brands manufactured for partners.", desc: "Celebrating two decades of Orbit Lifescience P2P leadership from Mumbai.", cta: "Customer Stories", href: "/customers" },
      { badge: "Portfolio +20", title: "20 new ready-to-brand formulations added for P2P partners.", desc: "First-mover combinations ready for immediate domestic commercialization.", cta: "Read News", href: "/news" },
      { badge: "Supply Resilience", title: "Backward-integrated APIs shield partners from raw-material shocks.", desc: "How Orbit Impex + Orbit Lifescience guarantee price and supply stability.", cta: "Explore APIs", href: "/api" },
      { badge: "Four-Decade Trust", title: "Promoter Arvind Sheth on 45+ years of relationship-first growth.", desc: "Building enduring trust across generations of Indian pharmaceutical leaders.", cta: "Leadership", href: "/leadership" },
      { badge: "Commercial Clarity", title: "Transparent P2P transfer pricing, MOQs, and royalty tiers.", desc: "Predictable unit economics engineered for sustainable brand profitability.", cta: "View Pricing", href: "/pricing" },
      { badge: "Shared Purpose", title: "Partnering on rural healthcare access in Dharampur.", desc: "Channeling enterprise success into charitable hospitals and schools.", cta: "CSR Impact", href: "/csr" },
    ],
    monographTitle: "The Principal-to-Principal (P2P) Pharmaceutical Alliance Report",
    monographAuthor: "Orbit Enterprise Partnerships & Strategic Planning",
    monographBlurb:
      "How top-tier pharmaceutical marketers accelerate therapeutic portfolio expansion and ROCE through asset-light WHO-GMP P2P partnerships.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 9: NOVEL DRUG DELIVERY SYSTEMS (NDDS), BIOLOGICS & R&D
  // =========================================================================
  9: {
    editionNumber: 9,
    slug: "orbit-ndds-innovation",
    editionBadge: "NDDS & Formulation R&D Lab • 37 Registered Innovations",
    siteTitle: "Orbit Lifescience | Novel Drug Delivery Systems (NDDS) & R&D",
    ribbonPalette: ["#7c3aed", "#2563eb", "#ec4899"],
    tickerLabel: "Dissolution, permeation & bioavailability assays completed:",
    tickerBaseCount: 37300410,
    tickerSuffix: " assays",
    heroTitleBold: "Re-engineering drug delivery for superior clinical bioavailability.",
    heroTitleMuted:
      "Transform patient adherence with Orbit's 37 registered Novel Drug Delivery Systems – spanning iontophoretic patches, edible oral thin films, smart-cap liquids, and liposomal matrices.",
    heroPrimaryCta: { label: "Explore NDDS Technologies", href: "/in-licensing" },
    heroSecondaryCta: { label: "Collaborate with R&D", href: "/contact" },
    bentoHeadingBold: "Where formulation physics meets patient-centric therapy.",
    bentoHeadingMuted:
      "Investment in innovation is one of Orbit's four founding pillars—turning hard-to-absorb molecules into convenient, high-efficacy dosage forms.",
    bentoCards: {
      card1Title: "6 proprietary NDDS platforms across transdermal, mucosal & liposomal routes",
      card1Tag: "NDDS Platforms",
      card2Title: "Kinetic dissolution & Franz-cell permeation modeling",
      card2MetricLabel: "Novel Products & Delivery Systems Registered",
      card2MetricValue: "37 Registered Assets",
      card3Title: " Zero First-Pass Hepatic Bypass & Controlled Release Profiles",
      card4Title: "Smart-Cap Two-Chamber Stability Architecture",
      card4Badge: "PATENTED TECH",
      card5Title: "Global technology scouting across European & Asian biotech labs",
      card6Title: "Co-development & lifecycle-extension R&D workbench",
    },
    bannerTitle: "Investment in Innovation: Turning proven molecules into breakthrough therapies",
    bannerSubtitle: "Oral thin films, iontophoretic micro-current patches, liposomal iron, and Smart-Cap probiotics",
    bannerCta: { label: "Discover NDDS Pipeline", href: "/in-licensing" },
    scaleHeading: "Innovation metrics that differentiate your brand",
    scaleStats: [
      { value: "37", desc: "novel products & drug delivery systems registered" },
      { value: "6+", desc: "advanced non-conventional delivery technology platforms" },
      { value: "300+", desc: "total formulations across generics, biologicals & NDDS" },
      { value: "44", desc: "global markets served with differentiated therapies" },
    ],
    enterpriseIntroBold: "Lifecycle management that commands physician preference.",
    enterpriseIntroMuted: "Escape commodity price erosion with patent-protected delivery formats.",
    enterpriseSectionTitle: "Six drug-delivery platforms engineered to solve real clinical bottlenecks",
    enterpriseSectionCopy:
      "Patients struggle with dysphagia, GI irritation, erratic absorption, and complex regimens. Orbit's NDDS technologies solve each barrier directly.",
    accordionItems: [
      {
        name: "Oral Thin Films",
        headline: "Rapid-dissolve Edible Oral Films & Sublingual Sprays bypass dysphagia.",
        stat1Bold: "<15s",
        stat1Rest: "instant mucosal disintegration without water",
        stat2Bold: "Fast",
        stat2Rest: "buccal/sublingual onset for sleep & neuro care",
        segments: "Edible Film Melatonin, Sublingual Melatonin Spray & Orosoluble Tablets",
        href: "/in-licensing",
      },
      {
        name: "Transdermal & Ionto",
        headline: "Iontophoretic, Hydrogel & Transdermal Vitamin Patches for steady release.",
        stat1Bold: "24 hr",
        stat1Rest: "zero-order transdermal flux without GI upset",
        stat2Bold: "6+",
        stat2Rest: "specialized dermatological & systemic patches",
        segments: "Iontophoretic Patch, Heat/Cold Hydrogel, Vitamin Patches & Cramp Relief Patch",
        href: "/in-licensing",
      },
      {
        name: "Smart-Cap Liquids",
        headline: "Chamber-isolated Smart-Cap vials preserve moisture-sensitive spores.",
        stat1Bold: "100%",
        stat1Rest: "fresh activation at point-of-consumption",
        stat2Bold: "Zone IVb",
        stat2Rest: "superior shelf stability vs pre-mixed suspensions",
        segments: "Bacillus Clausii Smart-Cap Technology & Pediatric Enzyme Drops",
        href: "/in-licensing",
      },
      {
        name: "Liposomal & Synbiotic",
        headline: "Microencapsulated liposomal minerals & Proyurveda™ synbiotic matrices.",
        stat1Bold: "3x+",
        stat1Rest: "mucosal absorption with zero gastric distress",
        stat2Bold: "37",
        stat2Rest: "registered novel healthcare innovations",
        segments: "Fortiferrum Liposomal Iron, Orosoluble Iron & Proyurveda Capsules",
        href: "/in-licensing",
      },
    ],
    carouselHeading: "Explore Orbit's R&D & Novel Delivery technology platforms",
    carouselCopy:
      "Partner with Orbit to license ready-registered NDDS products or co-develop custom delivery extensions.",
    carouselCards: [
      { tag: "Iontophoresis", title: "Micro-current enhanced transdermal patch technology.", cta: "Inspect tech", href: "/in-licensing" },
      { tag: "Smart-Cap", title: "Dual-chamber cap-release technology for live biologicals.", cta: "Inspect tech", href: "/in-licensing" },
      { tag: "Oral Thin Film", title: "Precision polymer strips for instant water-free dosing.", cta: "Inspect tech", href: "/in-licensing" },
      { tag: "Liposomal", title: "Phospholipid bilayer encapsulation for iron & micronutrients.", cta: "Inspect tech", href: "/in-licensing" },
      { tag: "Orosoluble", title: "Flash-melt granules & oral moisturizer lozenge matrices.", cta: "Inspect tech", href: "/in-licensing" },
      { tag: "Neuromodulation", title: "Tanyx wearable focal TENS bio-electronic pain relief.", cta: "Inspect tech", href: "/in-licensing" },
      { tag: "Chiral APIs", title: "Enantiomer-pure & polymorph-controlled bulk active synthesis.", cta: "Inspect APIs", href: "/api" },
    ],
    rdDarkHeadingBold: "From molecular pre-formulation to commercial scale-up.",
    rdDarkHeadingMuted:
      "Excipient compatibility, particle-size micronization, and accelerated stability validation.",
    happeningsSlides: [
      { badge: "NDDS Milestone", title: "37 novel formulations & delivery technologies registered.", desc: "Demonstrating Orbit's sustained investment in differentiated clinical outcomes.", cta: "Explore NDDS", href: "/in-licensing" },
      { badge: "Portfolio +20", title: "20 new specialty products enter Orbit's commercialization pipeline.", desc: "Expanding therapeutic options across CNS, dermatology, and metabolic care.", cta: "Read News", href: "/news" },
      { badge: "Smart-Cap Tech", title: "Solving tropical probiotic degradation with Smart-Cap vials.", desc: "Keeping spore and enzyme potency intact until the exact moment of dosing.", cta: "View Nutraceuticals", href: "/in-licensing" },
      { badge: "Bio-Electronics", title: "Drug-free musculoskeletal pain management with Tanyx TENS.", desc: "Expanding Orbit's footprint into clinician-recommended wearable devices.", cta: "View Devices", href: "/in-licensing" },
      { badge: "Scientific Talent", title: "Join Orbit's formulation scientists and regulatory strategists.", desc: "Build your career in an environment dedicated to realizing scientific potential.", cta: "Careers at Orbit", href: "/careers" },
      { badge: "Clinical Literacy", title: "Translating clinical studies into patient awareness on Health Hub.", desc: "Bridging cutting-edge R&D with accessible public health education.", cta: "Health Hub", href: "/health-hub" },
    ],
    monographTitle: "Novel Drug Delivery Systems (NDDS) in Emerging & Tropical Markets",
    monographAuthor: "Orbit Formulation Innovation & Scientific Affairs",
    monographBlurb:
      "Technical whitepaper analyzing patient compliance gains, moisture-barrier engineering, and mucosal pharmacokinetics across Orbit's 37 registered novel assets.",
    media: webPhotoMediaMap(),
  },

  // =========================================================================
  // WEBSITE 10: COMMUNITY HEALTH, CSR SEVA & ACCESSIBLE GLOBAL CARE
  // =========================================================================
  10: {
    editionNumber: 10,
    slug: "orbit-healthcare-impact",
    editionBadge: "Healthcare Access, Social Impact & Global Care • Orbit Group",
    siteTitle: "Orbit Lifescience | Caring Pharmaceutical Innovation & Social Impact",
    ribbonPalette: ["#e11d48", "#f97316", "#6366f1"],
    tickerLabel: "Patients, mothers & students reached through medicines & Seva:",
    tickerBaseCount: 15244350,
    tickerSuffix: " lives",
    heroTitleBold: "A caring pharmaceutical company enhancing human health.",
    heroTitleMuted:
      "Enable people to do more, feel better, and live longer – uniting affordable high-quality medicines across 44 countries with transformative hospital, disability, and women's education initiatives.",
    heroPrimaryCta: { label: "Explore Our Social Impact", href: "/csr" },
    heroSecondaryCta: { label: "View Healthcare Portfolio", href: "/formulation" },
    bentoHeadingBold: "Where commercial pharmaceutical excellence serves humanity.",
    bentoHeadingMuted:
      "Guided by Orbit's mission—'We believe there is a Ray of Hope for everyone'—every partnership fuels both clinical innovation and grassroots community upliftment.",
    bentoCards: {
      card1Title: "300+ affordable, quality-assured medicines across acute & chronic diseases",
      card1Tag: "Accessible Healthcare",
      card2Title: "Shrimad Rajchandra Hospital & Viklang Centre",
      card2MetricLabel: "Rural Healthcare, Education & Woman Care Seva",
      card2MetricValue: "40+ Years of Impact",
      card3Title: "WHO-GMP Quality Standards for Every Community & Global Market",
      card4Title: "Safe Motherhood & Girls' Higher Education",
      card4Badge: "RAY OF HOPE",
      card5Title: "Delivering essential therapies across 44 developed & emerging nations",
      card6Title: "Institutional, NGO & public-health medicine supply desk",
    },
    bannerTitle: "We believe there is a Ray of Hope for everyone",
    bannerSubtitle: "In proud association with Shrimad Rajchandra Mission Dharampur — healthcare, education, and women's empowerment",
    bannerCta: { label: "Read Orbit's CSR Story", href: "/csr" },
    scaleHeading: "Impact measured in healthier communities worldwide",
    scaleStats: [
      { value: "300+", desc: "quality medicines enabling people to live healthier, longer lives" },
      { value: "44", desc: "countries supplied with affordable formulations & APIs" },
      { value: "5+", desc: "dedicated Woman Care & maternal health seva programmes" },
      { value: "45+ yrs", desc: "of compassionate leadership by Trustee & Promoter Arvind Sheth" },
    ],
    enterpriseIntroBold: "Purpose-driven healthcare from Mumbai to Dharampur.",
    enterpriseIntroMuted: "Investing in hospitals, disability rehabilitation, schools, and safe motherhood.",
    enterpriseSectionTitle: "Building sustainable healthcare and educational institutions for the underserved",
    enterpriseSectionCopy:
      "Orbit contributes medicines, capital, and executive trusteeship to Shrimad Rajchandra Mission Dharampur—uplifting tribal and rural populations across Gujarat and India.",
    accordionItems: [
      {
        name: "Rural Hospital",
        headline: "Shrimad Rajchandra Hospital brings multi-specialty care to Dharampur.",
        stat1Bold: "Trustee",
        stat1Rest: "stewardship by Orbit Director Mr. Arvind Sheth",
        stat2Bold: "24/7",
        stat2Rest: "charitable medical, surgical & maternal care",
        segments: "Essential Medicine Contributions, Neonatal Care & Tribal Mobile Outreach",
        href: "/csr",
      },
      {
        name: "Viklang Centre",
        headline: "Shrimad Rajchandra Viklang Centre restores mobility and dignity.",
        stat1Bold: "Rehab",
        stat1Rest: "prosthetics, physiotherapy & disability care",
        stat2Bold: "100%",
        stat2Rest: "compassionate support for underserved families",
        segments: "Orthopedic Rehabilitation, Assistive Devices & Community Integration",
        href: "/csr",
      },
      {
        name: "Gurukul School",
        headline: "Shrimad Rajchandra Gurukul in Karanjveri empowers rural youth.",
        stat1Bold: "K–12",
        stat1Rest: "secondary & higher-secondary science education",
        stat2Bold: "Scholarships",
        stat2Rest: "promoting higher education for underprivileged girls",
        segments: "STEM Classrooms, Holistic Character Development & Higher-Ed Fellowships",
        href: "/csr",
      },
      {
        name: "Woman Care",
        headline: "Five holistic programmes uplifting maternal health and women's livelihoods.",
        stat1Bold: "5",
        stat1Rest: "flagship Woman Care & livelihood initiatives",
        stat2Bold: "360°",
        stat2Rest: "health, education & economic self-reliance",
        segments: "Safe Motherhood, Adolescent Health Ed, Mahila Gruha Udyog & Widow Support",
        href: "/csr",
      },
    ],
    carouselHeading: "How Orbit's therapeutic portfolio advances everyday public health",
    carouselCopy:
      "From maternal iron supplementation to chronic cardiovascular protection, Orbit's products address high-burden health challenges.",
    carouselCards: [
      { tag: "Maternal Care", title: "Fortiferrum, Dairical Plus & Evarise supporting safe motherhood.", cta: "View Women's Care", href: "/in-licensing" },
      { tag: "Pediatric Health", title: "Easycol Baby & Bacillus Clausii Smart-Cap protecting early childhood.", cta: "View Pediatrics", href: "/in-licensing" },
      { tag: "Chronic Heart", title: "Affordable Sartans, Statins & anti-thrombotics preventing cardiac events.", cta: "View Cardiology", href: "/formulation" },
      { tag: "Diabetes Care", title: "Modern gliptin & metformin therapies for accessible glycemic control.", cta: "View Antidiabetics", href: "/formulation" },
      { tag: "Infection Control", title: "WHO-GMP antibiotics & antivirals safeguarding hospital recovery.", cta: "View Anti-Infectives", href: "/api" },
      { tag: "Preventive Screening", title: "Breast Self-Exam Glove empowering early community detection.", cta: "View Diagnostics", href: "/in-licensing" },
      { tag: "Health Literacy", title: "Patient-friendly medical articles on Orbit Health Hub.", cta: "Visit Health Hub", href: "/health-hub" },
    ],
    rdDarkHeadingBold: "Ethical governance, quality assurance & people-first culture.",
    rdDarkHeadingMuted:
      "Recruiting passionate professionals and operating WHO-GMP facilities with environmental and social integrity.",
    happeningsSlides: [
      { badge: "Seva Leadership", title: "Arvind Sheth's trusteeship at Shrimad Rajchandra Hospital.", desc: "Four decades of uniting pharmaceutical entrepreneurship with hands-on philanthropy.", cta: "Read CSR Story", href: "/csr" },
      { badge: "Woman Care", title: "Safe Motherhood & Mahila Gruha Udyog transform rural families.", desc: "Combining antenatal clinical care with sustainable women-led enterprise.", cta: "Explore Woman Care", href: "/csr" },
      { badge: "Gurukul Education", title: "Nurturing future scientists at Shrimad Rajchandra Gurukul.", desc: "Secondary and higher-secondary schooling for tribal children in Karanjveri.", cta: "View Impact", href: "/csr" },
      { badge: "Health Hub", title: "Educating families on cardiovascular & menopausal health.", desc: "Accessible preventive health guidance curated by Orbit's medical team.", cta: "Read Health Hub", href: "/health-hub" },
      { badge: "Careers at Orbit", title: "Building a stress-free, high-excellence workplace culture.", desc: "Developing passionate professionals who care deeply about health outcomes.", cta: "Join Our Team", href: "/careers" },
      { badge: "44 Countries", title: "Expanding affordable WHO-GMP medicine access worldwide.", desc: "Delivering quality-assured therapies across emerging and regulated markets.", cta: "Global Operations", href: "/operations" },
    ],
    monographTitle: "Orbit Social Impact & Sustainable Healthcare Access Report",
    monographAuthor: "Orbit Corporate Social Responsibility & Public Health Desk",
    monographBlurb:
      "Documenting Orbit Lifescience's philanthropic partnership with Shrimad Rajchandra Mission Dharampur alongside our commitment to affordable WHO-GMP medicines.",
    media: webPhotoMediaMap(),
  },
};

export const DEFAULT_ORBIT_EDITION = 10;

export function getActiveEdition(): SiteEditionConfig {
  const num = Number(process.env.NEXT_PUBLIC_ORBIT_EDITION || DEFAULT_ORBIT_EDITION);
  return SITE_EDITIONS[num] || SITE_EDITIONS[DEFAULT_ORBIT_EDITION] || SITE_EDITIONS[1];
}
