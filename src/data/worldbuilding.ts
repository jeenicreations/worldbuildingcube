export const BRAND = {
  name: "WORLDBUILDING",
  tagline: "One World. Every Business Solution.",
  statement: "We Don't Just Build Websites. We Build Businesses.",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://worldbuilding.in",
  // Configurable company contact details — set via environment variables or Admin Settings
  contactEmail:
    process.env.NEXT_PUBLIC_COMPANY_EMAIL || "hello@your-domain.example",
  contactPhone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  officeLocation:
    process.env.NEXT_PUBLIC_COMPANY_LOCATION || "Configure office address in Admin Settings",
  socialLinks: {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "#",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "#",
    twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER || "#",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "#",
  },
} as const;

export const COLORS = {
  black: "#101010",
  white: "#FFFFFF",
  offWhite: "#FAFAF7",
  lime: "#D5FF40",
  blue: "#2454FF",
  pink: "#FF268C",
  orange: "#FF641F",
  emerald: "#00B894",
} as const;

export interface ServiceDefinition {
  id: string;
  slug: string;
  href: string;
  shortTitle: string;
  title: string;
  cinematicWord: string;
  tagline: string;
  description: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  icon:
    | "code"
    | "smartphone"
    | "globe"
    | "search"
    | "megaphone"
    | "shopping-bag"
    | "map-pin"
    | "clock"
    | "users"
    | "workflow"
    | "share-2"
    | "layers";
  bentoSpan: string;
  features: string[];
  deliverables: string[];
  outcomes: string[];
  visualKind:
    | "software"
    | "app"
    | "website"
    | "seo"
    | "marketing"
    | "ecommerce"
    | "gbp"
    | "attendance"
    | "crm"
    | "automation"
    | "social"
    | "custom";
}

