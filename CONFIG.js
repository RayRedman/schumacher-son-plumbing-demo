// ==========================================
// SITE CONFIGURATION
// Schumacher & Son Plumbing — Spring Hill, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Schumacher & Son Plumbing",
    companySlug: "schumacher-son-plumbing",
    tagline: "Spring Hill's Water Heater & Plumbing Experts",
    phone: "(352) 442-0980",
    phoneRaw: "3524420980",
    email: "info@schumachersonplumbing.com",
    domain: "schumachersonplumbing.com",
    trade: "Plumbing Services",
    tradeType: "Plumbing",
    city: "Spring Hill",
    state: "FL",
    address: "5052 Florentine Ct #2601, Spring Hill, FL 34608",
    fullAddress: "5052 Florentine Ct #2601, Spring Hill, FL 34608",
    hours: "Mon–Fri | 8:00 AM – 5:00 PM",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "droplet",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#1B3B5A",
    primaryDark: "#122840",
    primaryLight: "#2A5580",
    accentColor: "#E8622D",
    accentDark: "#C74E1E",
    accentLight: "#F07A4A",
    gold: "#E8622D",
    green: "#28A745",
    gradientPrimary: "#1B3B5A",
    gradientAccent: "#E8622D",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "Water Heater Specialists — Tankless & Tank",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "4.1" },
      { name: "BBB", rating: "A+" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Schumacher & Son Plumbing | Water Heater Experts in Spring Hill, FL",
      description: "Spring Hill's water heater and plumbing specialists. Tankless & tank water heaters, water filtration, new construction plumbing. Licensed & insured. Call (352) 442-0980",
    },
    about: {
      title: "About Us | Schumacher & Son Plumbing — Spring Hill, FL",
      description: "Family-owned plumbing company serving Spring Hill and Hernando County. Specializing in water heater installation, repair, and water filtration systems.",
    },
    services: {
      title: "Plumbing Services | Schumacher & Son Plumbing — Spring Hill, FL",
      description: "Tankless water heaters, tank water heaters, water filtration, new construction plumbing, drain cleaning, and more in Spring Hill and Hernando County.",
    },
    contact: {
      title: "Contact | Schumacher & Son Plumbing — Spring Hill, FL",
      description: "Need a plumber in Spring Hill? Call (352) 442-0980 or request a free estimate online. Water heater specialists serving Hernando County.",
    },
    serviceArea: {
      title: "Service Areas | Schumacher & Son Plumbing — Spring Hill, FL",
      description: "Plumbing services in Spring Hill, Brooksville, Weeki Wachee, Hudson, and throughout Hernando and Pasco counties.",
    },
    ourWork: {
      title: "Our Work | Schumacher & Son Plumbing — Spring Hill, FL",
      description: "See our recent water heater installations, tankless conversions, and plumbing projects in Spring Hill and Hernando County.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/52851326_296836927669806_4835488324611211264_n.jpg",
    about: "/assets/clients/active/503866453_10230927728678363_4826244989813327154_n.jpg",
    whyUs: "/assets/clients/active/52274793_296836971003135_3173817537087406080_n.jpg",
    contact: "/assets/clients/active/52783775_296836954336470_8221349926110494720_n.jpg",
    og: "/assets/clients/active/52851326_296836927669806_4835488324611211264_n.jpg",
    favicon: "/favicon.svg",

    services: {
      "tankless-water-heaters": "/assets/clients/active/489644939_1311226970511056_5137601113900818676_n.jpg",
      "tank-water-heaters": "/assets/clients/active/52320350_296836921003140_6304686582330818560_n.jpg",
      "water-heater-repair": "/assets/clients/active/52487898_296836994336466_394619185679826944_n.jpg",
      "new-construction-plumbing": "/assets/clients/active/503866453_10230927728678363_4826244989813327154_n.jpg",
      "water-filtration": "/assets/clients/active/52274793_296836971003135_3173817537087406080_n.jpg",
      "pipe-repair": "/assets/clients/active/fallback.webp",
      "drain-cleaning": "/assets/clients/active/fallback.webp",
      "emergency-plumbing": "/assets/clients/active/fallback.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Installations",
      subtitle: "Water heater installations and plumbing projects completed for Hernando County homeowners",
      items: [
        { src: "/assets/clients/active/489644939_1311226970511056_5137601113900818676_n.jpg", alt: "Navien tankless water heater outdoor installation" },
        { src: "/assets/clients/active/52320350_296836921003140_6304686582330818560_n.jpg", alt: "Bradford White tank water heater installation" },
        { src: "/assets/clients/active/52487898_296836994336466_394619185679826944_n.jpg", alt: "Hybrid heat pump water heater in garage" },
        { src: "/assets/clients/active/52602356_296837001003132_3863238248557969408_n.jpg", alt: "Vero Trutankless electric water heater" },
        { src: "/assets/clients/active/52783775_296836954336470_8221349926110494720_n.jpg", alt: "Navien indoor tankless with PEX connections" },
        { src: "/assets/clients/active/633781162_1577783960522021_4730060066546608072_n.jpg", alt: "Trutankless GEN3 installation" },
        { src: "/assets/clients/active/669936082_1628105302156553_8197370545949180057_n.jpg", alt: "Trutankless GEN3 unit close-up" },
        { src: "/assets/clients/active/503866453_10230927728678363_4826244989813327154_n.jpg", alt: "New construction plumbing rough-in" },
        { src: "/assets/clients/active/52274793_296836971003135_3173817537087406080_n.jpg", alt: "Tankless water heater with Culligan filtration system" },
        { src: "/assets/clients/active/52851326_296836927669806_4835488324611211264_n.jpg", alt: "Commercial Navien tankless water heater bank" },
      ],
    },
    fallback: "/assets/clients/active/fallback.webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Spring Hill's Water Heater Specialists",
    badge: "Licensed & Insured",
    headline: "Water Heater Experts",
    headlineAccent: "You Can Trust",
    subhead: "Tankless and tank water heater installation, repair, and replacement. Plus full-service plumbing for Spring Hill and Hernando County.",
    features: [
      "Free Estimates",
      "Tankless & Tank Experts",
      "Water Filtration Systems"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "4.1 ★ Google Rating",
        "14 Google Reviews",
        "Navien & Rinnai Certified",
        "Serving Hernando County",
      ],
    },
    guaranteeBadge: {
      enabled: false,
      text: "",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Quote",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Plumbing Quote",
    subtitle: "Tell us what you need and we'll get back to you fast.",
    formTitle: "Get Your Free Quote",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Quote",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What do you need? (water heater install, tankless conversion, leak, water filtration, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(352) 442-0980", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "Tankless & Tank Experts",
      "Water Filtration Systems",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "fire", text: "Water Heater Experts" },
    { icon: "star", text: "4.1 Star Rated" },
    { icon: "users", text: "Family Owned" },
    { icon: "check", text: "Licensed & Insured" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Plumbing Services",
    subtitle: "Water heater specialists and full-service plumbing for Spring Hill and Hernando County",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "tankless-water-heaters",
        title: "Tankless Water Heaters",
        shortDesc: "Expert installation and service for Navien, Rinnai, and Trutankless units.",
        fullDesc: "Upgrade to endless hot water with a tankless water heater. We install and service Navien, Rinnai, Trutankless, and all major brands. Energy-efficient, space-saving, and built to last.",
        icon: "zap",
        image: "/assets/clients/active/489644939_1311226970511056_5137601113900818676_n.jpg",
        features: [
          "Navien & Rinnai Certified",
          "Indoor & Outdoor Units",
          "Gas & Electric Models",
          "Energy Savings Up to 40%",
        ],
      },
      {
        id: "tank-water-heaters",
        title: "Tank Water Heaters",
        shortDesc: "Installation and replacement of traditional tank water heaters.",
        fullDesc: "Need a reliable tank water heater? We install Bradford White, Rheem, and all major brands. Same-day replacement available when your old unit fails.",
        icon: "droplet",
        image: "/assets/clients/active/52320350_296836921003140_6304686582330818560_n.jpg",
        features: [
          "Bradford White & Rheem",
          "Same-Day Replacement",
          "40, 50 & 80 Gallon",
          "Gas & Electric Models",
        ],
      },
      {
        id: "water-heater-repair",
        title: "Water Heater Repair",
        shortDesc: "Diagnosis and repair for all water heater types — tankless, tank, and hybrid.",
        fullDesc: "No hot water? Strange noises? Leaking tank? We diagnose and repair all water heater types. If repair isn't worth it, we'll give you a straight answer and a fair quote on replacement.",
        icon: "tool",
        image: "/assets/clients/active/52487898_296836994336466_394619185679826944_n.jpg",
        features: [
          "All Brands & Types",
          "Fast Diagnosis",
          "Honest Recommendations",
          "Fair Repair Pricing",
        ],
      },
      {
        id: "new-construction-plumbing",
        title: "New Construction Plumbing",
        shortDesc: "Complete plumbing rough-in and finish for new builds and additions.",
        fullDesc: "From underground rough-in to final fixture installation, we handle new construction plumbing from start to finish. We work with builders and homeowners throughout Hernando County.",
        icon: "home",
        image: "/assets/clients/active/503866453_10230927728678363_4826244989813327154_n.jpg",
        features: [
          "Underground & Rough-In",
          "Finish Plumbing",
          "Builder Partnerships",
          "Code-Compliant Work",
        ],
      },
      {
        id: "water-filtration",
        title: "Water Filtration & Softening",
        shortDesc: "Whole-home water filtration and softener installation and service.",
        fullDesc: "Clean, soft water for your entire home. We install and service Culligan and other top water filtration and softening systems. Protect your pipes, fixtures, and family.",
        icon: "shield",
        image: "/assets/clients/active/52274793_296836971003135_3173817537087406080_n.jpg",
        features: [
          "Whole-Home Filtration",
          "Water Softeners",
          "Culligan Systems",
          "Filter Replacement",
        ],
      },
      {
        id: "pipe-repair",
        title: "Pipe Repair & Repiping",
        shortDesc: "Fix broken pipes or upgrade old plumbing with PEX or copper.",
        fullDesc: "From a single broken pipe to a full home repipe, we handle it all. We work with copper, PEX, and PVC — and always leave your home clean when we're done.",
        icon: "wrench",
        image: "/assets/clients/active/fallback.webp",
        features: [
          "Copper, PEX & PVC",
          "Whole-Home Repiping",
          "Leak Repair",
          "Clean, Professional Work",
        ],
      },
      {
        id: "drain-cleaning",
        title: "Drain Cleaning",
        shortDesc: "Professional drain clearing for kitchens, bathrooms, and main lines.",
        fullDesc: "Slow drains, recurring clogs, and backed-up lines cleared fast. We find the blockage and remove it — not just push it further down the line.",
        icon: "droplet",
        image: "/assets/clients/active/fallback.webp",
        features: [
          "Kitchen & Bathroom Drains",
          "Main Line Clearing",
          "Camera Inspection",
          "Preventive Maintenance",
        ],
      },
      {
        id: "emergency-plumbing",
        title: "Emergency Plumbing",
        shortDesc: "Fast response for burst pipes, major leaks, and plumbing emergencies.",
        fullDesc: "When a pipe bursts or a water heater fails, you need someone fast. Call us for emergency plumbing service — we'll stop the damage and fix the problem.",
        icon: "zap",
        image: "/assets/clients/active/fallback.webp",
        features: [
          "Fast Response",
          "Burst Pipe Repair",
          "Water Heater Failures",
          "Flood Mitigation",
        ],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call or Text Us",
        desc: "Tell us what's going on. We'll give you a straight answer and schedule a time that works for you.",
      },
      {
        number: "2",
        title: "We Show Up Ready",
        desc: "A licensed plumber arrives with the right equipment and parts to diagnose and fix your issue.",
      },
      {
        number: "3",
        title: "Problem Solved",
        desc: "We fix it right, clean up, and make sure you're happy before we leave. Fair prices, no surprises.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Choose Schumacher & Son",
    subtitle: "Family-owned water heater and plumbing experts serving Spring Hill and Hernando County.",
    image: null,
    items: [
      {
        icon: "fire",
        title: "Water Heater Specialists",
        description: "We specialize in tankless and tank water heater installation and repair. Navien, Rinnai, Trutankless, Bradford White — we know them all.",
      },
      {
        icon: "users",
        title: "Family Owned & Operated",
        description: "A father-and-son team that takes pride in every job. Your home gets the same care we'd give our own.",
      },
      {
        icon: "star",
        title: "Trusted by Homeowners",
        description: "14 reviews on Google from real customers who trust us with their plumbing. Quality work, honest pricing.",
      },
      {
        icon: "check",
        title: "Licensed & Insured",
        description: "Fully licensed and insured in the state of Florida. Professional work that meets code, every time.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Installations",
    subtitle: "See the quality we bring to every water heater and plumbing project.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "14+", label: "Google Reviews" },
    { value: "4.1", label: "Google Rating" },
    { value: "100%", label: "Licensed & Insured" },
    { value: "Family", label: "Owned & Operated" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Spring Hill Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: {
      enabled: true,
      rating: 4.1,
      reviewCount: 14,
      url: "",
    },
    items: [
      {
        text: "Great work on our tankless water heater installation. Professional and clean.",
        author: "Google Reviewer",
        location: "Spring Hill, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Father and son team that really cares about doing things right. Highly recommend.",
        author: "Google Reviewer",
        location: "Spring Hill, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Fast response and fair pricing. They replaced our old water heater the same day.",
        author: "Google Reviewer",
        location: "Brooksville, FL",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Need a Water Heater or Plumber?",
    subtitle: "Call or text us — we're here to help.",
    buttonText: "Get a Free Quote",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      {
        question: "What brands of tankless water heaters do you install?",
        answer: "We install Navien, Rinnai, Trutankless, and other major brands. We'll recommend the best unit for your home's needs and budget.",
      },
      {
        question: "How long does a tankless water heater installation take?",
        answer: "Most tankless installations are completed in one day. We handle all the plumbing, gas, and electrical connections needed.",
      },
      {
        question: "Should I switch from a tank to a tankless water heater?",
        answer: "Tankless units can save up to 40% on water heating costs and last 20+ years. We'll help you decide if it makes sense for your home and give you an honest recommendation.",
      },
      {
        question: "Do you offer free estimates?",
        answer: "Yes. We'll assess your needs and give you an upfront price before we start any work. No surprises, no hidden fees.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Spring Hill, Brooksville, Weeki Wachee, Hudson, and surrounding areas in Hernando and Pasco counties.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes. Schumacher & Son Plumbing is fully licensed and insured in the state of Florida.",
      },
      {
        question: "Do you install water filtration systems?",
        answer: "Yes. We install whole-home water filtration and softener systems from Culligan and other top brands to protect your pipes, fixtures, and family.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Spring Hill's water heater and plumbing specialists. Tankless & tank water heater installation, water filtration, new construction plumbing, and more. Serving Hernando County and beyond.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Schumacher & Son Plumbing",
    subtitle: "Family-owned water heater and plumbing experts in Spring Hill, FL",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Schumacher & Son Plumbing is a family-owned plumbing company based in Spring Hill, Florida. We specialize in water heater installation and repair — from tankless units by Navien, Rinnai, and Trutankless to traditional tank water heaters by Bradford White and Rheem.",
        "As a father-and-son team, we take pride in treating every customer's home like our own. We also handle new construction plumbing, water filtration systems, drain cleaning, and general plumbing repairs throughout Hernando County.",
        "Our focus on water heaters sets us apart. We stay current on the latest technology and brands so we can recommend the best solution for your home — not just the most expensive one. That's the Schumacher way.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Schumacher & Son apart",
      items: [
        {
          icon: "fire",
          title: "Water Heater Experts",
          description: "Deep expertise in tankless and tank water heaters. We know the brands, the technology, and the right solution for your home.",
        },
        {
          icon: "users",
          title: "Family Values",
          description: "A father-and-son operation built on honesty, hard work, and doing right by our customers.",
        },
        {
          icon: "check",
          title: "Quality Work",
          description: "Clean installations, code-compliant work, and results that last. We stand behind everything we do.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The family behind Schumacher & Son",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Need a water heater or plumber? We're a call away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112345.67!2d-82.53!3d28.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c29156c6a2ee71%3A0x5cb81f75c39eb583!2sSpring%20Hill%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing question? We'd love to hear from you.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Friday", time: "8:00 AM – 5:00 PM" },
      { days: "Saturday - Sunday", time: "Closed" },
    ],
    emergencyNote: "Call for emergency availability",
    formTitle: "Request a Quote",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "What do you need? (water heater install, tankless conversion, leak, etc.)", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Quote",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Water heater and plumbing services throughout Hernando and Pasco counties",
    description: "We provide professional plumbing and water heater services throughout Hernando County and surrounding areas. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112345.67!2d-82.53!3d28.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c29156c6a2ee71%3A0x5cb81f75c39eb583!2sSpring%20Hill%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Spring Hill",
        "Brooksville",
        "Weeki Wachee",
        "Hernando Beach",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout Hernando & Pasco counties",
      areas: [
        "Hudson",
        "New Port Richey",
        "Holiday",
        "Masaryktown",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "spring-hill",
      name: "Spring Hill",
      slug: "spring-hill",
      headline: "Water Heater & Plumbing Services in Spring Hill, FL",
      description: "Schumacher & Son Plumbing serves all of Spring Hill with expert water heater installation, repair, and full-service plumbing. Tankless and tank specialists.",
      features: [
        "Free estimates",
        "Tankless & tank experts",
        "Licensed & insured",
        "Same-day service available",
      ],
      neighborhoods: [
        "Spring Hill",
        "Timber Pines",
        "Sterling Hill",
        "Spring Lake",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Spring+Hill,+FL&output=embed",
    },
    {
      id: "brooksville",
      name: "Brooksville",
      slug: "brooksville",
      headline: "Water Heater & Plumbing Services in Brooksville, FL",
      description: "Professional plumbing and water heater service in Brooksville. Fast response, fair pricing, and quality work.",
      features: [
        "Free estimates",
        "Water heater specialists",
        "Licensed & insured",
        "Honest pricing",
      ],
      neighborhoods: [
        "Downtown Brooksville",
        "Brookridge",
        "Chinsegut",
        "Croom-A-Coochee",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Brooksville,+FL&output=embed",
    },
    {
      id: "weeki-wachee",
      name: "Weeki Wachee",
      slug: "weeki-wachee",
      headline: "Water Heater & Plumbing Services in Weeki Wachee, FL",
      description: "Reliable plumbing and water heater services in Weeki Wachee. Tankless installations, tank replacements, and general plumbing.",
      features: [
        "Free estimates",
        "Tankless conversions",
        "Licensed & insured",
        "Quality workmanship",
      ],
      neighborhoods: [
        "Weeki Wachee",
        "Weeki Wachee Gardens",
        "Pine Island",
        "Bayport",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Weeki+Wachee,+FL&output=embed",
    },
    {
      id: "hernando-beach",
      name: "Hernando Beach",
      slug: "hernando-beach",
      headline: "Water Heater & Plumbing Services in Hernando Beach, FL",
      description: "Plumbing and water heater service for Hernando Beach homes. Expert installations and reliable repairs.",
      features: [
        "Free estimates",
        "Coastal home expertise",
        "Licensed & insured",
        "Quality parts & work",
      ],
      neighborhoods: [
        "Hernando Beach",
        "Aripeka",
        "Chassahowitzka",
        "Gulf Coast Estates",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Hernando+Beach,+FL&output=embed",
    },
    {
      id: "hudson",
      name: "Hudson",
      slug: "hudson",
      headline: "Water Heater & Plumbing Services in Hudson, FL",
      description: "Schumacher & Son Plumbing serves Hudson with expert water heater and plumbing services. Call for a free estimate.",
      features: [
        "Free estimates",
        "Water heater specialists",
        "Licensed & insured",
        "Fair pricing",
      ],
      neighborhoods: [
        "Hudson",
        "Port Richey",
        "Beacon Square",
        "River Ridge",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Hudson,+FL&output=embed",
    },
    {
      id: "new-port-richey",
      name: "New Port Richey",
      slug: "new-port-richey",
      headline: "Water Heater & Plumbing Services in New Port Richey, FL",
      description: "Professional plumbing and water heater service in New Port Richey. Tankless installations, repairs, and more.",
      features: [
        "Free estimates",
        "Tankless & tank experts",
        "Licensed & insured",
        "Honest recommendations",
      ],
      neighborhoods: [
        "Downtown New Port Richey",
        "Jasmine Estates",
        "Moon Lake",
        "Elfers",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=New+Port+Richey,+FL&output=embed",
    },
    {
      id: "holiday",
      name: "Holiday",
      slug: "holiday",
      headline: "Water Heater & Plumbing Services in Holiday, FL",
      description: "Reliable plumbing and water heater services in Holiday. Expert installations and fast repairs.",
      features: [
        "Free estimates",
        "Water heater specialists",
        "Licensed & insured",
        "Same-day available",
      ],
      neighborhoods: [
        "Holiday",
        "Tarpon Springs",
        "Palm Harbor",
        "Crystal Beach",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Holiday,+FL&output=embed",
    },
    {
      id: "masaryktown",
      name: "Masaryktown",
      slug: "masaryktown",
      headline: "Water Heater & Plumbing Services in Masaryktown, FL",
      description: "Local plumbing and water heater service in Masaryktown. From tankless conversions to general repairs.",
      features: [
        "Free estimates",
        "Local family business",
        "Licensed & insured",
        "Quality work guaranteed",
      ],
      neighborhoods: [
        "Masaryktown",
        "Ridge Manor",
        "Lake Lindsey",
        "Istachatta",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Masaryktown,+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Quote",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Quote",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "Emergency Service",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
