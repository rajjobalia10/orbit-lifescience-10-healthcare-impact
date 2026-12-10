export interface DirectorProfile {
  name: string;
  title: string;
  roleFocus: string;
  photo: string;
  bio: string;
  highlights: string[];
}

export const ORBIT_BRAND = {
  companyName: "Orbit Lifescience",
  legalName: "Orbit Lifescience Pvt. Ltd.",
  groupName: "Orbit Group",
  foundedGroup: "1985 (40+ Year Orbit Group Legacy)",
  foundedImpex: "2000 (Orbit Impex)",
  foundedLifescience: "2004 (Orbit Lifescience Pvt. Ltd.)",
  logoHeader: "/orbit-brand/logo-1.png",
  logoFooter: "/orbit-brand/foter-logo.png",
  favicon: "/orbit-brand/cropped-logo-1-1.png",
  hqAddress:
    "7th Floor, Mehta Mahal, 15 Matthew Road, Opera House, Mumbai - 400004, Maharashtra, India",
  phones: ["+91-022-61113200", "+91-022-61113201", "+91-022-23803202"],
  emailClient: "orbit@orbitlifescience.com",
  emailCareers: "hr@orbitlifescience.com",
  mission:
    "To be an institution instrumental in enhancing the overall quality of health through innovative products.",
  csrMission:
    "To be a caring pharmaceutical company helping to enhance health through quality products.",
  vision:
    "To be a worldwide leading pharmaceutical company and a significant global player by providing high-quality, affordable, and innovative solutions in medicine and treatment.",
  metrics: {
    yearsExperience: "35+",
    countriesSupplied: "44",
    companiesServiced: "152",
    novelProductsRegistered: "37",
    portfolioProducts: "300+",
    uniqueBrandsManufactured: "350+",
    p2pMajorPlayers: "60+",
    orgImsTop100Clients: "40",
  },
  groupEntities: [
    {
      name: "Orbit Lifescience Pvt. Ltd.",
      established: "2004",
      focus:
        "In-licensing, Out-licensing, Principal-to-Principal (P2P) manufacturing, Novel Drug Delivery Systems (NDDS), and global finished formulation exports.",
    },
    {
      name: "Orbit Impex",
      established: "2000",
      focus:
        "Manufacturing, global sourcing, and supply of complex GMP Active Pharmaceutical Ingredients (APIs) and intermediates across WHO-GMP approved units.",
    },
    {
      name: "Orbit Financial Capital",
      established: "2010",
      focus:
        "Corporate finance, strategic M&A advisory, and capital structuring for high-growth healthcare, SME, and enterprise organizations.",
    },
    {
      name: "Brillare Science (Orbit Family)",
      established: "Strategic Partner",
      focus:
        "100% natural, zero-dilution clinical dermo-cosmetic formulations for professional dermatology and home skin/hair care.",
    },
  ],
};

// CRITICAL: Identical authentic Director photos, names, titles, and biographies preserved across ALL 10 websites!
export const ORBIT_DIRECTORS: DirectorProfile[] = [
  {
    name: "Mr. Arvind Sheth",
    title: "Director & Promoter, Orbit Group",
    roleFocus: "Corporate Governance, Strategic Mentoring & Philanthropy",
    photo: "/orbit-brand/Mr.-Arvind-Sheth.png",
    bio: "Arvind Sheth is an industry veteran and promoter of the Orbit Group, with a career span of more than 45 years. He has established Orbit Group as a leading player in the pharmaceutical industry. His leadership has enabled the Orbit Group to grow at an immense pace while building enduring client relationships. He oversees the business activities of Orbit Lifescience Pvt. Ltd. and mentors the executive team in new business initiatives and strategic planning.",
    highlights: [
      "45+ years of pharmaceutical & chemical industry leadership",
      "Founder & Promoter of the four-decade Orbit Group legacy",
      "Trustee at Shrimad Rajchandra Hospital, Dharampur",
    ],
  },
  {
    name: "Mr. Amit Sheth",
    title: "Director",
    roleFocus: "Global In-Licensing, International Alliances & Capital Strategy",
    photo: "/orbit-brand/Mr.-Amit-Sheth.png",
    bio: "Amit Sheth has been instrumental in the launch and development of Orbit Lifescience’s global activities. Under his leadership, the firm has closed landmark cross-border licensing deals, built strong multinational partnerships, and established an expansive 44-country network since inception. In a career spanning more than 20 years, Amit has held multiple senior executive roles across international business development, financial advisory, and capital raising.",
    highlights: [
      "20+ years spearheading global pharmaceutical licensing & M&A",
      "Architect of Orbit's 44-country export & European in-licensing network",
      "Leads strategic partnerships with ORG IMS Top-100 pharma leaders",
    ],
  },
  {
    name: "Mr. Ashish Sheth",
    title: "Director",
    roleFocus: "Domestic Operations, WHO-GMP Manufacturing & Specialty Chemicals",
    photo: "/orbit-brand/Mr.-Ashish-Sheth.png",
    bio: "Ashish Sheth focuses on the firm’s domestic commercial engine as well as manufacturing operations in Pharmaceuticals along with the Fine & Specialty Chemicals space. He brings deep Strategic Management expertise to Orbit Lifescience Pvt. Ltd. Having served in senior leadership positions across Orbit Group, he is instrumental in driving Orbit's WHO-GMP manufacturing scale and New Markets Entry Strategy.",
    highlights: [
      "Heads domestic P2P formulation manufacturing across 350+ client brands",
      "Directs Fine & Specialty Chemicals and complex API synthesis scale-up",
      "Drives Orbit's New Markets Entry Strategy & operational automation",
    ],
  },
];