export const ALL_SERVICES: ServiceDefinition[] = [
  {
    id: "software-development",
    slug: "software-development",
    href: "/software-development",
    shortTitle: "Software",
    title: "Software Development",
    cinematicWord: "CODE",
    tagline: "Custom software systems built around your exact operations.",
    description:
      "We architect scalable web applications, ERP modules, admin dashboards, internal portals, and API integrations that replace manual bottlenecks.",
    bgColor: "#2454FF",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "code",
    bentoSpan: "md:col-span-2 md:row-span-2",
    visualKind: "software",
    features: [
      "Custom Business Software",
      "Admin & Analytics Dashboards",
      "Role-Based Access Control",
      "REST & Webhook API Integrations",
      "Database Architecture & Migrations",
      "Cloud Deployment & Monitoring",
    ],
    deliverables: [
      "Technical Architecture Blueprint",
      "Interactive UI/UX Prototypes",
      "Production Source Code & APIs",
      "Automated Testing & Documentation",
    ],
    outcomes: [
      "Unified operational workflows",
      "Zero spreadsheet fragmentation",
      "Built for long-term scalability",
    ],
  },
  {
    id: "app-development",
    slug: "app-development",
    href: "/app-development",
    shortTitle: "Mobile Apps",
    title: "Mobile App Development",
    cinematicWord: "BUILD",
    tagline: "Native-feel Android and iOS experiences designed for speed.",
    description:
      "From customer booking apps to field-force tools and commerce apps, we craft fluid mobile experiences engineered for real-world touch ergonomics.",
    bgColor: "#FF268C",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "smartphone",
    bentoSpan: "md:col-span-1 md:row-span-2",
    visualKind: "app",
    features: [
      "iOS & Android Cross-Platform Apps",
      "Touch-First UI/UX Prototyping",
      "Push Notifications & Deep Links",
      "Offline-Ready Sync Patterns",
      "Payment & Maps Integration",
      "App Store & Play Store Readiness",
    ],
    deliverables: [
      "Clickable Mobile Wireframes",
      "Production App Builds",
      "Connected Backend Services",
      "Store Submission Checklist",
    ],
    outcomes: [
      "Higher mobile retention",
      "Frictionless booking & checkout",
      "Real-time customer engagement",
    ],
  },
  {
    id: "website-development",
    slug: "website-development",
    href: "/website-development",
    shortTitle: "Websites",
    title: "Website Development",
    cinematicWord: "CREATE",
    tagline: "High-impact websites that turn first impressions into leads.",
    description:
      "We build blazing-fast Next.js websites, interactive 3D showcases, landing pages, and brand portals with crisp typography and mobile-first UX.",
    bgColor: "#D5FF40",
    textColor: "#101010",
    accentColor: "#101010",
    icon: "globe",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "website",
    features: [
      "Corporate & Brand Websites",
      "Interactive 3D Hero Experiences",
      "High-Converting Landing Pages",
      "CMS & Content Workflows",
      "Core Web Vitals Optimization",
      "Accessibility & Responsive QA",
    ],
    deliverables: [
      "Custom Design System",
      "Responsive Next.js Build",
      "SEO Metadata & Schema",
      "Analytics & Form Wiring",
    ],
    outcomes: [
      "Instant brand credibility",
      "Fast mobile load speeds",
      "Measurable lead conversion",
    ],
  },
  {
    id: "seo",
    slug: "seo",
    href: "/seo",
    shortTitle: "SEO",
    title: "SEO Services",
    cinematicWord: "RANK",
    tagline: "Technical SEO and search architecture for sustainable growth.",
    description:
      "We align crawlability, structured data, keyword intent, and content authority so qualified buyers find your business organically.",
    bgColor: "#00B894",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "search",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "seo",
    features: [
      "Technical SEO Audits & Fixes",
      "Keyword & Intent Mapping",
      "On-Page Optimization",
      "JSON-LD Structured Data",
      "Local & Regional SEO",
      "Search Console Reporting",
    ],
    deliverables: [
      "Technical Audit Matrix",
      "Keyword Strategy Sheet",
      "Schema & Sitemap Setup",
      "Monthly Visibility Reports",
    ],
    outcomes: [
      "Stronger organic discovery",
      "Cleaner search indexing",
      "Higher-intent inbound traffic",
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    href: "/digital-marketing",
    shortTitle: "Marketing",
    title: "Digital Marketing",
    cinematicWord: "GROW",
    tagline: "Full-funnel campaigns engineered for attention and leads.",
    description:
      "We combine creative strategy, audience targeting, landing page alignment, and performance tracking to convert digital reach into pipeline.",
    bgColor: "#FF641F",
    textColor: "#FFFFFF",
    accentColor: "#101010",
    icon: "megaphone",
    bentoSpan: "md:col-span-2 md:row-span-1",
    visualKind: "marketing",
    features: [
      "Performance Campaign Strategy",
      "Meta & Google Ads Management",
      "Conversion Funnel Design",
      "Creative Direction & Ad Copy",
      "Retargeting & Lead Nurture",
      "Attribution & Reporting",
    ],
    deliverables: [
      "Channel & Audience Blueprint",
      "Campaign Creative Packs",
      "Dedicated Landing Pages",
      "Live Performance Dashboard",
    ],
    outcomes: [
      "Consistent lead flow",
      "Lower wasted ad spend",
      "Clear ROI visibility",
    ],
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    href: "/ecommerce-development",
    shortTitle: "E-Commerce",
    title: "E-commerce Development",
    cinematicWord: "SELL",
    tagline: "High-converting digital storefronts built for mobile shoppers.",
    description:
      "Launch modern online stores with smooth product discovery, secure checkout, inventory sync, order tracking, and WhatsApp notifications.",
    bgColor: "#101010",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "shopping-bag",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "ecommerce",
    features: [
      "Custom Storefront Design",
      "Payment Gateway Integration",
      "Inventory & Variant Management",
      "Cart Recovery & Coupons",
      "Shipping & Tax Workflows",
      "Mobile Checkout Optimization",
    ],
    deliverables: [
      "Storefront UI & Catalog",
      "Checkout & Order Backend",
      "Admin Product Console",
      "SEO Product Schema",
    ],
    outcomes: [
      "Frictionless mobile buying",
      "Centralized order control",
      "Ready to scale SKU count",
    ],
  },
  {
    id: "google-business-profile",
    slug: "google-business-profile",
    href: "/google-business-profile",
    shortTitle: "Google Profile",
    title: "Google Business Profile Management",
    cinematicWord: "LOCAL",
    tagline: "Own local search results and turn map views into calls.",
    description:
      "We optimize categories, services, posts, Q&A, review workflows, and local citations so nearby customers choose your business first.",
    bgColor: "#FAFAF7",
    textColor: "#101010",
    accentColor: "#2454FF",
    icon: "map-pin",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "gbp",
    features: [
      "Profile Verification & Setup",
      "Category & Service Optimization",
      "Weekly Posts & Updates",
      "Review Response Frameworks",
      "Local Citation Consistency",
      "Map Pack Insights Tracking",
    ],
    deliverables: [
      "Fully Optimized Listing",
      "Geo-Targeted Media Plan",
      "Review Generation Kit",
      "Local Visibility Scorecard",
    ],
    outcomes: [
      "More direct phone calls",
      "Stronger local map presence",
      "Higher customer trust",
    ],
  },
  {
    id: "attendance-management",
    slug: "crm-automation",
    href: "/crm-automation#attendance",
    shortTitle: "Attendance",
    title: "Employee Attendance Management",
    cinematicWord: "SYNC",
    tagline: "Accurate attendance, shifts, and leave management in one view.",
    description:
      "Streamline daily check-ins, shift rosters, geo-tagged mobile attendance, overtime calculations, and payroll-ready exports.",
    bgColor: "#2454FF",
    textColor: "#FFFFFF",
    accentColor: "#FFFFFF",
    icon: "clock",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "attendance",
    features: [
      "Web & Mobile Check-In/Out",
      "Shift & Roster Scheduling",
      "Leave Request Approvals",
      "Attendance Anomaly Alerts",
      "Monthly Payroll CSV Exports",
      "Multi-Branch Dashboard",
    ],
    deliverables: [
      "Employee Mobile Portal",
      "HR Admin Dashboard",
      "Automated Report Exports",
      "Onboarding Guide",
    ],
    outcomes: [
      "Accurate time records",
      "Faster HR approvals",
      "Multi-location visibility",
    ],
  },
  {
    id: "crm-development",
    slug: "crm-automation",
    href: "/crm-automation#crm",
    shortTitle: "CRM",
    title: "CRM Development",
    cinematicWord: "TRACK",
    tagline: "Never miss a lead, follow-up, or sales opportunity again.",
    description:
      "Custom pipelines tailored to your sales stages with lead capture from forms and WhatsApp, automated reminders, and team analytics.",
    bgColor: "#FF268C",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "users",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "crm",
    features: [
      "Custom Lead Pipelines",
      "Automated Follow-Up Tasks",
      "Team Assignment & Roles",
      "WhatsApp & Form Capture",
      "Status History & Notes",
      "Pipeline Export & Reports",
    ],
    deliverables: [
      "Tailored CRM Workspace",
      "Webhook Lead Integrations",
      "Role-Based Permissions",
      "Sales Dashboard Views",
    ],
    outcomes: [
      "Faster response times",
      "Zero dropped inquiries",
      "Clear conversion tracking",
    ],
  },
  {
    id: "business-automation",
    slug: "crm-automation",
    href: "/crm-automation",
    shortTitle: "Automation",
    title: "Business Automation",
    cinematicWord: "SCALE",
    tagline: "Connect your tools, eliminate repetitive tasks, scale smoothly.",
    description:
      "We wire together forms, CRMs, invoicing, WhatsApp notifications, email sequences, and reporting pipelines so your team focuses on growth.",
    bgColor: "#D5FF40",
    textColor: "#101010",
    accentColor: "#2454FF",
    icon: "workflow",
    bentoSpan: "md:col-span-2 md:row-span-1",
    visualKind: "automation",
    features: [
      "Lead-to-CRM Workflows",
      "Automated WhatsApp & Email Alerts",
      "Document & Invoice Triggers",
      "Scheduled Data Syncs",
      "Custom API Connectors",
      "Audit Logs & Error Recovery",
    ],
    deliverables: [
      "Process Mapping Diagram",
      "Automated Flow Pipelines",
      "Monitoring & Alerts",
      "Team Handover Playbook",
    ],
    outcomes: [
      "Hours saved every week",
      "Fewer manual errors",
      "Consistent customer experience",
    ],
  },
  {
    id: "social-media-advertising",
    slug: "digital-marketing",
    href: "/digital-marketing#social",
    shortTitle: "Social Ads",
    title: "Social Media Advertising",
    cinematicWord: "REACH",
    tagline: "Scroll-stopping creative paired with precision targeting.",
    description:
      "Paid social campaigns across Instagram, Facebook, LinkedIn, and YouTube designed to spark demand and capture qualified leads.",
    bgColor: "#FF641F",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "share-2",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "social",
    features: [
      "Instagram & Facebook Ads",
      "Creative Testing Matrices",
      "Lookalike & Retargeting Audiences",
      "Short-Form Video Strategy",
      "Lead Form Optimization",
      "Weekly Creative Insights",
    ],
    deliverables: [
      "Campaign Funnel Setup",
      "Ad Variation Concepts",
      "Pixel & Event Tracking",
      "Performance Summaries",
    ],
    outcomes: [
      "Stronger brand recall",
      "Predictable campaign testing",
      "Scalable audience reach",
    ],
  },
  {
    id: "custom-business-solutions",
    slug: "custom-solutions",
    href: "/build-your-business",
    shortTitle: "Custom Solutions",
    title: "Custom Business Solutions",
    cinematicWord: "BUILD",
    tagline: "End-to-end digital ecosystems assembled around your vision.",
    description:
      "Need multiple services working as one? Use our interactive configurator to combine websites, software, apps, SEO, and automation into one roadmap.",
    bgColor: "#101010",
    textColor: "#FFFFFF",
    accentColor: "#D5FF40",
    icon: "layers",
    bentoSpan: "md:col-span-1 md:row-span-1",
    visualKind: "custom",
    features: [
      "Dedicated Technical Discovery",
      "Multi-Service Architecture",
      "Single Partner Accountability",
      "Phased Delivery Roadmap",
      "Ongoing Support Options",
      "Scalable Modular Stack",
    ],
    deliverables: [
      "Consolidated Solution Plan",
      "Integrated System Architecture",
      "Milestone Delivery Schedule",
      "Custom Proposal & Scope",
    ],
    outcomes: [
      "Cohesive digital ecosystem",
      "Faster time to market",
      "One team for everything",
    ],
  },
];

export const CINEMATIC_SHOWCASE = [
  {
    key: "software",
    word: "CODE",
    label: "Software Development",
    headline: "Custom engines built for serious operations.",
    description:
      "Scalable web platforms, admin control centers, ERP workflows, and secure APIs crafted cleanly from the ground up.",
    bg: "#2454FF",
    fg: "#FFFFFF",
    accent: "#D5FF40",
    href: "/software-development",
    chips: ["Custom ERP", "Admin Portals", "REST APIs", "Cloud Ready"],
  },
  {
    key: "website",
    word: "CREATE",
    label: "Website Development",
    headline: "Unforgettable websites that convert on mobile.",
    description:
      "Editorial typography, interactive 3D canvases, blazing Next.js speed, and layouts designed to win attention immediately.",
    bg: "#D5FF40",
    fg: "#101010",
    accent: "#101010",
    href: "/website-development",
    chips: ["Next.js", "3D Hero", "Mobile-First", "Fast UX"],
  },
  {
    key: "app",
    word: "BUILD",
    label: "App Development",
    headline: "Fluid mobile apps shaped for everyday thumbs.",
    description:
      "iOS and Android applications featuring gesture navigation, real-time notifications, booking flows, and crisp interfaces.",
    bg: "#FF268C",
    fg: "#FFFFFF",
    accent: "#D5FF40",
    href: "/app-development",
    chips: ["iOS & Android", "Booking Flows", "Push Alerts", "UI Systems"],
  },
  {
    key: "seo",
    word: "RANK",
    label: "SEO Services",
    headline: "Search architecture that compounds every month.",
    description:
      "Technical audits, keyword intent clusters, structured schema, and local Google Business optimization engineered for discovery.",
    bg: "#00B894",
    fg: "#FFFFFF",
    accent: "#D5FF40",
    href: "/seo",
    chips: ["Technical SEO", "Schema", "Local Maps", "Content Hubs"],
  },
  {
    key: "marketing",
    word: "GROW",
    label: "Digital Marketing",
    headline: "Campaigns built to capture demand, not vanity metrics.",
    description:
      "Precision Meta & Google advertising, creative storytelling, social funnels, and high-converting landing experiences.",
    bg: "#FF641F",
    fg: "#FFFFFF",
    accent: "#101010",
    href: "/digital-marketing",
    chips: ["Paid Social", "Lead Funnels", "Retargeting", "Analytics"],
  },
  {
    key: "automation",
    word: "SCALE",
    label: "Business Automation",
    headline: "Connected systems that work while your team sleeps.",
    description:
      "CRM pipelines, attendance tracking, WhatsApp triggers, and automated reporting that eliminate repetitive manual tasks.",
    bg: "#101010",
    fg: "#FFFFFF",
    accent: "#D5FF40",
    href: "/crm-automation",
    chips: ["Custom CRM", "Attendance", "Workflows", "WhatsApp API"],
  },
] as const;

export type PortfolioFilter =
  | "All"
  | "Websites"
  | "E-commerce"
  | "Mobile Apps"
  | "Software & CRM"
  | "Marketing & SEO"
  | "AI & Automation";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: Exclude<PortfolioFilter, "All">;
  industry: string;
  conceptBadge: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  bgColor: string;
  accentColor: string;
  textColor: string;
  mockupType:
    | "ecommerce"
    | "realestate"
    | "restaurant"
    | "fashion"
    | "jewellery"
    | "mobile"
    | "software"
    | "crm"
    | "attendance"
    | "marketing"
    | "ai"
    | "corporate";
  heroMetricLabel: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "aurelia-luxe-store",
    slug: "aurelia-luxe-store",
    title: "Aurelia — Luxury E-commerce Storefront",
    category: "E-commerce",
    industry: "Retail & Luxury",
    conceptBadge: "Concept Project",
    summary:
      "Editorial mobile-first luxury commerce experience with instant filtering, 3D product cards, and one-tap checkout.",
    challenge:
      "Showcase high-value collections cleanly on compact mobile viewports without overwhelming shoppers.",
    solution:
      "Built an airy gallery layout with bold display typography, quick-view drawers, and streamlined cart flows.",
    deliverables: ["Storefront UI", "Cart & Checkout Flow", "Admin Catalog Concept"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    bgColor: "#101010",
    accentColor: "#D5FF40",
    textColor: "#FFFFFF",
    mockupType: "ecommerce",
    heroMetricLabel: "Luxury Storefront",
  },
  {
    id: "vertex-estates",
    slug: "vertex-estates",
    title: "Vertex — Real Estate Discovery Portal",
    category: "Websites",
    industry: "Real Estate",
    conceptBadge: "Concept Project",
    summary:
      "Interactive property showcase with map-inspired filters, floorplan previews, and direct WhatsApp site-visit scheduling.",
    challenge:
      "Turn passive property browsers into scheduled visits on mobile devices.",
    solution:
      "Designed full-bleed property stories paired with sticky visit booking CTAs and instant brochure downloads.",
    deliverables: ["Web Portal", "Filter Engine", "Lead Capture Pipeline"],
    stack: ["Next.js", "Three.js", "Supabase"],
    bgColor: "#2454FF",
    accentColor: "#FFFFFF",
    textColor: "#FFFFFF",
    mockupType: "realestate",
    heroMetricLabel: "Property Portal",
  },
  {
    id: "saffron-table",
    slug: "saffron-table",
    title: "Saffron Table — Restaurant Ordering & Booking",
    category: "Websites",
    industry: "Restaurants",
    conceptBadge: "Concept Project",
    summary:
      "Tactile digital menu, table reservation system, and vibrant culinary brand presentation built for instant mobile orders.",
    challenge:
      "Replace static PDF menus with an appetizing, fast-loading ordering flow.",
    solution:
      "Created visual menu categories, allergen tags, live cart drawer, and direct table booking.",
    deliverables: ["Menu UI", "Table Booking Flow", "Local SEO Schema"],
    stack: ["React", "Tailwind CSS", "Motion"],
    bgColor: "#FF641F",
    accentColor: "#D5FF40",
    textColor: "#FFFFFF",
    mockupType: "restaurant",
    heroMetricLabel: "Hospitality UX",
  },
  {
    id: "mono-atelier",
    slug: "mono-atelier",
    title: "Mono Atelier — Contemporary Fashion Lookbook",
    category: "E-commerce",
    industry: "Fashion",
    conceptBadge: "Concept Project",
    summary:
      "Neo-editorial lookbook blending oversized typography, vertical swipe stories, and rapid size selection.",
    challenge:
      "Merge runway visual drama with fast commercial conversion paths.",
    solution:
      "Paired full-screen editorial lookbooks with floating shop-the-look trays.",
    deliverables: ["Lookbook Design", "Size Picker UX", "Campaign Landing Pages"],
    stack: ["Next.js", "GSAP", "Tailwind CSS"],
    bgColor: "#FF268C",
    accentColor: "#FFFFFF",
    textColor: "#FFFFFF",
    mockupType: "fashion",
    heroMetricLabel: "Fashion Commerce",
  },
  {
    id: "kora-gems",
    slug: "kora-gems",
    title: "Kora Gems — Fine Jewellery Showcase",
    category: "E-commerce",
    industry: "Jewellery",
    conceptBadge: "Concept Project",
    summary:
      "Refined digital showroom featuring macro collection cards, private appointment booking, and trust-first craftsmanship stories.",
    challenge:
      "Communicate luxury craftsmanship and security for high-ticket jewellery inquiries.",
    solution:
      "Crafted crisp black-and-off-white compositions with interactive consultation booking.",
    deliverables: ["Digital Showroom", "Appointment System", "Product SEO"],
    stack: ["Next.js", "TypeScript", "Motion"],
    bgColor: "#FAFAF7",
    accentColor: "#101010",
    textColor: "#101010",
    mockupType: "jewellery",
    heroMetricLabel: "Fine Jewellery",
  },
  {
    id: "pulse-booking-app",
    slug: "pulse-booking-app",
    title: "Pulse — Mobile Service Booking App",
    category: "Mobile Apps",
    industry: "Healthcare",
    conceptBadge: "Concept Project",
    summary:
      "Clean iOS and Android concept app for clinic appointments, digital prescriptions, reminders, and follow-up chat.",
    challenge:
      "Reduce phone congestion by empowering patients to book and reschedule in seconds.",
    solution:
      "Built a thumb-friendly 3-step booking flow with instant calendar confirmation.",
    deliverables: ["Mobile App UI", "Design System", "API Contract"],
    stack: ["React Native", "Node.js", "PostgreSQL"],
    bgColor: "#00B894",
    accentColor: "#D5FF40",
    textColor: "#FFFFFF",
    mockupType: "mobile",
    heroMetricLabel: "Mobile App",
  },
  {
    id: "nexus-erp",
    slug: "nexus-erp",
    title: "Nexus — Business Management Software",
    category: "Software & CRM",
    industry: "Manufacturing",
    conceptBadge: "Concept Project",
    summary:
      "Modular operations suite uniting inventory status, purchase orders, dispatch schedules, and executive KPI snapshots.",
    challenge:
      "Eliminate disconnected spreadsheets across plant floors and finance teams.",
    solution:
      "Designed a unified command center with clean role-based widgets and CSV reporting.",
    deliverables: ["Admin Dashboard", "Role Workflows", "Export Engine"],
    stack: ["Next.js", "Supabase", "TypeScript"],
    bgColor: "#D5FF40",
    accentColor: "#101010",
    textColor: "#101010",
    mockupType: "software",
    heroMetricLabel: "Business ERP",
  },
  {
    id: "orbit-crm",
    slug: "orbit-crm",
    title: "Orbit — Sales Pipeline & Lead CRM",
    category: "Software & CRM",
    industry: "Professional Services",
    conceptBadge: "Concept Project",
    summary:
      "Kanban lead pipeline with automated reminders, source tagging, WhatsApp quick-replies, and conversion analytics.",
    challenge:
      "Prevent inbound leads from stalling between initial form fill and sales call.",
    solution:
      "Architected instant routing, stage timers, and one-click follow-up templates.",
    deliverables: ["CRM Workspace", "Webhook Capture", "Status Analytics"],
    stack: ["Next.js", "PostgreSQL", "Zod"],
    bgColor: "#2454FF",
    accentColor: "#D5FF40",
    textColor: "#FFFFFF",
    mockupType: "crm",
    heroMetricLabel: "Custom CRM",
  },
  {
    id: "tempo-attendance",
    slug: "tempo-attendance",
    title: "Tempo — Employee Attendance System",
    category: "Software & CRM",
    industry: "Retail",
    conceptBadge: "Concept Project",
    summary:
      "Multi-branch shift tracking, mobile check-in, leave approval queues, and clean monthly attendance exports.",
    challenge:
      "Track distributed store staff accurately without clunky hardware dependencies.",
    solution:
      "Created a mobile-first check-in interface synced to an HR manager console.",
    deliverables: ["Check-In Portal", "Shift Scheduler", "Payroll Export"],
    stack: ["Next.js", "React", "Supabase"],
    bgColor: "#101010",
    accentColor: "#00B894",
    textColor: "#FFFFFF",
    mockupType: "attendance",
    heroMetricLabel: "HR & Attendance",
  },
  {
    id: "velocity-ads",
    slug: "velocity-ads",
    title: "Velocity — Digital Marketing Command Hub",
    category: "Marketing & SEO",
    industry: "E-commerce",
    conceptBadge: "Concept Project",
    summary:
      "Unified campaign dashboard illustrating ad spend allocation, funnel drop-offs, creative testing, and lead velocity.",
    challenge:
      "Replace scattered ad platform tabs with one clear executive summary view.",
    solution:
      "Structured real-time visual cards connecting creative performance to pipeline outcomes.",
    deliverables: ["Analytics UI", "Attribution Model", "Funnel Templates"],
    stack: ["Next.js", "Tailwind CSS", "Charts"],
    bgColor: "#FF641F",
    accentColor: "#FFFFFF",
    textColor: "#FFFFFF",
    mockupType: "marketing",
    heroMetricLabel: "Marketing Hub",
  },
  {
    id: "synth-ai-copilot",
    slug: "synth-ai-copilot",
    title: "Synth — AI Business Copilot Interface",
    category: "AI & Automation",
    industry: "Education",
    conceptBadge: "Concept Project",
    summary:
      "Conversational assistant UI enabling instant document summaries, workflow triggers, and automated student inquiry routing.",
    challenge:
      "Make AI automation approachable and trustworthy for non-technical teams.",
    solution:
      "Designed clear prompt chips, human-in-the-loop approvals, and auditable action logs.",
    deliverables: ["AI Workspace UI", "Workflow Triggers", "Safety Controls"],
    stack: ["Next.js", "TypeScript", "API Routes"],
    bgColor: "#FF268C",
    accentColor: "#D5FF40",
    textColor: "#FFFFFF",
    mockupType: "ai",
    heroMetricLabel: "AI Application",
  },
  {
    id: "apex-corporate",
    slug: "apex-corporate",
    title: "Apex Global — Corporate Transformation Site",
    category: "Websites",
    industry: "Construction",
    conceptBadge: "Concept Project",
    summary:
      "Authoritative B2B corporate site combining architectural photography cards, capability matrices, and RFQ capture.",
    challenge:
      "Modernize an established infrastructure brand for international enterprise buyers.",
    solution:
      "Delivered a crisp Swiss-grid layout with bold display headers and fast technical specs.",
    deliverables: ["Brand Website", "Project Archive", "RFQ Workflow"],
    stack: ["Next.js", "GSAP", "Tailwind CSS"],
    bgColor: "#00B894",
    accentColor: "#FFFFFF",
    textColor: "#FFFFFF",
    mockupType: "corporate",
    heroMetricLabel: "Corporate Web",
  },
  {
    id: "auto-grid-dealer",
    slug: "auto-grid-dealer",
    title: "AutoGrid — Automobile Showroom & Test Drive",
    category: "Websites",
    industry: "Automobile",
    conceptBadge: "Concept Project",
    summary:
      "Interactive vehicle comparison experience with instant finance inquiry forms and mobile test-drive booking.",
    challenge:
      "Give car buyers clear specs and effortless showroom scheduling from mobile ads.",
    solution:
      "Built card-driven spec views linked directly to CRM lead routing.",
    deliverables: ["Showroom Site", "Test Drive Booking", "CRM Integration"],
    stack: ["Next.js", "Motion", "Supabase"],
    bgColor: "#D5FF40",
    accentColor: "#101010",
    textColor: "#101010",
    mockupType: "corporate",
    heroMetricLabel: "Auto Showroom",
  },
  {
    id: "flow-ops-automation",
    slug: "flow-ops-automation",
    title: "FlowOps — Automated Lead & Invoice Pipeline",
    category: "AI & Automation",
    industry: "Professional Services",
    conceptBadge: "Concept Project",
    summary:
      "Visual workflow automation connecting web forms, CRM stages, contract emails, and payment reminders.",
    challenge:
      "Save operations teams hours of repetitive copy-pasting between tools.",
    solution:
      "Mapped end-to-end event triggers with clear status logging and retries.",
    deliverables: ["Workflow Engine", "Webhook Handlers", "Monitoring UI"],
    stack: ["Node.js", "REST APIs", "PostgreSQL"],
    bgColor: "#101010",
    accentColor: "#D5FF40",
    textColor: "#FFFFFF",
    mockupType: "software",
    heroMetricLabel: "Automation",
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  color: string;
  textColor: string;
  summary: string;
  solutions: string[];
  recommendedServices: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "real-estate",
    name: "Real Estate",
    color: "#2454FF",
    textColor: "#FFFFFF",
    summary: "Convert property browsers into booked site visits and tracked sales pipelines.",
    solutions: ["Property Portals", "Lead Capture CRM", "Local SEO & Maps", "Meta Lead Campaigns"],
    recommendedServices: ["Website Development", "CRM Development", "Digital Marketing", "SEO"],
  },
  {
    id: "hospitals",
    name: "Hospitals",
    color: "#00B894",
    textColor: "#FFFFFF",
    summary: "Streamline patient booking, doctor discovery, and digital trust across local search.",
    solutions: ["Appointment Booking Apps", "Hospital Websites", "Google Business Profile", "Staff Attendance"],
    recommendedServices: ["App Development", "Website Development", "Google Business Profile", "Attendance Management"],
  },
  {
    id: "education",
    name: "Education",
    color: "#D5FF40",
    textColor: "#101010",
    summary: "Attract admissions and manage student workflows with modern portals and campaigns.",
    solutions: ["Admission Landing Pages", "Student Mobile Apps", "Inquiry CRM", "Social Advertising"],
    recommendedServices: ["Website Development", "Digital Marketing", "CRM Development", "App Development"],
  },
  {
    id: "restaurants",
    name: "Restaurants",
    color: "#FF641F",
    textColor: "#FFFFFF",
    summary: "Turn hungry searches into table reservations, direct orders, and repeat guests.",
    solutions: ["Digital Menus & Ordering", "Table Booking Systems", "Local Map Optimization", "Instagram Ads"],
    recommendedServices: ["Website Development", "Google Business Profile", "Social Media Advertising", "E-commerce Development"],
  },
  {
    id: "jewellery",
    name: "Jewellery",
    color: "#101010",
    textColor: "#FFFFFF",
    summary: "Showcase fine craftsmanship with elevated storefronts and private appointment funnels.",
    solutions: ["Luxury Showrooms", "E-commerce Catalogs", "WhatsApp Inquiry Flows", "Search Visibility"],
    recommendedServices: ["E-commerce Development", "Website Development", "SEO", "Social Media Advertising"],
  },
  {
    id: "fashion",
    name: "Fashion",
    color: "#FF268C",
    textColor: "#FFFFFF",
    summary: "Pair editorial visual storytelling with blazing-fast mobile shopping and retargeting.",
    solutions: ["Lookbook Storefronts", "Mobile Shopping Apps", "Paid Social Funnels", "Retention Automation"],
    recommendedServices: ["E-commerce Development", "App Development", "Social Media Advertising", "Business Automation"],
  },
  {
    id: "retail",
    name: "Retail",
    color: "#FAFAF7",
    textColor: "#101010",
    summary: "Unify online storefronts, walk-in discovery, inventory tracking, and staff shifts.",
    solutions: ["Omnichannel Stores", "Employee Attendance", "Google Business Profile", "Promo Campaigns"],
    recommendedServices: ["E-commerce Development", "Attendance Management", "Google Business Profile", "Digital Marketing"],
  },
  {
    id: "automobile",
    name: "Automobile",
    color: "#2454FF",
    textColor: "#FFFFFF",
    summary: "Drive test-drive bookings, service reminders, and showroom footfall systematically.",
    solutions: ["Showroom Websites", "Service Booking Apps", "Lead Follow-Up CRM", "Local Ads"],
    recommendedServices: ["Website Development", "App Development", "CRM Development", "Digital Marketing"],
  },
  {
    id: "construction",
    name: "Construction",
    color: "#FF641F",
    textColor: "#FFFFFF",
    summary: "Present project capabilities with authority while digitizing site attendance and RFQs.",
    solutions: ["Corporate Portals", "Site Attendance Software", "Project Showcase Sites", "B2B SEO"],
    recommendedServices: ["Website Development", "Software Development", "Attendance Management", "SEO"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    color: "#101010",
    textColor: "#FFFFFF",
    summary: "Replace manual floor sheets with connected ERP dashboards and B2B lead generation.",
    solutions: ["Custom ERP Modules", "Order & Dispatch Portals", "Attendance Tracking", "B2B Digital Reach"],
    recommendedServices: ["Software Development", "Business Automation", "Attendance Management", "SEO"],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    color: "#00B894",
    textColor: "#FFFFFF",
    summary: "Scale conversion rates, repeat orders, and automated fulfillment from one partner.",
    solutions: ["High-Speed Stores", "Abandoned Cart Flows", "Performance Ads", "Product Schema SEO"],
    recommendedServices: ["E-commerce Development", "Digital Marketing", "SEO", "Business Automation"],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    color: "#D5FF40",
    textColor: "#101010",
    summary: "Build undeniable authority, capture inbound consultations, and automate client onboarding.",
    solutions: ["Authority Websites", "Consultation CRM", "Content & Technical SEO", "Client Portals"],
    recommendedServices: ["Website Development", "CRM Development", "SEO", "Business Automation"],
  },
];

export const PROBLEMS_SOLUTIONS = [
  {
    problem: "No Website",
    solution: "Professional Website Development",
    beforeDesc: "Prospects search your name online and find nothing credible — sending trust straight to competitors.",
    afterDesc: "A mobile-first, blazing-fast digital headquarters built to convert visitors into inquiries 24/7.",
    href: "/website-development",
    color: "#D5FF40",
    textColor: "#101010",
  },
  {
    problem: "Low Online Visibility",
    solution: "SEO & Google Business Profile",
    beforeDesc: "Your business stays buried past page one while nearby buyers call whoever ranks at the top.",
    afterDesc: "Technical SEO, structured schema, and optimized Maps presence putting you where active buyers search.",
    href: "/seo",
    color: "#00B894",
    textColor: "#FFFFFF",
  },
  {
    problem: "Low Sales",
    solution: "Digital Marketing & E-commerce",
    beforeDesc: "Relying purely on word-of-mouth makes revenue unpredictable and hard to scale.",
    afterDesc: "Targeted paid campaigns paired with frictionless online stores turning clicks into measurable demand.",
    href: "/digital-marketing",
    color: "#FF641F",
    textColor: "#FFFFFF",
  },
  {
    problem: "Manual Work",
    solution: "Business Automation",
    beforeDesc: "Hours lost every day copying data across spreadsheets, messages, and disconnected apps.",
    afterDesc: "Connected workflows that trigger notifications, sync records, and eliminate repetitive busywork.",
    href: "/crm-automation",
    color: "#2454FF",
    textColor: "#FFFFFF",
  },
  {
    problem: "Employee Management Problems",
    solution: "Attendance Software",
    beforeDesc: "Paper registers and chat messages create confusion around shifts, leaves, and payroll.",
    afterDesc: "Real-time mobile check-ins, clear shift schedules, and payroll-ready monthly exports.",
    href: "/crm-automation#attendance",
    color: "#101010",
    textColor: "#FFFFFF",
  },
  {
    problem: "Customer Follow-up Problems",
    solution: "CRM Software",
    beforeDesc: "Hot inquiries slip through the cracks because nobody remembers who called whom.",
    afterDesc: "Structured pipelines with automated follow-up tasks, status history, and full team visibility.",
    href: "/crm-automation#crm",
    color: "#FF268C",
    textColor: "#FFFFFF",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Audit your business model, audience, bottlenecks, and digital opportunities.",
    accent: "#2454FF",
  },
  {
    number: "02",
    title: "Strategize",
    description: "Define the exact mix of software, web, marketing, and automation required.",
    accent: "#FF268C",
  },
  {
    number: "03",
    title: "Design",
    description: "Craft original brand visuals, mobile-first layouts, and interactive prototypes.",
    accent: "#D5FF40",
  },
  {
    number: "04",
    title: "Develop",
    description: "Engineer fast frontends, secure APIs, databases, and connected workflows.",
    accent: "#FF641F",
  },
  {
    number: "05",
    title: "Test",
    description: "Verify responsiveness from 320px to desktop, speed, security, and edge cases.",
    accent: "#00B894",
  },
  {
    number: "06",
    title: "Launch",
    description: "Deploy smoothly with SEO schema, analytics tracking, and team onboarding.",
    accent: "#2454FF",
  },
  {
    number: "07",
    title: "Grow",
    description: "Iterate continuously through campaigns, search visibility, and feature evolution.",
    accent: "#FF268C",
  },
] as const;

export const WHY_CHOOSE = [
  {
    title: "All Business Solutions Under One Brand",
    description: "Stop coordinating five disconnected vendors. One partner aligns your tech, design, and growth.",
    color: "#D5FF40",
    textColor: "#101010",
    span: "md:col-span-2",
  },
  {
    title: "Custom Technology Development",
    description: "Built around your workflows — never forcing your operations into rigid templates.",
    color: "#101010",
    textColor: "#FFFFFF",
    span: "md:col-span-1",
  },
  {
    title: "Mobile-First Experiences",
    description: "Every interface feels like a native app on phones first, then expands cleanly to desktop.",
    color: "#2454FF",
    textColor: "#FFFFFF",
    span: "md:col-span-1",
  },
  {
    title: "Creative 3D Website Design",
    description: "Immersive perspective galleries, interactive models, and bold editorial typography.",
    color: "#FF268C",
    textColor: "#FFFFFF",
    span: "md:col-span-2",
  },
  {
    title: "Integrated Digital Marketing",
    description: "Websites and apps engineered hand-in-hand with SEO, Maps, and paid acquisition.",
    color: "#FF641F",
    textColor: "#FFFFFF",
    span: "md:col-span-1",
  },
  {
    title: "Business Automation",
    description: "Connected CRMs, notifications, and reporting workflows that save team hours.",
    color: "#00B894",
    textColor: "#FFFFFF",
    span: "md:col-span-1",
  },
  {
    title: "Scalable Software Architecture",
    description: "Clean TypeScript, Next.js, PostgreSQL, and API-first foundations built to grow.",
    color: "#FAFAF7",
    textColor: "#101010",
    span: "md:col-span-1",
  },
  {
    title: "Ongoing Technical Support",
    description: "Structured post-launch maintenance and enhancements according to the agreed scope.",
    color: "#101010",
    textColor: "#FFFFFF",
    span: "md:col-span-3",
  },
] as const;

export const CONFIGURATOR_INDUSTRIES = [
  "Startup",
  "Retail",
  "Real Estate",
  "Healthcare",
  "Restaurant",
  "Education",
  "Manufacturing",
  "E-commerce",
  "Enterprise",
  "Other",
] as const;

export const CONFIGURATOR_SERVICES = [
  { id: "website", label: "Website Development", color: "#D5FF40", text: "#101010", module: "Browser Window" },
  { id: "software", label: "Software Development", color: "#2454FF", text: "#FFFFFF", module: "Engine Core" },
  { id: "app", label: "App Development", color: "#FF268C", text: "#FFFFFF", module: "Smartphone" },
  { id: "seo", label: "SEO", color: "#00B894", text: "#FFFFFF", module: "Search Radar" },
  { id: "marketing", label: "Digital Marketing", color: "#FF641F", text: "#FFFFFF", module: "Campaign Pulse" },
  { id: "gbp", label: "Google Business Profile", color: "#2454FF", text: "#FFFFFF", module: "Map Beacon" },
  { id: "crm", label: "CRM", color: "#FF268C", text: "#FFFFFF", module: "Lead Dashboard" },
  { id: "attendance", label: "Attendance Management", color: "#101010", text: "#FFFFFF", module: "Shift Clock" },
  { id: "ecommerce", label: "E-commerce", color: "#D5FF40", text: "#101010", module: "Storefront" },
  { id: "automation", label: "Business Automation", color: "#00B894", text: "#FFFFFF", module: "Workflow Nodes" },
] as const;

export const CONFIGURATOR_GOALS = [
  "Increase Sales",
  "Generate Leads",
  "Improve Google Visibility",
  "Automate Business Operations",
  "Manage Employees",
  "Launch an Online Store",
  "Improve Customer Experience",
] as const;

export const CONFIGURATOR_FEATURES = [
  "WhatsApp Integration",
  "Payment Gateway",
  "Admin Dashboard",
  "Customer Login",
  "AI Integration",
  "Booking System",
  "Analytics",
  "Notifications",
  "Multilingual Support",
] as const;

export const DESKTOP_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
] as const;

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Negotiation",
  "Converted",
  "Closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