export const ORBIT_PARTNER_LOGOS = [
  { name: "Zydus", src: "/orbit-brand/Picture1-1.png" },
  { name: "Dr. Reddy's", src: "/orbit-brand/Picture2-1.png" },
  { name: "Laurus Labs", src: "/orbit-brand/Picture3-1.png" },
  { name: "Gufic Biosciences", src: "/orbit-brand/Picture4-1.png" },
  { name: "Unichem Laboratories", src: "/orbit-brand/Picture5-1.png" },
  { name: "Ipca Laboratories", src: "/orbit-brand/Picture6.png" },
  { name: "Sanofi", src: "/orbit-brand/Picture7.png" },
  { name: "Lupin", src: "/orbit-brand/Picture8.png" },
  { name: "Mankind Pharma", src: "/orbit-brand/Picture9.png" },
  { name: "Torrent Pharma", src: "/orbit-brand/Picture10.png" },
  { name: "Sun Pharma Partner", src: "/orbit-brand/Picture11.png" },
  { name: "Cipla Partner", src: "/orbit-brand/Picture12.png" },
  { name: "Alkem Partner", src: "/orbit-brand/Picture13.png" },
  { name: "Glenmark Partner", src: "/orbit-brand/Picture14.png" },
  { name: "Abbott Partner", src: "/orbit-brand/Picture15.png" },
  { name: "Intas Partner", src: "/orbit-brand/Picture16.png" },
  { name: "Macleods Partner", src: "/orbit-brand/Picture17.png" },
  { name: "Aristo Partner", src: "/orbit-brand/Picture18.png" },
  { name: "JB Chemicals Partner", src: "/orbit-brand/Picture19.png" },
  { name: "Brillare Science", src: "/orbit-brand/Picture20.png" },
];

export const ORBIT_API_PORTFOLIO = [
  { category: "SERM (Post-Menopause Osteoporosis)", molecules: "Bazedoxifene HCl, Bazedoxifene Acetate", grade: "GMP / DMF Ready", pharmacopoeia: "IH / USP" },
  { category: "Anti-Retroviral & Antiviral", molecules: "Atazanavir, Tenofovir, Sofosbuvir, Valacyclovir, Valganciclovir", grade: "WHO-GMP", pharmacopoeia: "USP / EP / IP" },
  { category: "Carbapenem & Sterile Antibiotics", molecules: "Meropenem, Ertapenem, Imipenem, Doripenem, Ceftriaxone Sodium Sterile, Vancomycin", grade: "Sterile GMP", pharmacopoeia: "USP / BP / IP" },
  { category: "Cephalosporins & Fluoroquinolones", molecules: "Cefdinir, Cefixime, Cefuroxime Axetil, Cefpodoxime Proxetil, Ciprofloxacin HCl, Moxifloxacin HCl, Rifaximin", grade: "WHO-GMP", pharmacopoeia: "IP / BP / USP" },
  { category: "Anti-Diabetic & Hypoglycemic", molecules: "Teneligliptin, Voglibose, Glipizide, Gliclazide, Metformin HCl", grade: "WHO-GMP", pharmacopoeia: "IP / JP / USP" },
  { category: "Cardiovascular & Antihypertensive", molecules: "Telmisartan, Amlodipine Besylate, Clopidogrel Bisulphate (Form I & II), Atorvastatin, Rosuvastatin", grade: "WHO-GMP", pharmacopoeia: "USP / EP / IP" },
  { category: "CNS, Anticonvulsant & Neuro-Care", molecules: "Pregabalin, Levetiracetam, Gabapentin, Vigabatrin, Safinamide, Brexpiprazole, Citicoline Sodium, Homotaurine", grade: "GMP", pharmacopoeia: "USP / EP / IH" },
  { category: "Anti-Depressant & Insomnia", molecules: "Bupropion HCl, Levomilnacipran, Zolpidem Tartrate", grade: "WHO-GMP", pharmacopoeia: "USP / IP" },
  { category: "NSAIDs, Analgesics & Muscle Relaxants", molecules: "Etoricoxib, Celecoxib, Aceclofenac, Etodolac, Tapentadol, Thiocolchicoside, Tolperisone HCl, Chlorzoxazone", grade: "WHO-GMP", pharmacopoeia: "IP / BP / USP" },
  { category: "Gastrointestinal & Hepatoprotective", molecules: "Rabeprazole Sodium, Metadoxine, Ornidazole, Tinidazole", grade: "WHO-GMP", pharmacopoeia: "IP / USP" },
  { category: "Urology, BPH & Anti-Gout", molecules: "Silodosin, Solifenacin Succinate, Febuxostat, Allopurinol", grade: "WHO-GMP", pharmacopoeia: "IH / USP / IP" },
  { category: "Respiratory, Antiasthmatic & Enzymes", molecules: "Montelukast Sodium, Ambroxol, Dextromethorphan HBr, Butamirate Citrate, Serratiopeptidase", grade: "WHO-GMP", pharmacopoeia: "IP / BP / EP" },
  { category: "Nutraceuticals & Specialty Actives", molecules: "L-Methyl Folate, Resveratrol, Benfotiamine, Glucosamine HCl, Strontium Ranelate, Raloxifene HCl", grade: "Food / Pharma GMP", pharmacopoeia: "USP / IH" },
];

export const ORBIT_FORMULATION_SEGMENTS = [
  { name: "NSAIDs & Pain Management", dosageForms: "Film-coated tablets, SR bilayer tablets, topical gels, transdermal patches", skuCount: "34+ SKUs", code: "ORB-FRM-01" },
  { name: "Cardiovascular & Antihypertensive", dosageForms: "Fixed-dose combination tablets, telmisartan/amlodipine bilayers, statins", skuCount: "28+ SKUs", code: "ORB-FRM-02" },
  { name: "Anti-Diabetic & Metabolic Care", dosageForms: "Gliptin combinations, SR metformin matrices, voglibose dispersible tablets", skuCount: "26+ SKUs", code: "ORB-FRM-03" },
  { name: "Antibiotics & Anti-Infectives", dosageForms: "Beta-lactam dry syrups, sterile lyophilised injectables, high-barrier alu-alu tablets", skuCount: "42+ SKUs", code: "ORB-FRM-04" },
  { name: "Gastroenterology & PPIs", dosageForms: "Enteric-coated pellets, smart-cap suspensions, alginate reflux sachets", skuCount: "24+ SKUs", code: "ORB-FRM-05" },
  { name: "Central Nervous System (CNS)", dosageForms: "Neuropathic pain capsules, ODT melts, titrated anticonvulsant tablets", skuCount: "29+ SKUs", code: "ORB-FRM-06" },
  { name: "Respiratory, Allergy & Fever", dosageForms: "Montelukast bilayers, non-drowsy antihistamines, pediatric syrups & nasal sprays", skuCount: "31+ SKUs", code: "ORB-FRM-07" },
  { name: "Vitamins, Minerals & Hematinics", dosageForms: "Liposomal iron sachets, orosoluble tablets, softgels & transdermal vitamin patches", skuCount: "38+ SKUs", code: "ORB-FRM-08" },
  { name: "Cosmetic & Dermo-Cosmetics", dosageForms: "20% Vitamin-C anhydrous gels, psoriasis barrier creams, Brillare botanical serums", skuCount: "22+ SKUs", code: "ORB-FRM-09" },
  { name: "Ayurvedic & Proyurveda", dosageForms: "Standardized phyto-extract capsules, probiotic + Ayurvedic synbiotic blends", skuCount: "19+ SKUs", code: "ORB-FRM-10" },
  { name: "Diuretics & Renal Care", dosageForms: "Loop & thiazide diuretic combinations, potassium-sparing formulations", skuCount: "12+ SKUs", code: "ORB-FRM-11" },
  { name: "Gynecology & Women's Wellness", dosageForms: "Evarise intimate care range, ovulation diagnostics, hormonal & cramp-relief patches", skuCount: "25+ SKUs", code: "ORB-FRM-12" },
];

export const ORBIT_INLICENSING_CATALOG = [
  {
    segment: "Gynecology & Intimate Care",
    tagline: "Clinically balanced pH & women's wellness formulations",
    products: [
      "Evarise Intimate Wash Spray",
      "Evarise Sensual Oil",
      "Evarise Intimate Wipes",
      "Evarise Intimate Gel",
      "Evarise Intimate Wash",
      "Lubricating Jelly",
    ],
  },
  {
    segment: "Dermatology & Transdermal",
    tagline: "Targeted barrier repair, iontophoretic & hydrogel delivery",
    products: [
      "Acne Patch",
      "Eupilen",
      "Heat/Cold Hydrogel",
      "Iontophoretic Patch",
      "Leniqol",
      "Psoriasis & Atopic Dermatitis Cream",
      "Vitamin-C Gel 20%",
      "Hair Loss Patch",
      "Ultra Rich Balm",
    ],
  },
  {
    segment: "Nutraceuticals & Smart-Cap",
    tagline: "High-bioavailability liposomal, orosoluble & smart-cap formats",
    products: [
      "Bacillus Clausii Liquid (Smart-Cap Technology)",
      "Fortiferrum Liposomal Iron",
      "Orosoluble Iron",
      "Dairical Plus Tablets",
      "Easycol Baby",
      "Esogerd",
      "Melatonin Spray",
      "NiceSleep",
      "Oral Moisturizer Tablets",
      "Vivimind",
    ],
  },
  {
    segment: "Food Supplements & Oral Films",
    tagline: "Patient-friendly edible films, chewable probiotics & collagen",
    products: [
      "Brainil",
      "Edible Film Melatonin",
      "Biorela Choco",
      "Chocowise",
      "CH-Alpha Collagen Range",
      "Wash Dent",
      "Juicy Slim & Fibreslim",
      "Emacrit & Turbofer",
      "Phytessia & Liovital",
      "Gas Trap & Vitamin Patches",
    ],
  },
  {
    segment: "Medical Devices & Diagnostics",
    tagline: "CE-benchmarked home diagnostics & neuromodulation devices",
    products: [
      "Tanyx (Wireless TENS Pain Relief)",
      "Breast Self-Examination Glove",
      "Fertilcontrol Easy Ovulation Test Kit",
      "After-Bite Patch",
      "Evalight",
    ],
  },
  {
    segment: "Proyurveda, Herbal & Dental",
    tagline: "Probiotics + Ayurveda synergy & precision endodontics",
    products: [
      "Flex-Imac Forte Capsules & Gel",
      "A-Diet Powder",
      "Hispo Forte Capsules",
      "Livad Hepatoprotective",
      "Varico-Heal & Menstrual Cramp Relief Patch",
      "Endoflex Fire-Wire NiTi Dental Rotary Files",
      "Digital Apex Locator",
      "Brillare Science Dermo-Cosmetics",
    ],
  },
];

export const ORBIT_CSR_INITIATIVES = {
  partnerName: "Shrimad Rajchandra Mission Dharampur",
  partnerUrl: "http://www.shrimadrajchandramission.org/seva-activities",
  trusteeNote:
    "Orbit Director Mr. Arvind Sheth serves as a Trustee at Shrimad Rajchandra Hospital, Dharampur and actively leads healthcare, disability rehabilitation, and rural education seva initiatives.",
  flagshipProjects: [
    {
      title: "Shrimad Rajchandra Hospital & Viklang Centre",
      location: "Dharampur, Gujarat",
      desc: "Multi-specialty charitable hospital and dedicated disability rehabilitation centre providing subsidized surgeries, neonatal intensive care, prosthetics, and essential medicines to tribal communities.",
    },
    {
      title: "Shrimad Rajchandra Gurukul",
      location: "Karanjveri",
      desc: "Secondary and higher-secondary residential & day schooling infrastructure empowering underprivileged rural students with science laboratories, digital literacy, and scholarships.",
    },
    {
      title: "Woman Care & Safe Motherhood Programmes",
      location: "Rural & Tribal Outreach",
      desc: "Comprehensive maternal nutrition, Safe Motherhood Experience clinics, specialized health education for adolescent girls, Mahila Gruha Udyog livelihood training, widow essential-supply support, and girls' higher-education fellowships.",
    },
  ],
};
